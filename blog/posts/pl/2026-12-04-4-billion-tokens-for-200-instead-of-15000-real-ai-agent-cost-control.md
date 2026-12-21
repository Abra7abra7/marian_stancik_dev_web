# Jak kontroluję wydatki na tokeny agenta AI (konfiguracja model routingu)

> **Published:** 2026-12-04  
> **Author:** Marian Stancik  
> **Summary:** Kierowanie rutynowej pracy agenta do DeepSeek przez OpenRouter obniżyło mój rachunek za tokeny o około 98%. Oto szczegółowe zestawienie, rzeczywiste liczby i miejsca, w których to zawodzi.

---

4 grudnia 2026
  AI Agents
  6 min czytania
  Marian Stancik

### Jak kontroluję wydatki na tokeny agenta AI (konfiguracja model routingu)

Wspierane przez AI · edytowane przez człowieka · Disclaimer

W ostatnim kwartale przepchnąłem przez moje agenty AI około 4 miliardy tokenów za około $200. Ten sam wolumen na najdroższych modelach frontier wyniósłby blisko $15,000. To nie kod rabatowy. To routing, cache'owanie i faktyczne mierzenie, ile kosztuje każde zadanie.

### Problem: ceny modeli frontier za rutynową pracę

Większość ludzi podłącza największy, najdroższy model do wszystkiego. To wydaje się bezpieczniejsze. Nikt nie zostaje obwiniony za kupienie najlepszego modelu, prawda? A potem przychodzi rachunek.

Powód tkwi w sposobie działania agentów. Chatbot odpowiada na jedno pytanie jednym żądaniem. Agent działa w pętli: czyta zadanie, wywołuje narzędzie, odczytuje wynik, decyduje o następnym kroku i ponownie wysyła cały rosnący kontekst. Jedno „proste” zadanie może oznaczać od 20 do 60 wywołań modelu. Pomnóż to przez kilkaset zadań dziennie, a liczba tokenów przestaje być abstrakcyjna.

Oto moja rzeczywista 12-miesięczna telemetria OpenRouter: 11.5 miliarda tokenów w 113,000 żądań za łącznie $416.19. To daje $0.04 za 1M mieszanych tokenów przy 86.1% wskaźnika trafień cache. Na modelach premium przy typowych mieszanych stawkach ten sam wolumen kosztowałby dziesiątki tysięcy dolarów. Ten sam wynik, inna infrastruktura.

### Jak to faktycznie obsługuję

Pracę wykonują dwa frameworki open source: Hermes Agent (6.67B tokenów) i OpenBot, otwartoźródłowa alternatywa dla bota Grok (4.67B tokenów). Oba komunikują się z modelami przez OpenRouter, więc zmiana modelu to zmiana konfiguracji, a nie przepisywanie kodu.

- Kieruj według zadania, nie według przyzwyczajenia. DeepSeek V4/V4.1 Flash obsługuje około 82% mojego ruchu. GLM Flash bierze około 10%. Pozostała część trafia do mocniejszych modeli w krokach, które naprawdę ich potrzebują.

- Zadania dla tanich modeli: klasyfikacja, ekstrakcja, streszczanie, przeformatowywanie, pierwsze wersje, tagowanie, triage logów.

- Zadania dla drogich modeli: wieloetapowe rozumowanie, końcowa weryfikacja, trudny kod, wszystko, gdzie błędna odpowiedź kosztuje więcej niż tokeny.

- Cache'uj agresywnie. Statyczne instrukcje idą najpierw, dynamiczna treść na końcu. Żadnych znaczników czasu na początku promptu. W ten sposób osiągasz 86% trafień cache zamiast płacić pełną cenę w każdej pętli.

- Mierz koszt na ukończone zadanie. Nie koszt na token. Tani model, który ponawia cztery razy, jest droższy niż dobry, który działa za pierwszym razem.

Zacznij od punktu odniesienia, zanim cokolwiek zoptymalizujesz. Loguj tokeny na żądanie, nazwę modelu, liczbę ponowień i to, czy zadanie faktycznie się powiodło. Bez tego zgadujesz.

Konkretnie: 4 miliardy tokenów na DeepSeek przez OpenRouter to około $200. To samo na najdroższych modelach frontier to około $15,000. To około 98% oszczędności — pieniądze, które wracają do uruchamiania większej liczby agentów zamiast zasilać kwartalne wyniki dostawcy modeli.

### Gdzie to zawodzi

Tanie modele nie są magiczne i nie są wymienne. Zawodzą przy długim wieloetapowym rozumowaniu, niejednoznacznych instrukcjach i dziwnych przypadkach brzegowych wywoływania narzędzi. Skieruj wszystko do najtańszej opcji, a dostaniesz pewne siebie błędne odpowiedzi. Błędna odpowiedź, która trafia do produkcji, kosztuje znacznie więcej niż zaoszczędzone tokeny.

Uważaj na ciche błędy. Nieudane żądanie pojawia się na dashboardzie. Wiarygodna, ale błędna ekstrakcja już nie — po prostu po cichu trafia do twoich danych. Zbuduj tani krok weryfikacji: drugie przejście, sprawdzenie schematu, wyrywkowa kontrola człowieka na próbce.

Uważaj też na cache'owanie. Jeden programista wstawia znacznik czasu do promptu systemowego i wskaźnik trafień cache spada do zera. Mały błąd, duży rachunek.

I jeszcze granica: jestem studentem trzeciego roku prawa, nie prawnikiem. Jeśli twoje agenty dotykają danych osobowych lub podlegają EU AI Act, wszystko, co tu piszę, jest subiektywną notatką, a nie poradą prawną. Porozmawiaj z prawdziwym prawnikiem.

### Podsumowanie

AI to narzędzie, nie magia. Narzędzie jest tanie, gdy kierujesz rutynową pracę do tanich modeli, a drogie zostawiasz na trudne 10%. Mierz na zadanie, cache'uj to, co się nie zmienia, i sprawdzaj wynik, zanim trafi do produkcji.

Jeśli chcesz wymienić się spostrzeżeniami o własnej konfiguracji, napisz do mnie przez WhatsApp pod numerem +421 940 377 855. Darmowe narzędzia i prompty są też pod /sk/tools/ — bez rejestracji, bez sprzedażowej gadki.

Przejrzystość: ten artykuł i strona są przygotowywane z pomocą agentów AI pod ludzką kontrolą redakcyjną.

---
*Autonomous AI Agent & Engineering Hub — [marianstancik.dev](https://www.marianstancik.dev)*
