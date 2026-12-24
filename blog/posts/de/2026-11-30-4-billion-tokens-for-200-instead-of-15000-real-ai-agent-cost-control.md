# Budget-Leitplanken für Agenten: billige Aufgaben günstig routen, teure teuer halten

> **Published:** 2026-11-30  
> **Author:** Marian Stancik  
> **Summary:** Jede Agentenaufgabe auf einem Frontier-Modell laufen zu lassen, ist der Grund, warum Budgets verschwinden. Hier ist das Routing-Setup, das meine Token-Rechnung um ~98% gesenkt hat – und wie ich messe, ob es sich auszahlt.

---

30. November 2026
  AI Agents
  6 Min. Lesezeit
  Von Marian Stancik

### Budget-Leitplanken für Agenten: billige Aufgaben günstig routen, teure teuer halten

KI-unterstützt · menschlich bearbeitet · Disclaimer

Letzten Monat haben meine Agenten etwa 4 Milliarden Tokens verarbeitet. Die OpenRouter-Rechnung lag bei ungefähr $200. Dasselbe Volumen auf den teuersten Frontier-Modellen wäre irgendwo bei $15,000 gelandet. Gleiche Aufgaben, gleiche nützliche Ausgabe — eine Lücke von etwa 98%, die aus dem Routing kommt, nicht aus einem geheimen Prompt.

Über die letzten 12 Monate sieht das Gesamtbild so aus: 11.5 Milliarden Tokens, 113,000 Anfragen, insgesamt $416.19. Das ergibt einen gemischten Preis von $0.04 pro Million Tokens, bei einer Cache-Trefferquote von 86.1%. Hermes Agent hat 6.67 Milliarden dieser Tokens verarbeitet, OpenBot 4.67 Milliarden.

### Das Problem: ein teures Modell für jede Aufgabe

Die meisten Leute, mit denen ich spreche, verdrahten ein Modell in alles und schauen nie wieder hin. Normalerweise ist es das größte, teuerste, weil es sich sicherer anfühlt. Dann wundern sie sich, warum ein Monat Agentenarbeit mehr kostet als ein Gebrauchtwagen.

Die Rechnung ist langweilig und brutal. Eine Agentenschleife ist nicht eine Anfrage — sie umfasst 20, 40, manchmal 80 Schritte, und jeder Schritt sendet den Kontext erneut. Eine Aufgabe, die auf dem Bildschirm klein aussieht, kann leicht 150,000 bis 250,000 Tokens umfassen, sobald Tools, Verlauf und Dateiinhalte enthalten sind. Bei Frontier-Input-Preisen von $10 bis $15 pro Million Tokens sind das $2 bis $4 für eine einzige Aufgabe. Wenn du 100 Aufgaben pro Tag ausführst, bist du bei $200 bis $400 täglich, bevor überhaupt jemand fragt, ob die Aufgabe dieses Modell gebraucht hätte.

Und hier ist der Teil, der wehtut: Die meisten dieser Schritte sind nicht schwer. Dateien umbenennen, ein Postfach sortieren, drei Felder aus einer Rechnung ziehen, eine Antwort in einem bekannten Ton entwerfen, prüfen, ob eine Seite 200 zurückgegeben hat. Dafür Frontier-Preise zu zahlen ist, als würde man einen Chirurgen anheuern, um Kartoffeln zu schälen.

### Wie ich es mache: nach Aufgabe routen, nicht nach Gewohnheit

Alles läuft über OpenRouter, wodurch ich Modelle pro Anfrage wechseln kann, ohne den Agenten neu zu schreiben. Die Aufteilung ist ungefähr:
- ~82% DeepSeek V4 Flash — der Standard-Worker. Routineextraktion, Klassifizierung, Entwerfen, Zusammenfassen, Tool-Aufrufe mit klaren Schemas.
- ~10% GLM Flash — günstige strukturierte Ausgabe, wenn ich ein etwas anderes Fehlerprofil möchte, meistens JSON-Extraktion.
- ~8% Frontier-Modelle — nur für wirklich schwieriges Reasoning, die abschließende Prüfung von etwas, das veröffentlicht wird, oder wenn das günstige Modell bei derselben Aufgabe zweimal fehlgeschlagen ist.

