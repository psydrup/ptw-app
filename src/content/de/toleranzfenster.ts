import type { ToleranzfensterInhalt } from '../types';

/** Toleranzfenster mit Skala von -5 (erstarrt) bis 10 (maximaler Stress), ersetzt die Ampel. ENTWURF. */
export const toleranzfenster: ToleranzfensterInhalt = {
  titel: 'Mein Toleranzfenster',
  einleitung:
    'Im Toleranzfenster könnt ihr denken, fühlen und einander zuhören. Wo bist du gerade? Stell den Regler ein: 10 ist maximaler Stress, 0 ist ganz ruhig, und unter 0 wird es leer und starr, bis -5 ganz erstarrt.',
  reglerFrage: 'Ich bin gerade bei',
  skala: { min: '-5 erstarrt', null: '0 ruhig', max: '10 maximal' },
  grenzen: { min: -5, max: 10, unten: -3, rand: 5, ausserhalb: 7 },
  zonen: {
    ueber: 'Übererregung (7 bis 10): Herzrasen, Enge, Druck, Kampf oder Flucht',
    fenster: 'Toleranzfenster (-2 bis 6): ansprechbar, offen, verbunden',
    unter: 'Untererregung (-3 bis -5): leer, taub, erstarrt, weit weg',
  },
  bereiche: {
    fenster: {
      titel: 'Ihr könnt reden',
      text: 'Du bist in deinem Fenster. Ein guter Moment, um einander zuzuhören.',
      links: [{ text: 'Sprechen und Zuhören', pfad: '/gespraech' }],
      nachricht: '🟢 Ich bin gerade bei {wert} (Skala -5 bis 10). Ich bin offen für dich.',
    },
    rand: {
      titel: 'Langsamer werden',
      text: 'Du bist am Rand deines Fensters. Sprich langsamer und sag, was du fühlst, statt was der andere falsch macht. Ein paar ruhige Atemzüge helfen.',
      links: [
        { text: 'Satzbaukasten', pfad: '/satzbaukasten' },
        { text: 'Unsere Gegengifte', pfad: '/gegengift' },
        { text: '2 Minuten gemeinsam atmen', pfad: '/atmen' },
      ],
      nachricht: '🟡 Ich bin gerade bei {wert} (Skala -5 bis 10). Es wird mir viel. Lass uns langsamer machen.',
    },
    ueber: {
      titel: 'Zeit für eine Pause',
      text: 'Du bist über deinem Fenster. Jetzt helfen keine Argumente, sondern Beruhigung: die Pause ankündigen, langsam ausatmen, den Körper zur Ruhe bringen. Danach kommt ihr wieder zusammen.',
      links: [
        { text: 'Pause und Atem', pfad: '/notfall' },
        { text: 'Meditationen', pfad: '/meditation' },
      ],
      nachricht: '🔴 Ich bin gerade bei {wert} (Skala -5 bis 10). Ich brauche eine Pause und komme zu dir zurück.',
    },
    unter: {
      titel: 'Wieder in Bewegung kommen',
      text: 'Du bist unter deinem Fenster. Jetzt hilft eher Aktivierung als Ruhe: aufstehen, dich bewegen, kaltes Wasser, bewusst fünf Dinge im Raum benennen. Dann kannst du wieder Kontakt aufnehmen.',
      links: [{ text: 'Pause und Atem', pfad: '/notfall' }],
      nachricht:
        '🔵 Ich bin gerade bei {wert} (Skala -5 bis 10), also wie erstarrt und abgeschaltet. Ich brauche einen Moment und komme zu dir zurück.',
    },
  },
  beschuetzerTitel: 'Welcher Beschützer ist gerade aktiv?',
  beschuetzerHinweis: 'Aus deiner Beschützerliste. Wenn du ihn erkennst, verliert er etwas an Macht.',
  beschuetzerSatz: 'Gerade ist mein Beschützer „{name}“ am Werk.',
  gefuehlTitel: 'Was fühle ich darunter eigentlich?',
  gefuehlHinweis: 'Nicht der Vorwurf, sondern das Gefühl darunter.',
  eigentlicheGefuehle: ['traurig', 'einsam', 'ängstlich', 'hilflos', 'wertlos', 'schamvoll', 'schuldig', 'wütend', 'angeekelt'],
  gefuehlSatz: 'Darunter fühle ich mich eigentlich {gefuehle}.',
  vorschau: 'Das kannst du dem anderen schicken',
  senden: 'Als Nachricht senden',
  kopiert: 'Nachricht kopiert. Füge sie in deinen Messenger ein.',
  anderenTitel: 'Was dem anderen hilft',
  gegengiftLink: 'Unsere Gegengifte öffnen',
};
