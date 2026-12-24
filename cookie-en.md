# Cookie & Storage Policy

*Version 3.3 · Effective from 24 December 2026*

For website https://www.marianstancik.dev

## 1. Legal Basis (ePrivacy)

Pursuant to § 109(8) of Act No. 452/2021 Coll. (as amended; transposing Art. 5(3) of Directive 2002/58/EC), anyone who stores or accesses information stored on a user's end device may do so only with the user's consent. This does not prevent technical storage of, or access to, data whose sole purpose is to transmit or facilitate the transmission of a message, or which is strictly necessary to provide an information society service explicitly requested by the user (the strictly necessary storage exemption).

## 2. What This Website Actually Uses (verified in the implementation)

### A. Strictly necessary storage (no consent required — § 109(8) exemption)

| Storage | Purpose | Duration |
|---|---|---|
| LocalStorage: ms_lang — the selected language (EN/SK/CS/DE/PL) | Storing the chosen preferences | Until deleted by the user |
| LocalStorage: ms_consent_analytics | Remembering your analytics-cookie choice | 12 months |
| Session storage / token: Cloudflare Turnstile (when enabled) | Optional anti-spam/anti-bot protection of the #leadForm (no tracking, no marketing; enabled only when the operator switches the key on) | Short-lived, during form submission |
| LocalStorage: `ms_self` (optional operator flag) | Triggered only manually via `/?self=1` to exclude the operator's own visits from analytics (not set for regular visitors) | Until cleared (`/?self=0`) |
| Anti-spam protection (honeypot fields) | Filtering bots | Not stored in the browser |

### B. Analytics — opt-in consent only

- After you click "Accept" (the "Analytics cookies" dialog in the footer), PostHog EU Cloud (Frankfurt, Germany) loads with localStorage + cookie persistence (including ph_* keys in localStorage, sessionStorage and cookies) and starts recording traffic (page views, tool-usage events, and basic interactions via `autocapture` with `mask_all_text: true` enabled; session recording is disabled).
- Without consent, nothing is stored and no request is sent to PostHog (verified in js/posthog.js: before opt-in, no ph_* cookie or localStorage entry is created).
- No cross-site tracking between websites and no remarketing.
- You can change your consent at any time via "Cookie settings" (opting out stops further recording).

### C. What the website DOES NOT USE

- No third-party advertising, remarketing or tracking cookies (Meta Pixel, Google Ads, etc.).
- No newsletter cookies; subscription is based on e-mail consent (see the Privacy Policy), not on cookies.

## 3. Conclusion for the Banner

- Strictly necessary storage does not fall under the consent requirement → no banner is needed for this category.
- Analytics (PostHog) is implemented as opt-in → it meets the active-consent requirement; a passive banner ("by continuing you agree") is not used.
- If, in the future, analytics with default cookies or marketing tools were added, an amendment of this policy and of consent would be required.

## 4. How to Clear Stored Data

You can delete LocalStorage and cookies at any time in your browser (Settings → Privacy and security → Clear browsing data), or via "Cookie settings" in the website footer.

**Source:** § 109(8) of Act No. 452/2021 Coll., current wording (verified via Slov-Lex on 1 November 2026, version effective from 18 August 2026).

© 2026 Marian Stancik · All rights reserved · Effective from 24 December 2026
[Cookies (SK)](/cookie) · [Privacy](/privacy) · [Terms](/terms) · [Disclaimer](/disclaimer) · [Impressum](/impressum-en)
