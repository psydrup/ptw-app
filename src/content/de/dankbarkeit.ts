import type { DankbarkeitInhalt } from '../types';

/** Dankbarkeitstagebuch. ENTWURF zur Durchsicht durch Uwe. */
export const dankbarkeit: DankbarkeitInhalt = {
  titel: 'Dankbarkeitstagebuch',
  einleitung:
    'Unser Gehirn achtet von selbst vor allem auf das, was schwierig ist. Wenn du regelmäßig festhältst, wofür du dankbar bist, lenkst du den Blick sanft auch auf das, was guttut. Schreib dazu drei Dinge auf, gern ganz kleine.',
  neu: 'Heute bin ich dankbar für …',
  felder: [
    { titel: '1.', hinweis: '', beispiel: 'Zum Beispiel: der erste Kaffee in Ruhe' },
    { titel: '2.', hinweis: '', beispiel: 'Zum Beispiel: eine Nachricht von einer Freundin' },
    { titel: '3.', hinweis: '', beispiel: 'Zum Beispiel: dass ich heute Nein gesagt habe' },
  ],
  speichern: 'Speichern',
  abbrechen: 'Abbrechen',
  loeschen: 'Löschen',
  loeschenBestaetigen: 'Wirklich löschen? Noch einmal tippen',
  erinnerungTitel: 'Abends erinnern',
  erinnerungOptionen: [
    { id: 'keine', name: 'Nein' },
    { id: 'taeglich', name: 'Ja, täglich' },
  ],
  uhrzeitTitel: 'Um',
  stunde: 'Stunde',
  benachrichtigungTitel: 'Dankbarkeitstagebuch',
  benachrichtigungText: 'Wofür bist du heute dankbar? Drei kleine Dinge reichen.',
  listeTitel: 'Meine Einträge',
  leer: 'Noch keine Einträge.',
};
