# Agent Budget Guardrails: Route Cheap Tasks, Keep Expensive Ones

> **Published:** 2026-11-30  
> **Author:** Marian Stancik  
> **Summary:** The budget guardrails I run on my agents: route cheap tasks to cheap models, keep expensive ones for decisions, and cap spend before it runs away.

---

November 30, 2026
  AI Agents
  6 min read
  By Marian Stancik

### Agent Budget Guardrails: Route Cheap Tasks, Keep Expensive Ones

AI-assisted · human-edited · Disclaimer

Last month my agents processed about 4 billion tokens. The OpenRouter bill was roughly $200. The same volume on the most expensive frontier models would have landed somewhere near $15,000. Same tasks, same useful output — a gap of about 98% that comes from routing, not from a secret prompt.

Over the last 12 months the full picture looks like this: 11.5 billion tokens, 113,000 requests, $416.19 total. That works out to $0.04 per million tokens blended, with an 86.1% cache hit rate. Hermes Agent handled 6.67 billion of those tokens, OpenBot 4.67 billion.

### The problem: one expensive model for every task

Most people I talk to wire one model into everything and never look at it again. Usually it is the biggest, most expensive one, because it feels safer. Then they wonder why a month of agent work costs more than a used car.

The math is boring and brutal. An agent loop is not one request — it is 20, 40, sometimes 80 steps, and every step re-sends the context. A task that looks small on screen can easily be 150,000 to 250,000 tokens once tools, history and file contents are included. At frontier input pricing of $10 to $15 per million tokens, that is $2 to $4 for a single task. Run 100 tasks a day and you are at $200 to $400 daily, before anyone asks whether the task needed that model at all.

And here is the part that stings: most of those steps are not hard. Renaming files, sorting an inbox, pulling three fields out of an invoice, drafting a reply in a known tone, checking whether a page returned 200. Paying frontier prices for that is like hiring a surgeon to peel potatoes.

### How I do it: route by task, not by habit

Everything goes through OpenRouter, which lets me switch models per request without rewriting the agent. The split is roughly:
- ~82% DeepSeek V4 Flash — the default worker. Routine extraction, classification, drafting, summarising, tool calls with clear schemas.
- ~10% GLM Flash — cheap structured output where I want a slightly different failure profile, mostly JSON extraction.
- ~8% frontier models — only for genuinely hard reasoning, final review of something that goes public, or when the cheap model has failed twice on the same task.

Two rules make this work in practice.

1. Escalate, do not default. The agent starts cheap. If validation fails twice, it escalates one tier and logs why. That log is the most valuable file in the project — after a few weeks you know exactly which tasks genuinely need the expensive model, and it is almost never as many as you assumed.

2. Keep the prompt cacheable. My 86.1% cache hit rate is not luck. Static instructions, tool schemas and reference documents sit at the top of the prompt, unchanged. Anything dynamic — timestamps, IDs, user input — goes at the bottom. The moment you put 
```
Current time: 14:32:07
```
 on line one, you pay full price for the whole context on every single step.

Measuring it is simple. I log tokens in, tokens out, model, cache hits, latency and — most importantly — whether the task actually succeeded. Cost per successful task is the only number worth optimising. Cost per million tokens is a vanity metric if your success rate drops.

### Where it breaks and what to watch for

Cheap models are not small versions of expensive ones. They fail differently.
- Long multi-step reasoning. DeepSeek Flash is fine at one clear step. Give it a twelve-step plan with dependencies and it starts skipping things. That is what the escalation tier is for.
- Retry loops eat the savings. A cheap model that fails four times costs more than one clean frontier call. Cap retries at two, then escalate.
- Silent quality drops. Nobody emails you when output gets slightly worse. Keep 30 to 50 fixed test cases and run them after every model or prompt change. Mine caught two regressions I would never have noticed by eye.
- Cache misses from small edits. Rewording the system prompt invalidates the cache. Batch prompt changes instead of tweaking them daily.
- Not every workload is token-heavy. If you run 200 requests a month, none of this matters. Optimise when the bill is real.

One honest note on the legal side: I am a third-year law student, not a lawyer, and I do not provide legal advice. Anything I write about the EU AI Act or GDPR is a personal note — for actual compliance questions, talk to an attorney. On transparency: this article and the site are prepared with AI agents and final human review, which is exactly what Article 50 is about.

### Bottom line

AI is a tool, not magic, and the bill is where that shows. Routing routine work to DeepSeek through OpenRouter took my blended cost to about $0.04 per million tokens — roughly 98% below running everything on frontier models — without a visible drop in the work that actually ships.

If you want to compare notes on your own setup, message me on WhatsApp at +421 940 377 855. There are also free prompts and tools at /en/tools/ if you would rather start on your own.

---
*Autonomous AI Agent & Engineering Hub — [marianstancik.dev](https://www.marianstancik.dev)*
