import type { Hilfsangebot } from '../types';

/** Hilfsangebote, wie im Buch genannt (Kap. 6 und 11). Bitte regelmäßig prüfen. */
export const hilfsangebote: Hilfsangebot[] = [
  {
    name: 'Telefonseelsorge',
    beschreibung: 'Bei Krisen und Gedanken an den Tod, rund um die Uhr.',
    telefon: '08001110111',
    telefonAnzeige: '0800 111 0 111',
  },
  {
    name: 'Telefonseelsorge (zweite Nummer)',
    beschreibung: 'Falls die erste Nummer besetzt ist.',
    telefon: '08001110222',
    telefonAnzeige: '0800 111 0 222',
  },
  {
    name: 'Hilfetelefon „Gewalt gegen Frauen“',
    beschreibung: 'Bei Gewalt oder Angst in der Beziehung, rund um die Uhr.',
    telefon: '116016',
    telefonAnzeige: '116 016',
  },
  {
    name: 'Hilfetelefon „Gewalt an Männern“',
    beschreibung: 'Bei Gewalt oder Angst in der Beziehung.',
    telefon: '08001239900',
    telefonAnzeige: '0800 123 99 00',
  },
];
