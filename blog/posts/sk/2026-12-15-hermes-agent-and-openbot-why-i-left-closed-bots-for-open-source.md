# Hermes Agent a OpenBot: Prečo som prešiel z uzavretých botov na open-source

> **Published:** 2026-12-15  
> **Author:** Marian Stancik  
> **Summary:** Uzavreté agent platformy vyzerajú pohodlne, kým sa nepokúsiš dostať svoje dáta von. Preto som prešiel na Hermes Agent a OpenBot — a takto to reálne vyzerá.

---

15. december 2026
  Hermes Agent
  6 min čítania
  Marian Stancik

### Hermes Agent a OpenBot: Prečo som prešiel z uzavretých botov na open-source

### Problém: pohodlie, ktoré ťa potichu zamkne

Väčšina ľudí si vyberá agent platformu rovnako ako tarifu u operátora — vezme to, čo sa najľahšie registruje. Uzavretý bot ti dá pekné UI, pár integrácií a free tier. O pol roka máš cez neho postavené workflowy, tím zaškolený a žiadnu čistú cestu, ako to dostať von.

To je pasca. Uzavreté agent platformy — Grok bot, väčšina AI-zamestnanec SaaS produktov a každý agent builder, ktorý chce tvoju kartu skôr, než ti ukáže cenu — majú rovnaký tvar:

- Tvoje prompty, pamäť a logika workflowov žijú na ich serveroch, v ich formáte.

- Ceny sa menia bez varovania a ty nevidíš, čo ich ťahá nahor.

- Výber modelu je fixný — dostaneš to, čo si vyjednali oni, nie to, čo je najlacnejšie alebo najlepšie pre tvoju úlohu.

- Keď zmenia API alebo sa firma pohne inam, tvoje automatizácie sa rozbijú a ty ich nevieš opraviť.

Nie som proti plateniu za softvér. Som proti plateniu za to, že nemôžeš odísť.

### Ako to riešim teraz: Hermes Agent + OpenBot

Rutinu som presunul na dva open-source frameworky: Hermes Agent na orchestráciu a dlhšie bežiace úlohy, a OpenBot ako open-source alternatívu Grok bota — rovnaký nápad rozprávať sa s agentom, ktorý naozaj niečo robí, ale hostuješ si ho sám a vlastníš jeho stav.

Stack je zámerne nudný:

- Hermes Agent — naplánované joby, viackrokové workflowy a lepenie nástrojov dokopy. Beží na malom VPS.

- OpenBot — konverzačná vrstva. Číta súbory, volá nástroje, zapisuje výsledky späť.

- DeepSeek V4 Flash cez OpenRouter — predvolený model. Lacný, dosť rýchly, dobrý na tool calls.

- GLM Flash — záloha na úlohy, na ktorých DeepSeek zakopáva.

Čísla z môjho OpenRouter dashboardu za posledných 12 mesiacov: 11,5 miliardy tokenov cez 113-tisíc requestov za 416,19 USD celkovo. To je 0,04 USD za milión blended tokenov pri 86% cache hit rate. Hermes Agent spálil 6,67 miliardy, OpenBot 4,67 miliardy.

Pre porovnanie: rovnaký objem na najdrahších frontier modeloch by stál približne 15 000 USD. Nie je to preklep. Rozdiel medzi 416 a 15 000 dolármi nie je kvalita — je to výber správneho modelu na správnu úlohu a agresívne cachovanie.

Druhá vec, ktorú open-source dáva, je možnosť vidieť, čo sa deje. Keď workflow padne o tretej ráno, prečítam si logy. Keď je model drahý, prepnem ho jedným riadkom v configu. Keď chcem vyskúšať nového poskytovateľa, nikoho sa nepýtam.

### Kde to zlyháva a na čo si dať pozor

Open-source agenti nie sú zadarmo tak, ako si ľudia predstavujú. Úprimný zoznam:

- Ty si support tím. Nikto ti neopraví rozbitý workflow. Ak nevieš prečítať stack trace, toto nie je cesta pre teba — alebo si zaplať niekoho, kto to vie.

- Setup trvá víkend, nie päť minút. Prvý funkčný agent je pomalý. Desiaty je rýchly.

- Kvalita modelu stále rozhoduje. DeepSeek je výborný na 80% úloh a citeľne slabší na zvyšných 20%. Na ťažké prípady držím drahší model a routujem doň explicitne.

- Bezpečnosť je na tebe. Agent s prístupom k súborom a API kľúčom je reálna attack surface. Najmenšie privilégiá, oddelené kľúče, žiadne produkčné credentials na stroji s chat botom.

- AI je nástroj, nie mágia. Neopraví rozbitý proces. Ak je workflow nejasný človeku, bude nejasný aj agentovi.

Ešte jedna vec: ak sa tvoja práca dotýka osobných údajov alebo spadá pod EU AI Act, zober si skutočného advokáta. Som študent 3. ročníka práva — táto téma ma baví, ale právne poradenstvo neposkytujem a nemal by ho poskytovať ani blog post.

### Zhrnutie

Uzavreté boty sú fajn, kým nie sú. Open-source agenti stoja viac času na začiatku a menej peňazí každý mesiac potom — a ty si necháš dáta, workflowy aj možnosť odísť. Ak si chceš porovnať poznámky k tomu, ako to vyzerá u teba, napíš mi na WhatsApp +421 940 377 855, alebo si najprv vyskúšaj bezplatné nástroje na /sk/tools/.

Tento článok pripravili AI agenti a pred publikovaním ho skontroloval človek.

---
*Autonomous AI Agent & Engineering Hub — [marianstancik.dev](https://www.marianstancik.dev)*
