# PTW App – Begleit-App der Psychotherapie Waldmann

Begleit-App für Patientinnen und Patienten der Psychotherapie Waldmann, aufgebaut auf der Paarapp „Füreinander da“. iOS und Android aus einer Codebasis (Expo / React Native, TypeScript, Expo Router).

## Grundsätze

- **Kein Medizinprodukt.** Digitales Arbeitsheft zur Selbstreflexion (Zweckbestimmung in `src/content/de/ueber.ts`). Keine Diagnosen, keine Behandlung, keine automatischen Empfehlungen.
- **Keine Registrierung, kein Server, kein Tracking.** Alle Einträge bleiben auf dem Gerät.
- **Wenig Pflegeaufwand.** Keine Backend-Dienste, Inhalte werden mit der App ausgeliefert.
- **Struktur, Inhalt und Design sind getrennt** (siehe unten).

## Aufbau

| Ordner | Ebene | Was steht dort |
|---|---|---|
| `src/app/` | Struktur | Seiten und Navigation (jede Datei ist eine Seite) |
| `src/content/` | Inhalt | Alle Texte und Listen als Daten, z. B. `de/texte.ts`, `de/module.ts`, `de/hilfe.ts` |
| `src/content/grafiken.ts` | Inhalt | Zuordnung von Grafik-Platzhaltern zu Bilddateien |
| `src/design/` | Design | Farben, Abstände, Schriften (`tokens.ts`) |
| `src/ui/` | Bausteine | Wiederverwendbare Bausteine, die nur Design-Werte nutzen |
| `src/storage/` | Logik | Lokale Speicherung, Sicherung als Datei, Teilen ohne Server (QR-Grundlage) |
| `src/logik/` | Logik | Auswertungen und Datenformen ohne Oberfläche (z. B. Selbsteinschätzung, Listen) |

- **Neuer Bereich:** Eintrag in `src/content/de/module.ts` (Status `bald` zeigt eine Karte mit „kommt bald“).
- **Echte Grafik einsetzen:** Datei unter `assets/grafiken/` ablegen und in `src/content/grafiken.ts` eintragen.
- **Neues Design:** nur `src/design/tokens.ts` (und Bilder) ändern.

## Entwickeln

```bash
npm install
npx expo start --web      # Vorschau im Browser
npx tsc --noEmit          # Typprüfung
npx expo lint             # Lint
npm run build:web         # Web-Version nach dist/ inkl. PWA (Manifest, Service Worker)
```

## Hosting

**Cloudflare Workers:** https://ptw-app.u-waldmann.workers.dev (sobald in Cloudflare mit dem GitHub-Repo verbunden).
`worker/index.js` liefert nur Audiodateien in Teilstücken aus, sonst spielt Safari auf dem iPhone keinen Ton.
`wrangler.jsonc` baut mit `npm run build:web` und liefert `dist` als statische Dateien mit SPA-Fallback aus.
Node-Version aus `.node-version`, Cache-Regeln aus `public/_headers`. Push auf `main` = veröffentlichen.

## iPhone (TestFlight)

Einstellungen in `app.json` (`ios`) und `eas.json`, Anleitung und Store-Texte in `docs/testflight.md`.
Die Build-Nummer zählt EAS selbst hoch. Die Webversion ist davon unabhängig.

## Android

Einstellungen in `app.json` (`android`) und `eas.json` (`preview` = Testdatei fürs Handy, `production` = Play Store),
Anleitung und Google-Regeln in `docs/android.md`.

## Neue Liste anlegen

Eine Liste wie „Meine inneren Anteile“ besteht nur aus Inhalt: neue Datei nach dem Muster
`src/content/de/anteile.ts`, in `src/content/de/listen.ts` eintragen, `ListeId` in
`src/content/types.ts` ergänzen und in `module.ts` mit `pfad: '/liste/<id>'` verlinken.

Listen können Abschnitte haben (`abschnitt` am Feld), neueste Einträge zuerst zeigen
(`neuesteZuerst`) und Regler-Felder enthalten (`regler`, z. B. Beziehung -10 bis 10).

## Weitere Inhalte

- **Meditationen:** MP3 nach `assets/audio/`, Eintrag nach der Vorlage oben in `src/content/de/meditationen.ts`. Audios werden nicht vorab offline gespeichert (zu groß).
- **Achtsamkeitsglocke:** Zeiten in `src/logik/achtsamkeitsglocke.ts`, Planung in `src/logik/benachrichtigung.ts` (nur Handy-App). Klang: `assets/klaenge/klangschale.wav`, Aufnahme von Uwe (25.12.2026), entrauscht und auf 9 Sekunden gekürzt. Austauschen: Datei unter demselben Namen ersetzen (WAV, unter 30 Sekunden), danach neue App-Version bauen.
- **Sicherung:** `src/storage/sicherung.ts` (Datei mit Passwort, scrypt + XChaCha20, samt Sprachaufnahmen). Alte Dateien ohne Passwort lassen sich weiter einspielen.
- **PIN-Sperre:** `src/storage/pin.ts` (nur Hash mit Salz, Schlüssel `fdpin` außerhalb der Sicherung), Sperre in `src/app/_layout.tsx` (Hilfe bleibt erreichbar, Neu-Sperre nach 3 Min. Abwesenheit). Nach 5 falschen Eingaben wächst die Wartezeit. Sichtschutz, keine Verschlüsselung.
- **Mitteilungen:** Eigener Text steht nur auf Wunsch darin (`src/logik/mitnahmen.ts`). „Alles löschen“ entfernt auch sie (`src/logik/zuruecksetzen.ts`).
- **Sprachaufnahmen:** Unverschlüsselte Kopien liegen nur im Zwischenspeicher, solange aufgenommen oder angehört wird. Reste löscht `unverschluesselteResteLoeschen()` beim Start.
- **Speichern gescheitert:** `src/storage/speicherFehler.ts` meldet es, `src/ui/SpeicherHinweis.tsx` zeigt den Hinweis über jeder Seite.
- **Schutzregeln im Web:** `public/_headers`. Skripte nur als eigene Datei, nie eingebettet; neue fremde Adressen wären gesperrt.
- **Adressen:** Eigener Text darf nie als Parameter in die Adresse einer Seite, sonst geht er im Browser an den Server (siehe `src/logik/satzbauVorlage.ts`).
- **App-Symbol:** aus dem Praxis-Logo erzeugt (Dateien unter `assets/images/` und `public/`).

## Prüfen vor dem Hochladen

`npx tsc --noEmit`, `npx expo lint`, `npm run build:web`. Die App ist eine PWA: Nach einem Push
veröffentlicht Cloudflare neu, Nutzerinnen und Nutzer bekommen die neue Version beim nächsten Öffnen mit Netz.
