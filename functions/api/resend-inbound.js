// Cloudflare Pages Function — Resend Inbound Email Webhook (POST /api/resend-inbound)
// Receives Resend `email.received` webhooks, verifies Svix HMAC-SHA256 signature,
// fetches the full message via Resend Receiving API, and forwards it to ADMIN_EMAIL
// (or AGENT_FORWARD_EMAIL) with Reply-To set to the original sender.
//
// Required Cloudflare Pages Environment Variables:
//   - RESEND_API_KEY         (Secret) — Resend API key
//   - RESEND_WEBHOOK_SECRET  (Secret) — Signing secret from Resend Webhooks (starts with whsec_...)
//   - ADMIN_EMAIL            (Plaintext/Secret) — Target inbox (e.g. Google Workspace or agent inbox)
// Optional:
//   - AGENT_FORWARD_EMAIL    — Overrides ADMIN_EMAIL specifically for inbound forwards
import { sendEmail } from './_email.js';

function b64ToBytes(b64) {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

function bytesToB64(buf) {
  const bytes = new Uint8Array(buf);
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin);
}

function timingSafeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function verifySvixSignature(rawBody, headers, secret) {
  const svixId = headers.get('svix-id');
  const svixTs = headers.get('svix-timestamp');
  const svixSig = headers.get('svix-signature');
  if (!svixId || !svixTs || !svixSig) return false;

  // Replay window: 5 minutes
  const ts = parseInt(svixTs, 10);
  if (!Number.isFinite(ts) || Math.abs(Math.floor(Date.now() / 1000) - ts) > 300) {
    return false;
  }

  const secretKey = secret.startsWith('whsec_') ? secret.slice(6) : secret;
  const keyBytes = b64ToBytes(secretKey);
  const key = await crypto.subtle.importKey(
    'raw',
    keyBytes,
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );

  const signedContent = `${svixId}.${svixTs}.${rawBody}`;
  const sigBuf = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(signedContent));
  const expectedB64 = bytesToB64(sigBuf);

  // svix-signature header may contain multiple space-separated entries like "v1,<b64> v1,<b64>"
  const candidates = svixSig.split(' ').map(s => s.trim()).filter(Boolean);
  for (const c of candidates) {
    const [ver, sig] = c.split(',', 2);
    if (ver === 'v1' && sig && timingSafeEqual(sig, expectedB64)) {
      return true;
    }
  }
  return false;
}

export async function onRequestPost(context) {
  const { request, env } = context;

  if (!env.RESEND_WEBHOOK_SECRET || !env.RESEND_API_KEY) {
    return new Response(JSON.stringify({ error: 'Inbound webhook not configured' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const rawBody = await request.text();
  const valid = await verifySvixSignature(rawBody, request.headers, env.RESEND_WEBHOOK_SECRET);
  if (!valid) {
    return new Response(JSON.stringify({ error: 'Invalid webhook signature' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  let event;
  try {
    event = JSON.parse(rawBody);
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  if (event.type !== 'email.received' || !event.data?.email_id) {
    return new Response(JSON.stringify({ ok: true, ignored: event.type || 'unknown' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const forwardTo = env.AGENT_FORWARD_EMAIL || env.ADMIN_EMAIL;
  if (!forwardTo) {
    return new Response(JSON.stringify({ ok: true, note: 'No ADMIN_EMAIL / AGENT_FORWARD_EMAIL set' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  // Loop guard: never forward messages sent by our own domain sender
  const senderRaw = String(event.data.from || '').toLowerCase();
  if (senderRaw.includes('@marianstancik.dev')) {
    return new Response(JSON.stringify({ ok: true, skipped: 'self_sender_loop_guard' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  // Fetch full inbound message content from Resend Receiving API
  const emailId = encodeURIComponent(event.data.email_id);
  const res = await fetch(`https://api.resend.com/emails/receiving/${emailId}`, {
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}` },
  });

  if (!res.ok) {
    const errText = (await res.text()).slice(0, 200);
    console.error('Resend receiving fetch failed:', res.status, errText);
    return new Response(JSON.stringify({ error: 'Failed to fetch inbound email' }), {
      status: 502,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const msg = await res.json();
  const origFrom = msg.from || event.data.from || 'unknown';
  const origTo = Array.isArray(msg.to) ? msg.to.join(', ') : (msg.to || 'info@marianstancik.dev');
  const origSubject = msg.subject || '(no subject)';
  const origText = msg.text || '';
  const origHtml = msg.html || null;

  const replyAddrMatch = String(origFrom).match(/<([^>]+)>/);
  const replyTo = replyAddrMatch ? replyAddrMatch[1] : String(origFrom).trim();

  const headerNote = `[Inbound marianstancik.dev]\nFrom: ${origFrom}\nTo: ${origTo}\nSubject: ${origSubject}\n---\n\n`;
  const fwdHtml = origHtml
    ? `<div style="font-family:Arial,sans-serif;font-size:12px;color:#666;border-bottom:1px solid #ddd;padding-bottom:8px;margin-bottom:12px;"><strong>Inbound marianstancik.dev</strong><br>From: ${origFrom.replace(/</g, '&lt;')}<br>To: ${origTo.replace(/</g, '&lt;')}</div>${origHtml}`
    : null;

  await sendEmail(env, {
    to: forwardTo,
    subject: `[marianstancik.dev] ${origSubject}`,
    text: headerNote + origText,
    html: fwdHtml,
    replyTo,
  });

  return new Response(JSON.stringify({ ok: true, forwarded: true }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
}
