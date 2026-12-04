import { sendEmail, hasEmailConfig } from './_email.js';

// Cloudflare Pages Function — Lead capture with STRICT double opt-in (legal v3.2).
// Transactional e-mails go through Resend (EU Ireland region) via functions/api/_email.js
// with optional fallback to Gmail API if RESEND_API_KEY is not set.
// The welcome/kit email is sent from functions/api/confirm.js AFTER the confirmation link click.
const ALLOWED_ORIGINS = [
  'https://www.marianstancik.dev',
  'https://marianstancik.dev',
  'http://localhost:3000',
  'http://localhost:5000',
  'http://127.0.0.1:3000',
  'http://127.0.0.1:5500'
];

function resolveCorsOrigin(origin) {
  return (ALLOWED_ORIGINS.includes(origin) || origin.endsWith('.marianstancik.dev'))
    ? origin
    : 'https://www.marianstancik.dev';
}

export async function onRequestOptions(context) {
  const origin = context.request.headers.get('origin') || '';
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': resolveCorsOrigin(origin),
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Vary': 'Origin',
    }
  });
}

export async function onRequestPost(context) {
  const { request, env } = context;
  const origin = request.headers.get('origin') || '';

  const corsHeaders = {
    'Access-Control-Allow-Origin': resolveCorsOrigin(origin),
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin',
    'Content-Type': 'application/json'
  };

  try {
    if (!hasEmailConfig(env)) {
      return new Response(JSON.stringify({ error: 'Email provider credentials not configured (set RESEND_API_KEY)' }), { status: 500, headers: corsHeaders });
    }

    let body = {};
    try {
      body = await request.json();
    } catch (e) {
      body = {};
    }

    // Honeypot spam protection
    if (body.hp || body.honeypot || body.website_url_hp) {
      console.warn('Honeypot triggered, silently dropping bot request');
      return new Response(JSON.stringify({ status: 'ok', type: 'bot_dropped' }), { status: 200, headers: corsHeaders });
    }

    // Cloudflare Turnstile verification — active ONLY when TURNSTILE_SECRET_KEY is configured.
    // While the env var is unset the form works as before (honeypot-only), so deploying this
    // code does not change behaviour until Marián adds the secret key in Cloudflare Pages settings.
    if (env.TURNSTILE_SECRET_KEY) {
      const turnstileToken = body.turnstile || body['cf-turnstile-response'] || '';
      if (!turnstileToken) {
        return new Response(JSON.stringify({ error: 'Captcha verification missing. Please retry.' }), { status: 403, headers: corsHeaders });
      }
      try {
        const verifyRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams({
            secret: env.TURNSTILE_SECRET_KEY,
            response: turnstileToken,
            remoteip: request.headers.get('cf-connecting-ip') || ''
          })
        });
        const verify = await verifyRes.json();
        if (!verify.success) {
          console.warn('Turnstile verification failed', verify['error-codes'] || []);
          return new Response(JSON.stringify({ error: 'Captcha verification failed. Please retry.' }), { status: 403, headers: corsHeaders });
        }
      } catch (e) {
        console.error('Turnstile verification error', e);
        return new Response(JSON.stringify({ error: 'Captcha verification error. Please retry.' }), { status: 502, headers: corsHeaders });
      }
    }

    const email = (body.email || '').trim().toLowerCase();
    const source = (body.source || 'web').slice(0, 50);

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return new Response(JSON.stringify({ error: 'Invalid email' }), { status: 400, headers: corsHeaders });
    }

    // Safety guard
    const isTest = source.startsWith('pre-commit') || email.endsWith('.local');

    if (isTest) {
      return new Response(JSON.stringify({ status: 'ok', type: 'test-skip', email, note: 'Test request - email not sent' }), { status: 200, headers: corsHeaders });
    }

    // Explicit GDPR consent verification (Art. 6(1)(a) & Art. 7(1) GDPR)
    if (body.consent !== true) {
      return new Response(JSON.stringify({ error: 'Explicit GDPR consent is required.' }), { status: 400, headers: corsHeaders });
    }

    const now = new Date();
    const dateStr = now.toISOString().split('T')[0];
    const timeStr = now.toTimeString().split(' ')[0];

    // E-mail sending via Resend (EU Ireland) — see functions/api/_email.js
    const ADMIN_EMAIL = env.ADMIN_EMAIL || env.GMAIL_USER || '';
    async function notifyAdmin(subject, text) {
      if (!ADMIN_EMAIL) return;
      await sendEmail(env, { to: ADMIN_EMAIL, subject, text })
        .catch(e => console.error('Admin notify failed:', e.message));
    }

    // CRM webhook bol odstránený (mŕtvy Hermes Hetzner) — 5.11.2026. Leads sa archivujú len e-mailom.
    async function crmToSheets(entryType, data) {
      return { ok: false, reason: 'CRM webhook removed' };
    }

    // ---- Lead capture: STRICT double opt-in (legal v3.0) ----
    // Step 1: store the contact as "pending". NO welcome email and NO kit here —
    // the kit is sent only after the subscriber clicks the confirmation link
    // (see functions/api/confirm.js).

    async function hmacSign(data, secretStr) {
      const enc = new TextEncoder();
      const key = await crypto.subtle.importKey('raw', enc.encode(secretStr), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
      const sig = await crypto.subtle.sign('HMAC', key, enc.encode(data));
      return [...new Uint8Array(sig)].map(b => b.toString(16).padStart(2, '0')).join('');
    }

    const crmRes = await crmToSheets('newsletter', { email, source, status: 'pending', date: dateStr, time: timeStr });

    const optinSecret = env.OPTIN_SECRET || env.CRM_WEBHOOK_KEY || env.GMAIL_CLIENT_SECRET;
    if (!optinSecret) {
      // signing secret is required for the opt-in token — never sign with an empty/default key
      return new Response(JSON.stringify({ error: 'Opt-in signing secret not configured (set OPTIN_SECRET)' }), { status: 500, headers: corsHeaders });
    }
    const rawLang = String(body.lang || 'en').toLowerCase().slice(0, 2);
    const uiLang = ['en', 'sk', 'cs', 'de', 'pl'].includes(rawLang) ? rawLang : 'en';
    const lang = (uiLang === 'sk' || uiLang === 'cs') ? 'sk' : 'en';
    const payload = btoa(JSON.stringify({ e: email, s: source, l: uiLang, t: Date.now() }))
      .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    const sig = await hmacSign(payload, optinSecret);
    const token = `${payload}.${sig}`;
    const confirmUrl = `https://www.marianstancik.dev/api/confirm?token=${encodeURIComponent(token)}`;

    const confSubject = lang === 'sk'
      ? 'Potvrď prihlásenie — AI Agent Starter Kit'
      : 'Confirm your subscription — AI Agent Starter Kit';
    const confText = lang === 'sk'
      ? `Ahoj,\n\nraz si požiadal(a) o AI Agent Starter Kit na marianstancik.dev.\n\nPosledný krok: potvrď prihlásenie kliknutím na tento odkaz:\n${confirmUrl}\n\nBez potvrdenia ti nič nepošleme. Odkaz platí 30 dní.\n\nAk si o to nepožiadal(a), tento e-mail ignoruj a nič sa nestane.\n\n— Marian Stancik\n\n(Poznámka podľa čl. 50 EU AI Act: Tento e-mail odoslal automatizovaný systém marianstancik.dev pod ľudským dohľadom.)`
      : `Hi,\n\nyou requested the AI Agent Starter Kit on marianstancik.dev.\n\nOne last step: confirm your subscription by clicking this link:\n${confirmUrl}\n\nNothing gets sent without confirmation. The link is valid for 30 days.\n\nIf you did not request this, ignore this email and nothing happens.\n\n— Marian Stancik\n\n(EU AI Act Art. 50 notice: This email was sent by an automated system on marianstancik.dev under human oversight.)`;
    const confHtml = `<!DOCTYPE html><html><body style="font-family:Arial,Helvetica,sans-serif;max-width:560px;margin:0 auto;color:#222;">
      <h2 style="color:#CD7F32;">${lang === 'sk' ? 'Potvrď prihlásenie' : 'Confirm your subscription'}</h2>
      <p>${lang === 'sk'
        ? 'Raz si požiadal(a) o AI Agent Starter Kit. Posledný krok: klikni na potvrdzovacie tlačidlo nižšie. Bez potvrdenia ti nič nepošleme.'
        : 'You requested the AI Agent Starter Kit. One last step: click the confirmation button below. Nothing gets sent without confirmation.'}</p>
      <p><a href="${confirmUrl}" style="display:inline-block;background:#CD7F32;color:#fff;padding:12px 24px;border-radius:8px;text-decoration:none;font-weight:bold;">${lang === 'sk' ? 'Potvrdiť prihlásenie' : 'Confirm subscription'}</a></p>
      <p style="font-size:0.8rem;color:#888;">${lang === 'sk' ? 'Odkaz platí 30 dní. Ak si o to nepožiadal(a), ignoruj tento e-mail.' : 'The link is valid for 30 days. If you did not request this, ignore this email.'}</p>
      <p style="font-size:0.75rem;color:#999;">${lang === 'sk' ? 'EU AI Act čl. 50: Automatizovaný e-mail zo systému marianstancik.dev pod ľudským dohľadom.' : 'EU AI Act Art. 50: Automated email from marianstancik.dev under human oversight.'}</p>
    </body></html>`;

    try {
      await sendEmail(env, { to: email, subject: confSubject, text: confText, html: confHtml });
    } catch (e) {
      console.error('Confirmation email failed:', e.message);
      return new Response(JSON.stringify({ error: 'Confirmation email could not be sent. Try again later.' }), { status: 502, headers: corsHeaders });
    }

    await notifyAdmin(`✦ Nový PENDING opt-in: ${email}`, `Nový pending opt-in (čaká na potvrdenie):\nEmail: ${email}\nZdroj: ${source}\nSúhlas (Art. 7 GDPR): explicit-checkbox=true (${dateStr} ${timeStr})\nDátum: ${dateStr} ${timeStr}\nCRM: vypnutý (webhook odstránený)`, null)
      .catch(e => console.error('Admin notify failed:', e.message));

    return new Response(JSON.stringify({ status: 'ok', type: 'newsletter', double_optin: 'pending', email, crm: 'disabled' }), { status: 200, headers: corsHeaders });

  } catch (err) {
    console.error('Subscribe handler error:', err.message);
    return new Response(JSON.stringify({ error: err.message || 'Internal server error' }), { status: 500, headers: corsHeaders });
  }
}
