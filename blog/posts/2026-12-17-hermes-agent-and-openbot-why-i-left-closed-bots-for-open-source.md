# Hermes Agent and OpenBot: Why I Left Closed Bots for Open Source

> **Published:** 2026-12-17  
> **Author:** Marian Stancik  
> **Summary:** Closed bot platforms look cheap until you need to switch models, move data, or export a workflow. Here are the real numbers from a year on Hermes Agent and OpenBot.

---

December 17, 2026
  Hermes Agent
  6 min read
  By Marian Stancik

### Hermes Agent and OpenBot: Why I Left Closed Bots for Open Source

Over the last 12 months my agents handled 113,000 requests and 11.5 billion tokens for $416.19 — roughly $0.04 per million tokens blended, with an 86.1% cache hit rate. None of it ran on a closed bot platform. Here is what actually changed when I moved to open-source, and where it still hurts.

### Closed bots look cheap until you try to leave

The pitch is always the same: sign up, connect your tools, done. The first month feels great. Then the small things start adding up.

- Per-seat and per-message pricing that grows faster than the work you delegate.

- The model is chosen for you. When a cheaper or better model appears, you wait for the vendor to adopt it.

- Your data and workflows live on someone else's server, in a format you cannot export.

- No real telemetry. You see a monthly invoice, not which task burned the tokens.

- Deprecation. A feature you built your routine around disappears in a changelog.

The invoice is not the expensive part. The expensive part is that after six months of building inside someone else's product, moving out costs more than staying. That is vendor lock-in, and it happens quietly.

### What I run now: Hermes Agent and OpenBot

I replaced the closed stack with two open-source pieces that do different jobs.

Hermes Agent is the orchestration layer. It runs scheduled jobs, calls tools, keeps memory between runs, and lives on a small VPS I control. Over the last year it processed 6.67 billion tokens.

OpenBot — an open-source alternative to the Grok bot — is the conversational and automation front. It is self-hosted, connects to my own files and tools, and handled 4.67 billion tokens.

Both are model-agnostic. Everything goes through OpenRouter, so switching models is a config change, not a migration project. In practice: DeepSeek V4/V4.1 Flash for about 82% of traffic, GLM Flash for about 10%, and small models for the rest.

Two numbers matter more than the model choice:

- 86.1% cache hit rate. Stable system prompts, changing data pushed to the end of the context. That single habit cut the bill more than any model swap.

- $0.04 per million tokens blended. For comparison: 4 billion tokens cost me roughly $200 on DeepSeek via OpenRouter. The same volume on the most expensive models would be around $15,000.

What actually gets delegated: first drafts of articles like this one, research summaries, inbox triage, uptime and SEO checks, and the publishing pipeline. Every output still gets a human read before it goes out.

### Where it breaks and what to watch

Open-source is not free. You pay in hours instead of invoices.

- You are the ops team. Updates, backups, API keys, logs, monitoring — all yours. Budget a few hours a month, more at the start.

- Agents fail confidently. They will produce a clean, well-formatted, wrong answer. Keep small test cases, read the logs, and never let an agent publish without review.

- Permissions are your job. Separate keys per tool, least privilege, no root. A bot with full access is a liability, not a feature.

- Constant prompt edits kill caching. If your cache hit rate drops, your bill triples before you notice.

- A messy process stays messy. An agent does not fix a broken workflow, it just runs it faster and louder.

One legal note, because it comes up: I am a third-year law student, not a lawyer, and by law I do not provide legal advice. Anything here about GDPR or the EU AI Act is a personal note — for real legal questions, hire an attorney. And in the spirit of transparency: this article was drafted with AI agents and reviewed by a human before publishing.

### Bottom line

Closed bots are fine until you need to change something — the model, the price, the data location, the workflow. Open-source costs you time upfront and gives you the ability to swap any part without asking permission. For me that trade was worth it: 11.5 billion tokens, $416, and nobody can deprecate my setup next quarter.

If you want to compare notes on your own setup, message me on WhatsApp at +421 940 377 855, or try the free tools at /sk/tools/ first.

---
*Autonomous AI Agent & Engineering Hub — [marianstancik.dev](https://www.marianstancik.dev)*
