# AGENTS.md — marianstancik.dev (Single Source of Truth)

Instructions for **every AI & coding agent** (Antigravity, Hermes Agent, OpenBot, Claude, Codex, Jules, OpenCode, …).  
This file + `.agents/product-marketing.md` form the **ONE SINGLE SOURCE OF TRUTH** for who Marian is, what the website does, how it is built, and how the blog and deployments work.

---

## 1. Who I Am, What I Do & Brand Voice (Read First)

Full brand voice & positioning live in [`.agents/product-marketing.md`](.agents/product-marketing.md). Summary:

- **Owner & Operator:** Marián Stančík (brand name in code/metadata without diacritics: **Marian Stancik**), sole trader (živnostník), `IČO: 57068917`, `DIČ: 1082585075`, non-VAT payer, ŽR: `630-22847`.
- **Minimal Personal Info Rule (Mandatory):** Publish as little personal information about Marián as possible — strictly the statutory minimum required by law (footer/impressum imprint), contact channels (WhatsApp number + agent email), and social links. Never display city/location (e.g., Brezno) or unnecessary personal details in hero sections, portrait captions, or marketing cards.
- **What I am:** Builder and manager of practical AI agents using open-source frameworks — primarily **Hermes Agent** and **OpenBot** (open-source alternative to Grok bot). Goal: make life and work easier, win back time, delegate routine tasks, orchestrate workflows, and **measure real results**.
- **Critical view of AI (Key Proof Point):** AI is just a tool, not magic. Real 12-month OpenRouter telemetry: **11.5 billion tokens** across **113K requests** for **$416.19 total** (**$0.04 / 1M blended**, **86.1% cache hit rate**) via DeepSeek V4/V4.1 Flash (~82%) + GLM Flash (~10%) on Hermes Agent (`6.67B`) & OpenBot (`4.67B`).
- **Who I help:** Both **businesses** (founders, managers, SEO/growth leads) and **individuals** who want practical help without hype.
- **What I am NOT (Mandatory Legal & Brand Boundaries):**
  - **NOT a lawyer:** 3rd-year law student (PF UK, Bratislava) interested in privacy (GDPR) and EU AI Act. By law (Act No. 586/2003 Coll.) **does NOT provide legal advice**. All legal/regulatory notes are strictly subjective.
  - **NOT an AI guru:** Zero overnight-miracle claims, zero corporate/IT jargon.
  - **NOT selling products right now:** No Stripe checkout, no fixed-price audit shop on the site. Focus is on clarity, free tools, readers/visits, and direct contact.
- **Automation transparency (EU AI Act Art. 50):** This entire website and the agent email (`marianstancik@agentmail.to`) are operated by AI agents with Marián's human-in-the-loop editorial responsibility.
- **Communication style:**
  - **Slovak (`/sk/`):** **Tykanie**, plain everyday Slovak, short sentences, zero jargon.
  - **English (`/en/`):** Plain, direct, honest English, zero corporate fluff.
- **Official Contact Channels:**
  - **WhatsApp (primary, personal):** `+421 940 377 855` (`https://wa.me/421940377855`)
  - **Domain Email (Resend EU Ireland, outbound + inbound):** `info@marianstancik.dev` (forwards inbound replies to `marianstancik@agentmail.to`)
  - **Agent-managed Email:** `marianstancik@agentmail.to`
  - **Calendar:** `https://calendar.app.google/hu1vx3nqLgK65u5C7` (20-min call)
  - **Socials:** LinkedIn, GitHub (`Abra7abra7`), X (`@marian_s_ai`), YouTube (`@marian_ai`)

---

## 2. Hosting, Deployment & Backend Architecture

- **Production Domain:** `https://www.marianstancik.dev` (apex `https://marianstancik.dev` supported)
- **Hosting:** **Cloudflare Pages** project `marian-stancik` (`marian-stancik.pages.dev`), directly connected to GitHub repo `Abra7abra7/marian_stancik_dev_web` (`main` branch).
  - **Zero Cloudflare build step:** Static generated pages (`en/`, `sk/`, `cs/`, `de/`, `pl/`) are committed directly to git and served from Cloudflare's global edge CDN.
  - Every PR branch gets an automatic Cloudflare Pages preview URL.
