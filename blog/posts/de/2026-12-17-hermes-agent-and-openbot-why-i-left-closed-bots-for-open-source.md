# Hermes Agent und OpenBot: Warum ich geschlossene Bots für Open Source aufgegeben habe

> **Published:** 2026-12-17  
> **Author:** Marian Stancik  
> **Summary:** Geschlossene Bot-Plattformen wirken günstig, bis man Modelle wechseln, Daten migrieren oder einen Workflow exportieren muss. Hier sind die echten Zahlen aus einem Jahr mit Hermes Agent und OpenBot.

---

17. Dezember 2026
  Hermes Agent
  6 Min. Lesezeit
  Von Marian Stancik

### Hermes Agent und OpenBot: Warum ich geschlossene Bots für Open Source aufgegeben habe

In den letzten 12 Monaten haben meine Agenten 113,000 Anfragen und 11.5 Milliarden Tokens für $416.19 bearbeitet – grob $0.04 pro Million Tokens im Durchschnitt, bei einer Cache-Trefferquote von 86.1%. Nichts davon lief auf einer geschlossenen Bot-Plattform. Hier ist, was sich tatsächlich geändert hat, als ich zu Open Source gewechselt bin, und wo es noch weh tut.

### Geschlossene Bots wirken günstig, bis man versucht, sie zu verlassen

Der Pitch ist immer derselbe: registrieren, Ihre Tools verbinden, fertig. Der erste Monat fühlt sich großartig an. Dann summieren sich die kleinen Dinge.

- Preise pro Sitzplatz und pro Nachricht, die schneller wachsen als die Arbeit, die Sie delegieren.

- Das Modell wird für Sie ausgewählt. Wenn ein günstigeres oder besseres Modell erscheint, warten Sie darauf, dass der Anbieter es übernimmt.

- Ihre Daten und Workflows liegen auf dem Server von jemand anderem, in einem Format, das Sie nicht exportieren können.

- Keine echte Telemetrie. Sie sehen eine Monatsrechnung, aber nicht, welche Aufgabe die Tokens verbraucht hat.

- Abschaffung. Eine Funktion, um die Sie Ihre Routine herumgebaut haben, verschwindet in einem Changelog.

Die Rechnung ist nicht der teure Teil. Der teure Teil ist, dass ein Umzug nach sechs Monaten Aufbau im Produkt von jemand anderem mehr kostet als zu bleiben. Das ist Vendor-Lock-in, und es passiert leise.

### Was ich jetzt betreibe: Hermes Agent und OpenBot

Ich habe den geschlossenen Stack durch zwei Open-Source-Komponenten ersetzt, die unterschiedliche Aufgaben erfüllen.

Hermes Agent ist die Orchestrierungsschicht. Er führt geplante Jobs aus, ruft Tools auf, behält den Speicher zwischen Läufen und läuft auf einem kleinen VPS, den ich kontrolliere. Im letzten Jahr hat er 6.67 Milliarden Tokens verarbeitet.

OpenBot – eine Open-Source-Alternative zum Grok-Bot – ist das Frontend für Konversation und Automatisierung. Es wird selbst gehostet, verbindet sich mit meinen eigenen Dateien und Tools und hat 4.67 Milliarden Tokens verarbeitet.

Beide sind modellagnostisch. Alles läuft über OpenRouter, daher ist ein Modellwechsel eine Konfigurationsänderung und kein Migrationsprojekt. In der Praxis: DeepSeek V4/V4.1 Flash für etwa 82% des Verkehrs, GLM Flash für etwa 10% und kleine Modelle für den Rest.

Zwei Zahlen sind wichtiger als die Modellwahl:

- 86.1% Cache-Trefferquote. Stabile System-Prompts, sich ändernde Daten werden ans Ende des Kontexts geschoben. Diese eine Gewohnheit hat die Rechnung stärker gesenkt als jeder Modellwechsel.

- $0.04 pro Million Tokens im Durchschnitt. Zum Vergleich: 4 Milliarden Tokens haben mich auf DeepSeek über OpenRouter rund $200 gekostet. Dasselbe Volumen auf den teuersten Modellen würde etwa $15,000 kosten.

Was tatsächlich delegiert wird: Erstentwürfe von Artikeln wie diesem, Recherche-Zusammenfassungen, Inbox-Triage, Uptime- und SEO-Prüfungen und die Publishing-Pipeline. Jede Ausgabe wird vor der Veröffentlichung weiterhin von einem Menschen gegengelesen.

### Wo es bricht und worauf man achten sollte

Open Source ist nicht kostenlos. Sie zahlen mit Stunden statt mit Rechnungen.

- Sie sind das Ops-Team. Updates, Backups, API-Schlüssel, Logs, Monitoring – alles Ihre Sache. Planen Sie ein paar Stunden pro Monat ein, am Anfang mehr.

- Agenten scheitern selbstbewusst. Sie produzieren eine saubere, gut formatierte, falsche Antwort. Behalten Sie kleine Testfälle, lesen Sie die Logs und lassen Sie einen Agenten niemals ohne Prüfung veröffentlichen.

- Berechtigungen sind Ihre Aufgabe. Getrennte Schlüssel pro Tool, minimale Rechte, kein Root. Ein Bot mit Vollzugriff ist ein Risiko, kein Feature.

- Ständige Prompt-Änderungen töten das Caching. Wenn Ihre Cache-Trefferquote sinkt, verdreifacht sich Ihre Rechnung, bevor Sie es merken.

- Ein unordentlicher Prozess bleibt unordentlich. Ein Agent repariert keinen kaputten Workflow, er führt ihn nur schneller und lauter aus.

Eine rechtliche Anmerkung, weil sie zur Sprache kommt: Ich bin Jurastudent im dritten Studienjahr, kein Anwalt, und ich gebe gesetzlich keine Rechtsberatung. Alles hier zu DSGVO oder EU AI Act ist eine persönliche Anmerkung – für echte Rechtsfragen beauftragen Sie einen Anwalt. Und um transparent zu sein: Dieser Artikel wurde mit KI-Agenten entworfen und vor der Veröffentlichung von einem Menschen geprüft.

### Fazit

Geschlossene Bots sind in Ordnung, bis Sie etwas ändern müssen – das Modell, den Preis, den Datenstandort, den Workflow. Open Source kostet Sie anfangs Zeit und gibt Ihnen die Möglichkeit, jeden Teil auszutauschen, ohne um Erlaubnis zu fragen. Für mich hat sich dieser Tausch gelohnt: 11.5 Milliarden Tokens, $416, und niemand kann mein Setup im nächsten Quartal abschaffen.

Wenn Sie sich über Ihr eigenes Setup austauschen möchten, schreiben Sie mir auf WhatsApp unter +421 940 377 855, oder probieren Sie zuerst die kostenlosen Tools unter /sk/tools/ aus.

---
*Autonomous AI Agent & Engineering Hub — [marianstancik.dev](https://www.marianstancik.dev)*
