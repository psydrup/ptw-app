import type { KoerperkarteInhalt } from '../types';

/** Körperlandkarte: Körperempfindungen markieren und erkunden. ENTWURF zur Durchsicht durch Uwe. */
export const koerperkarte: KoerperkarteInhalt = {
  titel: 'Körperlandkarte',
  einleitung:
    'Gefühle zeigen sich oft zuerst im Körper. Tippe auf die Stelle, an der du gerade etwas spürst, und beschreibe es. Nur Bereich und Empfindung sind nötig, alles andere kannst du ergänzen, wenn du magst.',
  seiten: { vorne: 'Vorne', hinten: 'Hinten' },
  bereiche: {
    kopf: { vorne: 'Kopf und Gesicht', hinten: 'Hinterkopf' },
    hals: { vorne: 'Hals und Kehle', hinten: 'Nacken' },
    schultern: { alle: 'Schultern' },
    oben: { vorne: 'Brust und Herz', hinten: 'Oberer Rücken' },
    mitte: { vorne: 'Bauch und Magen', hinten: 'Unterer Rücken' },
    becken: { vorne: 'Becken', hinten: 'Gesäß' },
    arme: { alle: 'Arme' },
    haende: { alle: 'Hände' },
    beine: { alle: 'Beine' },
    fuesse: { alle: 'Füße' },
  },
  antippen: 'Tippe auf eine Stelle der Figur.',
  empfindung: {
    titel: 'Was erlebe ich dort?',
    hinweis: 'Wähle aus oder beschreibe es mit eigenen Worten.',
    vorschlaege: ['Ziehen', 'Druck', 'Enge', 'Schmerz', 'Kribbeln', 'Wärme', 'Kälte', 'Taubheit', 'Unruhe', 'Schwere', 'Leere'],
    eigene: 'Eigene Beschreibung',
  },
  wann: { titel: 'Wann ist es aufgetreten?', hinweis: 'In welcher Situation hast du es bemerkt?', beispiel: 'Zum Beispiel: Vor dem Telefonat mit meinem Chef' },
  gefuehl: { titel: 'Welches Gefühl könnte damit verbunden sein?', hinweis: 'Eine Vermutung reicht.', beispiel: 'Zum Beispiel: Angst, Traurigkeit, Ärger' },
  beduerfnis: {
    titel: 'Auf welches Bedürfnis weist mich dieses Gefühl hin?',
    hinweis: 'Was bräuchtest du jetzt? Tippe eines der fünf Grundbedürfnisse an oder schreib ein eigenes.',
    beispiel: 'Zum Beispiel: Sicherheit, Orientierung, Zuwendung, Wertschätzung, Autonomie',
  },
  optional: 'Wenn du magst',
  speichern: 'Speichern',
  abbrechen: 'Abbrechen',
  loeschen: 'Löschen',
  loeschenBestaetigen: 'Wirklich löschen? Noch einmal tippen',
  eintraegeTitel: 'Meine Einträge',
  leer: 'Noch nichts markiert.',
};
