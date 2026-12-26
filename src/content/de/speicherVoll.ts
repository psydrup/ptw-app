import type { SpeicherVollInhalt } from '../types';

/** Hinweis, wenn das Speichern scheitert. ENTWURF zur Durchsicht durch Uwe. */
export const speicherVoll: SpeicherVollInhalt = {
  titel: 'Deine letzte Änderung wurde nicht gespeichert',
  text: 'Vielleicht ist der Speicher voll. Kopiere deinen Text zur Sicherheit an einen anderen Ort. Schaffe dann Platz, zum Beispiel indem du alte Sprachaufnahmen löschst, und speichere noch einmal.',
  schliessen: 'Verstanden',
};
