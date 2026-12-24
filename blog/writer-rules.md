# Pravidlá a logika písania článkov (marianstancik.dev)

Tento súbor priamo riadi, **ako** automatický generátor (`scripts/generate_blog_draft.py`) píše každý nový článok.  
Môžeš ho kedykoľvek upraviť priamo na GitHube — ďalší vygenerovaný článok sa bude hneď riadiť novými pravidlami.

---

## 1. Tón a jazyk
- **Slovenčina:** Prirodzené **tykanie**, krátke vety, bežný ľudský jazyk. Píš tak, aby článku rozumel aj netechnický človek alebo zaneprázdnený podnikateľ.
- **Angličtina:** Priama, jednoduchá, vecná angličtina bez korporátnych fráz.
- **Zakázaný žargón a AI klišé:** Nepoužívaj slová ako *„revolučný“*, *„disruptívny“*, *„synergia“*, *„suverénna infraštruktúra“*, *„v dnešnom dynamickom svete“*, *„v neposlednom rade“*.

## 2. Štruktúra každého článku (600 – 900 slov)
1. **Priamy úvod (2–3 vety):** Hneď na začiatku povedz pointu alebo konkrétne číslo (bez zbytočnej omáčky).
2. **Problém z praxe (`<h2>`):** Čo väčšina ľudí alebo firiem robí zle a prečo na tom strácajú čas alebo peniaze.
3. **Ako to riešim ja (`<h2>`):** Konkrétny postup, open-source nástroje (**Hermes Agent**, **OpenBot** ako open-source alternatíva Grok bota, **DeepSeek cez OpenRouter**), reálne čísla.
4. **Kde to zlyháva / Na čo si dať pozor (`<h2>`):** Úprimné limity a chyby. AI je len nástroj, nie zázrak.
5. **Krátky záver + jemná výzva (`<h2>`):** 2–3 vety zhrnutia a prirodzená zmienka, že ak si chce čitateľ niečo prebrať, môže napísať na WhatsApp (`+421 940 377 855`) alebo vyskúšať bezplatné nástroje na `/sk/tools/`.

## 3. Povinné fakty a hranice (nikdy neporušovať)
- **Kritický pohľad na AI:** AI je nástroj, nie mágia. Reálna 12-mesačná telemetria cez OpenRouter: **11,5 miliardy tokenov** v **113 tis. požiadavkách** za celkovo **$416,19** (**$0,04 / 1M tokenov**, **86,1 % cache hit rate**) na DeepSeek V4/V4.1 Flash (~82 %) a GLM Flash (~10 %).
- **Právna hranica:** Marián je **študent 3. ročníka práva** a **zo zákona neposkytuje právne poradenstvo**. Ak článok spomína GDPR alebo EU AI Act, vždy jasne uveď, že ide len o subjektívne poznámky a na právne veci treba advokáta.
- **Žiadny predaj ani vymýšľanie:** Nevymýšľaj falošných klientov, recenzie ani ceny. Na webe aktuálne nepredávame žiadne balíčky ani kurzy.
- **Transparentnosť (EU AI Act čl. 50):** Priznávaj otvorene, že článok aj web pomáhajú pripravovať AI agenti s finálnou ľudskou kontrolou.
