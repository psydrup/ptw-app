import type { ListenInhalt } from '../types';

/**
 * Versöhnung anbieten (Reparatur, Kapitel 17: Auslöser vs. Ursache). ENTWURF zur Durchsicht.
 */
export const versoehnung: ListenInhalt = {
  id: 'versoehnung',
  titel: 'Versöhnung anbieten',
  grafik: 'modul-versoehnung',
  einleitung: [
    'Nach einem Streit braucht es oft einen ersten Schritt. Hier bereitest du ihn vor: wofür du dir Repair wünschst und was du schon anerkennen kannst.',
    'Anerkennen heißt nicht, die Schuld zu übernehmen. Du warst vielleicht der Auslöser für den Schmerz des anderen, aber nicht seine Ursache. Die liegt oft in einer alten Verletzung. Gerade deshalb kannst du den Auslöser anerkennen, ohne dich kleinzumachen.',
  ],
  felder: [
    {
      id: 'wofuer',
      titel: 'Wofür wünsche ich mir Repair?',
      hinweis: 'Eine konkrete Situation.',
      beispiel: 'Zum Beispiel: Für gestern Abend, als wir über den Einkauf gestritten haben.',
    },
    {
      id: 'anerkennen',
      titel: 'Was kann ich jetzt schon anerkennen, was ich in dir ausgelöst habe?',
      hinweis: 'Satzhilfe: „Ich sehe, dass mein … (Verhalten) bei dir … berührt hat. Das tut mir leid.“',
      beispiel: 'Zum Beispiel: Ich sehe, dass mein Rückzug bei dir das Gefühl berührt hat, nicht wichtig zu sein.',
    },
    {
      id: 'anbieten',
      titel: 'Was ich dir anbieten möchte',
      hinweis: 'Optional: Was könntest du jetzt tun, damit es dem anderen leichter wird?',
      beispiel: 'Zum Beispiel: Ich möchte dir zuhören, ohne mich zu verteidigen.',
    },
  ],
  vorschlaegeTitel: '',
  vorschlaege: [],
  leer: 'Noch nichts eingetragen.',
  neu: 'Versöhnung vorbereiten',
  eintragTitel: 'Versöhnung',
  neuesteZuerst: true,
  karte: 'Als Karte zeigen',
  zeigeVomAnderen: {
    titel: 'Was beim anderen berührt sein könnte',
    leer: 'Wenn der andere seine Kernthemen mit dir teilt, siehst du sie hier als Anregung.',
  },
};
