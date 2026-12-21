# PTW App: Medizinprodukt-Frage und Weg zu TestFlight

Stand: 21. Dezember 2026. Entwurf für Uwe.

## 1. Ist die App ein Medizinprodukt?

**Kurz:** In der jetzigen Form ist das nicht sicher auszuschließen. Der größte Teil der App ist unkritisch. Zwei Bausteine machen die Einordnung wackelig: die bilaterale Stimulation und die Skill-Vorschläge im Toleranzfenster. Ohne die Stimulation und mit einer festen Skill-Liste halte ich „kein Medizinprodukt“ für gut vertretbar. Das ist eine fachliche Einschätzung und keine Rechtsberatung.

### Worauf es rechtlich ankommt

- Entscheidend ist der Zweck, den du der App gibst. Dazu zählen auch die Texte in der App, auf der Homepage und im Store. Dient sie dazu, eine Krankheit zu erkennen, zu überwachen, zu behandeln oder zu lindern, ist sie ein Medizinprodukt.
- Der Satz „Das ist kein Medizinprodukt“ hilft nach Auskunft des BfArM nicht, wenn Texte oder Funktionen etwas anderes nahelegen.
- Reines Speichern, Anzeigen, Weitergeben und einfaches Nachschlagen macht Software nicht zum Medizinprodukt.
- Die EU-Leitlinie nennt als Medizinprodukte zum Beispiel eine App zur Behandlung von PTBS, eine App, die Depressionen erfasst und begleitet, und eine App, die aus Patientendaten persönliche Reha-Übungen vorschlägt. Reine Wellness- und Fitness-Apps fallen nicht darunter.
- Bei dir kommt erschwerend dazu: Die App richtet sich an Menschen in laufender Psychotherapie, nicht an die Allgemeinheit.

### Die Bausteine im Einzelnen

| Baustein | Risiko | Warum |
|---|---|---|
| Bilaterale Stimulation (Punkt und Ton) | hoch | Kernelement von EMDR, einer Behandlungsmethode für PTBS. Die App führt sie selbst aus. |
| Toleranzfenster mit Skill-Vorschlägen | mittel bis hoch | Die Person gibt ihren Zustand ein, die App wählt danach passende Maßnahmen aus, auch nach früheren Bewertungen. |
| Pendeln | mittel | Übung aus der Traumatherapie, aber ein fester Ablauf ohne Auswertung. |
| Bindungsstil-Test, Sprachen der Liebe | gering bis mittel | Die App rechnet ein Ergebnis aus, aber es geht nicht um eine Krankheit. |
| Frühwarnzeichen und Notfallkoffer | gering | Zeigt nur, was die Person selbst eingetragen hat. Es gibt keine Warnfunktion. |
| Arbeitsblätter, Ziele, Tagebuch, Audios, Erinnerungen | gering | Speichern, Anzeigen und Abspielen. |

### Was ich empfehle

1. **Bilaterale Stimulation herausnehmen.** Sie bleibt deiner Arbeit in der Sitzung vorbehalten.
2. **Toleranzfenster als Schaubild behalten, Skills als feste Liste zeigen.** Die Person liest selbst unter „Hochspannung“ oder „Abgeschaltet“ nach. Die App wählt nichts mehr aus.
3. **Einzelne Texte entschärfen.** Zum Beispiel „Sätze, die sie heilen“ und „So lernt dein Nervensystem …“. In „Über die App“ steht außerdem „wertet nichts aus“. Das stimmt wegen des Bindungsstil-Tests nicht ganz.
4. **Danach einmal prüfen lassen,** durch eine Kanzlei für Medizinprodukterecht. Verbindlich entscheidet das BfArM auf Antrag des Herstellers (§ 6 MPDG, in der Regel binnen drei Monaten, kostenpflichtig).

**Wichtig:** Die Frage gilt genauso für die Online-Version. Es kommt nicht darauf an, ob die App im Store steht, sondern ob du sie Patientinnen und Patienten gibst.

