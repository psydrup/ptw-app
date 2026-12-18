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
    einleitung: 'Wahrnehmen, was in dir los ist, und gut für dich sorgen: allein oder mit anderen.',
    leer: '',
  },
  {
    id: 'therapiefokus',
    tabTitel: 'Therapie',
    titel: 'Therapiefokus',
    einleitung: 'Deine Sitzungen vorbereiten und deine Ziele im Blick behalten.',
    leer: '',
  },
];
