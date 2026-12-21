# Routine-Agentenarbeit an DeepSeek routen: 98 % Kostenersparnis

> **Published:** 2026-12-07  
> **Author:** Marian Stancik  
> **Summary:** Die Weiterleitung routinemäßiger Agentenarbeit an DeepSeek über OpenRouter hat meine Token-Rechnung um rund 98 % gesenkt. Hier ist die Aufschlüsselung, die echten Zahlen und wo es an seine Grenzen stößt.

---

7. Dezember 2026
  AI Agents
  6 Min. Lesezeit
  Von Marian Stancik

### Routine-Agentenarbeit an DeepSeek routen: 98 % Kostenersparnis

KI-unterstützt · menschlich bearbeitet · Disclaimer

Vier Milliarden Tokens kosteten mich auf DeepSeek über OpenRouter etwa 200 USD. Dieselben vier Milliarden Tokens auf den teuersten Frontier-Modellen wären irgendwo bei rund 15 000 USD gelandet. Gleiche Aufgaben, gleiche Ergebnisse bei der Routinearbeit — ein Unterschied von rund 98% auf der Rechnung.

Das ist kein Trick. Es sind Routing, Caching und Messen. Hier ist die Aufschlüsselung.

### Wo das Geld tatsächlich verschwindet

Die meisten Leute, mit denen ich spreche, machen dasselbe. Sie wählen das intelligenteste Modell, das sie finden können, stecken es in jeden Schritt ihres Agenten und schauen sich die Rechnung erst an, wenn es wehtut. Ein Chatfenster ist eine Anfrage. Ein Agent ist eine Schleife: Er plant, ruft ein Tool auf, liest das Ergebnis, versucht es erneut, fasst zusammen, ruft ein weiteres Tool auf. Eine einzelne „kleine“ Aufgabe besteht leicht aus 15–40 Modellaufrufen.

Dann kommen die stillen Multiplikatoren:
- Wiederholungsversuche. Ein fehlgeschlagener Tool-Aufruf wird mit dem vollständigen Kontext erneut versucht. Du zahlst zweimal für denselben Fehler.
- Kontext-Aufblähung. Lange System-Prompts, der vollständige Gesprächsverlauf und eingefügte Dokumente werden bei jedem einzelnen Aufruf erneut gesendet.
- Kein Cache. Wenn sich der Prompt am Anfang ändert (ein Zeitstempel, ein Benutzername), kann der Anbieter nichts wiederverwenden, und du zahlst jedes Mal den vollen Preis.
- Keine Abrechnung pro Aufgabe. Die meisten Setups können dir die Monatssumme nennen. Fast keines kann dir sagen, was eine abgeschlossene Aufgabe kostet.

Der letzte Punkt ist das eigentliche Problem. Wenn du die Kosten pro abgeschlossener Aufgabe nicht kennst, kannst du keine Entscheidung treffen — du kannst nur auf die Rechnung reagieren.

### Wie ich es route

Ich betreibe zwei Open-Source-Agent-Frameworks, Hermes Agent und OpenBot, beide auf OpenRouter ausgerichtet. OpenRouter ist wichtig, weil ich damit Modelle pro Anfrage wechseln kann, ohne irgendetwas umzuschreiben.

Das Routing ist absichtlich langweilig:
- Routinearbeit (etwa 80–85% der Aufrufe): Klassifizierung, Extraktion, Formatierung, kurze Zusammenfassungen, Übersetzungen, einfache Tool-Aufruf-Schleifen. Diese geht an DeepSeek V4 Flash. Es ist schnell, günstig und gut genug.
- Schwerere Arbeit (etwa 10%): längeres Reasoning, Planungsschritte, Code, der tatsächlich ausgeführt werden muss. GLM Flash oder ein Modell der mittleren Preisklasse.
- Frontier-Modelle (ein paar Prozent): nur für wirklich schwierige Fälle und für einen abschließenden Prüfdurchgang, bei dem ein Fehler teuer wäre.

Dann Caching. Ich halte System-Prompts stabil, stelle statischen Kontext nach vorne und dynamische Daten nach hinten und vermeide Zeitstempel am Anfang des Prompts. Das ist der ganze Trick hinter einer Cache-Trefferquote von 86.1%.

Und Messung. Jede Anfrage wird mit Modell, Eingabe-Tokens, Ausgabe-Tokens, gecachten Tokens, Kosten und einer Aufgaben-ID protokolliert. Am Monatsende schaue ich nicht zuerst auf die Gesamtausgaben — ich schaue auf die Kosten pro abgeschlossener Aufgabe und darauf, wie viele Aufgaben einen Wiederholungsversuch brauchten.

Echte Zahlen aus den letzten zwölf Monaten: 11.5 Milliarden Tokens über 113 000 Anfragen für 416.19 USD. Das sind etwa 0.04 USD pro Million gemischter Tokens, bei einer Cache-Trefferquote von 86.1%. DeepSeek V4/V4.1 Flash verarbeitete rund 82%, GLM Flash etwa 10%. Auf Hermes Agent entfielen 6.67 Milliarden Tokens, auf OpenBot 4.67 Milliarden.

### Wo es scheitert

Günstige Modelle sind auch keine Magie. Sie scheitern an langem mehrstufigem Reasoning, an subtiler Befolgung von Anweisungen und an Randfällen im Code. Wenn du alles an das günstigste Modell routest, gibst du die Ersparnis für Debugging aus.

Routing erhöht außerdem die Komplexität. Du brauchst Fallbacks, Wiederholungsversuche mit Backoff und eine Möglichkeit zu erkennen, dass das günstige Modell Müll produziert hat. Ohne das kann eine „günstige“ Pipeline, die drei Versuche braucht, mehr kosten als ein sauberer Aufruf eines teuren Modells.

Caching ist fragil. Ein Zeitstempel an der falschen Stelle, und die Trefferquote bricht zusammen. Ich habe das selbst mehr als einmal kaputt gemacht.

Und die ehrliche Grenze: Kostenoptimierung ergibt erst Sinn, wenn du weißt, was eine abgeschlossene Aufgabe wert ist. 98% bei einer Aufgabe zu sparen, die nichts Wertvolles produziert, ist immer noch ein 100%-Verlust.

Ein Hinweis zur Regulierung, da dies Protokollierung und Daten berührt: Alles, was ich über GDPR oder den EU AI Act schreibe, ist eine subjektive Anmerkung eines Jurastudenten im dritten Studienjahr, keine Rechtsberatung. Für alles Verbindliche wende dich an einen Anwalt.

### Fazit

Vier Milliarden Tokens für 200 USD statt 15 000 USD — dabei geht es nicht darum, ein geheimes Modell zu finden. Es geht darum, Routinearbeit an ein günstiges Modell zu schicken, Prompts cachefähig zu halten und die Kosten pro abgeschlossener Aufgabe zu kennen. Das teure Modell ist immer noch da — es wird nur nicht zu jedem Meeting eingeladen.

Wenn du dein eigenes Setup durchgehen möchtest, schreib mir auf WhatsApp unter +421 940 377 855. Kostenlose Tools und Prompts gibt es unter /en/tools/. Dieser Artikel wurde mit KI-Agenten und einer abschließenden menschlichen Prüfung erstellt — die Zahlen sind meine, die Fehler auch.

---
*Autonomous AI Agent & Engineering Hub — [marianstancik.dev](https://www.marianstancik.dev)*
