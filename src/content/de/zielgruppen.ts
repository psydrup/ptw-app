import type { Zielgruppe } from '../types';

/** Zielgruppe der PTW App: Patientinnen und Patienten der Praxis. */
export const zielgruppen: Zielgruppe[] = [
  {
    id: 'patienten',
    titel: 'Dein Arbeitsheft',
    auswahl: 'Los geht’s',
    beschreibung: 'Übungen und Arbeitsblätter zur Selbstreflexion.',
    begruessung:
      'Schön, dass du da bist. Diese App ist dein digitales Arbeitsheft zur Selbstreflexion. Alles, was du einträgst, bleibt auf diesem Gerät.',
    aktiv: true,
  },
];
