import type { Zielgruppe } from '../types';

/** Zielgruppe der PTW App: Patientinnen und Patienten der Praxis. */
export const zielgruppen: Zielgruppe[] = [
  {
    id: 'patienten',
    titel: 'Begleitung zur Therapie',
    auswahl: 'Los geht’s',
    beschreibung: 'Übungen und Arbeitsblätter zwischen den Sitzungen.',
    begruessung:
      'Schön, dass du da bist. Diese App begleitet dich zwischen den Therapiesitzungen. Alles, was du einträgst, bleibt auf diesem Gerät.',
    aktiv: true,
  },
];
