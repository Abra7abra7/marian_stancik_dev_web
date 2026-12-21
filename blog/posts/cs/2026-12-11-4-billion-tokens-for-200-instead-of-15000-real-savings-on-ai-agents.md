# Náklady na tokeny AI agenta: 4 mld tokenů za 200 $ místo 15 000 $

> **Published:** 2026-12-11  
> **Author:** Marian Stancik  
> **Summary:** Stejná práce agenta, stejný výstup, o 98 % nižší účet. Zde je, jak funguje směrování rutinních úkolů do DeepSeek přes OpenRouter — a kde to selhává.

---

11. prosince 2026
  AI Agents
  6 min čtení
  Marian Stancik

### Náklady na tokeny AI agenta: 4 mld tokenů za 200 $ místo 15 000 $

Vytvořeno s asistencí AI · upraveno člověkem · Disclaimer

Čtyři miliardy tokenů přes DeepSeek na OpenRouter mě stály přibližně 200 USD. Stejný objem na nejdražších frontier modelech se vyšplhá téměř na 15 000 USD. Stejné úkoly, stejná kvalita výstupu u rutinní většiny práce — jediné, co se změnilo, bylo, kam požadavky směřovaly.

### Proč většina nastavení agentů tiše pálí peníze

Většina lidí zapojí agenta k jednomu velkému modelu a nechá to tak. Působí to bezpečně: nejlepší model, nejlepší odpovědi. Pak přijde faktura a nikdo nedokáže vysvětlit, který workflow sežral rozpočet.

- Všechno jde na nejdražší model. Třídění e-mailů, přepisování titulku, označování tiketů podpory — vše účtováno za frontier ceny.

- Dlouhé prompty se znovu odesílají při každém volání. Celé dokumenty, schémata nástrojů, instrukce. Žádné cachování, žádné ořezávání, žádné opětovné použití.

- Opakované pokusy a smyčky. Levný model, který třikrát selže, může stát víc než jedno dobré volání. Nikdo nepočítá selhání.

- Žádné náklady na úkol. Znáte měsíční součet. Nevíte, že jeden cron job je zodpovědný za 40 % z něj.

- Rada „prostě použij nejlepší model“. Ignoruje, že většina práce agentů je nudné přeskládávání textu, ne hluboké uvažování.

Spočítejte si to při frontier cenách zhruba 3.75 USD za milion blended tokenů: čtyři miliardy tokenů je 15 000 USD. To není problém modelu. To je problém routingu.

### Jak práci routuji

Rozděluji provoz agentů do dvou linek a záměrně je držím oddělené.

- Rutinní linka — DeepSeek V4 Flash přes OpenRouter. Shrnutí, klasifikace, extrakce, psaní návrhů, překlad, třídění logů, první verze kódu, formátování, čištění dat.

- Těžká linka — frontier model, malý objem. Architektonická rozhodnutí, ošklivé ladění, finální znění, které jde na veřejnost, cokoli, kde jemná chyba stojí víc než tokeny.

OpenRouter to dělá praktickým: jeden API klíč, jedna faktura, přepnutí modelu změnou řetězce a fallback, když poskytovatel zaváhá. Nemusím udržovat pět SDK ani pět fakturačních vztahů.

Druhá páka je cachování promptů. Nejprve stabilní prefix — instrukce, schémata nástrojů, referenční materiál — proměnný obsah nakonec. Moje dvanáctiměsíční telemetrie na Hermes Agent a OpenBot: 11.5 miliardy tokenů, 113K požadavků, 416.19 USD celkem, přibližně 0.04 USD za milion blended tokenů, s 86.1% mírou zásahů cache. Přibližně 82 % tohoto provozu běželo na DeepSeek Flash, 10 % na GLM Flash.

Třetí páka je měření, a to je část, kterou lidé přeskakují. U každého workflow zaznamenávám vstupní tokeny, výstupní tokeny, náklady a to, zda úkol skutečně uspěl. Jednou týdně se dívám na náklady na úspěšný úkol, ne na náklady na token. Workflow, které je levné na jedno volání, ale selhává v polovině případů, je tím drahým. Tato jediná metrika změnila víc mého nastavení než jakákoli výměna modelu.

Praktické pořadí operací: nejprve instrumentace, potom cachování, potom routing. Routing bez měření je jen hádání s kroky navíc.

### Kde to selhává a na co si dát pozor

- DeepSeek je slabší u dlouhého vícestupňového uvažování a jemných nuancí. Otestujte ho na svých úkolech, než mu svěříte cokoli, na čem záleží.

- Routovací vrstva je kód. Více kódu znamená více bodů selhání. Potřebujete malou eval sadu, jinak si nevšimnete driftu kvality.

- Levné modely mohou zacyklit. Model, který u těžkého úkolu opakuje pokus pětkrát, může spálit víc než jedno čisté frontier volání. Omezte počet opakování.

- Cachování umírá s dynamickými prompty. Pokud na začátek vložíte časové razítko nebo náhodné ID, získáte nulový počet zásahů cache a úspory se vypaří.

- Poskytovatelé aktualizují modely tiše. Chování se mění. Udržujte několik regresních kontrol a po změnách je znovu spouštějte.

- AI je nástroj, ne magie. Agenti stále selhávají, stále halucinují, stále potřebují člověka, který čte výstup. Levnější tokeny neopraví špatně navržené workflow.

Jedna poznámka k regulaci, protože diskuse o nákladech často sklouznou ke compliance: jakékoli poznámky ke GDPR nebo EU AI Act jsou zde moje subjektivní poznámky studenta třetího ročníku práv. Neposkytuji právní poradenství — pro cokoli závazné se obraťte na právníka. A pro transparentnost: tento článek a web jsou připravovány s AI agenty pod konečnou lidskou redakční kontrolou.

### Závěr

Pravděpodobně nepotřebujete levnější model. Potřebujete přestat posílat rutinní práci na ten nejdražší a vědět, kolik každé workflow stojí na úspěšný výsledek. Udělejte to a 98% snížení nákladů není trik, je to jen účetnictví.

Pokud si chcete vyměnit poznatky o svém vlastním nastavení, napište mi na WhatsApp na +421 940 377 855. Bezplatné nástroje a prompty jsou na /sk/tools/.

---
*Autonomous AI Agent & Engineering Hub — [marianstancik.dev](https://www.marianstancik.dev)*