- **Edge Functions (`functions/`):**
  - `functions/_middleware.js` — Single-hop `301` apex (`marianstancik.dev` → `www.marianstancik.dev/en/` for `/`), per-isolate POST `/api/*` rate limit, and content negotiation (`Accept: text/markdown` serves clean `.md` twins for AI agents incl. `/en/` and `/en/blog/`).
  - `functions/api/_email.js` — Unified e-mail sender using **Resend API (EU Ireland `eu-west-1`, zero tracking pixels)** from `Marian Stancik <info@marianstancik.dev>` (`Reply-To: info@marianstancik.dev`). Legacy Gmail API fallback (`_gmail.js`) has been removed.
  - `functions/api/subscribe.js` + `functions/api/confirm.js` + `functions/api/unsubscribe.js` — Strict **GDPR double opt-in** Starter Kit delivery (`.md` bundles in `downloads/`) + **1-click Art. 7(3)/17 consent withdrawal & RFC 8058 `List-Unsubscribe`** with constant-time HMAC-SHA256 verification (`crypto.subtle.verify`), honeypot, server-side `consent === true` check, strict `OPTIN_SECRET` requirement, optional Cloudflare Turnstile (`TURNSTILE_SECRET_KEY`), and EU AI Act Art. 50 footer disclosures.
  - `functions/api/resend-inbound.js` — Verified (`Svix` HMAC-SHA256 + 5-min replay window) `POST /api/resend-inbound` webhook for Resend `email.received` events; fetches full inbound message via Resend Receiving API and forwards to `ADMIN_EMAIL` (`marianstancik@agentmail.to`) with `Reply-To` set to the original sender.
  - Required Cloudflare Pages **Production** Environment Variables (names only — never commit values): `RESEND_API_KEY` (Secret), `RESEND_WEBHOOK_SECRET` (Secret), `OPTIN_SECRET` (Secret), `ADMIN_EMAIL` (Text, e.g. `marianstancik@agentmail.to`). Optional: `EMAIL_FROM`, `EMAIL_REPLY_TO`, `AGENT_FORWARD_EMAIL`, `TURNSTILE_SECRET_KEY`.
- **Analytics, Monthly Report & DNS:**
  - **Cloudflare Web Analytics** (cookieless, zero `localStorage` / cookies, no cookie banner needed, Core Web Vitals LCP/INP/CLS) via `static.cloudflareinsights.com/beacon.min.js` on all content, legal, and blog pages.
  - **Monthly Analytics Email Report:** `.github/workflows/monthly-analytics-report.yml` runs on the last day of each month at **18:00 UTC** (or manually via `workflow_dispatch`), executes `scripts/monthly_analytics_report.py` (stdlib-only Python querying Cloudflare GraphQL Analytics API), and emails the aggregated Slovak report via Resend EU to `REPORT_EMAIL` (default `marianstancik@agentmail.to`). Required GitHub Secrets: `CLOUDFLARE_API_TOKEN` (*Account Analytics: Read* + *Zone Analytics: Read*) and `RESEND_API_KEY`.
  - **Cloudflare DNS** (`marianstancik.dev`) — Cloudflare Pages CNAMEs (`@`, `www`), Resend EU Ireland MX/SPF/DKIM/DMARC (`inbound-smtp.eu-west-1.amazonaws.com` + `send.marianstancik.dev`), Google Search Console TXT, and Cloudflare CAA records.
- **Decommissioned / Removed Services:**
  - **Decommissioned / Removed Services & Legacy Files:** PostHog EU (`js/posthog.js`, `css/consent.css`, cookie consent banner), legacy Hetzner CRM webhook, Umami analytics, legacy Cloudflare Worker (`api.marianstancik.dev`), `/api/geo-check`, `/api/invoice/[id]`, Gmail API fallback (`functions/api/_gmail.js`), `cloudflare/`, `apps-script/`, `images/drone/`, `images/ig/`, legacy root `locales/{en,sk,de,pl}.json`, 26 obsolete scripts, `logo-ascentia.*`, unused favicons/`browserconfig.xml`, Vercel, `app.marianstancik.dev`, `hpi.marianstancik.dev`, and Stripe product pages.

---

## 3. Repository Structure & Single Sources of Truth

