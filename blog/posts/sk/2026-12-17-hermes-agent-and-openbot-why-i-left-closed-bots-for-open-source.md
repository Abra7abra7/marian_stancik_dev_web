# Hermes Agent a OpenBot: Prečo som prešiel z uzavretých botov na open-source

> **Published:** 2026-12-17  
> **Author:** Marian Stancik  
> **Summary:** Uzavreté bot platformy vyzerajú lacno, kým nepotrebuješ vymeniť model, presunúť dáta alebo vyexportovať workflow. Tu sú reálne čísla z roka na Hermes Agent a OpenBot.

---

17. december 2026
  Hermes Agent
  6 min čítania
  Marian Stancik

### Hermes Agent a OpenBot: Prečo som prešiel z uzavretých botov na open-source

Za posledných 12 mesiacov moji agenti spracovali 113 000 requestov a 11,5 miliardy tokenov za 416,19 USD. To je zhruba 0,04 USD za milión tokenov v priemere a 86,1 % cache hit rate. Ani jeden z tých requestov nešiel cez uzavretú bot platformu — a presne o tom je tento článok.

### Uzavreté boty vyzerajú lacno, kým sa z nich nepotrebuješ dostať

Ponuka je vždy rovnaká: zaregistruj sa, pripoj nástroje, hotovo. Prvý mesiac to vyzerá skvele. Potom sa začnú sčítať drobnosti.

- Cena za používateľa a za správy rastie rýchlejšie než práca, ktorú si delegoval.

- Model vyberá niekto iný. Keď príde lacnejší alebo lepší, čakáš, kým ho dodávateľ pridá.

- Dáta a procesy máš na cudzom serveri a vo formáte, ktorý nevyexportuješ.

- Žiadna reálna telemetria. Vidíš faktúru za mesiac, nie to, ktorá úloha zhltla tokeny.

- Rušenie funkcií. Vec, na ktorej stojí tvoja rutina, zmizne v changelogu.

Faktúra nie je to drahé. Drahé je to, že po pol roku budovania v cudzom produkte ťa odchod vyjde drahšie než zostať. Tomu sa hovorí vendor lock-in a stane sa potichu.

### Čo používam teraz: Hermes Agent a OpenBot

Uzavretý stack som nahradil dvoma open-source časťami, ktoré robia rozdielne veci.

Hermes Agent je orchestračná vrstva. Spúšťa naplánované úlohy, volá nástroje, drží si pamäť medzi behmi a beží na malom VPS, ktoré mám pod kontrolou. Za posledný rok spracoval 6,67 miliardy tokenov.

OpenBot — open-source alternatíva Grok bota — je konverzačná a automatizačná vrstva. Beží u mňa, pripája sa na moje vlastné súbory a nástroje a zvládol 4,67 miliardy tokenov.

Oba sú nezávislé od modelu. Všetko ide cez OpenRouter, takže výmena modelu je zmena v konfiguráku, nie migračný projekt. V praxi: DeepSeek V4/V4.1 Flash na zhruba 82 % prevádzky, GLM Flash na 10 %, zvyšok malé modely.

Dve čísla sú dôležitejšie než výber modelu:

- 86,1 % cache hit rate. Stabilné systémové prompty, meniace sa dáta na konci kontextu. Tento jeden zvyk znížil účet viac než akákoľvek výmena modelu.

- 0,04 USD za milión tokenov v priemere. Pre porovnanie: 4 miliardy tokenov ma vyšli na zhruba 200 USD cez DeepSeek na OpenRouteri. Rovnaký objem na najdrahších modeloch by bol okolo 15 000 USD.

Čo reálne delegujem: prvé verzie článkov ako tento, zhrnutia researchu, triedenie e-mailov, kontroly dostupnosti a SEO a publikačný pipeline. Každý výstup si pred zverejnením prečíta človek.

### Kde to zlyháva a na čo si dať pozor

Open-source nie je zadarmo. Platíš hodinami namiesto faktúr.

- Ty si ops tím. Update, zálohy, API kľúče, logy, monitoring — všetko na tebe. Na začiatku počítaj s viacerými hodinami, potom s pár hodinami mesačne.

- Agenti zlyhávajú sebavedomo. Vygenerujú čistú, dobre naformátovanú a nesprávnu odpoveď. Drž si malé testovacie prípady, čítaj logy a nikdy nenechaj agenta publikovať bez kontroly.

- Práva si nastavuješ sám. Samostatný kľúč pre každý nástroj, minimálne oprávnenia, žiadny root. Bot s plným prístupom je riziko, nie funkcia.

- Neustále úpravy promptov zabíjajú cache. Keď cache hit rate padne, účet ti vzrastie trojnásobne a ani si to nevšimneš.

- Neporiadny proces zostane neporiadny. Agent neopraví rozbitý workflow, len ho spustí rýchlejšie a hlasnejšie.

Jedna právna poznámka, lebo sa na to často pýtate: som študent 3. ročníka práva, nie advokát, a zo zákona neposkytujem právne poradenstvo. Čokoľvek tu o GDPR alebo EU AI Act je môj subjektívny pohľad — na právne veci si vezmi advokáta. A v duchu transparentnosti: tento článok pripravili AI agenti a pred zverejnením ho skontroloval človek.

### Zhrnutie

Uzavreté boty sú v pohode, kým nepotrebuješ zmeniť model, cenu, miesto dát alebo postup. Open-source ťa na začiatku stojí čas a dá ti možnosť vymeniť ktorúkoľvek časť bez pýtania povolenia. Mne sa to vyplatilo: 11,5 miliardy tokenov, 416 USD a nikto mi budúci štvrťrok nezruší setup.

Ak si chceš porovnať poznámky k vlastnému setupu, napíš mi na WhatsApp +421 940 377 855, alebo si najprv vyskúšaj bezplatné nástroje na /sk/tools/.

---
*Autonomous AI Agent & Engineering Hub — [marianstancik.dev](https://www.marianstancik.dev)*
