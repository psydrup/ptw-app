import type { SatzbaukastenInhalt } from '../types';

/** Satzbaukasten: vom Vorwurf zum eigentlichen Gefühl und Bedürfnis. ENTWURF. */
export const satzbaukasten: SatzbaukastenInhalt = {
  titel: 'Satzbauer',
  einleitung:
    'Statt eines Vorwurfs ein Satz über dich: was passiert ist, was du darunter fühlst, was du brauchst und worum du bittest. Tippe die Bausteine an, der Satz entsteht unten.',
  situation: {
    titel: '1. Was ist passiert?',
    hinweis: 'Beschreibe nur, was man sehen oder hören konnte, ohne Bewertung.',
    beispiel: 'Zum Beispiel: du beim Essen aufs Handy geschaut hast',
  },
  gefuehlTitel: '2. Was fühle ich darunter eigentlich?',
  beduerfnisTitel: '3. Was brauche ich?',
  bitte: {
    titel: '4. Worum bitte ich dich?',
    hinweis: 'Eine konkrete, machbare Bitte.',
    beispiel: 'Zum Beispiel: das Handy beim Essen weglegen',
  },
  vorschau: 'Dein Satz',
  satz: {
    situation: 'Als {text}, ',
    gefuehl: 'habe ich mich {gefuehle} gefühlt',
    gefuehlOhneSituation: 'Ich habe mich {gefuehle} gefühlt',
    weil: ', weil mein Bedürfnis nach {beduerfnis} nicht erfüllt ist',
    beduerfnis: 'war mein Bedürfnis nach {beduerfnis} nicht erfüllt',
    beduerfnisOhneSituation: 'Mein Bedürfnis nach {beduerfnis} ist nicht erfüllt',
    und: ' und ',
    bitte: 'Würdest du {text}?',
  },
  eigenesGefuehl: { titel: 'Eigenes Gefühl', hinweis: '', beispiel: 'Zum Beispiel: enttäuscht' },
  eigenesBeduerfnis: { titel: 'Eigenes Bedürfnis', hinweis: '', beispiel: 'Zum Beispiel: Ruhe' },
  gross: 'Groß zeigen',
  zurueck: 'Zurück',
};
