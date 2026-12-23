import type { BereichsListeInhalt } from '../types';

/** Meine Trigger nach dem Arbeitsblatt „Trigger & Belastungsgrad“. ENTWURF zur Durchsicht durch Uwe. */
export const trigger: BereichsListeInhalt = {
  titel: 'Meine Trigger',
  einleitung: [
    'Wer und/oder was triggert dich? Trigger sind Menschen, Situationen oder Themen, die dich aus dem Gleichgewicht bringen. Trage sie nach Lebensbereichen ein und gib an, wie stark sie dich belasten: 0 gar nicht, -10 maximal.',
    'Die Übersicht hilft dir, in der Therapie deinen Fokus zu setzen: Was triggert dich gerade am meisten?',
  ],
  bereiche: [
    { id: 'partnerschaft', titel: 'Partnerschaft', beispiel: 'Zum Beispiel: Kritik am Abend' },
    { id: 'freundschaften', titel: 'Freundschaften', beispiel: 'Zum Beispiel: Person X oder das Verhalten von Y in einer bestimmten Situation' },
    { id: 'familie', titel: 'Herkunftsfamilie', beispiel: 'Zum Beispiel: Vater, Mutter, Geschwister oder andere Personen, etwa bei bestimmten Verhaltensweisen' },
    { id: 'beruf', titel: 'Beruf', beispiel: 'Zum Beispiel: Teamsitzungen' },
    { id: 'kinder', titel: 'Kinder', beispiel: 'Zum Beispiel: Streit beim Zubettgehen' },
    { id: 'finanzen', titel: 'Finanzen und Wohnen', beispiel: 'Zum Beispiel: Rechnungen' },
    { id: 'anteile', titel: 'Innere Anteile', beispiel: 'Zum Beispiel: der innere Kritiker' },
    { id: 'koerper', titel: 'Körper', beispiel: 'Zum Beispiel: Schmerzen, Müdigkeit' },
  ],
  skala: { min: -10, max: 0, links: '-10 maximal', rechts: '0 gar nicht' },
  wertFrage: 'Wie stark belastet dich das?',
  textTitel: 'Was triggert dich?',
  neu: '+ Trigger hinzufügen',
  speichern: 'Speichern',
  abbrechen: 'Abbrechen',
  loeschen: 'Löschen',
  loeschenBestaetigen: 'Wirklich löschen? Noch einmal tippen',
  leer: 'Noch nichts eingetragen.',
};
