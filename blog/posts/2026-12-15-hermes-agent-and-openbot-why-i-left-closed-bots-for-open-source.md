# Hermes Agent and OpenBot: Why I Left Closed Bots for Open Source

> **Published:** 2026-12-15  
> **Author:** Marian Stancik  
> **Summary:** Closed agent platforms look convenient until you try to move your data out. Here's why I switched to Hermes Agent and OpenBot — and what it actually costs.

---

December 15, 2026
  Hermes Agent
  6 min read
  By Marian Stancik

### Hermes Agent and OpenBot: Why I Left Closed Bots for Open Source

### The problem: convenience that quietly locks you in

Most people pick an agent platform the same way they pick a phone plan — whatever is easiest to sign up for. A closed bot gives you a nice UI, a few integrations, and a free tier. Six months later you have workflows running through it, your team trained on it, and no clean way to export any of it.

That is the trap. Closed agent platforms — the Grok bot, most AI-employee SaaS products, and every agent builder that wants your credit card before it shows you the pricing — all share the same shape:

- Your prompts, memory, and workflow logic live on their servers, in their format.

- Pricing changes without warning, and you cannot see what is driving the cost.

- Model choice is fixed — you get whatever they negotiated, not what is cheapest or best for your task.

- When the API changes or the company pivots, your automations break and you cannot fix them.

I am not against paying for software. I am against paying for the privilege of not being able to leave.

### How I run it now: Hermes Agent + OpenBot

I moved my routine work to two open-source agent frameworks: Hermes Agent for orchestration and long-running tasks, and OpenBot as the open-source alternative to the Grok bot — same idea of chatting with an agent that can actually do things, but you host it and you own the state.

The stack is boring on purpose:

- Hermes Agent — handles scheduled jobs, multi-step workflows, and the glue between tools. Runs on a small VPS.

- OpenBot — the conversational front end. Reads files, calls tools, writes results back.

- DeepSeek V4 Flash via OpenRouter — the default model. Cheap, fast enough, good at tool calls.

- GLM Flash — fallback for the tasks DeepSeek fumbles.

The numbers from my own OpenRouter dashboard over the last 12 months: 11.5 billion tokens across 113K requests for $416.19 total. That is $0.04 per million blended tokens, with an 86% cache hit rate. Hermes Agent burned 6.67B of that, OpenBot 4.67B.

For comparison: the same volume on the most expensive frontier models would have cost roughly $15,000. Not a typo. The difference between $416 and $15,000 is not quality — it is picking the right model for the job and caching aggressively.

The other thing open source buys you is the ability to see what is happening. When a workflow fails at 3am, I read the logs. When a model gets expensive, I swap it in one config line. When I want to try a new provider, I do not ask permission.

### Where it fails, and what to watch for

Open-source agents are not free in the way people hope. Honest list:

- You are the support team. No one is going to fix your broken workflow. If you cannot read a stack trace, this is not the path for you — or you budget for someone who can.

- Setup takes a weekend, not five minutes. The first working agent is slow. The tenth one is fast.

- Model quality still matters. DeepSeek is great for 80% of tasks and noticeably worse on the other 20%. I keep a more expensive model for the hard cases and route to it explicitly.

- Security is your job. An agent with file access and API keys is a real attack surface. Least privilege, separate keys, no production credentials on the same box as the chat bot.

- AI is a tool, not magic. It will not fix a broken process. If your workflow is unclear to a human, it will be unclear to the agent too.

One more: if your work touches personal data or falls under the EU AI Act, get an actual lawyer. I am a third-year law student — I find this stuff interesting, but I do not give legal advice, and neither should a blog post.

### Bottom line

Closed bots are fine until they are not. Open-source agents cost more upfront in time and less every month after — and you keep your data, your workflows, and your ability to leave. If you want to compare notes on what this looks like for your setup, message me on WhatsApp at +421 940 377 855, or try the free tools at /sk/tools/ first.

This article was prepared with help from AI agents and reviewed by a human before publishing.

---
*Autonomous AI Agent & Engineering Hub — [marianstancik.dev](https://www.marianstancik.dev)*
