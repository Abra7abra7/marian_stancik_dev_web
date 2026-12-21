# Token-Kosten von KI-Agenten: 4 Mrd. Tokens für 200 $ statt 15.000 $

> **Published:** 2026-12-11  
> **Author:** Marian Stancik  
> **Summary:** Gleiche Agentenarbeit, gleiche Ausgabe, 98 % niedrigere Rechnung. So funktioniert das Routing von Routineaufgaben an DeepSeek über OpenRouter — und wo es scheitert.

---

11. Dezember 2026
  AI Agents
  6 Min. Lesezeit
  Von Marian Stancik

### Token-Kosten von KI-Agenten: 4 Mrd. Tokens für 200 $ statt 15.000 $

KI-unterstützt · menschlich bearbeitet · Disclaimer

Vier Milliarden Tokens über DeepSeek auf OpenRouter kosteten mich rund 200 USD. Dasselbe Volumen auf den teuersten Frontier-Modellen landet bei nahezu 15,000 USD. Gleiche Aufgaben, gleiche Ausgabequalität für die routinemäßige Mehrheit der Arbeit — das Einzige, was sich änderte, war, wohin die Anfragen gingen.

### Warum die meisten Agent-Setups unbemerkt Geld verbrennen

Die meisten Menschen verbinden einen Agenten mit einem großen Modell und lassen es dabei. Es fühlt sich sicher an: das beste Modell, die besten Antworten. Dann kommt die Rechnung, und niemand kann erklären, welcher Workflow das Budget aufgefressen hat.

- Alles geht an das teuerste Modell. E-Mails sortieren, einen Titel umschreiben, ein Support-Ticket mit Tags versehen — alles zu Frontier-Preisen abgerechnet.

- Lange Prompts werden bei jedem Aufruf erneut gesendet. Vollständige Dokumente, Tool-Schemas, Anweisungen. Kein Caching, kein Kürzen, keine Wiederverwendung.

- Wiederholungen und Schleifen. Ein günstiges Modell, das dreimal scheitert, kann mehr kosten als ein guter Aufruf. Niemand zählt die Fehlschläge.

- Keine Kosten pro Aufgabe. Du kennst die Monatssumme. Du weißt nicht, dass ein Cron-Job für 40% davon verantwortlich ist.

- Der Rat „Verwende einfach das beste Modell“. Er ignoriert, dass die meiste Agentenarbeit langweiliges Hin- und Herschieben von Text ist, kein tiefes Reasoning.

Rechne mit Frontier-Preisen von rund 3.75 USD pro Million gemischter Tokens: Vier Milliarden Tokens sind 15,000 USD. Das ist kein Modellproblem. Das ist ein Routing-Problem.

### Wie ich die Arbeit route

Ich teile den Agenten-Traffic in zwei Spuren auf und halte sie absichtlich getrennt.

- Routine-Spur — DeepSeek V4 Flash über OpenRouter. Zusammenfassungen, Klassifizierung, Extraktion, Entwürfe, Übersetzung, Log-Triage, Code-Erstentwurf, Formatierung, Datenbereinigung.

- Harte Spur — ein Frontier-Modell, kleines Volumen. Architekturentscheidungen, kniffliges Debugging, endgültige Formulierungen, die veröffentlicht werden, alles, wo ein subtiler Fehler mehr kostet als die Tokens.

OpenRouter macht das praktikabel: ein API-Schlüssel, eine Rechnung, Modellwechsel durch Ändern eines Strings und Fallback, wenn ein Anbieter hakt. Ich muss keine fünf SDKs oder fünf Abrechnungsbeziehungen pflegen.

Der zweite Hebel ist Prompt-Caching. Zuerst der stabile Präfix — Anweisungen, Tool-Schemas, Referenzmaterial —, variabler Inhalt zuletzt. Meine 12-Monats-Telemetrie zu Hermes Agent und OpenBot: 11.5 Milliarden Tokens, 113K Anfragen, 416.19 USD insgesamt, etwa 0.04 USD pro Million gemischter Tokens, mit einer Cache-Trefferquote von 86.1%. Rund 82% dieses Traffics liefen auf DeepSeek Flash, 10% auf GLM Flash.

Der dritte Hebel ist Messung, und das ist der Teil, den Leute überspringen. Für jeden Workflow protokolliere ich eingehende Tokens, ausgehende Tokens, Kosten und ob die Aufgabe tatsächlich erfolgreich war. Einmal pro Woche schaue ich auf Kosten pro erfolgreicher Aufgabe, nicht auf Kosten pro Token. Ein Workflow, der pro Aufruf günstig ist, aber die Hälfte der Zeit scheitert, ist der teure. Diese eine Kennzahl hat mehr an meinem Setup verändert als jeder Modellwechsel.

Praktische Reihenfolge: zuerst instrumentieren, dann cachen, dann routen. Routing ohne Messung ist nur Raten mit zusätzlichen Schritten.

### Wo es scheitert und worauf du achten musst

- DeepSeek ist schwächer bei langem mehrstufigem Reasoning und feiner Nuance. Teste es an deinen eigenen Aufgaben, bevor du ihm etwas Wichtiges anvertraust.

- Die Routing-Schicht ist Code. Mehr Code bedeutet mehr Fehlerquellen. Du brauchst ein kleines Eval-Set, sonst bemerkst du Qualitätsdrift nicht.

- Günstige Modelle können in Schleifen geraten. Ein Modell, das bei einer schwierigen Aufgabe fünfmal wiederholt, kann mehr verbrennen als ein sauberer Frontier-Aufruf. Begrenze Wiederholungen.

- Caching stirbt bei dynamischen Prompts. Wenn du oben einen Zeitstempel oder eine zufällige ID einfügst, bekommst du null Cache-Treffer, und die Einsparungen verdampfen.

- Anbieter aktualisieren Modelle still und leise. Das Verhalten verschiebt sich. Behalte ein paar Regressionstests und führe sie nach Änderungen erneut aus.

- KI ist ein Werkzeug, keine Magie. Agenten scheitern weiterhin, halluzinieren weiterhin und brauchen weiterhin einen Menschen, der die Ausgabe liest. Günstigere Tokens beheben keinen schlecht gestalteten Workflow.

Eine Anmerkung zur Regulierung, da Kostendiskussionen oft in Compliance abdriften: Alle Bemerkungen zu DSGVO oder EU AI Act hier sind meine subjektiven Anmerkungen als Jurastudent im dritten Jahr. Ich gebe keine Rechtsberatung — für alles Verbindliche wende dich an einen Anwalt. Und zur Transparenz: Dieser Artikel und die Website werden mit KI-Agenten unter abschließender redaktioneller Kontrolle durch Menschen erstellt.

### Fazit

Du brauchst wahrscheinlich kein günstigeres Modell. Du musst aufhören, Routinearbeit an das teuerste zu schicken, und du musst wissen, was jeder Workflow pro erfolgreichem Ergebnis kostet. Wenn du das tust, ist eine Kostensenkung um 98% kein Trick, sondern nur Buchhaltung.

Wenn du dich über dein eigenes Setup austauschen möchtest, schreib mir auf WhatsApp unter +421 940 377 855. Kostenlose Tools und Prompts findest du unter /sk/tools/.

---
*Autonomous AI Agent & Engineering Hub — [marianstancik.dev](https://www.marianstancik.dev)*
