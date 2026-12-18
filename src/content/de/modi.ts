import type { Modus } from '../types';

/** Die vier Bereiche der App. Reihenfolge = Reihenfolge in der Leiste unten. */
export const modi: Modus[] = [
  {
    id: 'vorbereiten',
    tabTitel: 'Vorbereiten',
    titel: 'Vorbereiten',
    einleitung: 'In ruhigen Zeiten sammeln, was in schwierigen Momenten hilft: dich selbst verstehen, deine Kernthemen und Gegengifte, deine Beschützer und Ressourcen.',
    leer: '',
  },
  {
    id: 'alltag',
    tabTitel: 'Alltag',
    titel: 'Im Alltag',
    einleitung: 'Kleine Momente, die Sicherheit und Verbindung stärken.',
    leer: 'Übungen kommen bald dazu.',
  },
  {
    id: 'konflikt',
    tabTitel: 'Konflikt',
    titel: 'Wenn es kracht',
    einleitung: 'Für den Moment, in dem ihr drin seid: erst zur Ruhe kommen, dann wieder zueinander finden.',
    leer: '',
  },
  {
    id: 'versoehnung',
    tabTitel: 'Versöhnung',
    titel: 'Wieder zueinander finden',
    einleitung: 'Wenn der Sturm vorbei ist: zeigen, wo du stehst, verstehen, was passiert ist, und die Verbindung reparieren.',
    leer: '',
  },
];
