# Hermes Agent i OpenBot: dlaczego porzuciłem zamknięte boty na rzecz open source

> **Published:** 2026-12-21  
> **Author:** Marian Stancik  
> **Summary:** Praktyczne porównanie zamkniętych i otwartoźródłowych frameworków agentowych po 12 miesiącach: 11.5B tokenów za $416, 86% trafień w cache i żaden dostawca nie trzyma moich workflow.

---

21 grudnia 2026
  Hermes Agent
  6 min czytania
  Marian Stancik

### Hermes Agent i OpenBot: dlaczego porzuciłem zamknięte boty na rzecz open source

Wspierane przez AI · edytowane przez człowieka · Disclaimer

Około roku temu przeniosłem swoich agentów z zamkniętych platform. Nic nie wybuchło. Rachunek się zmniejszył, a ja przestałem prosić dostawcę o pozwolenie na zmianę własnego workflow. Oto uczciwe porównanie po 12 miesiącach, 113,000 żądań i 11.5 miliarda tokenów.

### Ile faktycznie kosztują Cię zamknięte boty agentowe

Zamknięte boty są wygodne na początku. Rejestrujesz się, wklejasz klucz API i coś odpowiada. Problem pojawia się trzy miesiące później, gdy to coś już jest krytycznym elementem.

- Nie posiadasz workflow. Prompty, pamięć, definicje narzędzi i harmonogramy żyją w panelu kogoś innego. Eksport to CSV, nie system.

- Ceny zmieniają się bez Ciebie. Model zostaje wycofany, plan się zmienia, pojawia się limit zapytań. Nie możesz podmienić modelu pod spodem — możesz tylko to zaakceptować albo przebudować.

- Twoje dane robią objazd. Wiadomości klientów, wewnętrzne dokumenty i logi przechodzą przez pipeline, którego nie możesz sprawdzić. Dostajesz politykę prywatności, nie plik logu.

- Debugowanie to zgadywanie. Gdy bot odpowiada bzdurnie, nie widzisz promptu, który faktycznie został wysłany, wywołania narzędzia, które zawiodło, ani ponowienia, które zjadło Twój limit.

Nic z tego nie jest skandalem. To po prostu zły interes: wynajmujesz wygodę i płacisz kontrolą.

### Jak to teraz prowadzę: Hermes Agent i OpenBot

Prowadzę równolegle dwa frameworki open source. Hermes Agent obsługuje orkiestrację — długotrwałe zadania, zaplanowane zadania, łańcuchy narzędzi, które muszą przetrwać restart. OpenBot to część konwersacyjna, alternatywa open source dla Grok bot: przyjmuje wiadomość, wybiera narzędzia i odpowiada. Oba działają na mojej własnej maszynie, oba są skonfigurowane w plikach, które mogę czytać.

Warstwa modeli przechodzi przez OpenRouter, więc zmiana modelu to zmiana jednej linii. Rzeczywisty podział w ciągu 12 miesięcy: DeepSeek V4/V4.1 Flash dla około 82% ruchu, GLM Flash dla około 10%, a mocniejszy model dla reszty.

Liczby zmierzone, a nie oszacowane:

- 11.5 miliarda tokenów w ramach 113,000 żądań

- łącznie $416.19 — to $0.04 za 1M mieszanych tokenów

- 86.1% współczynnika trafień cache

- Podział: Hermes Agent 6.67B tokenów, OpenBot 4.67B tokenów

Dla porównania skali: 4 miliardy tokenów na tanim modelu z routingiem kosztują około $200. Ten sam wolumen na najdroższych modelach frontier zbliża się do $15,000. Ta sama praca, a przy rutynowych zadaniach ta sama jakość wyniku — różnica 40–70× na fakturze.

Współczynnik trafień cache to część, którą ludzie pomijają. 86.1% nie bierze się z magicznego ustawienia. Bierze się ze struktury promptu: najpierw stabilny prompt systemowy, potem narzędzia, na końcu zmienna treść użytkownika. Zmień kolejność, a zapłacisz pełną cenę za każdy token, za każdym razem.

A wszystko żyje w git — prompty, schematy narzędzi, zadania cron, reguły routingu. Jeśli aktualizacja coś zepsuje, 
```
git revert
```
 jest planem wycofania.

### Gdzie się to sypie i na co uważać

Open source nie jest darmowy. Jest opłacany z góry Twoim czasem.

- Ty jesteś zespołem ops. Aktualizacje, migracje, dostawca zmieniający kształt API o 2 w nocy. Nikt nie jest na dyżurze poza Tobą.

- Konfiguracja to prawdziwa praca. Dwa weekendy, zanim pierwszy agent zrobił coś użytecznego. Zaplanuj na to budżet.

- Tanie modele po cichu zawodzą przy trudnych zadaniach. Wieloetapowe rozumowanie i długie łańcuchy narzędzi psują się pierwsze. Kieruj je do mocniejszego modelu, zamiast winić framework.

- Agent z dostępem do shella to naładowana broń. Uruchom go w sandboxie, ogranicz zakres kluczy API, loguj każde wywołanie narzędzia.

- Regulacje nadal obowiązują. Zgodnie z EU AI Act Art. 50 powinieneś ujawnić, że treść jest wygenerowana przez AI, i utrzymać człowieka w pętli. Jestem studentem trzeciego roku prawa, nie prawnikiem — to subiektywne notatki, a w każdej realnej sprawie potrzebujesz prawnika.

Uczciwie też: ten artykuł został napisany z pomocą agentów AI i zredagowany przez człowieka. To model, który faktycznie polecam — agenci piszą, człowiek zatwierdza.

### Podsumowanie

Agenci open source nie sprawili, że z dnia na dzień stałem się mądrzejszy ani szybszy. Dali mi dwie rzeczy, których zamknięty bot nigdy nie da: rachunek, który mogę czytać linia po linii, i możliwość zmiany czegokolwiek bez pytania. To cały argument.

Jeśli chcesz wymienić się uwagami o własnej konfiguracji, napisz do mnie na WhatsApp pod numerem +421 940 377 855. Darmowe prompty i narzędzia są pod /en/tools/ — bez rejestracji, bez zbierania adresów e-mail.

---
*Autonomous AI Agent & Engineering Hub — [marianstancik.dev](https://www.marianstancik.dev)*
