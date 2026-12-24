# Jak řídím výdaje na tokeny AI agenta (nastavení model routingu)

> **Published:** 2026-12-04  
> **Author:** Marian Stancik  
> **Summary:** Směrování rutinní práce agentů do DeepSeek přes OpenRouter mi snížilo účet za tokeny zhruba o 98 %. Zde je rozpis, skutečná čísla a místa, kde to selhává.

---

4. prosince 2026
  AI Agents
  6 min čtení
  Marian Stancik

### Jak řídím výdaje na tokeny AI agenta (nastavení model routingu)

Vytvořeno s asistencí AI · upraveno člověkem · Disclaimer

Minulé čtvrtletí jsem protlačil přibližně 4 miliardy tokenů přes své AI agenty za přibližně $200. Stejná zátěž na nejdražších frontier modelech by se vyšplhala k přibližně $15,000. To není slevový kód. Je to směrování, cachování a skutečné měření toho, co každý úkol stojí.

### Problém: ceny frontier modelů za rutinní práci

Většina lidí zapojí největší a nejdražší model do všeho. Působí to bezpečněji. Nikdo přece není obviňován za to, že koupil nejlepší model, že? Pak přijde účet.

Důvod spočívá v tom, jak agenti fungují. Chatbot odpovídá na jednu otázku jedním požadavkem. Agent se opakuje ve smyčce: přečte úkol, zavolá nástroj, přečte výsledek, rozhodne o dalším kroku a znovu odešle celý rostoucí kontext. Jediný „jednoduchý“ úkol může znamenat 20 až 60 volání modelu. Vynásobte to několika stovkami úkolů denně a počet tokenů přestane být abstraktní.

Tady je moje skutečná 12měsíční telemetrie OpenRouter: 11.5 miliardy tokenů napříč 113,000 požadavky za celkem $416.19. To vychází na $0.04 za 1M smíšených tokenů s mírou zásahů do cache 86.1%. Na prémiových modelech při typických smíšených sazbách by stejný objem znamenal desítky tisíc dolarů. Stejný výstup, jiná infrastruktura.

### Jak to skutečně provozuji

Práci odvádějí dva open-source frameworky: Hermes Agent (6.67B tokenů) a OpenBot, open-source alternativa k botu Grok (4.67B tokenů). Oba komunikují s modely přes OpenRouter, takže přepnutí modelu je změna konfigurace, ne přepis.

- Směrujte podle úkolu, ne podle zvyku. DeepSeek V4/V4.1 Flash zvládá přibližně 82% mého provozu. GLM Flash zabírá přibližně 10%. Zbývající část jde na silnější modely pro kroky, které je skutečně potřebují.

- Úlohy pro levné modely: klasifikace, extrakce, shrnování, přeformátování, první návrhy, tagování, třídění logů.

- Úlohy pro drahé modely: vícestupňové uvažování, závěrečná kontrola, záludný kód, cokoli, kde špatná odpověď stojí víc než tokeny.

- Cachujte agresivně. Statické instrukce jdou první, dynamický obsah poslední. Žádné časové značky na začátku promptu. Takhle dosáhnete 86% zásahů do cache místo placení plné ceny při každé smyčce.

- Měřte náklady na dokončený úkol. Ne náklady na token. Levný model, který to zkouší čtyřikrát, je dražší než dobrý model, který uspěje napoprvé.

Začněte s výchozí hodnotou, než cokoli optimalizujete. Logujte tokeny na požadavek, název modelu, počet opakování a to, zda úkol skutečně uspěl. Bez toho jen hádáte.

Konkrétně: 4 miliardy tokenů na DeepSeek přes OpenRouter stojí přibližně $200. Totéž na nejdražších frontier modelech je přibližně $15,000. To je přibližně 98% ušetřených prostředků — peníze, které se vracejí do provozu dalších agentů místo do čtvrtletních tržeb prodejce modelů.

### Kde to selhává

Levné modely nejsou kouzlo a nejsou zaměnitelné. Selhávají u dlouhého vícestupňového uvažování, nejednoznačných instrukcí a podivných okrajových případů volání nástrojů. Pošlete vše na nejlevnější možnost a dostanete sebevědomé špatné odpovědi. Špatná odpověď, která se dostane ven, stojí mnohem víc než tokeny, které jste ušetřili.

Sledujte tichá selhání. Neúspěšný požadavek se objeví na dashboardu. Věrohodná, ale špatná extrakce ne — jen tiše vstoupí do vašich dat. Zaveďte levný krok ověření: druhý průchod, kontrolu schématu, namátkovou lidskou kontrolu vzorku.

Sledujte i cachování. Stačí, aby jeden vývojář dal časovou značku do systémového promptu, a míra zásahů do cache spadne na nulu. Malá chyba, velký účet.

A jedno ohraničení: jsem student třetího ročníku práv, ne právník. Pokud vaši agenti pracují s osobními údaji nebo spadají pod EU AI Act, vše, co zde píšu, je subjektivní poznámka, nikoli právní rada. Promluvte si se skutečným právníkem.

### Shrnutí

AI je nástroj, ne kouzlo. Nástroj je levný, když rutinní práci směrujete na levné modely a drahé si necháte na těžkých 10%. Měřte na úkol, cachujte to, co se nemění, a kontrolujte výstup, než se dostane ven.

Pokud si chcete vyměnit poznatky o svém vlastním nastavení, napište mi na WhatsApp na +421 940 377 855. Na /sk/tools/ jsou také bezplatné nástroje a prompty — bez registrace, bez prodejní nabídky.

Transparentnost: tento článek a web jsou připravovány s AI agenty pod lidskou redakční kontrolou.

---
*Autonomous AI Agent & Engineering Hub — [marianstancik.dev](https://www.marianstancik.dev)*
