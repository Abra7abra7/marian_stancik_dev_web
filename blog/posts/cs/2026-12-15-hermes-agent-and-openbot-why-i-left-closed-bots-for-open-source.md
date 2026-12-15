# Hermes Agent a OpenBot: Proč jsem opustil uzavřené boty kvůli open source

> **Published:** 2026-12-15  
> **Author:** Marian Stancik  
> **Summary:** Uzavřené agentní platformy vypadají pohodlně, dokud se nepokusíte dostat svá data ven. Zde je důvod, proč jsem přešel na Hermes Agent a OpenBot — a co to skutečně stojí.

---

15. prosince 2026
  Hermes Agent
  6 min čtení
  Marian Stancik

### Hermes Agent a OpenBot: Proč jsem opustil uzavřené boty kvůli open source

### Problém: pohodlí, které vás tiše uzamkne

Většina lidí si vybírá platformu pro agenty stejně jako tarif mobilního operátora — podle toho, co se nejsnáze registruje. Uzavřený bot vám dá hezké UI, pár integrací a bezplatnou úroveň. O šest měsíců později přes něj běží vaše workflow, tým je na něj vyškolený a nemáte čistý způsob, jak cokoli exportovat.

To je past. Uzavřené platformy pro agenty — Grok bot, většina SaaS produktů pro AI zaměstnance a každý nástroj pro tvorbu agentů, který chce vaši kreditní kartu, než vám ukáže ceník — mají stejný tvar:

- Vaše prompty, paměť a logika workflow žijí na jejich serverech, v jejich formátu.

- Ceny se mění bez varování a vy nevidíte, co náklady pohání.

- Volba modelu je pevně daná — dostanete to, co vyjednali oni, ne to, co je nejlevnější nebo nejlepší pro váš úkol.

- Když se změní API nebo se firma přeorientuje, vaše automatizace se rozbijí a vy je nemůžete opravit.

Nejsem proti placení za software. Jsem proti tomu platit za výsadu toho, že nemůžete odejít.

### Jak to teď provozuji: Hermes Agent + OpenBot

Svoji rutinní práci jsem přesunul na dva open-source frameworky pro agenty: Hermes Agent pro orchestraci a dlouho běžící úlohy a OpenBot jako open-source alternativu k produktu Grok bot — stejná myšlenka chatování s agentem, který skutečně dokáže věci dělat, ale hostujete ho sami a stav vlastníte vy.

Stack je záměrně nudný:

- Hermes Agent — zajišťuje naplánované úlohy, vícekrokové workflow a propojení mezi nástroji. Běží na malém VPS.

- OpenBot — konverzační front end. Čte soubory, volá nástroje, zapisuje výsledky zpět.

- DeepSeek V4 Flash via OpenRouter — výchozí model. Levný, dostatečně rychlý, dobrý ve volání nástrojů.

- GLM Flash — záložní model pro úlohy, na kterých DeepSeek selhává.

Čísla z mého vlastního přehledu OpenRouter za posledních 12 měsíců: 11.5 miliardy tokenů při 113K požadavcích za celkem $416.19. To je 0.04 USD za milion smíšených tokenů s 86% mírou zásahů cache. Hermes Agent z toho spotřeboval 6.67B, OpenBot 4.67B.

Pro srovnání: stejný objem na nejdražších špičkových modelech by stál přibližně $15,000. Není to překlep. Rozdíl mezi $416 a $15,000 není v kvalitě — je v tom, že vyberete správný model pro danou úlohu a agresivně využíváte cache.

Druhá věc, kterou vám open source kupuje, je možnost vidět, co se děje. Když workflow ve 3 ráno selže, čtu logy. Když model zdraží, vyměním ho na jednom řádku konfigurace. Když chci vyzkoušet nového poskytovatele, neptám se na povolení.

### Kde to selhává a na co si dát pozor

Open-source agenti nejsou zdarma tak, jak lidé doufají. Poctivý seznam:

- Vy jste podpůrný tým. Nikdo vám nebude opravovat rozbité workflow. Pokud neumíte číst stack trace, není to cesta pro vás — nebo si na někoho, kdo to umí, naplánujte rozpočet.

- Nastavení zabere víkend, ne pět minut. První funkční agent je pomalý. Desátý je rychlý.

- Kvalita modelu pořád hraje roli. DeepSeek je skvělý na 80 % úloh a znatelně horší na zbylých 20 %. Na těžké případy si držím dražší model a explicitně na něj směruji.

- Bezpečnost je vaše práce. Agent s přístupem k souborům a API klíčům je skutečná útočná plocha. Princip nejmenších oprávnění, oddělené klíče, žádné produkční přihlašovací údaje na stejném stroji jako chatovací bot.

- AI je nástroj, ne magie. Neopraví rozbitý proces. Pokud je váš workflow nejasný člověku, bude nejasný i agentovi.

Ještě jedna věc: pokud vaše práce zahrnuje osobní údaje nebo spadá pod EU AI Act, sežeňte si skutečného právníka. Jsem student třetího ročníku práv — toto téma mi přijde zajímavé, ale neposkytuji právní poradenství a neměl by ho poskytovat ani blogový příspěvek.

### Závěr

Uzavřené boty fungují, dokud nepřestanou. Open-source agenti stojí na začátku více času a každý další měsíc méně — a zachováte si svá data, svá workflow a schopnost odejít. Pokud si chcete vyměnit poznatky o tom, jak to vypadá ve vašem prostředí, napište mi na WhatsApp na +421 940 377 855, nebo nejdřív vyzkoušejte bezplatné nástroje na /sk/tools/.

Tento článek byl připraven s pomocí AI agentů a před publikováním ho zkontroloval člověk.

---
*Autonomous AI Agent & Engineering Hub — [marianstancik.dev](https://www.marianstancik.dev)*
