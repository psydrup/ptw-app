import type { UebungenInhalt } from '../types';

import { uebungenListe } from './uebungen';

export const uebungen: UebungenInhalt = {
  titel: 'Übungen für Paare',
  einleitung:
    'Kleine Rituale und Gespräche, die Sicherheit schenken. Die Palme zeigt Übungen, die Inseln helfen, die Welle solche für Wellen. Tragen sie beide Zeichen, sind sie für beide gut.',
  bereiche: {
    verbindung: 'Verbindung im Alltag',
    verstehen: 'Sich selbst und einander verstehen',
    sprechen: 'Gut miteinander sprechen',
    regulieren: 'Zur Ruhe kommen',
    naehe: 'Nähe und Freiraum',
  },
  filter: { alle: 'Alle', insel: 'Für Inseln', welle: 'Für Wellen', beide: 'Für beide' },
  stilName: { insel: 'Insel', welle: 'Welle' },
  hinweisSelbsteinschaetzung:
    'In deiner letzten Selbsteinschätzung zeigte sich am deutlichsten die {stil}. Über den Filter findest du die Übungen, die dazu passen.',
  labels: {
    ansatz: 'Ansatz',
    zeit: 'Zeit',
    worum: 'Worum es geht',
    schritte: 'So geht ihr vor',
    gutZuWissen: 'Gut zu wissen',
    austausch: 'Zum Austausch',
  },
  liste: uebungenListe,
};
