# PTW App – Begleit-App der Psychotherapie Waldmann

Begleit-App für Patientinnen und Patienten der Psychotherapie Waldmann, aufgebaut auf der Paarapp „Füreinander da“. iOS und Android aus einer Codebasis (Expo / React Native, TypeScript, Expo Router).

## Grundsätze

- **Kein Medizinprodukt.** Die App begleitet, sie diagnostiziert und behandelt nicht.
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
- **Zweite Zielgruppe „Auf der Suche“:** vorbereitet in `src/content/de/zielgruppen.ts` (`aktiv: false`).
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

**Cloudflare Workers (aktuell):** https://fuereinander-da-app.u-waldmann.workers.dev, verbunden mit GitHub.
`wrangler.jsonc` baut mit `npm run build:web` und liefert `dist` als statische Dateien mit SPA-Fallback aus.
Node-Version aus `.node-version`, Cache-Regeln aus `public/_headers`. Push auf `main` = veröffentlichen;
andere Zweige (z. B. `entwicklung`) werden als Vorschau-Versionen hochgeladen.

### Netlify (bisher)

`netlify.toml` enthält Build-Befehl und Weiterleitungen. Jeder Push auf `main` geht automatisch online.

## Neue Liste anlegen

Eine Liste wie „Meine Beschützer“ besteht nur aus Inhalt: neue Datei nach dem Muster
`src/content/de/beschuetzer.ts`, in `src/content/de/listen.ts` eintragen, `ListeId` in
`src/content/types.ts` ergänzen und in `module.ts` mit `pfad: '/liste/<id>'` verlinken.

Listen können Abschnitte haben (`abschnitt` am Feld, z. B. Konfliktanalyse), neueste Einträge
zuerst zeigen (`neuesteZuerst`) und Geteiltes vom anderen einblenden (`zeigeVomAnderen`, Rituale).

## Weitere Inhalte

- **Übungen:** `src/content/de/uebungen.ts` (aus den Übungsblättern erzeugt mit
  `scripts/uebungen_import.py`). `fuer: ['insel', 'welle']` steuert die Marken Palme/Welle und den Filter.
- **Meditationen:** MP3 nach `assets/audio/`, Eintrag nach der Vorlage oben in `src/content/de/meditationen.ts`. Audios werden nicht vorab offline gespeichert (zu groß).
- **Teilen:** Inhalt steckt komprimiert im `#`-Teil des Links (`/empfangen#fd2…`), geht nie an einen Server.
  Was geteilt wird: `src/logik/teilen.ts`. QR-Codes ab ca. 2200 Zeichen werden zu groß.
- **PIN-Sperre:** `src/storage/pin.ts` (nur Hash mit Salz, Schlüssel `fdpin` außerhalb der Sicherung), Sperre in `src/app/_layout.tsx` (Hilfe bleibt erreichbar, Neu-Sperre nach 3 Min. Abwesenheit). Sichtschutz, keine Verschlüsselung.
- **App-Symbol:** `python3 scripts/icon.py`.

## Prüfen vor dem Hochladen

`npx tsc --noEmit`, `npx expo lint`, `npm run build:web`. Die App ist eine PWA: Nach einem Push
lädt Netlify neu, Nutzerinnen und Nutzer bekommen die neue Version beim nächsten Öffnen mit Netz.
Bekannt: In der Claude-Cloud-Umgebung sind expo.dev und die Netlify-Seite gesperrt; der Export klappt trotzdem.
