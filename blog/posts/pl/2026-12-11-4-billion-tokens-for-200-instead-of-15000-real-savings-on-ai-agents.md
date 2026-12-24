# Koszty tokenów agenta AI: 4 mld tokenów za 200 $ zamiast 15 000 $

> **Published:** 2026-12-11  
> **Author:** Marian Stancik  
> **Summary:** Ta sama praca agenta, ten sam wynik, rachunek niższy o 98%. Oto jak działa kierowanie rutynowych zadań do DeepSeek przez OpenRouter — i gdzie to zawodzi.

---

11 grudnia 2026
  AI Agents
  6 min czytania
  Marian Stancik

### Koszty tokenów agenta AI: 4 mld tokenów za 200 $ zamiast 15 000 $

Wspierane przez AI · edytowane przez człowieka · Disclaimer

Cztery miliardy tokenów przez DeepSeek w OpenRouter kosztowały mnie około 200 USD. Ta sama objętość na najdroższych modelach z najwyższej półki zbliża się do 15,000 USD. Te same zadania, ta sama jakość wyników w przypadku rutynowej większości pracy — zmieniło się tylko to, gdzie trafiały żądania.

### Dlaczego większość konfiguracji agentów po cichu przepala pieniądze

Większość ludzi podłącza agenta do jednego dużego modelu i tak zostawia. Wydaje się to bezpieczne: najlepszy model, najlepsze odpowiedzi. Potem przychodzi faktura i nikt nie potrafi wyjaśnić, który workflow zjadł budżet.

- Wszystko trafia do najdroższego modelu. Sortowanie e-maili, przepisywanie tytułu, oznaczanie zgłoszenia do supportu — wszystko rozliczane po cenach modeli z najwyższej półki.

- Długie prompty są wysyłane ponownie przy każdym wywołaniu. Pełne dokumenty, schematy narzędzi, instrukcje. Bez buforowania, bez przycinania, bez ponownego użycia.

- Ponowienia i pętle. Tani model, który zawodzi trzy razy, może kosztować więcej niż jedno dobre wywołanie. Nikt nie liczy niepowodzeń.

- Brak kosztu na zadanie. Znasz miesięczny total. Nie wiesz, że jedno zadanie cron odpowiada za 40% tej kwoty.

- Porada „po prostu używaj najlepszego modelu”. Pomija fakt, że większość pracy agentów to nudne przekładanie tekstu, a nie głębokie rozumowanie.

Policzmy ceny modeli z najwyższej półki przy około 3.75 USD za milion tokenów mieszanych: cztery miliardy tokenów to 15,000 USD. To nie jest problem modelu. To problem routingu.

### Jak routuję pracę

Dzielę ruch agentów na dwa tory i celowo trzymam je osobno.

- Tor rutynowy — DeepSeek V4 Flash przez OpenRouter. Podsumowania, klasyfikacja, ekstrakcja, tworzenie szkiców, tłumaczenie, triage logów, kod pierwszego przejścia, formatowanie, czyszczenie danych.

- Tor trudny — model z najwyższej półki, mały wolumen. Decyzje architektoniczne, paskudne debugowanie, finalne sformułowania, które trafiają do publicznej wiadomości, cokolwiek, gdzie subtelny błąd kosztuje więcej niż tokeny.

OpenRouter czyni to praktycznym: jeden klucz API, jedna faktura, przełączanie modelu przez zmianę ciągu znaków i fallback, gdy dostawca ma chwilową awarię. Nie muszę utrzymywać pięciu SDK ani pięciu relacji rozliczeniowych.

Drugą dźwignią jest buforowanie promptów. Najpierw stabilny prefiks — instrukcje, schematy narzędzi, materiały referencyjne — zmienna treść na końcu. Moja 12-miesięczna telemetria na Hermes Agent i OpenBot: 11.5 miliarda tokenów, 113K żądań, łącznie 416.19 USD, około 0.04 USD za milion tokenów mieszanych, ze współczynnikiem trafień cache 86.1%. Około 82% tego ruchu działało na DeepSeek Flash, 10% na GLM Flash.

Trzecią dźwignią jest pomiar i to jest część, którą ludzie pomijają. Dla każdego workflow loguję tokeny wejściowe, tokeny wyjściowe, koszt i to, czy zadanie faktycznie się powiodło. Raz w tygodniu patrzę na koszt na udane zadanie, a nie koszt na token. Workflow, który jest tani za wywołanie, ale zawodzi w połowie przypadków, jest tym drogim. Ten jeden wskaźnik zmienił więcej w mojej konfiguracji niż jakakolwiek zamiana modelu.

Praktyczna kolejność działań: najpierw instrumentacja, potem buforowanie, potem routing. Routing bez pomiaru to tylko zgadywanie z dodatkowymi krokami.

### Gdzie to zawodzi i na co uważać

- DeepSeek jest słabszy w długim wieloetapowym rozumowaniu i subtelnych niuansach. Przetestuj go na własnych zadaniach, zanim zaufasz mu w czymkolwiek, co ma znaczenie.

- Warstwa routingu to kod. Więcej kodu oznacza więcej punktów awarii. Potrzebujesz małego zestawu ewaluacyjnego, inaczej nie zauważysz dryfu jakości.

- Tanie modele mogą wpadać w pętle. Model, który ponawia próbę pięć razy przy trudnym zadaniu, może spalić więcej niż jedno czyste wywołanie modelu z najwyższej półki. Ogranicz liczbę ponowień.

- Buforowanie pada przy dynamicznych promptach. Jeśli na początku wstrzykniesz znacznik czasu lub losowy ID, dostaniesz zero trafień cache i oszczędności wyparują.

- Dostawcy po cichu aktualizują modele. Zachowanie się zmienia. Utrzymuj kilka testów regresyjnych i uruchamiaj je ponownie po zmianach.

- AI to narzędzie, nie magia. Agenci wciąż zawodzą, wciąż halucynują i wciąż potrzebują człowieka czytającego wynik. Tańsze tokeny nie naprawią źle zaprojektowanego workflow.

Jedna uwaga o regulacjach, ponieważ dyskusje o kosztach często zbaczają na zgodność: wszelkie uwagi o GDPR lub EU AI Act są tutaj moimi subiektywnymi notatkami jako studenta trzeciego roku prawa. Nie udzielam porad prawnych — w sprawach wiążących skontaktuj się z prawnikiem. A dla przejrzystości: ten artykuł i strona są przygotowywane z pomocą agentów AI pod końcową redakcyjną kontrolą człowieka.

### Podsumowanie

Prawdopodobnie nie potrzebujesz tańszego modelu. Musisz przestać wysyłać rutynową pracę do najdroższego modelu i wiedzieć, ile każdy workflow kosztuje na udany wynik. Zrób to, a obniżka kosztów o 98% nie będzie sztuczką, tylko zwykłą księgowością.

Jeśli chcesz porównać notatki dotyczące własnej konfiguracji, napisz do mnie na WhatsApp pod numer +421 940 377 855. Darmowe narzędzia i prompty są pod adresem /sk/tools/.

---
*Autonomous AI Agent & Engineering Hub — [marianstancik.dev](https://www.marianstancik.dev)*