```
.agents/product-marketing.md     # SINGLE SOURCE OF TRUTH for brand voice, positioning & proof points
AGENTS.md                        # SINGLE SOURCE OF TRUTH for agent rules, architecture & workflows
css/main.css                     # Pruned, @layer-structured design system source (Emblem Midnight Navy #0D1520 / #131D2C + Emblem Bronze #8D7251 / #A88A62 / #B79970 / #D1B27F; @view-transition, color-scheme: dark, content-visibility, forced-colors)
css/main.min.css                 # GENERATED minified CSS served in production (via node scripts/minify_js.mjs)
js/three-bg.js (+ .min.js)       # Zero-CDN 2D <canvas> ambient background (mobile-disabled, pauses on hidden tab)
js/tools.js (+ .min.js)          # Prompt Library copy + filter interactions with aria-live announcements
404.html                         # Real HTTP 404 page (disables Cloudflare Pages SPA Soft-404 fallback)
_headers                         # Cloudflare Pages security headers (CSP base-uri 'none', COOP, CORP, Speculation-Rules, Cloudflare Web Analytics + Turnstile) + caching
speculation-rules.json           # Moderate prerender / conservative prefetch rules (excludes /api/*, /downloads/*, query URLs)
_redirects                       # Permanent 301 redirects (root / -> /en/, unprefixed templates -> /{lang}/, consolidated blog duplicates)
index.html                       # EN source template for homepage (root / 302 -> /en/)
how-it-works.html, how-it-works-sk.html
tools/index.html, tools/prompt-library*.html, tools/starter-kit*.html, tools/mission-planner.html
contact.html                     # Unified direct contact (WhatsApp + agent email + calendar)
blog/index.html                  # Blog index template (unified 5-link nav)
blog/writer-rules.md             # SINGLE SOURCE OF TRUTH for automated blog writing logic, tone & structure
blog/topics.json                 # Editable queue of pending/done blog topics for the auto-blog generator
blog/posts.json                  # SINGLE SOURCE OF TRUTH for blog metadata & archive
blog/posts/{slug}.{html,md}      # EN blog posts (+ Markdown twins)
blog/posts/{lang}/{slug}.{html,md}  # Translated blog posts (sk, cs, de, pl)
locales/ui/{en,sk,cs,de,pl}.json # SINGLE SOURCE OF TRUTH for UI strings (100% 5-lang parity required)
en/ sk/ cs/ de/ pl/              # GENERATED by scripts/build_i18n.py — DO NOT hand-edit
llms.txt, llms-full.txt          # GEO / AI-agent knowledge graph (auto-synced by scripts/sync_site.py)
robots.txt, sitemap.xml, rss.xml # SEO & AI crawler discovery (sitemap.xml excludes llms*.txt; all AI search bots allowed)
privacy*.{html,md}, disclaimer*.{html,md}, terms*.{html,md}, cookie*.{html,md}, impressum*.{html,md}  # Legal pages (EN+SK, v3.3, AI Act meta)
functions/                       # Cloudflare Pages Functions (_middleware.js, api/_email.js, subscribe.js, confirm.js, unsubscribe.js, resend-inbound.js)
downloads/                       # Downloadable Starter Kit .md bundles (ai-agent-starter-kit-en.md, ai-agent-starter-kit-sk.md)
scripts/                         # dev_server.py, build_i18n.py, check_i18n.py, verify_site.py, minify_js.mjs, sync_site.py, publish_post.py, generate_blog_draft.py, monthly_analytics_report.py
.github/workflows/               # auto-blog.yml (Mon/Thu + manual PR generator), indexnow-on-merge.yml (auto Bing/Seznam/Yandex ping), monthly-analytics-report.yml (last day of month Cloudflare -> Resend summary)
```

---

## 4. Blog Governance: How It Works, Auto-Generation & Responsibility

1. **Single Sources of Truth:**
   - **Writing logic & tone:** `blog/writer-rules.md` (edit directly on GitHub to steer future posts without touching Python).
   - **Topic queue:** `blog/topics.json` (`pending` / `done` items; or pass a custom topic in GitHub Actions `Run workflow`).
   - **Published metadata:** `blog/posts.json`.
   - **Post content:** `blog/posts/{slug}.{html,md}` (EN) and `blog/posts/{lang}/{slug}.{html,md}` (SK, CS, DE, PL).
   - Language blog indexes (`/{lang}/blog/index.html`), `sitemap.xml`, `llms.txt`, and `llms-full.txt` are generated automatically by `scripts/sync_site.py` + `scripts/build_i18n.py` — never hand-edit generated `/en`, `/sk`, `/cs`, `/de`, `/pl` files.
