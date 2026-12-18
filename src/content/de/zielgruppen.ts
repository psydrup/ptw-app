import type { Zielgruppe } from '../types';

/**
 * Zielgruppen der App. Beim ersten Start wählt man eine davon aus.
 * "suche" (Menschen auf der Suche nach einer Beziehung) bekommt eigene
 * Inhalte später; bis dahin sieht man dort die passenden allgemeinen Bereiche.
 */
export const zielgruppen: Zielgruppe[] = [
  {
    id: 'paare',
    titel: 'Für Paare',
    auswahl: 'Ich bin in einer Beziehung',
    beschreibung: 'Werkzeuge und Übungen für den Alltag zu zweit.',
    begruessung:
      'Schön, dass ihr da seid. Diese App begleitet euch im Alltag mit den Gedanken und Übungen aus dem Buch „Füreinander da“.',
    aktiv: true,
  },
  {
    id: 'suche',
    titel: 'Auf der Suche',
    auswahl: 'Ich bin auf der Suche',
    beschreibung: 'Für Menschen, die sich eine Beziehung wünschen. Weitere Inhalte folgen.',
    begruessung:
      'Schön, dass du da bist. Eigene Inhalte für Menschen auf der Suche entstehen gerade. Bis dahin findest du hier, was auch ohne Beziehung hilft, dich selbst besser zu verstehen.',
    aktiv: true,
  },
];