**Falls sie doch ein Medizinprodukt wäre:** Dann bräuchtest du mindestens eine CE-Kennzeichnung mit technischer Dokumentation und Qualitätsmanagement (Klasse I). Je nach Auslegung wäre es Klasse IIa, dann zusätzlich mit einer Benannten Stelle.

## 2. Schritt für Schritt zu TestFlight

### Das machst du

1. **Apple-Account vorbereiten.** Apple-Account mit Zwei-Faktor-Anmeldung und eigene Kreditkarte.
2. **Apple Developer Program beitreten:** https://developer.apple.com/programs/enroll/ (99 US-Dollar im Jahr, Preis in Euro steht bei der Anmeldung). Als Einzelpraxis meldest du dich als **„Individual / Sole Proprietor“** an. Eine D-U-N-S-Nummer brauchst du dafür nicht. Trag deinen echten Namen ein, nicht den Praxisnamen. Er steht später als Anbieter im Store.
3. **Kostenloses Expo-Konto anlegen:** https://expo.dev/signup. Dort wird die iPhone-App gebaut, du brauchst keinen Mac.
4. **Mir Bescheid geben.** Passwörter schickst du mir bitte nie. Du meldest dich beim ersten Mal selbst an.

### Das machen wir dann zusammen (etwa eine halbe Stunde)

5. App bauen: `npx eas-cli@latest build --platform ios --profile production`. Dabei fragt Expo nach deiner Apple-Anmeldung und legt die Zertifikate an.
6. Hochladen: `npx eas-cli@latest submit --platform ios`.
7. In App Store Connect die Texte aus Teil 3 eintragen.
8. **Zuerst nur du selbst** testest auf deinem iPhone. Dafür ist keine Prüfung durch Apple nötig.
9. Dann eine externe Testgruppe anlegen. Apple prüft den ersten Build, danach können bis zu 10.000 Personen mitmachen.

### Worauf du achten solltest

- **Lade Patientinnen und Patienten nur über den öffentlichen Link ein, nicht per E-Mail.** Bei einer E-Mail-Einladung gibst du Name oder Adresse an Apple weiter. Das berührt deine Schweigepflicht. Den Link gibst du in der Sitzung weiter.
- **Apple kann die Anmeldung als Einzelperson beanstanden.** Die Regel 5.1.1 (ix) sagt, dass Apps für Gesundheitsleistungen von einer Organisation kommen sollen. Als Einzelpraxis geht das nicht ohne eigene Rechtsform. Unser Argument steht in Teil 3 bei den Prüfhinweisen. Sicher ist das Ergebnis nicht.
- **Ein Test-Build läuft nach 90 Tagen ab.** Vorher muss ein neuer kommen, sonst öffnet sich die App nicht mehr.
- **Die Sicherung als Datei geht bisher nur im Browser.** Bis sie auch auf dem iPhone geht, sind die Einträge bei einem Handywechsel weg.
- **Die Atemmeditation** steht unter einer Lizenz nur für nicht kommerzielle Nutzung. Ersetze sie am besten durch deine eigene Aufnahme.

## 3. Texte für App Store Connect (Entwürfe)

Die Texte gehen davon aus, dass die Empfehlungen aus Teil 1 umgesetzt sind.

**Name:** PTW App (Apple vergibt jeden Namen nur einmal. Ersatz: „PTW App – Praxis Waldmann“)

**Untertitel:** Begleiter zwischen Sitzungen

**Bundle-ID (Vorschlag):** `de.psychotherapiewaldmann.ptwapp`. Nach dem ersten Hochladen nicht mehr änderbar.

**Kategorie:** Gesundheit und Fitness (nicht „Medizin“)

**Beschreibung:**

