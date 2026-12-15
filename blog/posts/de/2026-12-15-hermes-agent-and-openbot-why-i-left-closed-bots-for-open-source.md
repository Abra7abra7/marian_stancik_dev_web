# Hermes Agent und OpenBot: Warum ich geschlossene Bots für Open Source verlassen habe

> **Published:** 2026-12-15  
> **Author:** Marian Stancik  
> **Summary:** Geschlossene Agent-Plattformen wirken praktisch – bis man versucht, seine Daten wieder herauszuholen. Hier ist, warum ich zu Hermes Agent und OpenBot gewechselt bin – und was es tatsächlich kostet.

---

15. Dezember 2026
  Hermes Agent
  6 Min. Lesezeit
  Von Marian Stancik

### Hermes Agent und OpenBot: Warum ich geschlossene Bots für Open Source verlassen habe

### Das Problem: Bequemlichkeit, die dich still und leise einsperrt

Die meisten Leute wählen eine Agentenplattform so wie sie einen Handytarif wählen — whatever is easiest to sign up for. Ein geschlossener Bot gibt dir eine schöne UI, ein paar Integrationen und einen kostenlosen Tarif. Sechs Monate später laufen Workflows darüber, dein Team ist darauf geschult, und es gibt keinen sauberen Weg, irgendetwas davon zu exportieren.

Das ist die Falle. Geschlossene Agentenplattformen — der Grok bot, die meisten KI-Mitarbeiter-SaaS-Produkte und jeder Agenten-Builder, der deine Kreditkarte will, bevor er dir die Preise zeigt — haben alle dieselbe Form:

- Deine Prompts, dein Gedächtnis und deine Workflow-Logik liegen auf ihren Servern, in ihrem Format.

- Die Preise ändern sich ohne Vorwarnung, und du kannst nicht sehen, was die Kosten treibt.

- Die Modellwahl ist festgelegt — du bekommst, was auch immer sie ausgehandelt haben, nicht das, was für deine Aufgabe am günstigsten oder besten ist.

- Wenn sich die API ändert oder das Unternehmen die Richtung wechselt, brechen deine Automatisierungen und du kannst sie nicht reparieren.

Ich habe nichts gegen bezahlte Software. Ich habe etwas dagegen, für das Privileg zu bezahlen, nicht gehen zu können.

### So betreibe ich es jetzt: Hermes Agent + OpenBot

Ich habe meine Routinearbeit auf zwei Open-Source-Agenten-Frameworks verlagert: Hermes Agent für Orchestrierung und lang laufende Aufgaben und OpenBot als Open-Source-Alternative zum Grok bot — dieselbe Idee, mit einem Agenten zu chatten, der tatsächlich Dinge tun kann, aber du hostest ihn und du besitzt den Zustand.

Der Stack ist absichtlich langweilig:

- Hermes Agent — übernimmt geplante Jobs, mehrstufige Workflows und das Bindeglied zwischen Tools. Läuft auf einem kleinen VPS.

- OpenBot — das konversationelle Frontend. Liest Dateien, ruft Tools auf, schreibt Ergebnisse zurück.

- DeepSeek V4 Flash via OpenRouter — das Standardmodell. Günstig, schnell genug, gut bei Tool-Aufrufen.

- GLM Flash — Fallback für die Aufgaben, bei denen DeepSeek patzt.

Die Zahlen aus meinem eigenen OpenRouter-Dashboard über die letzten 12 Monate: 11.5 billion tokens über 113K Requests für insgesamt $416.19. Das sind $0.04 pro Million gemischter Tokens, bei einer Cache-Hit-Rate von 86%. Hermes Agent hat davon 6.67B verbraucht, OpenBot 4.67B.

Zum Vergleich: dasselbe Volumen auf den teuersten Frontier-Modellen hätte ungefähr $15,000 gekostet. Kein Tippfehler. Der Unterschied zwischen $416 und $15,000 ist nicht die Qualität — es ist die Wahl des richtigen Modells für die Aufgabe und aggressives Caching.

Das andere, was dir Open Source verschafft, ist die Fähigkeit zu sehen, was passiert. Wenn ein Workflow um 3 Uhr morgens fehlschlägt, lese ich die Logs. Wenn ein Modell teuer wird, tausche ich es in einer Konfigurationszeile aus. Wenn ich einen neuen Anbieter ausprobieren will, frage ich nicht um Erlaubnis.

### Wo es scheitert und worauf du achten solltest

Open-Source-Agenten sind nicht kostenlos in der Art, wie Menschen es hoffen. Eine ehrliche Liste:

- Du bist das Support-Team. Niemand wird deinen kaputten Workflow reparieren. Wenn du keinen Stack Trace lesen kannst, ist das nicht der Weg für dich — oder du planst jemanden ein, der es kann.

- Die Einrichtung dauert ein Wochenende, nicht fünf Minuten. Der erste funktionierende Agent ist langsam. Der zehnte ist schnell.

- Modellqualität zählt weiterhin. DeepSeek ist großartig für 80% der Aufgaben und merklich schlechter bei den anderen 20%. Ich behalte ein teureres Modell für die schwierigen Fälle und route explizit dorthin.

- Sicherheit ist deine Aufgabe. Ein Agent mit Dateizugriff und API-Schlüsseln ist eine echte Angriffsfläche. Least Privilege, getrennte Schlüssel, keine Produktionszugangsdaten auf derselben Maschine wie der Chat-Bot.

- KI ist ein Werkzeug, keine Magie. Sie wird einen kaputten Prozess nicht reparieren. Wenn dein Workflow für einen Menschen unklar ist, wird er auch für den Agenten unklar sein.

Noch etwas: Wenn deine Arbeit personenbezogene Daten berührt oder unter den EU AI Act fällt, hol dir einen echten Anwalt. Ich bin Jurastudent im dritten Jahr — ich finde dieses Zeug interessant, aber ich gebe keine Rechtsberatung, und ein Blogbeitrag sollte das auch nicht tun.

### Unterm Strich

Geschlossene Bots sind in Ordnung, bis sie es nicht mehr sind. Open-Source-Agenten kosten anfangs mehr Zeit und danach jeden Monat weniger — und du behältst deine Daten, deine Workflows und deine Fähigkeit zu gehen. Wenn du dich darüber austauschen willst, wie das für dein Setup aussieht, schreib mir auf WhatsApp unter +421 940 377 855, oder probiere zuerst die kostenlosen Tools unter /sk/tools/ aus.

Dieser Artikel wurde mit Hilfe von KI-Agenten erstellt und vor der Veröffentlichung von einem Menschen geprüft.

---
*Autonomous AI Agent & Engineering Hub — [marianstancik.dev](https://www.marianstancik.dev)*
