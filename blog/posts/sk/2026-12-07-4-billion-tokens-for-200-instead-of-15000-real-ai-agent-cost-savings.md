# Rutinnú prácu agenta smerujem na DeepSeek: 98 % úspora

> **Published:** 2026-12-07  
> **Author:** Marian Stancik  
> **Summary:** Rutinu posielam na DeepSeek cez OpenRouter a faktúra je o ~98% nižšia. Tu je rozpis, reálne čísla a kde to zlyháva.

---

7. december 2026
  AI Agents
  6 min čítania
  Marian Stancik

### Rutinnú prácu agenta smerujem na DeepSeek: 98 % úspora

AI-asistované · upravené človekom · Disclaimer

Štyri miliardy tokenov ma na DeepSeeku cez OpenRouter stáli približne 200 USD. Na najdrahších frontier modeloch by tých istých štyri miliardy tokenov vyšli okolo 15 000 USD. Rovnaké úlohy, rovnaký výsledok pri rutine — zhruba 98% rozdiel na faktúre.

Nie je to trik. Je to routing, cache a meranie. Tu je rozpis.

### Kde peniaze naozaj miznú

Väčšina ľudí, s ktorými sa rozprávam, robí to isté. Vyberú si najinteligentnejší model, aký nájdu, zapoja ho do každého kroku agenta a na faktúru sa pozrú, až keď to bolí. Chat okno je jeden request. Agent je slučka: naplánuje, zavolá nástroj, prečíta výsledok, skúsi znova, zhrnie, zavolá ďalší nástroj. Jedna „malá“ úloha je bežne 15–40 volaní modelu.

Potom prichádzajú tiché násobiče:
- Opakovania. Neúspešné volanie nástroja sa zopakuje s celým kontextom. Za tú istú chybu platíš dvakrát.
- Nafúknutý kontext. Dlhé system prompty, celá história konverzácie a prilepené dokumenty sa posielajú pri každom volaní.
- Žiadna cache. Ak sa prompt mení na začiatku (časová značka, meno používateľa), poskytovateľ nemá čo znovu použiť a platíš plnú cenu.
- Žiadne účtovníctvo po úlohách. Väčšina setupov vie povedať mesačný súčet. Takmer žiadny nevie povedať, koľko stojí jedna dokončená úloha.

Práve to je ten skutočný problém. Ak nevieš cenu za dokončenú úlohu, nemôžeš sa rozhodovať — môžeš len reagovať na faktúru.

### Ako to riešim ja

Mám dva open-source agent frameworky, Hermes Agent a OpenBot, oba napojené na OpenRouter. OpenRouter je dôležitý preto, že mi dovoľuje prepínať model pri každom requeste bez prepisovania kódu.

Routing je zámerne nudný:
- Rutina (asi 80–85% volaní): klasifikácia, extrakcia, formátovanie, krátke zhrnutia, preklady, jednoduché tool-call slučky. Ide to na DeepSeek V4 Flash. Je rýchly, lacný a dosť dobrý.
- Ťažšia práca (asi 10%): dlhšie uvažovanie, plánovanie, kód, ktorý musí naozaj bežať. GLM Flash alebo stredný model.
- Frontier modely (pár percent): len na naozaj ťažké prípady a na záverečnú kontrolu tam, kde by chyba bola drahá.

Potom cache. System prompty držím stabilné, statický kontext dávam dopredu a dynamické dáta na koniec, časovým značkám na začiatku promptu sa vyhýbam. To je celý trik za 86,1% cache hit rate.

A meranie. Každý request sa loguje s modelom, vstupnými a výstupnými tokenmi, cached tokenmi, cenou a ID úlohy. Na konci mesiaca sa nepozerám najprv na celkovú útratu — pozerám na cenu za dokončenú úlohu a na to, koľko úloh potrebovalo opakovanie.

Reálne čísla za posledných dvanásť mesiacov: 11,5 miliardy tokenov cez 113 000 requestov za 416,19 USD. To je približne 0,04 USD za milión zmiešaných tokenov pri 86,1% cache hit rate. DeepSeek V4/V4.1 Flash zvládol zhruba 82%, GLM Flash asi 10%. Hermes Agent mal 6,67 miliardy tokenov, OpenBot 4,67 miliardy.

### Kde to zlyháva

Lacné modely tiež nie sú mágia. Zlyhávajú na dlhom viackrokovom uvažovaní, na jemnom dodržaní inštrukcií a na okrajových prípadoch v kóde. Ak pošleš na najlacnejší model úplne všetko, ušetrené peniaze minieš na debugovanie.

Routing pridáva aj zložitosť. Potrebuješ fallbacky, opakovania s odstupom a spôsob, ako zistiť, že lacný model vyrobil hlúposť. Bez toho môže „lacný“ pipeline, ktorý potrebuje tri pokusy, stáť viac než jedno čisté volanie drahého modelu.

Cache je krehká. Jedna časová značka na zlom mieste a hit rate sa zrúti. Sám som to už viackrát pokazil.

A úprimný limit: optimalizovať cenu má zmysel až vtedy, keď vieš, čo dokončená úloha prináša. Ušetriť 98% na úlohe, ktorá nič neprinesie, je stále 100% strata.

Ešte poznámka k regulácii, keďže tu ide o logovanie a dáta: všetko, čo píšem o GDPR alebo EU AI Act, je subjektívna poznámka študenta 3. ročníka práva, nie právne poradenstvo. Na záväzné veci treba advokáta.

### Krátky záver

Štyri miliardy tokenov za 200 USD namiesto 15 000 USD nie je o hľadaní tajného modelu. Je to o tom posielať rutinu na lacný model, držať prompty cacheovateľné a vedieť cenu za dokončenú úlohu. Drahý model je stále k dispozícii — len nechodí na každú poradu.

Ak si chceš prebrať svoj setup, napíš mi na WhatsApp +421 940 377 855. Bezplatné nástroje a prompty nájdeš na /sk/tools/. Článok pripravili AI agenti s finálnou ľudskou kontrolou — čísla sú moje, chyby tiež.

---
*Autonomous AI Agent & Engineering Hub — [marianstancik.dev](https://www.marianstancik.dev)*
