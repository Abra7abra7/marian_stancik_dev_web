# Hermes Agent und OpenBot: Warum ich geschlossene Bots zugunsten von Open Source verlassen habe

> **Published:** 2026-12-21  
> **Author:** Marian Stancik  
> **Summary:** Ein praktischer Vergleich von geschlossenen vs. Open-Source-Agent-Frameworks nach 12 Monaten: 11.5B Tokens für $416, 86% Cache-Hits und kein Anbieter, der meine Workflows kontrolliert.

---

21. Dezember 2026
  Hermes Agent
  6 Min. Lesezeit
  Von Marian Stancik

### Hermes Agent und OpenBot: Warum ich geschlossene Bots zugunsten von Open Source verlassen habe

KI-unterstützt · menschlich bearbeitet · Disclaimer

Ich habe meine Agenten vor etwa einem Jahr von geschlossenen Plattformen weggezogen. Nichts ist explodiert. Die Rechnung wurde kleiner, und ich musste keinen Anbieter mehr um Erlaubnis bitten, meinen eigenen Workflow zu ändern. Hier ist der ehrliche Vergleich nach 12 Monaten, 113,000 Anfragen und 11.5 Milliarden Tokens.

### Was geschlossene Agenten-Bots dich tatsächlich kosten

Geschlossene Bots sind am Anfang bequem. Du meldest dich an, fügst einen API-Schlüssel ein, und irgendetwas antwortet. Das Problem zeigt sich drei Monate später, wenn dieses Irgendetwas bereits geschäftskritisch ist.

- Du besitzt den Workflow nicht. Prompts, Memory, Tool-Definitionen und Zeitpläne leben in einem Dashboard von jemand anderem. Der Export ist eine CSV, kein System.

- Die Preise ändern sich ohne dich. Ein Modell wird abgekündigt, ein Tarif ändert sich, ein Rate Limit taucht auf. Du kannst das Modell nicht unter der Haube austauschen – du kannst es nur akzeptieren oder neu aufbauen.

- Deine Daten nehmen einen Umweg. Kundennachrichten, interne Dokumente und Logs laufen durch eine Pipeline, die du nicht einsehen kannst. Du bekommst eine Datenschutzerklärung, keine Logdatei.

- Debugging ist Rätselraten. Wenn der Bot Unsinn antwortet, siehst du weder den tatsächlich gesendeten Prompt noch den fehlgeschlagenen Tool-Aufruf oder den Retry, der dein Kontingent aufgefressen hat.

Nichts davon ist ein Skandal. Es ist einfach ein schlechter Tausch: Du mietest Bequemlichkeit und bezahlst mit Kontrolle.

### Wie ich es jetzt betreibe: Hermes Agent und OpenBot

Ich betreibe zwei Open-Source-Frameworks parallel. Hermes Agent übernimmt die Orchestrierung – lang laufende Jobs, geplante Aufgaben, Tool-Ketten, die einen Neustart überstehen müssen. OpenBot ist die konversationelle Seite, eine Open-Source-Alternative zu Grok bot: Es nimmt eine Nachricht entgegen, wählt Tools aus und antwortet. Beide laufen auf meiner eigenen Maschine, beide werden in Dateien konfiguriert, die ich lesen kann.

Die Modellschicht läuft über OpenRouter, daher ist ein Modellwechsel eine Ein-Zeilen-Änderung. Tatsächliche Aufteilung über 12 Monate: DeepSeek V4/V4.1 Flash für etwa 82% des Traffics, GLM Flash für etwa 10% und ein stärkeres Modell für den Rest.

Die Zahlen, gemessen statt geschätzt:

- 11.5 Milliarden Tokens über 113,000 Anfragen

- $416.19 insgesamt – das sind $0.04 pro 1M gemischter Tokens

- 86.1% Cache-Hit-Rate

- Aufteilung: Hermes Agent 6.67B Tokens, OpenBot 4.67B Tokens

Zur Einordnung: 4 Milliarden Tokens auf einem günstigen gerouteten Modell kosten ungefähr $200. Dasselbe Volumen auf den teuersten Frontier-Modellen landet bei nahezu $15,000. Gleiche Arbeit und bei Routineaufgaben die gleiche Ausgabequalität – ein Unterschied von 40–70× auf der Rechnung.

Die Cache-Hit-Rate ist der Teil, den Leute überspringen. 86.1% kommen nicht von einer magischen Einstellung. Sie kommen von der Prompt-Struktur: zuerst der stabile System-Prompt, dann die Tools, zuletzt der variable Nutzerinhalt. Ändere die Reihenfolge, und du zahlst jedes Mal den vollen Preis für jeden Token.

Und alles lebt in git – Prompts, Tool-Schemas, Cron-Jobs, Routing-Regeln. Wenn ein Update etwas kaputt macht, ist 
```
git revert
```
 der Rollback-Plan.

### Wo es bricht und worauf du achten solltest

Open Source ist nicht kostenlos. Es wird mit deiner Zeit im Voraus bezahlt.

- Du bist das Ops-Team. Updates, Migrationen, ein Anbieter, der um 2 Uhr nachts die API-Form ändert. Niemand ist außer dir auf Abruf.

- Die Einrichtung ist echte Arbeit. Zwei Wochenenden, bevor der erste Agent etwas Nützliches tat. Plane das ein.

- Günstige Modelle scheitern bei schwierigen Aufgaben stillschweigend. Mehrstufiges Reasoning und lange Tool-Ketten brechen zuerst. Route diese zu einem stärkeren Modell, statt das Framework verantwortlich zu machen.

- Ein Agent mit Shell-Zugriff ist eine geladene Waffe. Kapsle ihn in eine Sandbox ein, beschränke die API-Schlüssel, protokolliere jeden Tool-Aufruf.

- Regulierung gilt weiterhin. Nach EU AI Act Art. 50 solltest du offenlegen, dass Inhalte KI-generiert sind, und einen Menschen im Loop behalten. Ich bin Jurastudent im dritten Jahr, kein Anwalt – das sind subjektive Notizen, und für alles Ernsthafte brauchst du einen Rechtsanwalt.

Ebenfalls ehrlich: Dieser Artikel wurde mit KI-Agenten entworfen und von einem Menschen bearbeitet. Das ist das Modell, das ich tatsächlich empfehle – Agenten tippen, ein Mensch gibt frei.

### Unterm Strich

Open-Source-Agenten haben mich nicht über Nacht klüger oder schneller gemacht. Sie haben mir zwei Dinge gegeben, die ein geschlossener Bot niemals geben wird: eine Rechnung, die ich Zeile für Zeile lesen kann, und die Möglichkeit, alles zu ändern, ohne zu fragen. Das ist das ganze Argument.

Wenn du dich über dein eigenes Setup austauschen möchtest, schreib mir auf WhatsApp unter +421 940 377 855. Die kostenlosen Prompts und Tools findest du unter /en/tools/ – keine Registrierung, keine E-Mail-Erfassung.

---
*Autonomous AI Agent & Engineering Hub — [marianstancik.dev](https://www.marianstancik.dev)*
