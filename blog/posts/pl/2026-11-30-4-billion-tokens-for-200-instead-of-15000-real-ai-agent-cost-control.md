# Barierki budżetowe agenta: tanie zadania kieruj tanio, drogie trzymaj drogo

> **Published:** 2026-11-30  
> **Author:** Marian Stancik  
> **Summary:** Uruchamianie każdego zadania agenta na modelu klasy frontier sprawia, że budżety znikają. Oto konfiguracja routingu, która obniżyła mój rachunek za tokeny o ~98% — i jak mierzę, czy się to opłaca.

---

30 listopada 2026
  AI Agents
  6 min czytania
  Marian Stancik

### Barierki budżetowe agenta: tanie zadania kieruj tanio, drogie trzymaj drogo

Wspierane przez AI · edytowane przez człowieka · Disclaimer

W zeszłym miesiącu moi agenci przetworzyli około 4 miliardów tokenów. Rachunek OpenRouter wyniósł około $200. Ten sam wolumen na najdroższych modelach frontier kosztowałby gdzieś w okolicach $15,000. Te same zadania, ten sam użyteczny wynik — różnica około 98%, która wynika z routingu, a nie z sekretnego promptu.

W ciągu ostatnich 12 miesięcy pełny obraz wygląda tak: 11.5 miliarda tokenów, 113,000 żądań, łącznie $416.19. To daje $0.04 za milion tokenów średnio, przy 86.1% wskaźniku trafień cache. Hermes Agent obsłużył 6.67 miliarda z tych tokenów, OpenBot 4.67 miliarda.

### Problem: jeden drogi model do każdego zadania

Większość osób, z którymi rozmawiam, podłącza jeden model do wszystkiego i nigdy więcej na to nie patrzy. Zwykle jest to największy, najdroższy model, bo wydaje się bezpieczniejszy. Potem zastanawiają się, dlaczego miesiąc pracy agenta kosztuje więcej niż używany samochód.

Matematyka jest nudna i brutalna. Pętla agenta to nie jedno żądanie — to 20, 40, czasem 80 kroków, a każdy krok ponownie wysyła kontekst. Zadanie, które na ekranie wygląda na małe, może łatwo mieć 150,000 do 250,000 tokenów, gdy doliczyć narzędzia, historię i zawartość plików. Przy cenach wejściowych modeli frontier wynoszących $10 do $15 za milion tokenów to $2 do $4 za jedno zadanie. Uruchom 100 zadań dziennie, a masz $200 do $400 dziennie, zanim ktokolwiek zapyta, czy zadanie w ogóle potrzebowało tego modelu.

A najbardziej boli to: większość tych kroków nie jest trudna. Zmiana nazw plików, sortowanie skrzynki odbiorczej, wyciągnięcie trzech pól z faktury, napisanie odpowiedzi w znanym tonie, sprawdzenie, czy strona zwróciła 200. Płacenie za to cen frontier jest jak zatrudnienie chirurga do obierania ziemniaków.

### Jak to robię: kieruję według zadania, nie według nawyku

Wszystko przechodzi przez OpenRouter, co pozwala mi przełączać modele dla każdego żądania bez przepisywania agenta. Podział wygląda mniej więcej tak:
- ~82% DeepSeek V4 Flash — domyślny pracownik. Rutynowa ekstrakcja, klasyfikacja, redagowanie, streszczanie, wywołania narzędzi z jasnymi schematami.
- ~10% GLM Flash — tanie wyjście strukturalne, gdy chcę nieco inny profil awarii, głównie ekstrakcja JSON.
- ~8% modele frontier — tylko do naprawdę trudnego rozumowania, końcowej recenzji czegoś, co trafi do publicznego obiegu, albo gdy tani model zawiódł dwa razy na tym samym zadaniu.

Dwie zasady sprawiają, że działa to w praktyce.

