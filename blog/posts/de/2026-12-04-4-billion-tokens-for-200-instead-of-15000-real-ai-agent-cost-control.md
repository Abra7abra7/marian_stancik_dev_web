# Wie ich die Token-Kosten meines KI-Agenten steuere (Model-Routing-Setup)

> **Published:** 2026-12-04  
> **Author:** Marian Stancik  
> **Summary:** Das Routing routinemäßiger Agentenarbeit zu DeepSeek über OpenRouter hat meine Token-Rechnung um rund 98 % gesenkt. Hier ist die Aufschlüsselung, die echten Zahlen und wo es an seine Grenzen stößt.

---

4. Dezember 2026
  AI Agents
  6 Min. Lesezeit
  Von Marian Stancik

### Wie ich die Token-Kosten meines KI-Agenten steuere (Model-Routing-Setup)

KI-unterstützt · menschlich bearbeitet · Disclaimer

Im letzten Quartal habe ich rund 4 Milliarden Tokens durch meine KI-Agenten geschickt – für etwa 200 $. Dieselbe Arbeitslast auf den teuersten Frontier-Modellen wäre bei nahezu 15,000 $ gelandet. Das ist kein Rabattcode. Es ist Routing, Caching und tatsächliches Messen, was jede Aufgabe kostet.

### Das Problem: Frontier-Preise für Routinearbeit

Die meisten Leute verdrahten das größte, teuerste Modell in alles hinein. Es fühlt sich sicherer an. Niemand wird dafür verantwortlich gemacht, das beste Modell gekauft zu haben, oder? Dann kommt die Rechnung.

Der Grund liegt darin, wie Agenten arbeiten. Ein Chatbot beantwortet eine Frage mit einer Anfrage. Ein Agent läuft in Schleifen: Er liest eine Aufgabe, ruft ein Tool auf, liest das Ergebnis, entscheidet den nächsten Schritt und sendet den gesamten wachsenden Kontext erneut. Eine einzige „einfache“ Aufgabe kann 20 bis 60 Modellaufrufe umfassen. Multipliziert man das mit ein paar hundert Aufgaben pro Tag, ist die Tokenzahl nicht mehr abstrakt.

Hier ist meine echte 12-Monats-OpenRouter-Telemetrie: 11.5 Milliarden Tokens über 113,000 Anfragen für insgesamt 416.19 $. Das ergibt 0.04 $ pro 1M gemischten Tokens bei einer Cache-Trefferquote von 86.1%. Auf Premium-Modellen zu typischen gemischten Tarifen hätte dasselbe Volumen Zehntausende von Dollar gekostet. Gleiche Ausgabe, andere Verkabelung.

### Wie ich es tatsächlich betreibe

Zwei Open-Source-Frameworks erledigen die Arbeit: Hermes Agent (6.67B Tokens) und OpenBot, eine Open-Source-Alternative zum Grok bot (4.67B Tokens). Beide kommunizieren über OpenRouter mit Modellen, sodass ein Modellwechsel eine Konfigurationsänderung ist, kein Neuschreiben.

- Nach Aufgabe routen, nicht nach Gewohnheit. DeepSeek V4/V4.1 Flash übernimmt etwa 82% meines Verkehrs. GLM Flash übernimmt ungefähr 10%. Der verbleibende Anteil geht an stärkere Modelle für die Schritte, die sie wirklich brauchen.

- Jobs für günstige Modelle: Klassifizierung, Extraktion, Zusammenfassung, Neuformatierung, erste Entwürfe, Tagging, Log-Triage.

- Jobs für teure Modelle: mehrstufiges Reasoning, abschließende Prüfung, kniffliger Code, alles, wo eine falsche Antwort mehr kostet als die Tokens.

- Aggressiv cachen. Statische Anweisungen zuerst, dynamische Inhalte zuletzt. Keine Zeitstempel oben im Prompt. So erreicht man 86% Cache-Treffer, statt bei jeder Schleife den vollen Preis zu zahlen.

- Kosten pro abgeschlossener Aufgabe messen. Nicht Kosten pro Token. Ein günstiges Modell, das viermal erneut versucht, ist teurer als ein gutes, das beim ersten Mal funktioniert.

Beginne mit einer Baseline, bevor du irgendetwas optimierst. Protokolliere Tokens pro Anfrage, Modellname, Anzahl der Wiederholungen und ob die Aufgabe tatsächlich erfolgreich war. Ohne das rätst du nur.

Konkret: 4 Milliarden Tokens auf DeepSeek über OpenRouter kosten etwa 200 $. Dasselbe auf den teuersten Frontier-Modellen kostet etwa 15,000 $. Das sind rund 98% gespart – Geld, das zurück in den Betrieb weiterer Agenten fließt statt in das Quartal eines Modellanbieters.

### Wo es scheitert

Günstige Modelle sind keine Magie und nicht austauschbar. Sie versagen bei langem mehrstufigem Reasoning, mehrdeutigen Anweisungen und seltsamen Randfällen beim Tool-Aufruf. Route alles auf die günstigste Option, und du bekommst selbstsichere falsche Antworten. Eine falsche Antwort, die ausgeliefert wird, kostet weit mehr als die Tokens, die du gespart hast.

Achte auf die stillen Fehler. Eine fehlgeschlagene Anfrage taucht auf einem Dashboard auf. Eine plausible, aber falsche Extraktion nicht – sie gelangt einfach still in deine Daten. Baue einen günstigen Verifizierungsschritt ein: einen zweiten Durchlauf, eine Schema-Prüfung, eine menschliche Stichprobenprüfung.

Achte auch auf das Caching. Ein Entwickler setzt einen Zeitstempel in den System-Prompt, und die Cache-Trefferquote fällt auf null. Kleiner Fehler, große Rechnung.

Und eine Grenze: Ich bin Jurastudent im dritten Studienjahr, kein Anwalt. Wenn deine Agenten personenbezogene Daten berühren oder unter den EU AI Act fallen, ist alles, was ich hier schreibe, eine subjektive Anmerkung, keine Rechtsberatung. Sprich mit einem echten Anwalt.

### Fazit

KI ist ein Werkzeug, keine Magie. Das Werkzeug ist günstig, wenn du Routinearbeit auf günstige Modelle routest und die teuren für die schwierigen 10% aufsparst. Messe pro Aufgabe, cache, was sich nicht ändert, und prüfe die Ausgabe, bevor sie ausgeliefert wird.

Wenn du dich über dein eigenes Setup austauschen möchtest, schreib mir auf WhatsApp unter +421 940 377 855. Unter /sk/tools/ gibt es außerdem kostenlose Tools und Prompts – keine Anmeldung, kein Verkaufsgespräch.

Transparenz: Dieser Artikel und die Website werden mit KI-Agenten unter menschlicher redaktioneller Kontrolle erstellt.

---
*Autonomous AI Agent & Engineering Hub — [marianstancik.dev](https://www.marianstancik.dev)*
