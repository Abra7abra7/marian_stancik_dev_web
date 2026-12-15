# Hermes Agent i OpenBot: dlaczego porzuciłem zamknięte boty na rzecz open source

> **Published:** 2026-12-15  
> **Author:** Marian Stancik  
> **Summary:** Zamknięte platformy agentowe wyglądają na wygodne, dopóki nie spróbujesz przenieść z nich swoich danych. Oto dlaczego przeszedłem na Hermes Agent i OpenBot — i ile to faktycznie kosztuje.

---

15 grudnia 2026
  Hermes Agent
  6 min czytania
  Marian Stancik

### Hermes Agent i OpenBot: dlaczego porzuciłem zamknięte boty na rzecz open source

### Problem: wygoda, która po cichu zamyka cię w pułapce

Większość ludzi wybiera platformę agentową tak samo, jak wybiera abonament telefoniczny — cokolwiek najłatwiej jest założyć. Zamknięty bot daje ci ładny UI, kilka integracji i darmowy plan. Sześć miesięcy później masz przepływy pracy działające przez niego, zespół wyszkolony na nim i żadnego czystego sposobu na wyeksportowanie tego wszystkiego.

To jest pułapka. Zamknięte platformy agentowe — Grok bot, większość produktów SaaS typu AI-employee i każdy kreator agentów, który chce twojej karty kredytowej, zanim pokaże ci cennik — wszystkie mają ten sam kształt:

- Twoje prompty, pamięć i logika przepływów pracy znajdują się na ich serwerach, w ich formacie.

- Cennik zmienia się bez ostrzeżenia, a ty nie widzisz, co napędza koszty.

- Wybór modelu jest stały — dostajesz to, co wynegocjowali, a nie to, co jest najtańsze lub najlepsze do twojego zadania.

- Gdy API się zmienia albo firma zmienia kierunek, twoje automatyzacje się psują, a ty nie możesz ich naprawić.

Nie jestem przeciwny płaceniu za oprogramowanie. Jestem przeciwny płaceniu za przywilej braku możliwości odejścia.

### Jak to teraz uruchamiam: Hermes Agent + OpenBot

Przeniosłem swoją rutynową pracę do dwóch frameworków agentowych open source: Hermes Agent do orkiestracji i długotrwałych zadań oraz OpenBot jako alternatywę open source do Grok bot — ta sama idea rozmowy z agentem, który faktycznie potrafi coś zrobić, ale hostujesz go sam i stan należy do ciebie.

Stack jest nudny celowo:

- Hermes Agent — obsługuje zaplanowane zadania, wieloetapowe przepływy pracy i spoiwo między narzędziami. Działa na małym VPS.

- OpenBot — konwersacyjny front end. Czyta pliki, wywołuje narzędzia, zapisuje wyniki z powrotem.

- DeepSeek V4 Flash przez OpenRouter — domyślny model. Tani, wystarczająco szybki, dobry w wywołaniach narzędzi.

- GLM Flash — model zapasowy do zadań, na których DeepSeek się potyka.

Liczby z mojego własnego panelu OpenRouter za ostatnie 12 miesięcy: 11.5 miliarda tokenów w 113K zapytań o łącznej wartości $416.19. To $0.04 za milion tokenów łącznie, przy 86% współczynniku trafień cache. Hermes Agent spalił 6.67B z tego, OpenBot 4.67B.

Dla porównania: ten sam wolumen na najdroższych modelach frontier kosztowałby około $15,000. To nie literówka. Różnica między $416 a $15,000 to nie jakość — to wybór właściwego modelu do zadania i agresywne cache'owanie.

Druga rzecz, którą daje ci open source, to możliwość zobaczenia, co się dzieje. Gdy przepływ pracy zawodzi o 3 w nocy, czytam logi. Gdy model staje się drogi, podmieniam go jedną linią konfiguracji. Gdy chcę wypróbować nowego dostawcę, nie pytam o pozwolenie.

### Gdzie to zawodzi i na co uważać

Agenty open source nie są darmowe w sposób, w jaki ludzie mają nadzieję. Uczciwa lista:

- Ty jesteś zespołem wsparcia. Nikt nie naprawi twojego zepsutego przepływu pracy. Jeśli nie umiesz czytać stack trace, to nie jest ścieżka dla ciebie — albo zaplanuj budżet na kogoś, kto potrafi.

- Konfiguracja zajmuje weekend, nie pięć minut. Pierwszy działający agent powstaje wolno. Dziesiąty — szybko.

- Jakość modelu nadal ma znaczenie. DeepSeek jest świetny w 80% zadań i zauważalnie gorszy w pozostałych 20%. Trzymam droższy model do trudnych przypadków i kieruję do niego jawnie.

- Bezpieczeństwo to twoje zadanie. Agent z dostępem do plików i kluczami API to realna powierzchnia ataku. Zasada najmniejszych uprawnień, osobne klucze, żadnych produkcyjnych danych uwierzytelniających na tej samej maszynie co bot czatu.

- AI to narzędzie, nie magia. Nie naprawi zepsutego procesu. Jeśli twój przepływ pracy jest niejasny dla człowieka, będzie niejasny także dla agenta.

Jeszcze jedno: jeśli twoja praca dotyczy danych osobowych lub podlega EU AI Act, skonsultuj się z prawdziwym prawnikiem. Jestem na trzecim roku prawa — uważam te rzeczy za interesujące, ale nie udzielam porad prawnych i wpis na blogu też nie powinien.

### Podsumowanie

Zamknięte boty są w porządku, dopóki nie przestają być. Agenty open source kosztują więcej z góry w czasie, a mniej każdego miesiąca później — i zachowujesz swoje dane, swoje przepływy pracy i możliwość odejścia. Jeśli chcesz wymienić się spostrzeżeniami, jak to wygląda w twojej konfiguracji, napisz do mnie na WhatsApp pod numerem +421 940 377 855 albo najpierw wypróbuj darmowe narzędzia pod /sk/tools/.

Ten artykuł powstał z pomocą agentów AI i został sprawdzony przez człowieka przed publikacją.

---
*Autonomous AI Agent & Engineering Hub — [marianstancik.dev](https://www.marianstancik.dev)*
