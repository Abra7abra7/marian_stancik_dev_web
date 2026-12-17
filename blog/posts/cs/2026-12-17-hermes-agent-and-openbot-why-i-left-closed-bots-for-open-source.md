# Hermes Agent a OpenBot: Proč jsem opustil uzavřené boty kvůli open source

> **Published:** 2026-12-17  
> **Author:** Marian Stancik  
> **Summary:** Uzavřené bot platformy vypadají levně, dokud nemusíte přepínat modely, přesouvat data nebo exportovat workflow. Tady jsou skutečná čísla z ročního používání Hermes Agent a OpenBot.

---

17. prosince 2026
  Hermes Agent
  6 min čtení
  Marian Stancik

### Hermes Agent a OpenBot: Proč jsem opustil uzavřené boty kvůli open source

Za posledních 12 měsíců moji agenti zpracovali 113,000 požadavků a 11.5 miliardy tokenů za $416.19 — zhruba $0.04 za milion tokenů v přepočtu, s 86.1% mírou zásahů do cache. Nic z toho neběželo na platformě s uzavřenými boty. Tady je, co se skutečně změnilo, když jsem přešel na open-source, a kde to stále bolí.

### Boti z uzavřených platforem vypadají levně, dokud se je nepokusíte opustit

Nabídka je vždy stejná: zaregistrujte se, připojte své nástroje, hotovo. První měsíc působí skvěle. Pak se začnou sčítat malé věci.

- Ceny za uživatele a za zprávu, které rostou rychleji než práce, kterou delegujete.

- Model se vybírá za vás. Když se objeví levnější nebo lepší model, čekáte, až ho dodavatel zavede.

- Vaše data a pracovní postupy žijí na cizím serveru ve formátu, který nemůžete exportovat.

- Žádná skutečná telemetrie. Vidíte měsíční fakturu, ne to, která úloha spotřebovala tokeny.

- Ukončení podpory. Funkce, na které jste postavili svou rutinu, zmizí v changelogu.

Faktura není ta drahá část. Drahé je, že po šesti měsících budování uvnitř cizího produktu stojí odchod víc než zůstat. Tomu se říká vendor lock-in a děje se to tiše.

### Co teď provozuji: Hermes Agent a OpenBot

Uzavřený stack jsem nahradil dvěma open-source komponentami, které dělají různé věci.

Hermes Agent je orchestrační vrstva. Spouští naplánované úlohy, volá nástroje, uchovává paměť mezi běhy a běží na malém VPS, které ovládám. Za poslední rok zpracoval 6.67 miliardy tokenů.

OpenBot — open-source alternativa k botu Grok — je konverzační a automatizační rozhraní. Je self-hosted, připojuje se k mým vlastním souborům a nástrojům a zpracoval 4.67 miliardy tokenů.

Oba jsou nezávislé na modelu. Vše jde přes OpenRouter, takže přepnutí modelu je změna konfigurace, ne migrační projekt. V praxi: DeepSeek V4/V4.1 Flash pro zhruba 82% provozu, GLM Flash pro zhruba 10% a malé modely pro zbytek.

Dvě čísla jsou důležitější než volba modelu:

- 86.1% míra zásahů do cache. Stabilní systémové prompty, měnící se data posílaná na konec kontextu. Ten jediný zvyk snížil účet víc než jakákoli výměna modelu.

- $0.04 za milion tokenů v přepočtu. Pro srovnání: 4 miliardy tokenů mě stály zhruba $200 na DeepSeek přes OpenRouter. Stejný objem na nejdražších modelech by byl kolem $15,000.

Co se skutečně deleguje: první návrhy článků, jako je tento, shrnutí výzkumu, třídění doručené pošty, kontroly dostupnosti a SEO a publikační pipeline. Každý výstup si před zveřejněním stále přečte člověk.

### Kde to selhává a na co si dát pozor

Open-source není zdarma. Platíte hodinami místo fakturami.

- Vy jste provozní tým. Aktualizace, zálohy, API klíče, logy, monitoring — vše na vás. Počítejte s několika hodinami měsíčně, na začátku více.

- Agenti selhávají s jistotou. Vytvoří čistou, dobře naformátovanou a špatnou odpověď. Uchovávejte malé testovací případy, čtěte logy a nikdy nenechte agenta publikovat bez kontroly.

- Oprávnění jsou na vás. Samostatné klíče pro každý nástroj, minimální oprávnění, žádný root. Bot s plným přístupem je riziko, ne funkce.

- Neustálé úpravy promptů zabíjejí cache. Pokud míra zásahů do cache klesne, váš účet se ztrojnásobí, než si toho všimnete.

- Nepořádný proces zůstane nepořádný. Agent neopraví rozbitý pracovní postup, jen ho spustí rychleji a hlasitěji.

Jedna právní poznámka, protože se to objevuje: jsem studentem třetího ročníku práv, ne právník, a ze zákona neposkytuji právní poradenství. Cokoli zde o GDPR nebo EU AI Act je osobní poznámka — u skutečných právních otázek si najměte advokáta. A v duchu transparentnosti: tento článek byl navržen s AI agenty a před zveřejněním ho zkontroloval člověk.

### Závěr

Boti z uzavřených platforem jsou v pořádku, dokud nepotřebujete něco změnit — model, cenu, umístění dat, pracovní postup. Open-source vás na začátku stojí čas a dává vám možnost vyměnit kteroukoli část bez žádosti o svolení. Pro mě se ten obchod vyplatil: 11.5 miliardy tokenů, $416 a nikdo mi příští čtvrtletí nemůže ukončit podporu mého nastavení.

Pokud si chcete vyměnit poznatky o svém vlastním nastavení, napište mi na WhatsApp na +421 940 377 855, nebo nejprve vyzkoušejte bezplatné nástroje na /sk/tools/.

---
*Autonomous AI Agent & Engineering Hub — [marianstancik.dev](https://www.marianstancik.dev)*
