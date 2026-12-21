# How I Control AI Agent Token Spend (Model-Routing Setup)

> **Published:** 2026-12-04  
> **Author:** Marian Stancik  
> **Summary:** The exact model-routing setup behind a 98% lower token bill: task tiers, prompts, and the metrics I watch to keep AI agent spend under control.

---

December 04, 2026
  AI Agents
  6 min read
  By Marian Stancik

### How I Control AI Agent Token Spend (Model-Routing Setup)

AI-assisted · human-edited · Disclaimer

Last quarter I pushed roughly 4 billion tokens through my AI agents for about $200. The same workload on the most expensive frontier models would have landed near $15,000. That is not a discount code. It is routing, caching, and actually measuring what each task costs.

### The problem: frontier prices for routine work

Most people wire the biggest, most expensive model into everything. It feels safer. Nobody gets blamed for buying the best model, right? Then the bill arrives.

The reason is how agents work. A chatbot answers one question with one request. An agent loops: it reads a task, calls a tool, reads the result, decides the next step, and sends the whole growing context again. A single "simple" task can be 20 to 60 model calls. Multiply that by a few hundred tasks a day and the token count stops being abstract.

Here is my real 12-month OpenRouter telemetry: 11.5 billion tokens across 113,000 requests for $416.19 total. That works out to $0.04 per 1M blended tokens with an 86.1% cache hit rate. On premium models at typical blended rates, the same volume would have been tens of thousands of dollars. Same output, different plumbing.

### How I actually run it

Two open-source frameworks do the work: Hermes Agent (6.67B tokens) and OpenBot, an open-source alternative to the Grok bot (4.67B tokens). Both talk to models through OpenRouter, so switching a model is a config change, not a rewrite.

- Route by task, not by habit. DeepSeek V4/V4.1 Flash handles about 82% of my traffic. GLM Flash takes roughly 10%. The remaining slice goes to stronger models for the steps that genuinely need them.

- Cheap model jobs: classification, extraction, summarising, reformatting, first drafts, tagging, log triage.

- Expensive model jobs: multi-step reasoning, final review, tricky code, anything where a wrong answer costs more than the tokens.

- Cache aggressively. Static instructions go first, dynamic content last. No timestamps at the top of the prompt. That is how you reach 86% cache hits instead of paying full price on every loop.

- Measure cost per finished task. Not cost per token. A cheap model that retries four times is more expensive than a good one that works first time.

Start with a baseline before you optimise anything. Log tokens per request, model name, retry count, and whether the task actually succeeded. Without that, you are guessing.

Concretely: 4 billion tokens on DeepSeek via OpenRouter is about $200. The same on the priciest frontier models is about $15,000. That is roughly 98% saved — money that goes back into running more agents instead of a model vendor's quarter.

### Where it breaks

Cheap models are not magic and they are not interchangeable. They fall apart on long multi-step reasoning, ambiguous instructions, and odd tool-calling edge cases. Route everything to the cheapest option and you get confident wrong answers. A wrong answer that ships costs far more than the tokens you saved.

Watch the silent failures. A failed request shows up on a dashboard. A plausible but wrong extraction does not — it just quietly enters your data. Build a cheap verification step: a second pass, a schema check, a human spot check on a sample.

Watch caching too. One developer puts a timestamp in the system prompt and the cache hit rate drops to zero. Small mistake, big bill.

And a boundary: I am a third-year law student, not a lawyer. If your agents touch personal data or fall under the EU AI Act, anything I write here is a subjective note, not legal advice. Talk to an actual attorney.

### Bottom line

AI is a tool, not magic. The tool is cheap when you route routine work to cheap models and save the expensive ones for the hard 10%. Measure per task, cache what does not change, and check the output before it ships.

If you want to compare notes on your own setup, message me on WhatsApp at +421 940 377 855. There are also free tools and prompts at /sk/tools/ — no signup, no sales pitch.

Transparency: this article and the site are prepared with AI agents under human editorial control.

---
*Autonomous AI Agent & Engineering Hub — [marianstancik.dev](https://www.marianstancik.dev)*
