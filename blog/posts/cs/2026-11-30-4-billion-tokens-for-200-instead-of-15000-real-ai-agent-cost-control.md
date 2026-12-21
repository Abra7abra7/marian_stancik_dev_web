# Rozpočtové mantinely agenta: levné úkoly směruj levně, drahé drž draho

> **Published:** 2026-11-30  
> **Author:** Marian Stancik  
> **Summary:** Spouštět každý úkol agenta na frontier modelu je způsob, jak se rozpočty vypaří. Zde je nastavení routingu, které snížilo můj účet za tokeny o ~98 % — a jak měřím, zda se to vyplatí.

---

30. listopadu 2026
  AI Agents
  6 min čtení
  Marian Stancik

### Rozpočtové mantinely agenta: levné úkoly směruj levně, drahé drž draho

Vytvořeno s asistencí AI · upraveno člověkem · Disclaimer

Minulý měsíc moji agenti zpracovali přibližně 4 miliardy tokenů. Účet OpenRouter byl zhruba $200. Stejný objem na nejdražších frontier modelech by se vyšplhal někam k $15,000. Stejné úkoly, stejný užitečný výstup — rozdíl přibližně 98 %, který vzniká routingem, ne tajným promptem.

Za posledních 12 měsíců vypadá celkový obrázek takto: 11.5 miliardy tokenů, 113,000 požadavků, celkem $416.19. To vychází na $0.04 za milion tokenů v průměru, s mírou zásahů do cache 86.1%. Hermes Agent zpracoval 6.67 miliardy z těchto tokenů, OpenBot 4.67 miliardy.

### Problém: jeden drahý model na každý úkol

Většina lidí, se kterými mluvím, nastaví jeden model na všechno a už se na to nikdy nepodívají. Obvykle je to ten největší a nejdražší, protože to působí bezpečněji. Pak se diví, proč měsíc práce agenta stojí víc než ojeté auto.

Matematika je nudná a brutální. Smyčka agenta není jeden požadavek — je to 20, 40, někdy 80 kroků a každý krok znovu odesílá kontext. Úkol, který na obrazovce vypadá malý, může snadno mít 150,000 až 250,000 tokenů, jakmile se započítají nástroje, historie a obsah souborů. Při frontier ceně vstupu $10 až $15 za milion tokenů je to $2 až $4 za jediný úkol. Spusťte 100 úkolů denně a jste na $200 až $400 denně, dřív než se vůbec někdo zeptá, zda ten úkol ten model vůbec potřeboval.

A tady je ta část, která bolí: většina těch kroků není těžká. Přejmenovávání souborů, třídění schránky, vytahování tří polí z faktury, sepisování odpovědi ve známém tónu, kontrola, zda stránka vrátila 200. Platit za to frontier ceny je jako najímat chirurga na loupání brambor.

### Jak to dělám: routovat podle úkolu, ne podle zvyku

Vše jde přes OpenRouter, který mi umožňuje přepínat modely pro každý požadavek, aniž bych přepisoval agenta. Rozdělení je přibližně:
- ~82% DeepSeek V4 Flash — výchozí pracovník. Rutinní extrakce, klasifikace, sepisování, shrnování, volání nástrojů s jasnými schématy.
- ~10% GLM Flash — levný strukturovaný výstup, kde chci mírně odlišný profil selhání, většinou extrakce JSON.
- ~8% frontier modely — pouze pro skutečně těžké uvažování, finální kontrolu něčeho, co jde veřejně, nebo když levný model u stejného úkolu dvakrát selhal.

V praxi to funguje díky dvěma pravidlům.

1. Eskalujte, nevolte výchozí. Agent začíná levně. Pokud validace dvakrát selže, eskaluje o jednu úroveň a zaznamená proč. Ten log je nejcennější soubor v projektu — po několika týdnech přesně víte, které úkoly skutečně potřebují drahý model, a téměř nikdy jich není tolik, kolik jste předpokládali.

2. Udržujte prompt v cacheovatelné podobě. Moje míra zásahů do cache 86.1% není štěstí. Statické instrukce, schémata nástrojů a referenční dokumenty sedí nahoře v promptu, beze změny. Cokoli dynamického — časová razítka, ID, vstup uživatele — jde dolů. Ve chvíli, kdy dáte 
```
Current time: 14:32:07
```
 na první řádek, platíte plnou cenu za celý kontext při každém jednotlivém kroku.

Měření je jednoduché. Zaznamenávám tokeny na vstupu, tokeny na výstupu, model, zásahy do cache, latenci a — co je nejdůležitější — zda úkol skutečně uspěl. Cena za úspěšný úkol je jediné číslo, které stojí za optimalizaci. Cena za milion tokenů je marnivá metrika, pokud vám klesá míra úspěšnosti.

### Kde to selhává a na co si dát pozor

Levné modely nejsou malé verze drahých. Selhávají jinak.
- Dlouhé vícestupňové uvažování. DeepSeek Flash je v pořádku u jednoho jasného kroku. Dejte mu dvanáctikrokový plán se závislostmi a začne přeskakovat věci. Na to je tu eskalační úroveň.
- Smyčky opakování požírají úspory. Levný model, který selže čtyřikrát, stojí víc než jedno čisté frontier volání. Omezte opakování na dvě, pak eskalujte.
- Tiché poklesy kvality. Nikdo vám nenapíše, když se výstup mírně zhorší. Udržujte 30 až 50 pevných testovacích případů a spouštějte je po každé změně modelu nebo promptu. Mně odhalily dvě regrese, kterých bych si okem nikdy nevšiml.
- Minutí cache kvůli malým úpravám. Přeformulování systémového promptu zneplatní cache. Dělejte změny promptu dávkově, místo abyste je ladili denně.
- Ne každá zátěž je náročná na tokeny. Pokud spouštíte 200 požadavků měsíčně, nic z toho nehraje roli. Optimalizujte, až když je účet skutečný.

Jedna upřímná poznámka k právní stránce: jsem student třetího ročníku práv, ne právník, a neposkytuji právní poradenství. Cokoli píšu o EU AI Act nebo GDPR, je osobní poznámka — u skutečných otázek compliance se obraťte na advokáta. K transparentnosti: tento článek a web jsou připravovány s AI agenty a závěrečnou lidskou kontrolou, což je přesně to, o čem je článek 50.

### Shrnutí

AI je nástroj, ne magie, a účet je místo, kde se to ukáže. Routing rutinní práce na DeepSeek přes OpenRouter mi snížil průměrnou cenu na přibližně $0.04 za milion tokenů — zhruba 98% pod úrovní provozování všeho na frontier modelech — bez viditelného poklesu v práci, která skutečně vychází.

Pokud si chcete porovnat poznámky ke svému vlastnímu nastavení, napište mi na WhatsApp na +421 940 377 855. K dispozici jsou také bezplatné prompty a nástroje na /en/tools/, pokud raději začnete sami.

---
*Autonomous AI Agent & Engineering Hub — [marianstancik.dev](https://www.marianstancik.dev)*