1. Eskaluj, nie ustawiaj domyślnie. Agent zaczyna tanio. Jeśli walidacja zawiedzie dwa razy, eskaluje o jeden poziom i zapisuje dlaczego. Ten log to najcenniejszy plik w projekcie — po kilku tygodniach dokładnie wiesz, które zadania naprawdę potrzebują drogiego modelu, i prawie nigdy nie jest ich tyle, ile zakładałeś.

2. Utrzymuj prompt w formie nadającej się do cache. Mój 86.1% wskaźnik trafień cache to nie szczęście. Statyczne instrukcje, schematy narzędzi i dokumenty referencyjne siedzą na górze promptu, niezmienione. Wszystko dynamiczne — znaczniki czasu, identyfikatory, dane wejściowe użytkownika — idzie na dół. W momencie, gdy umieścisz 
```
Current time: 14:32:07
```
 w pierwszej linii, płacisz pełną cenę za cały kontekst na każdym kroku.

Mierzenie tego jest proste. Loguję tokeny wejściowe, tokeny wyjściowe, model, trafienia cache, opóźnienie i — co najważniejsze — czy zadanie faktycznie się powiodło. Koszt na udane zadanie to jedyna liczba warta optymalizacji. Koszt za milion tokenów to metryka próżności, jeśli spada twój wskaźnik sukcesu.

### Gdzie to się psuje i na co uważać

Tanie modele nie są małymi wersjami drogich. One zawodzą inaczej.
- Długie wieloetapowe rozumowanie. DeepSeek Flash jest w porządku przy jednym jasnym kroku. Daj mu 12-etapowy plan z zależnościami, a zacznie pomijać rzeczy. Do tego jest poziom eskalacji.
- Pętle ponowień zjadają oszczędności. Tani model, który zawodzi cztery razy, kosztuje więcej niż jedno czyste wywołanie modelu frontier. Ogranicz ponowienia do dwóch, potem eskaluj.
- Ciche spadki jakości. Nikt nie wysyła ci e-maila, gdy wynik staje się nieco gorszy. Utrzymuj 30 do 50 stałych przypadków testowych i uruchamiaj je po każdej zmianie modelu lub promptu. Moje wyłapały dwie regresje, których nigdy nie zauważyłbym na oko.
- Chybienia cache przez drobne zmiany. Przeformułowanie promptu systemowego unieważnia cache. Grupuj zmiany promptów zamiast poprawiać je codziennie.
- Nie każde obciążenie jest tokenochłonne. Jeśli wykonujesz 200 żądań miesięcznie, nic z tego nie ma znaczenia. Optymalizuj, gdy rachunek jest realny.

Jedna szczera uwaga od strony prawnej: jestem studentem trzeciego roku prawa, nie prawnikiem, i nie udzielam porad prawnych. Wszystko, co piszę o EU AI Act lub GDPR, to osobista notatka — w rzeczywistych kwestiach zgodności porozmawiaj z adwokatem. W kwestii przejrzystości: ten artykuł i strona są przygotowywane z pomocą agentów AI i końcowej ludzkiej recenzji, co jest dokładnie tym, o czym mówi Article 50.

### Podsumowanie

AI to narzędzie, nie magia, a rachunek jest miejscem, w którym to widać. Kierowanie rutynowej pracy do DeepSeek przez OpenRouter obniżyło mój średni koszt do około $0.04 za milion tokenów — mniej więcej 98% poniżej uruchamiania wszystkiego na modelach frontier — bez widocznego spadku w pracy, która faktycznie trafia do odbiorcy.

Jeśli chcesz porównać notatki dotyczące własnej konfiguracji, napisz do mnie na WhatsApp pod +421 940 377 855. Darmowe prompty i narzędzia są też na /en/tools/, jeśli wolisz zacząć samodzielnie.

---
*Autonomous AI Agent & Engineering Hub — [marianstancik.dev](https://www.marianstancik.dev)*
