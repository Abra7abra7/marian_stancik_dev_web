# Hermes Agent i OpenBot: Dlaczego porzuciłem zamknięte boty na rzecz open source

> **Published:** 2026-12-17  
> **Author:** Marian Stancik  
> **Summary:** Zamknięte platformy botów wydają się tanie, dopóki nie zajdzie potrzeba przełączenia modeli, przeniesienia danych lub wyeksportowania workflow. Oto rzeczywiste liczby z roku pracy z Hermes Agent i OpenBot.

---

17 grudnia 2026
  Hermes Agent
  6 min czytania
  Marian Stancik

### Hermes Agent i OpenBot: Dlaczego porzuciłem zamknięte boty na rzecz open source

W ciągu ostatnich 12 miesięcy moi agenci obsłużyli 113,000 żądań i 11.5 miliarda tokenów za $416.19 — około $0.04 za milion tokenów łącznie, przy wskaźniku trafień cache wynoszącym 86.1%. Nic z tego nie działało na zamkniętej platformie botów. Oto, co faktycznie się zmieniło, gdy przeszedłem na open source, i gdzie wciąż boli.

### Zamknięte boty wydają się tanie, dopóki nie spróbujesz odejść

Oferta zawsze wygląda tak samo: zarejestruj się, podłącz swoje narzędzia, gotowe. Pierwszy miesiąc wydaje się świetny. Potem drobne rzeczy zaczynają się sumować.

- Cennik za stanowisko i za wiadomość, który rośnie szybciej niż praca, którą delegujesz.

- Model jest wybierany za Ciebie. Gdy pojawia się tańszy lub lepszy model, czekasz, aż dostawca go wdroży.

- Twoje dane i przepływy pracy znajdują się na serwerze kogoś innego, w formacie, którego nie możesz wyeksportować.

- Brak prawdziwej telemetrii. Widzisz miesięczną fakturę, a nie to, które zadanie spaliło tokeny.

- Wycofywanie funkcji. Funkcja, wokół której zbudowałeś swoją rutynę, znika w changelogu.

Faktura nie jest drogą częścią. Drogą częścią jest to, że po sześciu miesiącach budowania wewnątrz cudzego produktu wyprowadzka kosztuje więcej niż pozostanie. To jest vendor lock-in i dzieje się po cichu.

### Co uruchamiam teraz: Hermes Agent i OpenBot

Zastąpiłem zamknięty stos dwoma elementami open source, które wykonują różne zadania.

Hermes Agent to warstwa orkiestracji. Uruchamia zaplanowane zadania, wywołuje narzędzia, zachowuje pamięć między uruchomieniami i działa na małym VPS, który kontroluję. W ciągu ostatniego roku przetworzył 6.67 miliarda tokenów.

OpenBot — alternatywa open source dla bota Grok — to interfejs konwersacyjny i automatyzacyjny. Jest hostowany samodzielnie, łączy się z moimi własnymi plikami i narzędziami i obsłużył 4.67 miliarda tokenów.

Oba są niezależne od modelu. Wszystko przechodzi przez OpenRouter, więc zmiana modelu to zmiana konfiguracji, a nie projekt migracji. W praktyce: DeepSeek V4/V4.1 Flash dla około 82% ruchu, GLM Flash dla około 10%, a małe modele dla reszty.

Dwie liczby mają większe znaczenie niż wybór modelu:

- 86.1% wskaźnika trafień cache. Stabilne prompty systemowe, zmieniające się dane przenoszone na koniec kontekstu. Ten jeden nawyk obniżył rachunek bardziej niż jakakolwiek zmiana modelu.

- $0.04 za milion tokenów łącznie. Dla porównania: 4 miliardy tokenów kosztowały mnie około $200 na DeepSeek przez OpenRouter. Ten sam wolumen na najdroższych modelach kosztowałby około $15,000.

Co faktycznie jest delegowane: pierwsze wersje artykułów takich jak ten, podsumowania badań, segregacja skrzynki odbiorczej, sprawdzanie uptime i SEO oraz proces publikacji. Każdy wynik nadal jest czytany przez człowieka, zanim zostanie opublikowany.

### Gdzie się psuje i na co uważać

Open source nie jest darmowy. Płacisz godzinami zamiast fakturami.

- Ty jesteś zespołem ops. Aktualizacje, kopie zapasowe, klucze API, logi, monitoring — wszystko Twoje. Zaplanuj kilka godzin miesięcznie, więcej na początku.

- Agenci zawodzą z pewnością siebie. Wyprodukują czystą, dobrze sformatowaną, błędną odpowiedź. Trzymaj małe przypadki testowe, czytaj logi i nigdy nie pozwól agentowi publikować bez przeglądu.

- Uprawnienia są Twoim zadaniem. Osobne klucze dla każdego narzędzia, zasada najmniejszych uprawnień, bez roota. Bot z pełnym dostępem to obciążenie, a nie funkcja.

- Ciągłe edycje promptów zabijają cache. Jeśli wskaźnik trafień cache spadnie, Twój rachunek potroi się, zanim to zauważysz.

- Nieuporządkowany proces pozostaje nieuporządkowany. Agent nie naprawia zepsutego przepływu pracy, tylko uruchamia go szybciej i głośniej.

Jedna uwaga prawna, bo się pojawia: jestem studentem trzeciego roku prawa, a nie prawnikiem, i zgodnie z prawem nie udzielam porad prawnych. Wszystko tutaj o GDPR lub EU AI Act to osobista uwaga — w przypadku rzeczywistych pytań prawnych zatrudnij adwokata. I w duchu przejrzystości: ten artykuł został napisany z pomocą agentów AI i sprawdzony przez człowieka przed publikacją.

### Podsumowanie

Zamknięte boty są w porządku, dopóki nie musisz czegoś zmienić — modelu, ceny, lokalizacji danych, przepływu pracy. Open source kosztuje Cię czas na początku i daje możliwość wymiany dowolnej części bez pytania o pozwolenie. Dla mnie ten układ był wart zachodu: 11.5 miliarda tokenów, $416 i nikt nie może wycofać mojej konfiguracji w następnym kwartale.

Jeśli chcesz porównać notatki dotyczące własnej konfiguracji, napisz do mnie na WhatsAppie pod numerem +421 940 377 855 lub najpierw wypróbuj darmowe narzędzia pod adresem /sk/tools/.

---
*Autonomous AI Agent & Engineering Hub — [marianstancik.dev](https://www.marianstancik.dev)*