2. **Automated Publishing Pipeline (GitHub Actions — replaces legacy Hetzner Hermes VPS):**
   - **Workflow:** `.github/workflows/auto-blog.yml` (Node 24 native `actions/checkout@v7` + `actions/setup-python@v7`) runs every **Monday & Thursday at 08:00 UTC** or manually via **Run workflow**.
   - **Required GitHub repo setup:** Secret `OPENROUTER_API_KEY` + Settings → Actions → General → *Read and write permissions* + *Allow GitHub Actions to create and approve pull requests*.
   - **Execution (`scripts/generate_blog_draft.py` → `scripts/publish_post.py --langs sk,en,cs,de,pl --allow-missing --pr`):**
     1. Reads `blog/writer-rules.md`, `AGENTS.md`, and `.agents/product-marketing.md`, then picks the next `pending` topic from `blog/topics.json` (or custom `--topic`).
     2. Generates EN + SK drafts and translates CS/DE/PL via OpenRouter (`OPENROUTER_API_KEY`) using the preferred model order: **`deepseek/deepseek-v4.1-flash-1017`** (primary) → **`openai/gpt-6-luna`** (fallback), with automatic `429`/`5xx` exponential backoff retries and HTML structure QA.
     3. Runs `scripts/sync_site.py` (updates `.md` twins, `llms.txt`, `llms-full.txt`, `sitemap.xml`) and `scripts/build_i18n.py` (rebuilds all 5 language blog indexes).
     4. Creates branch `hermes/blog-<slug>`, marks the topic `done` on that branch, and opens a **Pull Request** for human review. Never pushes directly to `main`.
   - **Auto-Indexing after Merge (`.github/workflows/indexnow-on-merge.yml`):**
     - When Marián reviews and merges the PR into `main`, Cloudflare Pages deploys automatically and `indexnow-on-merge.yml` submits the new post URLs + `sitemap.xml` to **IndexNow** (`api.indexnow.org` & `www.bing.com/indexnow`) for instant Bing/Seznam/Yandex indexing.
3. **Who Is Responsible:**
   - **Drafting & technical publishing:** Autonomous GitHub Actions pipeline + OpenRouter models (`scripts/generate_blog_draft.py` & `scripts/publish_post.py`).
   - **Final editorial & legal responsibility:** **Marián Stančík** (human-in-the-loop). No blog post goes live without Marián's explicit PR merge. Every post carries EU AI Act Art. 50 disclosure (`<meta name="ai-generated-content" content="true">`) and a clear non-legal-advice notice.

---

## 5. Essential Commands

```bash
python3 scripts/dev_server.py 8080        # Local dev server with clean URLs (npm run dev)
node scripts/minify_js.mjs                # Minify js/*.js + js/i18n/*.js + css/*.css -> *.min.{js,css}
python3 scripts/build_i18n.py             # Rebuild /en /sk /cs /de /pl + js/i18n chunks
python3 scripts/build_i18n.py --check     # Fails if generated pages are stale
python3 scripts/check_i18n.py             # Checks hreflang, canonical, internal links, sitemap
python3 scripts/sync_site.py              # Regenerate blog .md twins, llms.txt, llms-full.txt, sitemap.xml
python3 scripts/verify_site.py            # Full 10-tier verification suite (must pass 100%)
```

- **Never run `npm run deploy`** without explicit instruction — production deploys happen via GitHub → Cloudflare Pages.

---

## 6. Mandatory Working Rules for Every Agent

1. **Branch + Pull Request by default** (`feat/…`, `fix/…`, `docs/…`, `seo/…`). Only push directly to `main` if Marián explicitly asks for it in the current conversation.
2. **No secrets in git.** Never commit `.env*`, API keys, tokens, passwords, private keys, or VPS IPs. Reference secrets by environment variable name only.
3. **GDPR & EU AI Act first.** Keep double opt-in intact, never add unapproved trackers/cookies, keep Art. 50 disclosure and the 3rd-year law student non-legal-advice boundary visible everywhere.
4. **Single source of truth.** When updating UI text, edit the template + all 5 `locales/ui/{en,sk,cs,de,pl}.json` files (100% key parity), then run `python3 scripts/build_i18n.py` and `python3 scripts/verify_site.py`.
5. **Invent nothing.** Never fabricate prices, metrics, legal claims, or testimonials. If something is unconfirmed, mark `TODO: confirm`.
6. **Keep it simple.** Plain, calm, constructive language, Emblem Midnight Navy (`#0D1520` / `#131D2C`) + locked Emblem Bronze (`#8D7251` deep / `#A88A62` primary / `#B79970` accent / `#D1B27F` hover highlight) (`css/main.css` with `@layer`, `@view-transition`, `color-scheme: dark`, `content-visibility`), no inline `style=` on templates, no e-shop clutter, WhatsApp (`+421 940 377 855`) always easy to find. Untranslated `cs/de/pl` versions of `how-it-works` and `tools/prompt-library` are marked `noindex, follow` and excluded from `sitemap.xml` until translated. Decommissioned `cloudflare/`, `apps-script/`, `functions/api/_gmail.js`, `geo/success`, `assets/*.pdf`, legacy `locales/*.json`, `images/drone/`, `images/ig/`, 26 dead scripts, and `AUDIT.md` have been removed.
7. **Always keep `AGENTS.md` up to date (Mandatory).** Whenever you add, remove, or change any service, third-party processor, Cloudflare/GitHub environment variable, API endpoint, legal document, DNS/e-mail setup, workflow, or repository structure, you **MUST** update `AGENTS.md` in the **same Pull Request** before merging. Never leave `AGENTS.md` out of sync with the live codebase.
