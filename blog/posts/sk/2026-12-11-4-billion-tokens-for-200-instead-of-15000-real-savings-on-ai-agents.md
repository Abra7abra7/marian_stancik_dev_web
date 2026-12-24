# Náklady na tokeny AI agenta: 4 mld tokenov za 200 USD namiesto 15 000

> **Published:** 2026-12-11  
> **Author:** Marian Stancik  
> **Summary:** Rovnaká práca agenta, rovnaký výstup, o 98 % nižšia faktúra. Takto routujem rutinu na DeepSeek cez OpenRouter — aj s tým, kde to zlyháva.

---

11. december 2026
  AI Agents
  6 min čítania
  Marian Stancik

### Náklady na tokeny AI agenta: 4 mld tokenov za 200 USD namiesto 15 000

AI-asistované · upravené človekom · Disclaimer

Štyri miliardy tokenov cez DeepSeek na OpenRouteri ma stáli približne 200 USD. Rovnaký objem na najdrahších frontier modeloch sa vyšplhá k 15 000 USD. Rovnaké úlohy, rovnaká kvalita výstupu pri väčšine rutiny — zmenilo sa len to, kam tie requesty išli.

### Prečo väčšina agentov potichu páli peniaze

Väčšina ľudí pripojí agenta na jeden veľký model a nechá to tak. Pôsobí to bezpečne: najlepší model, najlepšie odpovede. Potom príde faktúra a nikto nevie vysvetliť, ktorý workflow zjedol rozpočet.

- Všetko ide na najdrahší model. Triedenie mailov, prepis titulku, označenie support ticketu — všetko za frontier ceny.

- Dlhé prompty sa posielajú pri každom volaní. Celé dokumenty, schémy nástrojov, inštrukcie. Žiadna cache, žiadne orezávanie.

- Retry a slučky. Lacný model, ktorý zlyhá trikrát, môže stáť viac než jedno dobré volanie. Nikto tie zlyhania nepočíta.

- Žiadna cena za úlohu. Poznáš mesačný súčet. Nevidíš, že jeden cron job robí 40 % z neho.

- Rada „použi najlepší model“. Ignoruje, že väčšina práce agenta je obyčajné prehadzovanie textu, nie hlboké uvažovanie.

Spočítaj si frontier cenu okolo 3,75 USD za milión zmiešaných tokenov: štyri miliardy tokenov je 15 000 USD. To nie je problém modelu. To je problém routovania.

### Ako to riešim ja

Rozdelil som prevádzku agentov na dve koľaje a držím ich oddelene.

- Rutinná koľaj — DeepSeek V4 Flash cez OpenRouter. Zhrnutia, klasifikácia, extrakcia, drafty, preklady, triedenie logov, prvý prechod kódom, formátovanie, čistenie dát.

- Ťažká koľaj — frontier model, malý objem. Architektonické rozhodnutia, nepríjemný debugging, finálne texty, ktoré idú von, a všetko, kde jemná chyba stojí viac než tokeny.

OpenRouter to robí použiteľným: jeden API kľúč, jedna faktúra, prepnutie modelu zmenou stringu a fallback, keď provider vypadne. Nemusím udržiavať päť SDK a päť billingových vzťahov.

Druhá páka je prompt caching. Stabilný prefix na začiatok — inštrukcie, schémy nástrojov, referenčné materiály — premenlivý obsah na koniec. Moja 12-mesačná telemetria na Hermes Agent a OpenBot: 11,5 miliardy tokenov, 113K requestov, 416,19 USD celkovo, približne 0,04 USD za milión zmiešaných tokenov a 86,1 % cache hit rate. Zhruba 82 % prevádzky išlo na DeepSeek Flash, 10 % na GLM Flash.

Tretia páka je meranie a práve to ľudia vynechávajú. Pri každom workflow si logujem tokeny dnu, tokeny von, cenu a to, či úloha naozaj skončila úspechom. Raz týždenne sa pozerám na cenu za úspešnú úlohu, nie na cenu za token. Workflow, ktorý je lacný na volanie, ale zlyhá v polovici prípadov, je ten drahý. Toto jedno číslo mi zmenilo setup viac než akékoľvek prepnutie modelu.

Poradie krokov: najprv meranie, potom cache, až potom routovanie. Routovanie bez merania je len hádanie s krokmi navyše.

### Kde to zlyháva a na čo si dať pozor

- DeepSeek je slabší pri dlhom viackrokovom uvažovaní a jemných nuansách. Otestuj si to na vlastných úlohách, kým mu dáš niečo dôležité.

- Routovacia vrstva je kód. Viac kódu znamená viac miest, kde sa to pokazí. Bez malej sady testov si kvalitatívny drift ani nevšimneš.

- Lacné modely vedia zacykliť. Model, ktorý na ťažkej úlohe skúsi päť retry, spáli viac než jedno čisté frontier volanie. Obmedz počet pokusov.

- Cache umiera s dynamickými promptmi. Ak na začiatok vložíš čas alebo náhodné ID, máš nulový cache hit a úspora sa vyparí.

- Provideri menia modely potichu. Správanie sa posunie. Nechaj si pár regresných testov a púšťaj ich po každej zmene.

- AI je nástroj, nie mágia. Agenti stále zlyhávajú, stále si vymýšľajú a stále potrebujú človeka, ktorý číta výstup. Lacnejšie tokeny nespravia zlý workflow dobrým.

Ešte poznámka k regulácii, keďže debata o nákladoch často skĺzne k compliance: akékoľvek poznámky ku GDPR alebo EU AI Act sú tu moje subjektívne postrehy študenta 3. ročníka práva. Právne poradenstvo neposkytujem — na záväzné veci treba advokáta. A pre transparentnosť: tento článok aj web pripravujú AI agenti s finálnou ľudskou kontrolou.

### Zhrnutie

Pravdepodobne nepotrebuješ lacnejší model. Potrebuješ prestať posielať rutinu na ten najdrahší a vedieť, koľko stojí každý workflow na jednu úspešnú úlohu. Keď to máš, 98 % úspora nie je trik, je to len poriadok v účtovníctve.

Ak si chceš porovnať vlastný setup, napíš mi na WhatsApp +421 940 377 855. Bezplatné nástroje a prompty nájdeš na /sk/tools/.

---
*Autonomous AI Agent & Engineering Hub — [marianstancik.dev](https://www.marianstancik.dev)*
