import type { ToleranzfensterInhalt } from '../types';

/** Toleranzfenster mit vier Bereichen und Skill-Vorschlägen. ENTWURF zur Durchsicht durch Uwe. */
export const toleranzfenster: ToleranzfensterInhalt = {
  titel: 'Selbstregulation',
  fensterTitel: 'Mein Toleranzfenster',
  aufnahmenTitel: 'Deine Gegengiftsätze zum Anhören',
  einleitung:
    'Im Toleranzfenster kannst du fühlen und gleichzeitig klar denken. Wo bist du gerade? Stell den Regler ein: 10 ist höchste Anspannung, 0 ist ruhig, und unter 0 wird es leer und taub, bis -5 ganz abgeschaltet.',
  reglerFrage: 'Ich bin gerade bei',
  skala: { min: '-5 abgeschaltet', null: '0 ruhig', max: '10 maximal' },
  grenzen: { min: -5, max: 10, ab: -3, niedrig: 2, mittel: 6 },
  zonen: {
    hoch: 'Hochspannung (7 bis 10): Herzrasen, Druck, Kampf oder Flucht',
    mittel: 'Mittlere Spannung (3 bis 6): unruhig, angespannt, noch erreichbar',
    niedrig: 'Niedrige Spannung (-2 bis 2): ruhig, wach, bei dir',
    ab: 'Abgeschaltet (-5 bis -3): leer, taub, erstarrt, weit weg',
  },
  bereiche: {
    hoch: {
      titel: 'Hochspannung',
      text: 'Dein Körper ist im Alarm. Jetzt helfen keine Gedanken, sondern zuerst eine Notbremse, die dich spürbar herunterbringt. Danach kannst du dich deinem Gefühl zuwenden.',
      links: [
        { text: 'Mein Notfallkoffer', pfad: '/notfallkoffer' },
        { text: 'Hilfe in Krisen', pfad: '/hilfe' },
      ],
      reihenfolge: ['nb', 'sr', 'kr'],
    },
    mittel: {
      titel: 'Mittlere Spannung',
      text: 'Es wird gerade viel, aber du bist noch erreichbar. Ein guter Moment, um hinzuspüren: Was fühlst du, und was brauchst du?',
      links: [{ text: 'Satzbauer', pfad: '/satzbaukasten' }],
      reihenfolge: ['sr', 'kr', 'nb'],
    },
    niedrig: {
      titel: 'Niedrige Spannung',
      text: 'Du bist in deinem Fenster: wach und ruhig genug, um zu fühlen und zu denken. Eine gute Zeit, um vorzusorgen und Neues zu üben.',
      links: [{ text: 'Wahrnehmen', pfad: '/meditation' }],
      reihenfolge: ['sr', 'v', 'kr'],
    },
    ab: {
      titel: 'Abgeschaltet',
      text: 'Alles fühlt sich leer, taub oder weit weg an. Jetzt hilft eher Aktivierung als Ruhe: zuerst eine Notbremse, die dich zurück in den Körper holt. Danach kannst du nachspüren, was da ist.',
      links: [
        { text: 'Mein Notfallkoffer', pfad: '/notfallkoffer' },
        { text: 'Hilfe in Krisen', pfad: '/hilfe' },
      ],
      reihenfolge: ['nb', 'sr', 'kr'],
    },
  },
  ressourcenTitel: 'Deine stärksten Ressourcen',
  hilfreichTitel: 'Was dir schon geholfen hat',
  hilfreichLeer: 'Hier erscheinen Skills, die du als hilfreich markiert hast.',
  vorschlaegeTitel: {
    nb: 'Notbremse: zurück ins Fenster',
    sr: 'Selbstregulation: dem Gefühl antworten',
    v: 'Vorbeugen',
    kr: 'Mit anderen',
  },
  anteilTitel: 'Welcher Anteil ist gerade da?',
  anteilHinweis: 'Aus deinen inneren Anteilen. Wenn du ihn erkennst, kannst du ihm freundlich begegnen.',
  gefuehlTitel: 'Was fühle ich darunter eigentlich?',
  gefuehlHinweis: 'Nicht der Gedanke, sondern das Gefühl darunter.',
  eigentlicheGefuehle: ['traurig', 'einsam', 'ängstlich', 'hilflos', 'wertlos', 'schamvoll', 'schuldig', 'wütend', 'angeekelt'],
  hinweis:
    'Die Vorschläge richten sich nur nach deiner eigenen Einschätzung und danach, was dir bisher geholfen hat. Sie ersetzen keine Therapie. Wenn es dir sehr schlecht geht, findest du oben rechts unter „Hilfe“ Anlaufstellen.',
};
