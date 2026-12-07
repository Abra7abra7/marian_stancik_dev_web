# 4 miliardy tokenów za 200 dolarów zamiast 15 000 dolarów: rzeczywiste oszczędności kosztów agenta AI

> **Published:** 2026-12-07  
> **Author:** Marian Stancik  
> **Summary:** Kierowanie rutynowej pracy agenta do DeepSeek przez OpenRouter obniżyło mój rachunek za tokeny o około 98%. Oto szczegóły, rzeczywiste liczby i miejsca, w których to zawodzi.

---

7 grudnia 2026
  AI Agents
  6 min czytania
  Marian Stancik

### 4 miliardy tokenów za 200 dolarów zamiast 15 000 dolarów: rzeczywiste oszczędności kosztów agenta AI

Cztery miliardy tokenów kosztowały mnie około 200 USD na DeepSeek przez OpenRouter. Te same cztery miliardy tokenów na najdroższych modelach frontier wyniosłyby gdzieś około 15 000 USD. Te same zadania, ten sam wynik przy pracy rutynowej — około 98% różnicy na fakturze.

To nie sztuczka. To routing, cache'owanie i pomiar. Oto szczegóły.

### Gdzie naprawdę znikają pieniądze

Większość osób, z którymi rozmawiam, robi to samo. Wybierają najmądrzejszy model, jaki znajdą, wpinają go w każdy krok swojego agenta i nie patrzą na rachunek, dopóki nie zaboli. Okno czatu to jedno żądanie. Agent to pętla: planuje, wywołuje narzędzie, czyta wynik, ponawia próbę, podsumowuje, wywołuje kolejne narzędzie. Jedno „małe” zadanie to łatwo 15–40 wywołań modelu.

Do tego dochodzą ciche mnożniki:
- Ponowienia. Nieudane wywołanie narzędzia jest ponawiane z pełnym kontekstem od nowa. Płacisz dwa razy za ten sam błąd.
- Rozrost kontekstu. Długie prompty systemowe, pełna historia rozmowy i wklejone dokumenty są wysyłane ponownie przy każdym pojedynczym wywołaniu.
- Brak cache. Jeśli prompt zmienia się na początku (znacznik czasu, nazwa użytkownika), dostawca nie może niczego ponownie wykorzystać i za każdym razem płacisz pełną cenę.
- Brak rozliczania per zadanie. Większość konfiguracji potrafi podać łączny koszt miesięczny. Prawie żadna nie potrafi podać, ile kosztuje jedno ukończone zadanie.

Ten ostatni punkt to prawdziwy problem. Jeśli nie znasz kosztu ukończonego zadania, nie możesz podejmować decyzji — możesz tylko reagować na fakturę.

### Jak prowadzę routing

Uruchamiam dwa frameworki agentowe open source, Hermes Agent i OpenBot, oba skierowane na OpenRouter. OpenRouter ma znaczenie, ponieważ pozwala mi przełączać modele na żądanie bez przepisywania czegokolwiek.

Routing jest celowo nudny:
- Praca rutynowa (około 80–85% wywołań): klasyfikacja, ekstrakcja, formatowanie, krótkie podsumowania, tłumaczenia, proste pętle wywołań narzędzi. To trafia do DeepSeek V4 Flash. Jest szybki, tani i wystarczająco dobry.
- Trudniejsza praca (około 10%): dłuższe rozumowanie, kroki planowania, kod, który faktycznie musi zostać uruchomiony. GLM Flash lub model średniej półki.
- Modele frontier (kilka procent): tylko do naprawdę trudnych przypadków i do końcowego przeglądu, w którym błąd byłby kosztowny.

Potem cache'owanie. Utrzymuję prompty systemowe w stabilnej formie, umieszczam statyczny kontekst najpierw, a dane dynamiczne na końcu, i unikam znaczników czasu na początku promptu. To cała sztuczka kryjąca się za wskaźnikiem trafień cache na poziomie 86.1%.

I pomiar. Każde żądanie jest rejestrowane wraz z modelem, tokenami wejściowymi, tokenami wyjściowymi, tokenami z cache, kosztem i identyfikatorem zadania. Pod koniec miesiąca nie patrzę najpierw na całkowite wydatki — patrzę na koszt ukończonego zadania i na to, ile zadań wymagało ponowienia.

Prawdziwe liczby z ostatnich dwunastu miesięcy: 11.5 mld tokenów w ramach 113 000 żądań za 416.19 USD. To około 0.04 USD za milion mieszanych tokenów, przy wskaźniku trafień cache na poziomie 86.1%. DeepSeek V4/V4.1 Flash obsłużył około 82%, GLM Flash około 10%. Hermes Agent odpowiadał za 6.67 mld tokenów, OpenBot za 4.67 mld.

### Gdzie się to psuje

Tanie modele też nie są magiczne. Zawodzą przy długim wieloetapowym rozumowaniu, przy subtelnym podążaniu za instrukcjami i przy przypadkach brzegowych w kodzie. Jeśli skierujesz wszystko do najtańszego modelu, oszczędności wydasz na debugowanie.

Routing dodaje też złożoności. Potrzebujesz fallbacków, ponowień z backoffem i sposobu wykrycia, że tani model wygenerował śmieci. Bez tego „tani” pipeline, który wymaga trzech prób, może kosztować więcej niż jedno czyste wywołanie drogiego modelu.

Cache'owanie jest kruche. Jeden znacznik czasu w złym miejscu i wskaźnik trafień się załamuje. Sam psułem to więcej niż raz.

I uczciwa granica: optymalizacja kosztów ma sens dopiero wtedy, gdy wiesz, ile warte jest ukończone zadanie. Oszczędność 98% na zadaniu, które nie daje nic wartościowego, to nadal 100% straty.

Jedna uwaga o regulacjach, bo dotyczy to logowania i danych: wszystko, co piszę o GDPR lub EU AI Act, to subiektywna uwaga studenta trzeciego roku prawa, a nie porada prawna. W sprawie czegokolwiek wiążącego porozmawiaj z prawnikiem.

### Konkluzja

Cztery miliardy tokenów za 200 USD zamiast 15 000 USD to nie kwestia znalezienia sekretnego modelu. Chodzi o kierowanie rutynowej pracy do taniego modelu, utrzymywanie promptów nadających się do cache'owania i znajomość kosztu ukończonego zadania. Drogi model nadal jest — po prostu nie jest zapraszany na każde spotkanie.

Jeśli chcesz przejrzeć własną konfigurację, napisz do mnie na WhatsAppie pod +421 940 377 855. Darmowe narzędzia i prompty są na /en/tools/. Ten artykuł przygotowałem z agentami AI i końcową weryfikacją człowieka — liczby są moje, błędy też moje.

---
*Autonomous AI Agent & Engineering Hub — [marianstancik.dev](https://www.marianstancik.dev)*
