# PTW App: Weg zu TestFlight

Stand: 23. Dezember 2026. Entwurf für Uwe.

Zur Medizinprodukt-Frage gibt es eine eigene Einschätzung („PTW-App-Medizinprodukt-Einschaetzung.pdf“). Die empfohlenen Änderungen sind umgesetzt, die Fachprüfung steht noch aus. Neue Funktionen und alle Store-Texte müssen zur Zweckbestimmung unter „Über die App“ passen.

## 1. Schritt für Schritt zu TestFlight

### Das machst du

1. **Apple-Account vorbereiten.** Apple-Account mit Zwei-Faktor-Anmeldung und eigene Kreditkarte.
2. **Apple Developer Program beitreten:** https://developer.apple.com/programs/enroll/ (99 US-Dollar im Jahr, Preis in Euro steht bei der Anmeldung). Als Einzelpraxis meldest du dich als **„Individual / Sole Proprietor“** an. Eine D-U-N-S-Nummer brauchst du dafür nicht. Trag deinen echten Namen ein, nicht den Praxisnamen. Er steht später als Anbieter im Store.
3. **Kostenloses Expo-Konto anlegen:** https://expo.dev/signup. Dort wird die iPhone-App gebaut, du brauchst keinen Mac.
4. **Mir Bescheid geben.** Passwörter schickst du mir bitte nie. Du meldest dich beim ersten Mal selbst an.

### Das machen wir dann zusammen (etwa eine halbe Stunde)

5. App bauen: `npx eas-cli@latest build --platform ios --profile production`. Dabei fragt Expo nach deiner Apple-Anmeldung und legt die Zertifikate an.
6. Hochladen: `npx eas-cli@latest submit --platform ios`.
7. In App Store Connect die Texte aus Teil 2 eintragen.
8. **Zuerst nur du selbst** testest auf deinem iPhone. Dafür ist keine Prüfung durch Apple nötig.
9. Dann eine externe Testgruppe anlegen. Apple prüft den ersten Build, danach können bis zu 10.000 Personen mitmachen.

### Worauf du achten solltest

- **Lade Patientinnen und Patienten nur über den öffentlichen Link ein, nicht per E-Mail.** Bei einer E-Mail-Einladung gibst du Name oder Adresse an Apple weiter. Das berührt deine Schweigepflicht. Den Link gibst du in der Sitzung weiter.
- **Apple kann die Anmeldung als Einzelperson beanstanden.** Die Regel 5.1.1 (ix) sagt, dass Apps für Gesundheitsleistungen von einer Organisation kommen sollen. Als Einzelpraxis geht das nicht ohne eigene Rechtsform. Unser Argument steht in Teil 2 bei den Prüfhinweisen. Sicher ist das Ergebnis nicht.
- **Ein Test-Build läuft nach 90 Tagen ab.** Vorher muss ein neuer kommen, sonst öffnet sich die App nicht mehr.
- **Vor einem Handywechsel eine Sicherung speichern** (Infos > Meine Daten). Ohne die Datei und ihr Passwort sind die Einträge auf dem neuen Handy weg.
- **Die Achtsamkeitsglocke** klingt von selbst nur in der Handy-App. Teste sie auf dem iPhone zuerst, auch mit gesperrtem Bildschirm.
- **Die Atemmeditation** steht unter einer Lizenz nur für nicht kommerzielle Nutzung. Ersetze sie am besten durch deine eigene Aufnahme.

## 2. Texte für App Store Connect (Entwürfe)

Die Formulierungen folgen der Zweckbestimmung in der App.

**Name:** PTW App (Apple vergibt jeden Namen nur einmal. Ersatz: „PTW App – Praxis Waldmann“)

**Untertitel:** Dein Heft zur Selbstreflexion

**Bundle-ID (Vorschlag):** `de.psychotherapiewaldmann.ptwapp`. Nach dem ersten Hochladen nicht mehr änderbar.

**Kategorie:** Gesundheit und Fitness (nicht „Medizin“)

**Beschreibung:**

