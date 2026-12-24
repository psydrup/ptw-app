import type { DreiEbenenInhalt } from '../types';

/** 3-Ebenen-Modell als Übung für den Moment, führt in den Satzbauer. Nichts wird gespeichert. ENTWURF zur Durchsicht durch Uwe. */
export const dreiEbenen: DreiEbenenInhalt = {
  titel: 'Das 3-Ebenen-Modell',
  einleitung:
    'Wenn dich etwas aufwühlt, siehst du zuerst die obere Ebene: deine Gedanken und dein Verhalten. Darunter liegen Gefühle und ganz unten Bedürfnisse. Geh Schritt für Schritt nach unten. Am Ende kannst du daraus im Satzbauer eine Bitte formulieren.',
  schaubild: {
    titel: 'Drei Ebenen',
    erklaerung: 'Die obere Ebene schützt. Die unteren machen verletzlich, und genau dort liegt, was beantwortet werden möchte.',
    stufen: ['Gedanken und Verhalten', 'Gefühle', 'Bedürfnisse'],
    oben: 'Was man sieht',
    unten: 'Was eigentlich gebraucht wird',
  },
  ebene1: {
    titel: 'Ebene 1: Was denke ich, was tue ich?',
    hinweis: 'Welche Gedanken sind da? Was tust du gerade oder möchtest du am liebsten tun?',
    beispiel: 'Zum Beispiel: „Immer mache ich alles falsch.“ Ich ziehe mich zurück.',
  },
  ebene2Titel: 'Ebene 2: Was fühle ich darunter?',
  ebene2Hinweis: 'Tippe an, was passt. Mehreres ist möglich.',
  eigenesGefuehl: { titel: 'Eigenes Gefühl', hinweis: '', beispiel: 'Zum Beispiel: enttäuscht' },
  ebene3Titel: 'Ebene 3: Was brauche ich?',
  ebene3Hinweis: 'Auf welches Bedürfnis weist dich das Gefühl hin?',
  eigenesBeduerfnis: { titel: 'Eigenes Bedürfnis', hinweis: '', beispiel: 'Zum Beispiel: Ruhe' },
  weiter: 'Weiter zum Satzbauer',
  weiterHinweis: 'Gefühl und Bedürfnis werden in den Satzbauer übernommen. Gespeichert wird nichts.',
  neu: 'Neu beginnen',
};
