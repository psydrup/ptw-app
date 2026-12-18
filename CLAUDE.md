# Hinweise für Claude

Lies zuerst `README.md` (Grundsätze und Aufbau) und `AGENTS.md` (Expo-Regeln).

- Sprache der App und der Inhalte: Deutsch, gendergerecht, „du“-Ansprache an Patientinnen und Patienten.
- Zweckbestimmung: Begleit-Tool zur Psychotherapie, kein Medizinprodukt. Keine automatische Auswertung, keine Warnlogik, keine eigenständige Therapie. Vor jedem neuen Baustein Uwe kurz fragen.
- Struktur (`src/app`), Inhalt (`src/content`) und Design (`src/design`) strikt getrennt halten. Keine Texte oder Farben direkt in Seiten schreiben.
- Kein Server, kein Tracking, keine Analyse-Dienste, keine Registrierung. Daten nur über `src/storage`.
- Keine Diagnosen oder Test-Etiketten. Hilfe-Seite muss immer erreichbar bleiben.
- In kleinen, lauffähigen Schritten arbeiten: nach jedem Schritt `npx tsc --noEmit` und `npx expo lint`, dann committen und pushen.
- Paketversionen: `npx expo install` braucht Netz zu api.expo.dev. Falls blockiert, Version aus `node_modules/expo/bundledNativeModules.json` nehmen und exakt pinnen.