> Die PTW App ist ein digitales Arbeitsheft zur Selbstreflexion und für dein persönliches Wohlbefinden. Die Praxis Psychotherapie Waldmann stellt sie ihren Patientinnen und Patienten begleitend zur Verfügung.
>
> Du findest hier Arbeitsblätter, um über dich, deine Beziehungen und deine Stärken nachzudenken, Achtsamkeits- und Entspannungsübungen zum Anhören, ein Dankbarkeitstagebuch, deine eigenen Ziele und eine Achtsamkeitsglocke, die dich am Tag zum Innehalten einlädt.
>
> Alles, was du einträgst, bleibt auf deinem Gerät. Es gibt kein Konto, keine Werbung und kein Tracking. Auch die Praxis kann deine Einträge nicht sehen.
>
> Die App stellt keine Diagnosen und gibt keine Behandlungsempfehlungen. Sie ist kein Medizinprodukt und ersetzt weder Psychotherapie noch ärztliche Hilfe. Sprich über gesundheitliche Entscheidungen immer mit deiner Therapeutin, deinem Therapeuten oder ärztlichem Personal. In akuter Gefahr wähle 112.

**Schlüsselwörter:** Selbstfürsorge,Achtsamkeit,Dankbarkeit,Tagebuch,Ressourcen,Übungen,Ziele,Atem,Klangschale

**Beta-Beschreibung (TestFlight, Pflichtfeld):**

> Testversion des digitalen Arbeitshefts der Praxis Psychotherapie Waldmann. Bitte probiere die Bereiche in Ruhe aus und schreib, was unklar ist oder nicht funktioniert. Bitte schick keine persönlichen Inhalte und keine Bildschirmfotos mit deinen Einträgen mit: Rückmeldungen laufen über Apple.

**Datenschutz-Adresse:** https://ptw-app.u-waldmann.workers.dev/datenschutz

**Support-Adresse:** https://www.psychotherapie-waldmann.de

**Rückmeldungen an:** sekretariat@psychotherapie-waldmann.de

**Hinweise für die Prüfung (Englisch):**

> This app is a digital workbook for self-reflection and personal well-being, offered by one psychotherapy practice to its patients. The developer is the licensed psychotherapist who runs the practice as a sole proprietor, so there is no separate legal entity. The app is not a medical device. It does not diagnose, treat or monitor any condition and gives no treatment recommendations. It contains worksheets, audio exercises, a personal journal and an optional mindfulness bell (local notifications). All entries are encrypted and stored only on the device. There is no account, no server for user data and no tracking. No login is needed. Emergency numbers are available in the app under Infos > Hilfe in Krisen.

### Datenschutz-Angaben und Fragen von Apple

| Frage | Antwort |
|---|---|
| Werden Daten erhoben? | Nein, „Data Not Collected“. Die App selbst schickt nichts ab. |
| Tracking? | Nein |
| Verschlüsselung? | Ja, Standardverfahren zusätzlich zu dem von Apple. |
| Vertrieb in Frankreich? | Nein. Nur Deutschland auswählen, dann braucht es keinen Nachweis. |
| Reguliertes Medizinprodukt? | Nein, wie in der Zweckbestimmung. Am besten nach der Fachprüfung ankreuzen. |
| Altersfreigabe, medizinische Inhalte? | Ja, ehrlich angeben. |
| Mikrofon, Mitteilungen, Face ID? | Nur auf Wunsch, deutsche Texte sind hinterlegt. |

## Quellen

- Apple-Prüfregeln: https://developer.apple.com/app-store/review/guidelines/
- Apple-Anmeldung: https://developer.apple.com/support/enrollment/
- TestFlight: https://developer.apple.com/help/app-store-connect/test-a-beta-version/overview-of-testflight/
- Angabe zum Medizinprodukt-Status im Store: https://www.macrumors.com/2026/03/26/app-store-medical-device-status/
- Verschlüsselung: https://developer.apple.com/help/app-store-connect/reference/app-information/export-compliance-documentation-for-encryption/
