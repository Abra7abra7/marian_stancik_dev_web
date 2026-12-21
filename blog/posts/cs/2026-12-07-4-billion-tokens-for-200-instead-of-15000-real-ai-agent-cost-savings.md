# Rutinní práci agenta směruji na DeepSeek: 98% úspora

> **Published:** 2026-12-07  
> **Author:** Marian Stancik  
> **Summary:** Přesměrování rutinní práce agenta na DeepSeek přes OpenRouter mi snížilo účet za tokeny zhruba o 98 %. Tady je rozpis, skutečná čísla a místa, kde to selhává.

---

7. prosince 2026
  AI Agents
  6 min čtení
  Marian Stancik

### Rutinní práci agenta směruji na DeepSeek: 98% úspora

Vytvořeno s asistencí AI · upraveno člověkem · Disclaimer

Čtyři miliardy tokenů mě na DeepSeek přes OpenRouter stály přibližně 200 USD. Stejné čtyři miliardy tokenů na nejdražších frontier modelech by se vyšplhaly někam k 15 000 USD. Stejné úkoly, stejný výstup u rutinní práce — zhruba 98% rozdíl na faktuře.

Není to trik. Je to routing, cachování a měření. Tady je rozpis.

### Kam peníze skutečně mizí

Většina lidí, se kterými mluvím, dělá to samé. Vyberou nejchytřejší model, jaký najdou, zapojí ho do každého kroku svého agenta a na účet se nepodívají, dokud to nezačne bolet. Chatovací okno je jeden požadavek. Agent je smyčka: plánuje, volá nástroj, čte výsledek, zkouší znovu, shrnuje, volá další nástroj. Jediný „malý“ úkol snadno znamená 15–40 volání modelu.

Pak přicházejí neviditelní násobiče:
- Opakované pokusy. Neúspěšné volání nástroje se zkouší znovu s celým kontextem. Za stejnou chybu platíte dvakrát.
- Nafouknutý kontext. Dlouhé systémové prompty, celá historie konverzace a vložené dokumenty se znovu posílají při každém jednotlivém volání.
- Žádná cache. Pokud se prompt změní na začátku (časové razítko, uživatelské jméno), poskytovatel nemůže nic znovu použít a vy platíte pokaždé plnou cenu.
- Žádné účtování po úkolech. Většina nastavení vám řekne měsíční součet. Téměř žádné vám neřekne, kolik stojí jeden dokončený úkol.

Ten poslední bod je skutečný problém. Pokud neznáte cenu za dokončený úkol, nemůžete se rozhodovat — můžete jen reagovat na fakturu.

### Jak to routuji

Provozuji dva open-source frameworky pro agenty, Hermes Agent a OpenBot, oba namířené na OpenRouter. OpenRouter je důležitý, protože mi umožňuje přepínat modely pro každý požadavek, aniž bych cokoli přepisoval.

Routing je záměrně nudný:
- Rutinní práce (asi 80–85% volání): klasifikace, extrakce, formátování, krátká shrnutí, překlady, jednoduché smyčky volání nástrojů. To jde na DeepSeek V4 Flash. Je rychlý, levný a dost dobrý.
- Náročnější práce (asi 10%): delší uvažování, plánovací kroky, kód, který skutečně musí běžet. GLM Flash nebo model střední třídy.
- Frontier modely (několik procent): pouze pro skutečně těžké případy a pro závěrečnou kontrolu, kde by chyba byla drahá.

Pak cachování. Udržuji systémové prompty stabilní, statický kontext dávám první a dynamická data poslední a vyhýbám se časovým razítkům na začátku promptu. To je celý trik, který stojí za 86.1% mírou zásahů do cache.

A měření. Každý požadavek se loguje s modelem, vstupními tokeny, výstupními tokeny, cachovanými tokeny, cenou a ID úkolu. Na konci měsíce se nejdřív nedívám na celkové výdaje — dívám se na cenu za dokončený úkol a na to, kolik úkolů potřebovalo opakování.

Skutečná čísla za posledních dvanáct měsíců: 11.5 miliardy tokenů napříč 113 000 požadavky za 416.19 USD. To je přibližně 0.04 USD za milion smíšených tokenů, s 86.1% mírou zásahů do cache. DeepSeek V4/V4.1 Flash zvládl zhruba 82%, GLM Flash asi 10%. Hermes Agent představoval 6.67 miliardy tokenů, OpenBot 4.67 miliardy.

### Kde to selhává

Levné modely také nejsou kouzlo. Selhávají u dlouhého vícestupňového uvažování, u jemného dodržování instrukcí a u okrajových případů v kódu. Pokud vše pošlete na nejlevnější model, úspory utratíte za ladění.

Routing také přidává složitost. Potřebujete záložní varianty, opakované pokusy s backoffem a způsob, jak zjistit, že levný model vyprodukoval nesmysl. Bez toho může „levná“ pipeline, která potřebuje tři pokusy, stát víc než jedno čisté volání drahého modelu.

Cachování je křehké. Jedno časové razítko na špatném místě a míra zásahů se zhroutí. Sám jsem to už vícekrát rozbil.

A upřímný limit: optimalizace nákladů má smysl jen tehdy, když víte, jakou hodnotu má dokončený úkol. Ušetřit 98% na úkolu, který neprodukuje nic hodnotného, je stále 100% ztráta.

Jedna poznámka k regulaci, protože se to dotýká logování a dat: cokoli píšu o GDPR nebo EU AI Act, je subjektivní poznámka studenta třetího ročníku práv, nikoli právní rada. Pro cokoli závazného se obraťte na právníka.

### Shrnutí

Čtyři miliardy tokenů za 200 USD místo 15 000 USD není o hledání tajného modelu. Je to o posílání rutinní práce na levný model, udržování promptů cachovatelných a znalosti ceny za dokončený úkol. Drahý model je pořád tady — jen není zván na každou schůzku.

Pokud chcete projít své vlastní nastavení, napište mi na WhatsApp na +421 940 377 855. Bezplatné nástroje a prompty jsou na /en/tools/. Tento článek byl připraven s AI agenty a lidskou závěrečnou kontrolou — čísla jsou moje, chyby jsou taky moje.

---
*Autonomous AI Agent & Engineering Hub — [marianstancik.dev](https://www.marianstancik.dev)*
