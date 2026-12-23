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
- Sicherung: speichern (zum Beispiel in Google Drive und per E-Mail), die Datei danach wieder einspielen.
- Sprachaufnahme, PIN und Fingerabdruck, Zurück-Taste.

## 2. Google-Play-Konto

**Entschieden (Uwe, 23.12.2026): persönliches Konto.** Die App ist ein Arbeitsheft zur Selbstreflexion und keine medizinische App. Eine D-U-N-S-Nummer ist nicht nötig.

**Das brauchst du:**

- Google-Konto, Ausweis, Adresse und Zahlungsmittel für die einmalige Gebühr (laut Fachseiten 25 US-Dollar). Öffentlich sichtbar sind später Name, Land und E-Mail-Adresse.
- **Einmal ein echtes Android-Handy** ab Android 10. Google verlangt diese Prüfung bei neuen persönlichen Konten, bevor die App in den Store darf. Du meldest dich dort in der App „Play Console“ an und bestätigst. Laut Google dauert das weniger als eine Minute.
- **12 Testpersonen mit Android-Handy**, die 14 Tage ohne Unterbrechung im geschlossenen Test angemeldet bleiben. Lade lieber ein paar mehr ein. Google fragt danach, wie getestet wurde und was du geändert hast, und prüft meist bis zu sieben Tage.

**Patientinnen und Patienten nicht als Testpersonen eintragen.** Damit gäbst du Google ihre Adressen. Das berührt deine Schweigepflicht. Geeignet sind Familie, Freundeskreis, Kolleginnen und Kollegen.

**Restrisiko:** Google verlangt für „Health apps, such as medical apps“ ein Organisationskonto. Stuft Google die App bei der Prüfung so ein, wäre doch eines nötig. Deshalb müssen alle Angaben und Texte durchgehend zu Selbstreflexion und Entspannung passen.

## 3. In den Play Store

1. App bauen: `npx eas-cli@latest build --platform android --profile production`.
2. Die Datei beim ersten Mal von Hand in der Play Console hochladen, zuerst als internen Test, danach als geschlossenen Test mit den 12 Testpersonen.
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
- Prüfung mit echtem Handy: https://support.google.com/googleplay/android-developer/answer/14316361
- Testpflicht: https://support.google.com/googleplay/android-developer/answer/14151465
- Erklärung zu Gesundheits-Apps: https://support.google.com/googleplay/android-developer/answer/14738291
- Hinweis in der Beschreibung: https://support.google.com/googleplay/android-developer/answer/16679511
- Registrierung außerhalb des Play Store: https://developer.android.com/developer-verification/guides
- Testdatei bauen: https://docs.expo.dev/build-reference/apk/
