# Ako kontrolujem výdavky na tokeny AI agenta (nastavenie model routingu)

> **Published:** 2026-12-04  
> **Author:** Marian Stancik  
> **Summary:** Rutinnú prácu agentov posielam na DeepSeek cez OpenRouter a účet za tokeny klesol o ~98 %. Tu je rozpis, reálne čísla aj to, kde to padá.

---

4. december 2026
  AI Agents
  6 min čítania
  Marian Stancik

### Ako kontrolujem výdavky na tokeny AI agenta (nastavenie model routingu)

AI-asistované · upravené človekom · Disclaimer

Za posledný kvartál prešlo mojimi AI agentmi približne 4 miliardy tokenov a stálo ma to okolo 200 USD. Rovnaká práca na najdrahších frontier modeloch by vyšla na 15 000 USD. Nie je to zľavový kupón. Je to routing, cache a meranie toho, čo ktorá úloha naozaj stojí.

### Problém: platíš frontier ceny za rutinu

Väčšina ľudí napojí najväčší a najdrahší model na všetko. Pôsobí to bezpečne. Za najlepší model predsa nikoho nevyhodia, nie? Potom príde faktúra.

Dôvod je v tom, ako agenti fungujú. Chatbot odpovie na jednu otázku jedným requestom. Agent ale robí slučku: prečíta úlohu, zavolá nástroj, prečíta výsledok, rozhodne o ďalšom kroku a celý narastajúci kontext pošle znova. Jedna „jednoduchá“ úloha môže byť 20 až 60 volaní modelu. Vynásob to pár stovkami úloh denne a počet tokenov prestane byť abstraktný pojem.

Moje reálne dáta z OpenRouteru za 12 mesiacov: 11,5 miliardy tokenov, 113 000 requestov, celkovo 416,19 USD. To je 0,04 USD za 1M zmiešaných tokenov pri 86,1 % cache hit rate. Na prémiových modeloch by rovnaký objem vyšiel na desiatky tisíc dolárov. Rovnaký výsledok, iné potrubie.

### Ako to riešim ja

Prácu robia dva open-source frameworky: Hermes Agent (6,67 mld. tokenov) a OpenBot, open-source alternatíva ku Grok botovi (4,67 mld. tokenov). Oba komunikujú s modelmi cez OpenRouter, takže výmena modelu je zmena v konfiguráku, nie prepisovanie kódu.

- Route podľa úlohy, nie podľa zvyku. DeepSeek V4/V4.1 Flash zvládne asi 82 % mojej prevádzky. GLM Flash berie zhruba 10 %. Zvyšok ide na silnejšie modely tam, kde to má zmysel.

- Úlohy pre lacný model: klasifikácia, extrakcia, zhrnutie, preformátovanie, prvé drafty, tagovanie, triedenie logov.

- Úlohy pre drahý model: viackrokové uvažovanie, finálna kontrola, zložitejší kód, jednoducho všetko, kde chybná odpoveď stojí viac než tokeny.

- Cache naplno. Statické inštrukcie idú prvé, dynamický obsah posledný. Žiadne časové značky na začiatku promptu. Tak sa dostaneš na 86 % cache zásahov namiesto platby v plnej cene pri každej slučke.

- Meraj cenu za dokončenú úlohu. Nie cenu za token. Lacný model, ktorý to skúša štyrikrát, je drahší než dobrý model, ktorý to dá na prvý pokus.

Pred akoukoľvek optimalizáciou si nastav baseline. Loguj tokeny na request, názov modelu, počet opakovaní a či úloha naozaj prešla. Bez toho len hádaš.

Konkrétne: 4 miliardy tokenov na DeepSeeku cez OpenRouter sú asi 200 USD. To isté na najdrahších frontier modeloch je asi 15 000 USD. To je zhruba 98 % ušetrených — peniaze, ktoré idú späť do prevádzky agentov, nie do kvartálu predajcu modelov.

### Kde to zlyháva

Lacné modely nie sú mágia a nie sú zameniteľné. Padajú na dlhom viackrokovom uvažovaní, na nejasnom zadaní a na divných okrajových prípadoch pri volaní nástrojov. Ak pošleš všetko na najlacnejšiu možnosť, dostaneš sebavedomé nesprávne odpovede. A chybná odpoveď, ktorá sa odošle, stojí oveľa viac než ušetrené tokeny.

Pozor na tiché zlyhania. Neúspešný request vidíš na dashboarde. Ale vierohodná a nesprávna extrakcia nie — tá len ticho vojde do tvojich dát. Daj tam lacný overovací krok: druhý prechod, kontrolu schémy, náhodnú ľudskú kontrolu na vzorke.

Pozor aj na cache. Stačí jedna časová značka v system prompte a cache hit rate spadne na nulu. Malá chyba, veľká faktúra.

A jedna hranica: som študent 3. ročníka práva, nie advokát. Ak sa tvoji agenti dotýkajú osobných údajov alebo spadajú pod EU AI Act, všetko, čo tu píšem, je len môj subjektívny pohľad, nie právne poradenstvo. Na právne veci treba advokáta.

### Zrnutie

AI je nástroj, nie zázrak. A je lacný vtedy, keď rutinu posielaš na lacné modely a drahé si necháš na ťažkých 10 %. Meraj cenu za úlohu, cachuj to, čo sa nemení, a skontroluj výstup, kým ho pošleš ďalej.

Ak si chceš porovnať poznámky k vlastnému setupu, napíš mi na WhatsApp +421 940 377 855. Bezplatné nástroje a prompty nájdeš aj na /sk/tools/ — bez registrácie a bez predaja.

Transparentnosť: tento článok aj web pripravujú AI agenti s finálnou ľudskou kontrolou.

---
*Autonomous AI Agent & Engineering Hub — [marianstancik.dev](https://www.marianstancik.dev)*
