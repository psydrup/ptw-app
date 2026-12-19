import type { ZieleInhalt } from '../types';

/** Therapieziele. ENTWURF zur Durchsicht durch Uwe. */
export const ziele: ZieleInhalt = {
  titel: 'Meine Ziele',
  einleitung:
    'Setz dir ein bis drei Ziele für deine Therapie. Schätze immer wieder ein, wie weit du schon gekommen bist. Erreichte Ziele wandern nach unten und machen Platz für neue.',
  fastErreichtAb: 85,
  fastErreicht: 'Du bist schon bei {prozent} %. Möchtest du dieses Ziel als erreicht markieren und dir ein neues setzen?',
  fastErreichtJa: '✓ Erreicht, neues Ziel setzen',
  triggerTitel: 'Was dich gerade am meisten belastet',
  triggerHinweis:
    'Deine Trigger stehen hier, weil sie dir helfen können, deine Ziele zu setzen: Wo möchtest du am ehesten etwas verändern?',
  triggerLeer: 'Du hast noch keine Trigger eingetragen.',
  triggerLink: 'Trigger ansehen und bearbeiten',
  leer: 'Noch kein Ziel eingetragen.',
  neu: '+ Ziel hinzufügen',
  maxErreicht: 'Drei aktuelle Ziele sind genug, um den Fokus zu halten. Markiere ein Ziel als erreicht, um Platz für ein neues zu machen.',
  felder: {
    titel: {
      titel: 'Mein Ziel',
      hinweis: 'Was möchtest du erreichen?',
      beispiel: 'Zum Beispiel: Ich kann Nein sagen, ohne mich schuldig zu fühlen.',
    },
    woran: {
      titel: 'Woran merke ich, dass ich es erreicht habe?',
      hinweis: 'Was wäre dann anders? Was würden andere an dir bemerken?',
      beispiel: 'Zum Beispiel: Ich sage bei der Arbeit ab, wenn es mir zu viel wird.',
    },
    prozent: 'Wie weit bin ich schon?',
    zieldatum: { titel: 'Bis wann?', hinweis: 'Ein ungefährer Zeitraum reicht.', beispiel: 'Zum Beispiel: Ende März' },
    erinnerung: 'An das Ziel erinnern',
  },
  takte: [
    { id: 'keine', name: 'Keine Erinnerung' },
    { id: 'woechentlich', name: 'Einmal pro Woche' },
    { id: 'monatlich', name: 'Einmal im Monat' },
  ],
  erinnerungFolgt: 'Die Erinnerung als Benachrichtigung kommt mit der Handy-App.',
  alsErreicht: '✓ Als erreicht markieren',
  wiederAufnehmen: 'Wieder als aktuelles Ziel aufnehmen',
  erreichtTitel: 'Bereits erreicht',
  bis: 'bis',
  speichern: 'Speichern',
  abbrechen: 'Abbrechen',
  loeschen: 'Ziel löschen',
  loeschenBestaetigen: 'Wirklich löschen? Noch einmal tippen',
};