> Die PTW App begleitet dich in der Zeit zwischen deinen Sitzungen in der Praxis Psychotherapie Waldmann.
>
> Du findest hier Arbeitsblätter zum Nachdenken über dich selbst, Übungen zum Anhören, ein Dankbarkeitstagebuch, deine eigenen Ziele und einen Notfallkoffer, den du in ruhigen Zeiten selbst packst.
>
> Alles, was du einträgst, bleibt auf deinem Gerät. Es gibt kein Konto, keine Werbung und kein Tracking. Auch die Praxis kann deine Einträge nicht sehen.
>
> Die App stellt keine Diagnosen und ersetzt keine Therapie und keine ärztliche Hilfe. Sprich über gesundheitliche Entscheidungen immer mit deiner Therapeutin, deinem Therapeuten oder ärztlichem Personal. In akuter Gefahr wähle 112.

**Schlüsselwörter:** Selbstfürsorge,Achtsamkeit,Dankbarkeit,Tagebuch,Ressourcen,Übungen,Ziele,Atem,Notfallkoffer

**Beta-Beschreibung (TestFlight, Pflichtfeld):**

> Testversion der Begleit-App der Praxis Psychotherapie Waldmann. Bitte probiere die Bereiche in Ruhe aus und schreib, was unklar ist oder nicht funktioniert. Bitte schick keine persönlichen Inhalte und keine Bildschirmfotos mit deinen Einträgen mit: Rückmeldungen laufen über Apple.

**Datenschutz-Adresse:** https://ptw-app.u-waldmann.workers.dev/datenschutz

**Support-Adresse:** https://www.psychotherapie-waldmann.de

**Rückmeldungen an:** sekretariat@psychotherapie-waldmann.de

**Hinweise für die Prüfung (Englisch):**

> This app accompanies patients of one psychotherapy practice between their sessions. The developer is the licensed psychotherapist who runs the practice as a sole proprietor, so there is no separate legal entity. The app itself provides no treatment, no diagnosis and no remote care. It contains worksheets, audio exercises and a personal journal. All entries are encrypted and stored only on the device. There is no account, no server and no tracking. No login is needed. Emergency numbers are available in the app under Infos > Hilfe in Krisen.

### Datenschutz-Angaben und Fragen von Apple

| Frage | Antwort |
|---|---|
| Werden Daten erhoben? | Nein, „Data Not Collected“. Die App selbst schickt nichts ab. |
| Tracking? | Nein |
| Verschlüsselung? | Ja, Standardverfahren zusätzlich zu dem von Apple. |
| Vertrieb in Frankreich? | Nein. Nur Deutschland auswählen, dann braucht es keinen Nachweis. |
| Reguliertes Medizinprodukt? | Nein, aber erst ankreuzen, wenn Teil 1 geklärt ist. |
| Altersfreigabe, medizinische Inhalte? | Ja, ehrlich angeben. |
| Mikrofon, Mitteilungen, Face ID? | Nur auf Wunsch, deutsche Texte sind hinterlegt. |

## Quellen

- EU-Leitlinie MDCG 2019-11 Rev. 1: https://health.ec.europa.eu/document/download/b45335c5-1679-4c71-a91c-fc7a4d37f12b_en
- BfArM zu Medical Apps: https://www.bfarm.de/EN/Medical-devices/_FAQ/Differentiation/MedicalApps/liste.html
- § 6 MPDG: https://www.gesetze-im-internet.de/mpdg/__6.html
- Apple-Prüfregeln: https://developer.apple.com/app-store/review/guidelines/
- Apple-Anmeldung: https://developer.apple.com/support/enrollment/
- TestFlight: https://developer.apple.com/help/app-store-connect/test-a-beta-version/overview-of-testflight/
- Angabe zum Medizinprodukt-Status im Store: https://www.macrumors.com/2026/03/26/app-store-medical-device-status/
- Verschlüsselung: https://developer.apple.com/help/app-store-connect/reference/app-information/export-compliance-documentation-for-encryption/
