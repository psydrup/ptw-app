import type { SitzungInhalt } from '../types';

/** Sitzungsvorbereitung: nur der aktuelle Stand, kein Tagebuch. ENTWURF zur Durchsicht durch Uwe. */
export const sitzung: SitzungInhalt = {
  titel: 'Sitzungsvorbereitung',
  einleitung: 'Bereite deine nächste Sitzung vor, damit du nichts vergisst, was dir wichtig ist.',
  ansprechen: {
    titel: 'Was möchte ich ansprechen?',
    hinweis: 'Das Wichtigste zuerst. Gern ein Punkt pro Zeile.',
    beispiel: 'Zum Beispiel: Der Streit mit meiner Mutter am Wochenende',
  },
  mitnahme: {
    titel: 'Was konnte ich aus der letzten Sitzung mitnehmen, und was hat sich verändert?',
    hinweis: 'Was hast du ausprobiert? Was war anders als sonst?',
    beispiel: 'Zum Beispiel: Ich habe zweimal Nein gesagt. Danach war ich unruhig, aber stolz.',
  },
  nachher: 'Nach der Sitzung',
  nachherText: 'Halte unter „Sanfte Erinnerungen“ fest, was du aus der Sitzung mitnimmst.',
  leeren: 'Für die nächste Sitzung leeren',
  leerenBestaetigen: 'Wirklich leeren? Noch einmal tippen',
};
