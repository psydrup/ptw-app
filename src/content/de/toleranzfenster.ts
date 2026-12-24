import type { ToleranzfensterInhalt } from '../types';

/** Toleranzfenster mit vier Bereichen zum Nachlesen, dazu eine Skala nur zum Anschauen: ohne Vorschläge durch die App, ohne Speicherung. ENTWURF zur Durchsicht durch Uwe. */
export const toleranzfenster: ToleranzfensterInhalt = {
  titel: 'Selbstregulation',
  fensterTitel: 'Mein Toleranzfenster',
  aufnahmenTitel: 'Deine Gegengiftsätze zum Anhören',
  einleitung:
    'Im Toleranzfenster kann man fühlen und gleichzeitig klar denken. Darüber wird die Anspannung sehr hoch, darunter wird es leer und taub. Stell den Regler so ein, wie es sich für dich gerade anfühlt: 10 ist höchste Anspannung, 0 ist ruhig, unter 0 wird es leer und taub. Der Wert wird nicht gespeichert. Tippe auf einen Bereich, um mehr darüber zu lesen.',
  reglerFrage: 'Ich bin gerade bei',
  skala: { links: '-5 abgeschaltet', rechts: '10 maximal' },
  grenzen: {
    hoch: { von: 7, bis: 10 },
    mittel: { von: 3, bis: 6 },
    niedrig: { von: -2, bis: 2 },
    ab: { von: -5, bis: -3 },
  },
  zonen: {
    hoch: 'Hochspannung (7 bis 10): Herzrasen, Druck, Kampf oder Flucht',
    mittel: 'Mittlere Spannung (3 bis 6): unruhig, angespannt, noch erreichbar',
    niedrig: 'Niedrige Spannung (-2 bis 2): ruhig, wach, bei dir',
    ab: 'Abgeschaltet (-5 bis -3): leer, taub, erstarrt, weit weg',
  },
  bereiche: {
    hoch: {
      titel: 'Hochspannung',
      text: 'Der Körper ist im Alarm, klares Denken fällt schwer. Manche Menschen mögen in solchen Momenten kräftige Reize oder Bewegung.',
    },
    mittel: {
      titel: 'Mittlere Spannung',
      text: 'Es ist viel los, aber Nachdenken und Hinspüren sind noch möglich: Was fühle ich, und was brauche ich?',
    },
    niedrig: {
      titel: 'Niedrige Spannung',
      text: 'Wach und ruhig genug, um zu fühlen und zu denken. Viele nutzen solche Zeiten, um Neues auszuprobieren.',
    },
    ab: {
      titel: 'Abgeschaltet',
      text: 'Alles fühlt sich leer, taub oder weit weg an. Manche Menschen mögen dann Bewegung oder etwas, das die Sinne weckt.',
    },
  },
  links: [
    { text: 'Mein Notfallkoffer', pfad: '/notfallkoffer' },
    { text: 'Hilfe in Krisen', pfad: '/hilfe' },
  ],
  ressourcenTitel: 'Deine stärksten Ressourcen',
  hilfreichTitel: 'Meine Favoriten',
  hilfreichLeer: 'Hier stehen die Skills, die du unter „Meine Skills“ selbst als hilfreich markiert hast.',
  anteilTitel: 'Welcher Anteil ist gerade da?',
  anteilHinweis: 'Aus deinen inneren Anteilen. Wenn du ihn erkennst, kannst du ihm freundlich begegnen.',
  gefuehlTitel: 'Was fühle ich darunter eigentlich?',
  gefuehlHinweis: 'Nicht der Gedanke, sondern das Gefühl darunter.',
  eigentlicheGefuehle: ['traurig', 'einsam', 'ängstlich', 'hilflos', 'wertlos', 'schamvoll', 'schuldig', 'wütend', 'angeekelt'],
  hinweis:
    'Die Beschreibungen sind allgemeine Informationen. Was du nutzt, entscheidest du selbst. Wenn es dir sehr schlecht geht, findest du oben rechts unter „Hilfe“ Anlaufstellen.',
};
