# Cookie a úložisková politika

*Verzia 3.3 · Účinnosť od 24. decembra 2026*

Pre webovú stránku https://www.marianstancik.dev

## 1. Právny základ (ePrivacy)

Podľa § 109 ods. 8 zákona č. 452/2021 Z. z. (v platnom znení; transpozícia čl. 5 ods. 3 smernice 2002/58/ES) je každý, kto ukladá alebo získava prístup k informáciám uloženým v koncovom zariadení užívateľa, oprávnený na to **iba so súhlasom užívateľa**. To nebráni **technickému uloženiu údajov alebo prístupu k nim**, ktorých jediným účelom je prenos alebo uľahčenie prenosu správy, alebo ktoré je **bezpodmienečne potrebné na poskytovanie služby informačnej spoločnosti, ktorú si užívateľ výslovne vyžiadal** (výnimka pre technicky nevyhnutné ukladanie).

## 2. Čo web reálne používa (overené v implementácii)

### A. Technicky nevyhnutné ukladanie (bez súhlasu — výnimka § 109 ods. 8)

| Úložisko | Účel | Doba |
| --- | --- | --- |
| LocalStorage: `ms_lang` — zvolený jazyk (EN/SK/CS/DE/PL) | Uloženie zvolených preferencií | Do vymazania používateľom |
| Session storage / token: **Cloudflare Turnstile** (ak je aktivovaný) | Voliteľná ochrana formulára `#leadForm` proti spamu/botom (bez sledovania, bez marketingu; aktivuje sa len po zapnutí kľúča prevádzkovateľom) | Krátkodobo, pri odoslaní formulára |
| Ochrana proti spamu (honeypot polia) | Filtrovanie botov | Neukladá sa do prehliadača |

### B. Analytika — **Cloudflare Web Analytics (bez cookies a bez ukladania v prehliadači)**

- Web používa **Cloudflare Web Analytics** (`static.cloudflareinsights.com/beacon.min.js`), ktorý **neukladá žiadne cookies, localStorage ani sessionStorage** a nerobí fingerprinting návštevníkov.
- Zaznamenávajú sa iba agregované štatistiky (zobrazenia stránok, návštevy, referrer, krajina, typ zariadenia, prehliadač a Core Web Vitals: LCP, INP, CLS) na právnom základe oprávneného záujmu (čl. 6 ods. 1 písm. f) GDPR).
- Nevykonáva sa žiadne krížové sledovanie medzi webmi, profilovanie ani remarketing. Raz mesačne sa prevádzkovateľovi zasiela agregovaný súhrn e-mailom bez osobných údajov.

### C. Čo web NEPOUŽÍVA

- Žiadne reklamné, remarketingové ani sledovacie cookies tretích strán (Meta Pixel, Google Ads a pod.).
- Žiadne newsletter cookies; odber je založený na e-mailovom súhlase (viď Zásady ochrany osobných údajov), nie na cookies.

## 3. Záver pre banner

- Technicky nevyhnutné ukladanie nespadá pod povinnosť súhlasu → nie je potrebný banner pre túto kategóriu.
- Analytika (**Cloudflare Web Analytics**) neukladá do prehliadača žiadne údaje ani cookies → **cookie banner nie je potrebný** a na webe sa nezobrazuje.
- Pokiaľ by sa v budúcnosti pridala analytika s predvolenými cookies alebo marketingové nástroje, je potrebná novelizácia tejto politiky a súhlasu.

## 4. Ako uložené dáta zrušiť

Uloženú jazykovú preferenciu (`ms_lang`) v `localStorage` môžete kedykoľvek vymazať v prehliadači (Nastavenia → Súkromie a bezpečnosť → Vymazať údaje prehliadania).

---

*Zdroj: § 109 ods. 8 zákona č. 452/2021 Z. z., aktuálne znenie (overené na Slov-Lex 1. 11. 2026, verzia účinná od 18. 8. 2026).*

---

© 2026 Marián Stančík · Všetky práva vyhradené · Účinnosť od 24. decembra 2026

[Cookies (EN)](/cookie-en) · [Ochrana údajov](/privacy-sk) · [Podmienky](/terms-sk) · [Impressum](/impressum)
