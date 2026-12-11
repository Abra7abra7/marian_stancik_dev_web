// Unified e-mail sender for Cloudflare Pages Functions.
// Primary: Resend API (EU Ireland region eu-west-1, zero tracking pixels) via RESEND_API_KEY.
// Fallback: Legacy Gmail API (_gmail.js) only if RESEND_API_KEY is not configured.
//
// Cloudflare Pages Environment Variables:
//   - RESEND_API_KEY  (Secret)  — Resend API key (required for Resend)
//   - EMAIL_FROM      (optional) — defaults to "Marian Stancik <info@marianstancik.dev>"
//   - EMAIL_REPLY_TO  (optional) — defaults to "info@marianstancik.dev"
//   - ADMIN_EMAIL     (optional) — destination for admin notifications & inbound forwards
import { sendGmail } from './_gmail.js';

const DEFAULT_FROM = 'Marian Stancik <info@marianstancik.dev>';
const DEFAULT_REPLY_TO = 'info@marianstancik.dev';

export function hasEmailConfig(env) {
  return Boolean(
    env.RESEND_API_KEY ||
    env.GMAIL_REFRESH_TOKEN ||
    env.GMAIL_SERVICE_ACCOUNT_JSON
  );
}

export async function sendEmail(env, { to, subject, text, html, replyTo, headers } = {}) {
  if (env.RESEND_API_KEY) {
    const payload = {
      from: env.EMAIL_FROM || DEFAULT_FROM,
      to: Array.isArray(to) ? to : [to],
      subject,
      reply_to: replyTo || env.EMAIL_REPLY_TO || DEFAULT_REPLY_TO,
    };
    if (text) payload.text = text;
    if (html) payload.html = html;
    if (headers && typeof headers === 'object') payload.headers = headers;

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const errText = (await res.text()).slice(0, 200);
      throw new Error(`Resend send failed: HTTP ${res.status} ${errText}`);
    }
    const data = await res.json().catch(() => ({}));
    return { ok: true, provider: 'resend', id: data.id || null };
  }

  return await sendGmail(env, to, subject, text, html);
}
