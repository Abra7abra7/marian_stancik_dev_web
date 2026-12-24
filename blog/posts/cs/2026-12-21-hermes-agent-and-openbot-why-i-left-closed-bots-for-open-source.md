# Hermes Agent a OpenBot: Proč jsem opustil uzavřené boty a přešel k open source

> **Published:** 2026-12-21  
> **Author:** Marian Stancik  
> **Summary:** Praktické srovnání uzavřených a open-source frameworků pro agenty po 12 měsících: 11,5 mld. tokenů za 416 USD, 86% cache hitů a žádný dodavatel, který by mi držel pracovní postupy.

---

21. prosince 2026
  Hermes Agent
  6 min čtení
  Marian Stancik

### Hermes Agent a OpenBot: Proč jsem opustil uzavřené boty a přešel k open source

Vytvořeno s asistencí AI · upraveno člověkem · Disclaimer

Před asi rokem jsem své agenty přesunul z uzavřených platforem. Nic neexplodovalo. Účet se zmenšil a přestal jsem žádat dodavatele o svolení ke změně vlastního pracovního postupu. Tady je poctivé srovnání po 12 měsících, 113,000 požadavcích a 11.5 miliardy tokenů.

### Co vás uzavřené agentní boty skutečně stojí

Uzavřené boty jsou na začátku pohodlné. Zaregistrujete se, vložíte API klíč a něco odpoví. Problém se objeví o tři měsíce později, když to něco už nese kritickou zátěž.

- Nevlastníte pracovní postup. Prompty, paměť, definice nástrojů a plány žijí v cizím dashboardu. Export je CSV, ne systém.

- Ceny se mění bez vás. Model se označí za zastaralý, plán se změní, objeví se limit požadavků. Nemůžete vyměnit model pod kapotou — můžete to jen přijmout, nebo vše přestavět.

- Vaše data se vydávají oklikou. Zákaznické zprávy, interní dokumenty a logy procházejí pipeline, kterou nemůžete prozkoumat. Dostanete zásady ochrany osobních údajů, ne logovací soubor.

- Ladění je hádání. Když bot odpoví nesmysl, nevidíte prompt, který byl skutečně odeslán, volání nástroje, které selhalo, ani opakování, které sežralo vaši kvótu.

Nic z toho není skandál. Je to jen špatný obchod: pronajímáte si pohodlí a platíte kontrolou.

### Jak to teď provozuji: Hermes Agent a OpenBot

Provozuji dva open-source frameworky vedle sebe. Hermes Agent zajišťuje orchestraci — dlouho běžící úlohy, naplánované úkoly, řetězce nástrojů, které musí přežít restart. OpenBot je konverzační část, open-source alternativa ke Grok bot: vezme zprávu, vybere nástroje a odpoví. Oba běží na mém vlastním stroji, oba se konfigurují v souborech, které umím číst.

Modelová vrstva jde přes OpenRouter, takže přepnutí modelu je změna na jednom řádku. Skutečné rozdělení za 12 měsíců: DeepSeek V4/V4.1 Flash pro přibližně 82% provozu, GLM Flash pro přibližně 10% a silnější model pro zbytek.

Čísla, změřená, nikoli odhadnutá:

- 11.5 miliardy tokenů napříč 113,000 požadavky

- $416.19 celkem — to je $0.04 za 1M smíšených tokenů

- 86.1% míra zásahů do cache

- Rozdělení: Hermes Agent 6.67B tokenů, OpenBot 4.67B tokenů

Pro představu: 4 miliardy tokenů na levném směrovaném modelu stojí zhruba $200. Stejný objem na nejdražších špičkových modelech se blíží $15,000. Stejná práce a u rutinních úkolů stejná kvalita výstupu — rozdíl 40–70× na faktuře.

Míra zásahů do cache je část, kterou lidé přeskakují. 86.1% nepochází z kouzelného nastavení. Pochází ze struktury promptu: nejdřív stabilní systémový prompt, potom nástroje, nakonec proměnlivý obsah od uživatele. Změňte pořadí a platíte plnou cenu za každý token, pokaždé.

A všechno žije v gitu — prompty, schémata nástrojů, cron úlohy, pravidla směrování. Pokud aktualizace něco rozbije, 
```
git revert
```
 je plán návratu.

### Kde to selhává a na co si dát pozor

Open source není zdarma. Platí se předem vaším časem.

- Vy jste provozní tým. Aktualizace, migrace, poskytovatel, který ve 2 ráno změní podobu API. Nikdo není na pohotovosti kromě vás.

- Nastavení je skutečná práce. Dva víkendy, než první agent udělal něco užitečného. Počítejte s tím.

- Levné modely na těžkých úkolech tiše selhávají. Vícekrokové uvažování a dlouhé řetězce nástrojů se rozbijí jako první. Směrujte je na silnější model, místo abyste obviňovali framework.

- Agent s přístupem k shellu je nabitá zbraň. Dejte ho do sandboxu, omezte oprávnění API klíčů, logujte každé volání nástroje.

- Regulace stále platí. Podle EU AI Act Art. 50 byste měli uvádět, že obsah je generovaný AI, a udržovat člověka ve smyčce. Jsem student třetího ročníku práv, ne právník — toto jsou subjektivní poznámky a pro cokoli skutečného potřebujete advokáta.

Také poctivě: tento článek byl vytvořen s AI agenty a upraven člověkem. To je model, který skutečně doporučuji — agenti píší, člověk schvaluje.

### Sečteno a podtrženo

Open-source agenti ze mě přes noc neudělali chytřejšího ani rychlejšího. Dali mi dvě věci, které uzavřený bot nikdy nedá: účet, který mohu číst řádek po řádku, a možnost cokoli změnit bez ptání. To je celý argument.

Pokud si chcete vyměnit poznatky o svém vlastním nastavení, napište mi na WhatsApp na +421 940 377 855. Bezplatné prompty a nástroje jsou na /en/tools/ — bez registrace, bez sběru e-mailů.

---
*Autonomous AI Agent & Engineering Hub — [marianstancik.dev](https://www.marianstancik.dev)*
