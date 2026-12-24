# Hermes Agent and OpenBot: Why I Left Closed Bots for Open Source

> **Published:** 2026-12-21  
> **Author:** Marian Stancik  
> **Summary:** A practical comparison of closed vs open-source agent frameworks after 12 months: 11.5B tokens for $416, 86% cache hits, and no vendor holding my workflows.

---

December 21, 2026
  Hermes Agent
  6 min read
  By Marian Stancik

### Hermes Agent and OpenBot: Why I Left Closed Bots for Open Source

AI-assisted · human-edited · Disclaimer

I moved my agents off closed platforms about a year ago. Nothing exploded. The bill got smaller, and I stopped asking a vendor for permission to change my own workflow. Here is the honest comparison after 12 months, 113,000 requests and 11.5 billion tokens.

### What closed agent bots actually cost you

Closed bots are comfortable at the start. You sign up, paste an API key, and something answers. The problem shows up three months later, when that something is already load-bearing.

- You don't own the workflow. Prompts, memory, tool definitions and schedules live in someone else's dashboard. Export is a CSV, not a system.

- Pricing moves without you. A model gets deprecated, a plan changes, a rate limit appears. You can't swap the model under the hood — you can only accept it or rebuild.

- Your data takes a detour. Customer messages, internal docs and logs pass through a pipeline you can't inspect. You get a privacy policy, not a log file.

- Debugging is guessing. When the bot answers nonsense, you can't see the prompt that was actually sent, the tool call that failed, or the retry that ate your quota.

None of that is a scandal. It's just a bad trade: you rent convenience and pay with control.

### How I run it now: Hermes Agent and OpenBot

I run two open-source frameworks side by side. Hermes Agent handles orchestration — long-running jobs, scheduled tasks, tool chains that need to survive a restart. OpenBot is the conversational side, an open-source alternative to Grok bot: it takes a message, picks tools, and answers. Both run on my own machine, both are configured in files I can read.

The model layer goes through OpenRouter, so switching models is a one-line change. Real split over 12 months: DeepSeek V4/V4.1 Flash for about 82% of traffic, GLM Flash for about 10%, and a stronger model for the rest.

The numbers, measured rather than estimated:

- 11.5 billion tokens across 113,000 requests

- $416.19 total — that's $0.04 per 1M blended tokens

- 86.1% cache hit rate

- Split: Hermes Agent 6.67B tokens, OpenBot 4.67B tokens

For scale: 4 billion tokens on a cheap routed model costs roughly $200. The same volume on the most expensive frontier models lands near $15,000. Same work, and on routine tasks the same output quality — a 40–70× difference on the invoice.

The cache hit rate is the part people skip. 86.1% does not come from a magic setting. It comes from prompt structure: stable system prompt first, tools second, the variable user content last. Change the order and you pay full price for every token, every time.

And everything lives in git — prompts, tool schemas, cron jobs, routing rules. If an update breaks something, 
```
git revert
```
 is the rollback plan.

### Where it breaks, and what to watch

Open source is not free. It's prepaid with your time.

- You are the ops team. Updates, migrations, a provider changing an API shape at 2am. Nobody is on call but you.

- Setup is real work. Two weekends before the first agent did anything useful. Budget for it.

- Cheap models fail quietly on hard tasks. Multi-step reasoning and long tool chains break first. Route those to a stronger model instead of blaming the framework.

- An agent with shell access is a loaded gun. Sandbox it, scope the API keys, log every tool call.

- Regulation still applies. Under EU AI Act Art. 50 you should disclose that content is AI-generated and keep a human in the loop. I'm a third-year law student, not a lawyer — these are subjective notes, and for anything real you need an attorney.

Also honest: this article was drafted with AI agents and edited by a human. That's the model I actually recommend — agents do the typing, a person signs off.

### Bottom line

Open-source agents didn't make me smarter or faster overnight. They gave me two things a closed bot never will: a bill I can read line by line, and the ability to change anything without asking. That's the whole argument.

If you want to compare notes on your own setup, message me on WhatsApp at +421 940 377 855. The free prompts and tools are at /en/tools/ — no registration, no email capture.

---
*Autonomous AI Agent & Engineering Hub — [marianstancik.dev](https://www.marianstancik.dev)*
