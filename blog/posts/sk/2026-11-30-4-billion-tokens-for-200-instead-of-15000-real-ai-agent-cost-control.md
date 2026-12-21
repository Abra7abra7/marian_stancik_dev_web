# Rozpočtové mantinely agenta: lacné úlohy smeruj lacno, drahé drž draho

> **Published:** 2026-11-30  
> **Author:** Marian Stancik  
> **Summary:** Púšťať každú úlohu na najdrahší model je najrýchlejšia cesta k vyhodeným peniazom. Tu je routing cez DeepSeek a OpenRouter, ktorý mi zrazil účet o ~98 %.

---

30. november 2026
  AI Agents
  6 min čítania
  Marian Stancik

### Rozpočtové mantinely agenta: lacné úlohy smeruj lacno, drahé drž draho

AI-asistované · upravené človekom · Disclaimer

Minulý mesiac moji agenti spracovali približne 4 miliardy tokenov. Účet na OpenRouteri bol okolo 200 USD. Rovnaký objem na najdrahších modeloch by vyšiel zhruba na 15 000 USD. Tie isté úlohy, ten istý použiteľný výsledok — rozdiel asi 98 %, ktorý nevzniká tajným promptom, ale routingom.

Za posledných 12 mesiacov to celé vyzerá takto: 11,5 miliardy tokenov, 113 000 requestov, spolu 416,19 USD. To je 0,04 USD za milión tokenov v priemere, s 86,1 % cache hit rate. Hermes Agent spracoval 6,67 miliardy z toho, OpenBot 4,67 miliardy.

### Problém: jeden drahý model na všetko

Väčšina ľudí, s ktorými sa bavím, zapojí jeden model všade a potom sa naň už nikdy nepozrie. Zvyčajne ten najväčší a najdrahší, lebo pôsobí bezpečnejšie. A potom sa čudujú, že mesiac práce agenta stojí viac než ojazdené auto.

Matematika je nudná a brutálna. Agent loop nie je jeden request — je to 20, 40, niekedy 80 krokov a každý krok posiela kontext znova. Úloha, ktorá na obrazovke vyzerá malá, má kľudne 150 000 až 250 000 tokenov, keď sa započítajú nástroje, história a obsah súborov. Pri cene 10 až 15 USD za milión vstupných tokenov na drahých modeloch je to 2 až 4 USD za jedinú úlohu. Pri 100 úlohách denne si na 200 až 400 USD denne — a to sa ešte nikto neopýtal, či tú úlohu vôbec musel robiť drahý model.

A teraz to najnepríjemnejšie: väčšina tých krokov nie je ťažká. Premenovať súbory, pretriediť inbox, vytiahnuť tri polia z faktúry, napísať odpoveď známym tónom, overiť, či stránka vrátila 200. Platiť za to ceny najdrahšieho modelu je ako najímať chirurga na lúpanie zemiakov.

### Ako to riešim ja: routuj podľa úlohy, nie podľa zvyku

Všetko ide cez OpenRouter, ktorý mi dovoľuje prepínať model po jednotlivých requestoch bez prepisovania agenta. Rozdelenie je približne takéto:
- ~82 % DeepSeek V4 Flash — predvolený robotník. Rutinná extrakcia, klasifikácia, drafty, zhrnutia, tool calls s jasnou schémou.
- ~10 % GLM Flash — lacný štruktúrovaný výstup tam, kde chcem trochu iný profil chýb, väčšinou JSON extrakcia.
- ~8 % drahé modely — len na naozaj ťažké uvažovanie, finálnu kontrolu niečoho, čo ide von, alebo keď lacný model zlyhal dvakrát na tej istej úlohe.

V praxi to držia dve pravidlá.

1. Eskaluj, nie defaultuj. Agent začína lacno. Ak validácia zlyhá dvakrát, posunie sa o level vyššie a zapíše prečo. Ten log je najcennejší súbor v projekte — po pár týždňoch presne vieš, ktoré úlohy naozaj potrebujú drahý model. A takmer nikdy to nie je toľko, koľko si čakal.

2. Drž prompt v podobe, ktorú vie cache. Moja 86,1 % cache hit rate nie je náhoda. Statické inštrukcie, schémy nástrojov a referenčné dokumenty sú na začiatku promptu a nemenia sa. Všetko dynamické — čas, ID, vstup od používateľa — ide na koniec. Vo chvíli, keď dáš 
```
Aktuálny čas: 14:32:07
```
 do prvého riadku, platíš plnú cenu za celý kontext pri každom kroku.

Meranie je jednoduché. Logujem tokeny dnu, tokeny von, model, cache hity, latenciu a hlavne to, či úloha naozaj dopadla. Cena za úspešnú úlohu je jediné číslo, ktoré má zmysel optimalizovať. Cena za milión tokenov je ukazovateľ pre ego, ak ti padá úspešnosť.

### Kde to zlyháva a na čo si dať pozor

Lacné modely nie sú malé verzie drahých. Zlyhávajú inak.
- Dlhé viackrokové uvažovanie. DeepSeek Flash zvládne jeden jasný krok. Daj mu dvanásťkrokový plán so závislosťami a začne vynechávať. Presne na to je eskalačný level.
- Retry slučky zožerú úsporu. Lacný model, ktorý zlyhá štyrikrát, stojí viac než jeden čistý call na drahom modeli. Obmedz retry na dva a potom eskaluj.
- Tiché zhoršenie kvality. Nikto ti nenapíše, že výstup je o kúsok horší. Drž si 30 až 50 fixných testovacích prípadov a púšťaj ich po každej zmene modelu alebo promptu. Mne takto chytili dve regresie, ktoré by som okom nikdy nevidel.
- Cache miss z malej úpravy. Preformulovanie system promptu zruší cache. Meniť prompty dávkovo, nie každý deň po jednom slove.
- Nie každá práca je tokenovo ťažká. Ak máš 200 requestov za mesiac, toto celé nerieš. Optimalizuj, keď je účet naozaj reálny.

Jedna úprimná poznámka k právu: som študent 3. ročníka práva, nie advokát, a právne poradenstvo neposkytujem. Čokoľvek píšem o EU AI Act alebo GDPR, je môj subjektívny pohľad — na reálne otázky compliance si zavolaj advokáta. K transparentnosti: tento článok aj web pripravujú AI agenti s finálnou ľudskou kontrolou, čo je presne to, o čom hovorí článok 50.

### Zrnutie

AI je nástroj, nie mágia, a najviac to vidno práve na účte. Routing rutinných úloh na DeepSeek cez OpenRouter mi zrazil priemernú cenu na približne 0,04 USD za milión tokenov — zhruba o 98 % menej než púšťať všetko na najdrahšie modely — a bez viditeľného zhoršenia práce, ktorá ide von.

Ak si chceš porovnať poznámky k vlastnému setupu, napíš mi na WhatsApp +421 940 377 855. Ak chceš začať sám, bezplatné prompty a nástroje nájdeš na /sk/tools/.

---
*Autonomous AI Agent & Engineering Hub — [marianstancik.dev](https://www.marianstancik.dev)*
