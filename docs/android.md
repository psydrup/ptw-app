# PTW App: Weg zu Android

Stand: 23. Dezember 2026. Entwurf für Uwe. Baut auf `docs/testflight.md` auf (Store-Texte, Hinweise zur Zweckbestimmung).

## 1. Zuerst auf einem Android-Handy testen (ohne Google-Konto für Entwickler)

1. App bauen: `npx eas-cli@latest build --platform android --profile preview`. Du meldest dich dabei mit deinem Expo-Konto an. Beim ersten Mal legt Expo den Signaturschlüssel an und bewahrt ihn auf.
2. Expo zeigt danach einen Link. Öffne ihn auf dem Android-Handy, lade die Datei und erlaube die Installation.

Google führt ab 2027 schrittweise ein, dass Apps auch außerhalb des Play Store von einem geprüften Anbieter registriert sein müssen. Für Deutschland haben wir kein genaues Datum gefunden. Für die Weitergabe an Patientinnen und Patienten ist der Play Store deshalb der verlässlichere Weg.

### Auf dem Handy zuerst prüfen

- Achtsamkeitsglocke bei gesperrtem Bildschirm. Android darf Mitteilungen im Stromsparmodus verzögern, die Glocke kann also später klingen als geplant.
- Erlaubnis für Mitteilungen: Die Frage muss beim Einschalten einer Erinnerung erscheinen.
- Tastatur: Verdeckt sie Textfelder weiter unten auf der Seite?
- Leiste unten: Liegt sie frei über den Systemtasten, auch bei der Bedienung mit drei Tasten?
- Sprachaufnahme, PIN und Fingerabdruck, Zurück-Taste.

## 2. Google-Play-Konto

**Empfehlung: Organisationskonto.** Google verlangt es für „Health apps, such as medical apps“. Ob ein Arbeitsheft zur Selbstreflexion darunterfällt, sagt Google nicht eindeutig: „Stress Management, Relaxation, Mental Acuity“ zählt als Gesundheit und Fitness, „Mental and Behavioral Health“ als Medizin. Weil die App von einer Psychotherapiepraxis kommt, ist das persönliche Konto ein Risiko.

| | Persönliches Konto | Organisationskonto |
|---|---|---|
| Voraussetzung | Ausweis und Adresse | zusätzlich D-U-N-S-Nummer der Praxis (kostenlos bei Dun & Bradstreet) |
| Testpflicht vor der Veröffentlichung | 12 Testpersonen, 14 Tage ohne Unterbrechung | Google nennt die Pflicht nur für persönliche Konten |
| Öffentlich sichtbar | Name, Land, E-Mail | Name, D-U-N-S-Nummer, Adresse, E-Mail, Telefon |
| Gebühr | einmalig (laut Fachseiten 25 US-Dollar) | gleich |

- Beantrage die D-U-N-S-Nummer nur direkt bei Dun & Bradstreet. Frag dort nach, wie der Eintrag für eine Einzelpraxis lauten muss. Name und Adresse müssen zum Google-Konto passen.
- **Patientinnen und Patienten nicht als Testpersonen mit E-Mail-Adresse eintragen.** Damit gäbst du Google ihre Adressen. Das berührt deine Schweigepflicht.

## 3. In den Play Store

1. App bauen: `npx eas-cli@latest build --platform android --profile production`.
2. Die Datei beim ersten Mal von Hand in der Play Console hochladen, zuerst als internen Test.
3. Angaben ausfüllen:

| Frage | Vorschlag |
|---|---|
| Kategorie | Gesundheit und Fitness |
| Erklärung zu Gesundheits-Apps | „Stress Management, Relaxation, Mental Acuity“. Nach der Fachprüfung festlegen. |
| Medizinprodukt | Nein, wie in der Zweckbestimmung. Nach der Fachprüfung festlegen. |
| Datensicherheit | Es werden keine Daten erhoben oder weitergegeben. |
| Werbung, Anmeldung | Nein |
| Datenschutz-Adresse | https://ptw-app.u-waldmann.workers.dev/datenschutz |
| Länder | nur Deutschland |

**Kurzbeschreibung (höchstens 80 Zeichen):** Dein digitales Arbeitsheft zur Selbstreflexion und Achtsamkeit.

**Beschreibung:** wie in `docs/testflight.md`. Google verlangt einen deutlicheren Hinweis, deshalb lautet der letzte Absatz hier:

> Die App ist kein Medizinprodukt. Sie dient nicht dazu, Krankheiten zu erkennen, zu behandeln, zu heilen oder zu verhindern, und ersetzt weder Psychotherapie noch ärztliche Hilfe. Sprich über gesundheitliche Entscheidungen immer mit deiner Therapeutin, deinem Therapeuten oder ärztlichem Personal. In akuter Gefahr wähle 112.

## 4. Technische Einstellungen

- Paketname `de.psychotherapiewaldmann.ptwapp`, wie auf dem iPhone. Nach dem ersten Hochladen nicht mehr änderbar.
- Googles automatische Sicherung ist abgeschaltet (`allowBackup: false`). Der Schlüssel zu den Einträgen verlässt das Gerät nicht, eine Sicherung wäre also nicht lesbar.
- Nicht gebrauchte Berechtigungen (Speicher, Einblenden über anderen Apps) sind gesperrt.

## Quellen

- Kontoart: https://support.google.com/googleplay/android-developer/answer/13634885
- Angaben für das Konto: https://support.google.com/googleplay/android-developer/answer/13628312
- Testpflicht: https://support.google.com/googleplay/android-developer/answer/14151465
- Erklärung zu Gesundheits-Apps: https://support.google.com/googleplay/android-developer/answer/14738291
- Hinweis in der Beschreibung: https://support.google.com/googleplay/android-developer/answer/16679511
- Registrierung außerhalb des Play Store: https://developer.android.com/developer-verification/guides
- Testdatei bauen: https://docs.expo.dev/build-reference/apk/
