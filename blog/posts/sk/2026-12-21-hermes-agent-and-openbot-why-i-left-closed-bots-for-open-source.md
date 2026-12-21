# Hermes Agent a OpenBot: prečo som vymenil uzavreté boty za open source

> **Published:** 2026-12-21  
> **Author:** Marian Stancik  
> **Summary:** Reálne porovnanie uzavretých a open-source agentov po 12 mesiacoch: 11,5 miliardy tokenov za 416 dolárov, 86 % cache hit a kontrola nad vlastnými dátami.

---

21. december 2026
  Hermes Agent
  6 min čítania
  Marian Stancik

### Hermes Agent a OpenBot: prečo som vymenil uzavreté boty za open source

AI-asistované · upravené človekom · Disclaimer

Pred rokom som svojich agentov presunul z uzavretých platforiem na open source. Nič neexplodovalo. Účet sa zmenšil a prestal som sa dodávateľa pýtať o povolenie meniť vlastný workflow. Tu je úprimné porovnanie po 12 mesiacoch, 113 000 requestoch a 11,5 miliardy tokenov.

### Čo ťa uzavreté agentové boty v skutočnosti stoja

Uzavreté boty sú na začiatku pohodlné. Zaregistruješ sa, vložíš API kľúč a niečo odpovedá. Problém príde o tri mesiace, keď na tom „niečom“ už stojí tvoja práca.

- Nevlastníš workflow. Prompty, pamäť, definície nástrojov a rozvrhy sú v cudzom dashboarde. Export je CSV, nie systém.

- Ceny sa hýbu bez teba. Model sa zruší, plán sa zmení, objaví sa rate limit. Model pod kapotou nevymeníš — môžeš to prijať alebo prerobiť.

- Tvoje dáta idú obchádzkou. Správy od klientov, interné dokumenty a logy prechádzajú cez pipeline, do ktorej nevidíš. Dostaneš zásady ochrany osobných údajov, nie log súbor.

- Debugovanie je hádanie. Keď bot odpovie nezmysel, nevidíš, aký prompt sa naozaj poslal, ktoré volanie nástroja zlyhalo a ktorý retry ti zožral kvótu.

Nie je to škandál. Je to len zlý obchod: prenajímaš si pohodlie a platíš kontrolou.

### Ako to robím teraz: Hermes Agent a OpenBot

Mám vedľa seba dva open-source frameworky. Hermes Agent robí orchestráciu — dlhé úlohy, naplánované joby, reťazce nástrojov, ktoré prežijú reštart. OpenBot je konverzačná časť, open-source alternatíva Grok bota: vezme správu, vyberie nástroje a odpovie. Oba bežia na mojom stroji a oba sa konfigurujú v súboroch, ktoré si viem prečítať.

Modelová vrstva ide cez OpenRouter, takže výmena modelu je zmena jedného riadku. Reálne rozdelenie za 12 mesiacov: DeepSeek V4/V4.1 Flash na približne 82 % prevádzky, GLM Flash na približne 10 %, zvyšok silnejší model.

Čísla zmerané, nie odhadnuté:

- 11,5 miliardy tokenov v 113 000 requestoch

- 416,19 USD celkovo — teda 0,04 USD za 1M zmiešaných tokenov

- 86,1 % cache hit rate

- Rozdelenie: Hermes Agent 6,67 mld. tokenov, OpenBot 4,67 mld. tokenov

Pre predstavu: 4 miliardy tokenov na lacnom routovanom modeli stoja približne 200 USD. Rovnaký objem na najdrahších modeloch sa blíži k 15 000 USD. Rovnaká práca, pri rutinných úlohách aj rovnaká kvalita výstupu — rozdiel v účte je 40- až 70-násobný.

Cache hit rate je časť, ktorú väčšina ľudí preskočí. 86,1 % nepríde z magického nastavenia. Príde zo štruktúry promptu: stabilný system prompt prvý, nástroje druhý, premenný obsah používateľa posledný. Zmeň poradie a platíš plnú cenu za každý token, zakaždým.

A všetko je v gite — prompty, schémy nástrojov, cron joby, pravidlá routovania. Keď update niečo rozbije, 
```
git revert
```
 je rollback plán.

### Kde to zlyháva a na čo si dať pozor

Open source nie je zadarmo. Platíš ho vopred svojím časom.

- Ty si ops tím. Update, migrácia, poskytovateľ zmení API o druhej ráno. Nikto nie je na pohotovosti okrem teba.

- Setup je reálna práca. Dva víkendy, kým prvý agent urobil niečo užitočné. Naplánuj si to.

- Lacné modely zlyhávajú potichu. Viackrokové uvažovanie a dlhé reťazce nástrojov sa rozsypú prvé. Pošli ich na silnejší model, namiesto obviňovania frameworku.

- Agent s prístupom k shellu je nabitá zbraň. Sandbox, obmedzené API kľúče, log na každé volanie nástroja.

- Regulácia platí aj tak. Podľa čl. 50 EU AI Act máš priznať, že obsah vytvorila AI, a nechať v procese človeka. Som študent 3. ročníka práva, nie právnik — toto sú subjektívne poznámky a na reálne veci potrebuješ advokáta.

Úprimne: aj tento článok pripravili AI agenti a upravil ho človek. To je model, ktorý naozaj odporúčam — agenti píšu, človek schvaľuje.

### Zhrnutie

Open-source agenti ma neurobili cez noc múdrejším ani rýchlejším. Dali mi dve veci, ktoré uzavretý bot nikdy nedá: účet, ktorý si prečítam riadok po riadku, a možnosť čokoľvek zmeniť bez pýtania. To je celý argument.

Ak si chceš porovnať poznámky k vlastnému setupu, napíš mi na WhatsApp +421 940 377 855. Bezplatné prompty a nástroje nájdeš na /sk/tools/ — bez registrácie a bez zbierania e-mailov.

---
*Autonomous AI Agent & Engineering Hub — [marianstancik.dev](https://www.marianstancik.dev)*
