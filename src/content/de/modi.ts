import type { Modus } from '../types';

/** Die drei Bereiche der App (dazu kommt „Infos“). Reihenfolge = Reihenfolge in der Leiste unten. */
export const modi: Modus[] = [
  {
    id: 'selbstexploration',
    tabTitel: 'Entdecken',
    titel: 'Selbstexploration',
    einleitung: 'Dich selbst besser kennenlernen: deine inneren Anteile, deine Bindungsmuster, was dich stärkt und was dich triggert.',
    leer: '',
  },
  {
    id: 'regulation',
    tabTitel: 'Regulation',
    titel: 'Regulation',
    einleitung: 'Erst wahrnehmen, was in dir los ist, dann gut für dich sorgen: allein oder mit anderen.',
    leer: '',
    abschnitte: [
      {
        id: 'wahrnehmen',
        titel: 'Wahrnehmen',
        text: 'Was ist gerade in mir los?',
      },
      {
        id: 'selbstregulation',
        titel: 'Selbstregulation',
        text: 'Wie kann ich mich selbst halten und beruhigen?',
      },
      {
        id: 'koregulation',
        titel: 'Koregulation',
        text: 'Wer und was hilft mir in Verbindung mit anderen?',
      },
      {
        id: 'notfall',
        titel: 'Notfallkoffer',
        text: 'Für die ganz schweren Momente.',
      },
    ],
  },
  {
    id: 'therapiefokus',
    tabTitel: 'Therapie',
    titel: 'Therapiefokus',
    einleitung: 'Deine Sitzungen vorbereiten und deine Ziele im Blick behalten.',
    leer: '',
  },
];