Zwei Regeln lassen das in der Praxis funktionieren.

1. Eskalieren statt vorab festlegen. Der Agent startet günstig. Wenn die Validierung zweimal fehlschlägt, eskaliert er eine Stufe und protokolliert, warum. Dieses Protokoll ist die wertvollste Datei im Projekt — nach ein paar Wochen weißt du genau, welche Aufgaben wirklich das teure Modell brauchen, und es sind fast nie so viele, wie du angenommen hast.

2. Halte den Prompt cachefähig. Meine Cache-Trefferquote von 86.1% ist kein Glück. Statische Anweisungen, Tool-Schemas und Referenzdokumente stehen unverändert oben im Prompt. Alles Dynamische — Zeitstempel, IDs, Benutzereingaben — kommt nach unten. Sobald du 
```
Current time: 14:32:07
```
 in die erste Zeile setzt, zahlst du bei jedem einzelnen Schritt den vollen Preis für den gesamten Kontext.

Es zu messen ist einfach. Ich protokolliere eingehende Tokens, ausgehende Tokens, Modell, Cache-Treffer, Latenz und — am wichtigsten — ob die Aufgabe tatsächlich erfolgreich war. Kosten pro erfolgreicher Aufgabe sind die einzige Zahl, die es wert ist, optimiert zu werden. Kosten pro Million Tokens sind eine Vanity-Metrik, wenn deine Erfolgsquote sinkt.

### Wo es bricht und worauf du achten solltest

Günstige Modelle sind keine kleinen Versionen teurer Modelle. Sie scheitern anders.
- Langes mehrstufiges Reasoning. DeepSeek Flash ist bei einem klaren Schritt gut. Gib ihm einen Zwölf-Schritte-Plan mit Abhängigkeiten, und es beginnt, Dinge zu überspringen. Dafür ist die Eskalationsstufe da.
- Retry-Schleifen fressen die Einsparungen. Ein günstiges Modell, das viermal scheitert, kostet mehr als ein sauberer Frontier-Aufruf. Begrenze Wiederholungen auf zwei und eskaliere dann.
- Stille Qualitätsverschlechterungen. Niemand schreibt dir eine E-Mail, wenn die Ausgabe etwas schlechter wird. Halte 30 bis 50 feste Testfälle bereit und führe sie nach jeder Modell- oder Prompt-Änderung aus. Meine haben zwei Regressionen gefunden, die ich mit bloßem Auge nie bemerkt hätte.
- Cache-Misses durch kleine Änderungen. Wenn du den System-Prompt umformulierst, wird der Cache ungültig. Bündele Prompt-Änderungen, statt sie täglich anzupassen.
- Nicht jede Workload ist tokenintensiv. Wenn du 200 Anfragen pro Monat ausführst, spielt nichts davon eine Rolle. Optimiere, wenn die Rechnung real ist.

Eine ehrliche Anmerkung zur rechtlichen Seite: Ich bin Jurastudent im dritten Jahr, kein Anwalt, und ich gebe keine Rechtsberatung. Alles, was ich über den EU AI Act oder die DSGVO schreibe, ist eine persönliche Anmerkung — bei tatsächlichen Compliance-Fragen wende dich an einen Anwalt. Zur Transparenz: Dieser Artikel und die Website werden mit KI-Agenten und abschließender menschlicher Prüfung erstellt — genau darum geht es in Artikel 50.

### Fazit

KI ist ein Werkzeug, keine Magie, und die Rechnung zeigt das. Routinearbeit über OpenRouter an DeepSeek zu routen, hat meine Mischkosten auf etwa $0.04 pro Million Tokens gesenkt — rund 98% unter dem Betrieb von allem auf Frontier-Modellen — ohne sichtbaren Rückgang bei der Arbeit, die tatsächlich ausgeliefert wird.

Wenn du dich über dein eigenes Setup austauschen möchtest, schreib mir auf WhatsApp unter +421 940 377 855. Unter /en/tools/ gibt es außerdem kostenlose Prompts und Tools, wenn du lieber selbst anfangen möchtest.

---
*Autonomous AI Agent & Engineering Hub — [marianstancik.dev](https://www.marianstancik.dev)*
