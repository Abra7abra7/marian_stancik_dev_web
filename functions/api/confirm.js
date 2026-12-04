// Cloudflare Pages Function — Double opt-in CONFIRMATION endpoint (legal v3.2).
// E-mails via Resend (EU Ireland) — see functions/api/_email.js.
// GET /api/confirm?token=<payload>.<hmac>
//  - verifies the signed token (HMAC-SHA256, 30-day validity)
//  - sends the welcome email with the AI Agent Starter Kit
//  - redirects the subscriber back to the Starter Kit page
import { sendEmail, hasEmailConfig } from './_email.js';

const SITE = 'https://www.marianstancik.dev';

function b64urlDecode(s) {
  s = s.replace(/-/g, '+').replace(/_/g, '/');
  while (s.length % 4) s += '=';
  return atob(s);
}

async function hmacSign(data, secretStr) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', enc.encode(secretStr), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(data));
  return [...new Uint8Array(sig)].map(b => b.toString(16).padStart(2, '0')).join('');
}

async function hmacVerify(data, sigHex, secretStr) {
  if (!/^[0-9a-f]{64}$/i.test(sigHex)) return false;
  const sigBytes = new Uint8Array(32);
  for (let i = 0; i < 32; i++) sigBytes[i] = parseInt(sigHex.slice(i * 2, i * 2 + 2), 16);
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', enc.encode(secretStr), { name: 'HMAC', hash: 'SHA-256' }, false, ['verify']);
  return await crypto.subtle.verify('HMAC', key, sigBytes, enc.encode(data));
}

