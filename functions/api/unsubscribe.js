// Cloudflare Pages Function — 1-click GDPR consent withdrawal & erasure request (Art. 7(3) & Art. 17 GDPR).
// Supports:
//  - GET  /api/unsubscribe?token=<payload>.<hmac> (link in email footer -> redirects to ?unsubscribed=1)
//  - POST /api/unsubscribe?token=<payload>.<hmac> (RFC 8058 List-Unsubscribe=One-Click)
import { sendEmail, hasEmailConfig } from './_email.js';

const SITE = 'https://www.marianstancik.dev';

function b64urlDecode(s) {
  s = s.replace(/-/g, '+').replace(/_/g, '/');
  while (s.length % 4) s += '=';
  return atob(s);
}

async function hmacVerify(data, sigHex, secretStr) {
  if (!/^[0-9a-f]{64}$/i.test(sigHex)) return false;
  const sigBytes = new Uint8Array(32);
  for (let i = 0; i < 32; i++) sigBytes[i] = parseInt(sigHex.slice(i * 2, i * 2 + 2), 16);
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', enc.encode(secretStr), { name: 'HMAC', hash: 'SHA-256' }, false, ['verify']);
  return await crypto.subtle.verify('HMAC', key, sigBytes, enc.encode(data));
}

async function handleUnsubscribe(context, isPost) {
  const { request, env } = context;
  const url = new URL(request.url);
  const token = (url.searchParams.get('token') || '').trim();

  const secret = env.OPTIN_SECRET || env.CRM_WEBHOOK_KEY || env.GMAIL_CLIENT_SECRET;
  if (!secret) {
    return new Response('Opt-in signing secret not configured', { status: 500 });
  }

  const fail = (lang) => isPost
    ? new Response(JSON.stringify({ error: 'Invalid unsubscribe token' }), { status: 400, headers: { 'Content-Type': 'application/json' } })
    : Response.redirect(`${SITE}/${lang}/tools/starter-kit?unsubscribed=0`, 302);

  if (!token || !token.includes('.')) return fail('en');

  const dot = token.lastIndexOf('.');
  const payloadB64 = token.slice(0, dot);
  const sig = token.slice(dot + 1);

  let payload;
  try {
    payload = JSON.parse(b64urlDecode(payloadB64));
  } catch (e) {
    return fail('en');
  }
  if (!payload || !payload.e || payload.p !== 'unsub') return fail('en');

  const validSig = await hmacVerify(payloadB64, sig, secret);
  if (!validSig) return fail('en');

  const rawLang = String(payload.l || 'en').toLowerCase().slice(0, 2);
  const uiLang = ['en', 'sk', 'cs', 'de', 'pl'].includes(rawLang) ? rawLang : 'en';
  const lang = (uiLang === 'sk' || uiLang === 'cs') ? 'sk' : 'en';
  const email = String(payload.e).toLowerCase();

  const now = new Date();
  const dateStr = now.toISOString().split('T')[0];
  const timeStr = now.toTimeString().split(' ')[0];

  if (hasEmailConfig(env)) {
    const adminEmail = env.ADMIN_EMAIL || env.GMAIL_USER || '';
    if (adminEmail) {
      await sendEmail(env, {
        to: adminEmail,
        subject: `🗑️ OPT-OUT / VÝMAZ (GDPR): ${email}`,
        text: `Používateľ odvolal súhlas a požiadal o výmaz údajov (čl. 7 ods. 3 & čl. 17 GDPR):\n\nEmail: ${email}\nDátum a čas: ${dateStr} ${timeStr} UTC\n\nPostup preukázania výmazu (ÚOOÚ SR):\n1. Vyhľadaj a trvalo zmaž e-maily s touto adresou zo schránky (vrátane Koša).\n2. Zaeviduj anonymizovaný záznam o vybavení žiadosti (dátum prijatia + dátum výmazu).`
      }).catch(e => console.error('Admin unsubscribe notify failed:', e.message));
    }

    const userSubject = lang === 'sk'
      ? 'Potvrdenie odvolania súhlasu — marianstancik.dev'
      : 'Consent withdrawal confirmed — marianstancik.dev';
    const userText = lang === 'sk'
      ? `Ahoj,\n\ntvoje odvolanie súhlasu a požiadavka na výmaz údajov (čl. 7 ods. 3 a čl. 17 GDPR) boli zaevidované dňa ${dateStr} ${timeStr} UTC.\n\nTvoj e-mail bude trvalo vymazaný zo schránky prevádzkovateľa bez zbytočného odkladu (najneskôr do 30 dní) a žiadne ďalšie e-maily ti neprídu.\n\n— Marian Stancik\n\n(EU AI Act čl. 50: Automatizovaný e-mail zo systému marianstancik.dev pod ľudským dohľadom.)`
      : `Hi,\n\nyour consent withdrawal and data erasure request (Art. 7(3) & Art. 17 GDPR) have been recorded on ${dateStr} ${timeStr} UTC.\n\nYour email will be permanently deleted from the operator's inbox without undue delay (within 30 days at the latest) and no further emails will be sent.\n\n— Marian Stancik\n\n(EU AI Act Art. 50: Automated email from marianstancik.dev under human oversight.)`;

    await sendEmail(env, {
      to: email,
      subject: userSubject,
      text: userText
    }).catch(e => console.error('User unsubscribe confirmation failed:', e.message));
  }

  if (isPost) {
    return new Response(JSON.stringify({ status: 'ok', unsubscribed: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  return Response.redirect(`${SITE}/${uiLang}/tools/starter-kit?unsubscribed=1`, 302);
}

export async function onRequestGet(context) {
  return handleUnsubscribe(context, false);
}

export async function onRequestPost(context) {
  return handleUnsubscribe(context, true);
}