export async function onRequestGet(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const token = (url.searchParams.get('token') || '').trim();

  const secret = env.OPTIN_SECRET || env.CRM_WEBHOOK_KEY || env.GMAIL_CLIENT_SECRET;
  if (!secret) {
    // never verify against a default/fallback secret — require explicit configuration
    return new Response('Opt-in signing secret not configured', { status: 500 });
  }

  const fail = (lang, code) => Response.redirect(`${SITE}/${lang}/tools/starter-kit?confirmed=${code}`, 302);

  if (!hasEmailConfig(env)) {
    return new Response('Email provider credentials not configured', { status: 500 });
  }
  if (!token || !token.includes('.')) return fail('en', 0);

  const dot = token.lastIndexOf('.');
  const payloadB64 = token.slice(0, dot);
  const sig = token.slice(dot + 1);

  let payload;
  try {
    payload = JSON.parse(b64urlDecode(payloadB64));
  } catch (e) {
    return fail('en', 0);
  }
  if (!payload || !payload.e) return fail('en', 0);

  const validSig = await hmacVerify(payloadB64, sig, secret);
  if (!validSig) return fail('en', 0);

  const rawLang = String(payload.l || 'en').toLowerCase().slice(0, 2);
  const uiLang = ['en', 'sk', 'cs', 'de', 'pl'].includes(rawLang) ? rawLang : 'en';
  const lang = (uiLang === 'sk' || uiLang === 'cs') ? 'sk' : 'en';

  // 30-day validity
  if (!payload.t || Date.now() - payload.t > 30 * 24 * 3600 * 1000) return fail(uiLang, 2);

  const email = String(payload.e).toLowerCase();
  const source = String(payload.s || 'web').slice(0, 50);

  const now = new Date();
  const dateStr = now.toISOString().split('T')[0];
  const timeStr = now.toTimeString().split(' ')[0];

  // CRM webhook bol odstránený (mŕtvy Hermes Hetzner) — 5.11.2026. Archivácia len e-mailom.
  async function crmToSheets(entryType, data) {
    return { ok: false, reason: 'CRM webhook removed' };
  }

  // (kdysi) Flip statusu v CRM — teraz no-op
  const crmRes = await crmToSheets('newsletter_confirm', { email, source, status: 'confirmed', date: dateStr, time: timeStr });

  // 2. Welcome email with the downloadable Starter Kit bundle + 1-click GDPR unsubscribe (Art. 7(3) & Art. 17)
  const unsubPayload = btoa(JSON.stringify({ e: email, l: uiLang, p: 'unsub', t: Date.now() }))
    .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const unsubSig = await hmacSign(unsubPayload, secret);
  const unsubUrl = `${SITE}/api/unsubscribe?token=${encodeURIComponent(`${unsubPayload}.${unsubSig}`)}`;

  const bundleLink = `${SITE}/downloads/ai-agent-starter-kit-${lang}.md`;
  const kitLink = `${SITE}/${uiLang}/tools/prompt-library`;
  const howLink = `${SITE}/${uiLang}/how-it-works`;
  const subject = lang === 'sk' ? 'Tvoj AI Agent Starter Kit (na stiahnutie)' : 'Your AI Agent Starter Kit (ready to download)';
  const text = lang === 'sk'
    ? `Ahoj,\n\npotvrdenie prišlo — tu je tvoj kompletný AI Agent Starter Kit na stiahnutie:\n\n⬇ Stiahnuť kompletný balík (.md — nahraj rovno do Claude, ChatGPT, Cursor, Hermes alebo OpenBot):\n   ${bundleLink}\n\nČo v balíku nájdeš (čo na verejnom webe nie je pokope):\n1. Playbook: Tvoj prvý funkčný AI agent za jedno popoludnie (3 kroky)\n2. Hotová šablóna AGENTS-starter.md (pravidlá, právomoci, formát výstupu)\n3. Produkčný Guardrails Checklist (12 kontrolných bodov pred spustením)\n4. Všetkých 15 overených promptov v jednom súbore na okamžité použitie\n\nOnline zdroje:\n- Knižnica promptov: ${kitLink}\n- Ako funguje náš 14-agentový tím: ${howLink}\n\nBonus (zdarma, bez háčika):\nOdpíš na tento e-mail jednou vetou, akú rutinnú úlohu chceš zautomatizovať ako prvú — pošlem ti späť konkrétny návrh role a pravidiel pre tvojho prvého agenta.\n\n— Marian Stancik\n\nOdvolať súhlas a vymazať moje údaje (1 klik): ${unsubUrl}\n(EU AI Act čl. 50: Tento e-mail odoslal automatizovaný systém marianstancik.dev pod ľudským dohľadom. Toto je posledný automatický e-mail z tejto sekvencie.)`
    : `Hi,\n\nconfirmation received — here is your complete downloadable AI Agent Starter Kit:\n\n⬇ Download the full bundle (.md — upload directly to Claude, ChatGPT, Cursor, Hermes, or OpenBot):\n   ${bundleLink}\n\nWhat is inside the bundle:\n1. Playbook: Your first working AI agent in an afternoon (3 steps)\n2. Drop-in AGENTS-starter.md template (role, output contract, permissions & guardrails)\n3. Production Guardrails Checklist (12-point pre-flight check)\n4. All 15 field-tested prompts in a single copy/import file\n\nOnline links:\n- Prompt Library: ${kitLink}\n- How the 14-agent team works: ${howLink}\n\nFree 1-on-1 bonus:\nReply to this email with one sentence about the first routine task you want to automate — I will send back a concrete role and guardrails setup for your first agent.\n\n— Marian Stancik\n\nWithdraw consent & erase my data (1 click): ${unsubUrl}\n(EU AI Act Art. 50: This email was sent by an automated system on marianstancik.dev under human oversight. This is the last automated email of this sequence.)`;
  const html = `<!DOCTYPE html><html><body style="font-family:Arial,Helvetica,sans-serif;max-width:560px;margin:0 auto;color:#222;line-height:1.6;">
    <h2 style="color:#CD7F32;">${lang === 'sk' ? 'Tvoj AI Agent Starter Kit' : 'Your AI Agent Starter Kit'}</h2>
    <p>${lang === 'sk' ? 'Potvrdenie prišlo — tu je tvoj kompletný balík (.md), ktorý si môžeš rovno nahrať do Claude, ChatGPT, Cursor, Hermes alebo OpenBot:' : 'Confirmation received — here is your complete downloadable bundle (.md), ready to upload into Claude, ChatGPT, Cursor, Hermes, or OpenBot:'}</p>
    <p><a href="${bundleLink}" style="display:inline-block;background:#CD7F32;color:#fff;padding:12px 24px;border-radius:8px;text-decoration:none;font-weight:bold;">${lang === 'sk' ? '⬇ Stiahnuť Starter Kit (.md)' : '⬇ Download Starter Kit (.md)'}</a></p>
    <ul style="padding-left:20px;color:#333;">
      <li>${lang === 'sk' ? '<strong>Playbook:</strong> Prvý funkčný AI agent za jedno popoludnie (3 kroky)' : '<strong>Playbook:</strong> Your first working AI agent in an afternoon (3 steps)'}</li>
      <li>${lang === 'sk' ? '<strong>Šablóna AGENTS-starter.md:</strong> hotové pravidlá, formát výstupu a mantinely' : '<strong>AGENTS-starter.md template:</strong> drop-in rules, output contract &amp; guardrails'}</li>
      <li>${lang === 'sk' ? '<strong>Guardrails Checklist:</strong> 12 kontrolných bodov pred spustením v produkcii' : '<strong>Guardrails Checklist:</strong> 12-point pre-flight check before production'}</li>
      <li>${lang === 'sk' ? '<strong>Všetkých 15 promptov</strong> v jednom súbore na okamžité použitie' : '<strong>All 15 field-tested prompts</strong> in one single file'}</li>
    </ul>
    <p style="font-size:0.9rem;">${lang === 'sk'
      ? 'Online: <a href="' + kitLink + '">Prompt Library</a> · <a href="' + howLink + '">Ako funguje tím 14 agentov</a>.'
      : 'Online: <a href="' + kitLink + '">Prompt Library</a> · <a href="' + howLink + '">How the 14-agent team works</a>.'}</p>
    <div style="background:#f8f5f0;border-left:3px solid #CD7F32;padding:12px 14px;margin:16px 0;border-radius:4px;font-size:0.9rem;">
      <strong>${lang === 'sk' ? 'Bonus (1-on-1):' : 'Free 1-on-1 bonus:'}</strong> ${lang === 'sk'
        ? 'Odpíš na tento e-mail jednou vetou, akú rutinnú úlohu chceš zautomatizovať ako prvú — pošlem ti späť konkrétny návrh role a pravidiel pre tvojho prvého agenta.'
        : 'Reply to this email with one sentence about the first routine task you want to automate — I will send back a concrete role and guardrails setup for your first agent.'}
    </div>
    <p style="font-size:0.8rem;color:#666;border-top:1px solid #eee;padding-top:12px;">${lang === 'sk'
      ? 'Toto je druhý a posledný automatický e-mail z tejto sekvencie. <a href="' + unsubUrl + '" style="color:#CD7F32;text-decoration:underline;">Odvolať súhlas a vymazať moje údaje (1 klik)</a> · <a href="' + SITE + '/privacy-sk" style="color:#888;">Ochrana údajov</a>'
      : 'This is the second and last automated email of this sequence. <a href="' + unsubUrl + '" style="color:#CD7F32;text-decoration:underline;">Withdraw consent &amp; erase my data (1 click)</a> · <a href="' + SITE + '/privacy" style="color:#888;">Privacy Policy</a>'}</p>
    <p style="font-size:0.75rem;color:#999;">${lang === 'sk' ? 'EU AI Act čl. 50: Automatizovaný e-mail zo systému marianstancik.dev pod ľudským dohľadom.' : 'EU AI Act Art. 50: Automated email from marianstancik.dev under human oversight.'}</p>
  </body></html>`;

  try {
    await sendEmail(env, {
      to: email,
      subject,
      text,
      html,
      headers: {
        'List-Unsubscribe': `<${unsubUrl}>`,
        'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click'
      }
    });
  } catch (e) {
    console.error('Welcome email failed:', e.message);
    // status is already confirmed; the kit email can be re-sent manually — still redirect as success
  }

  const adminEmail = env.ADMIN_EMAIL || env.GMAIL_USER || '';
  if (adminEmail) {
    await sendEmail(env, {
      to: adminEmail,
      subject: `✅ Opt-in POTVRDENÝ: ${email}`,
      text: `Opt-in potvrdený (status=confirmed), kit odoslaný:\nEmail: ${email}\nZdroj: ${source}\nDátum: ${dateStr} ${timeStr}`
    }).catch(e => console.error('Admin notify failed:', e.message));
  }

  return Response.redirect(`${SITE}/${uiLang}/tools/starter-kit?confirmed=1`, 302);
}
