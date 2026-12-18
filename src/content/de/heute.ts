import type { HeuteInhalt } from '../types';

/** „Heute für dich“: täglich eine kleine Idee für den Menschen an deiner Seite. ENTWURF. */
export const heute: HeuteInhalt = {
  titel: 'Heute für dich',
  vonAnderem: 'Aus dem, was dir geteilt wurde',
  ausRitual: 'Aus euren Ritualen',
  leer: 'Wenn der Mensch an deiner Seite seine Kernthemen und Gegengifte mit dir teilt, findest du hier jeden Tag eine kleine Idee, was ihm oder ihr guttut.',
  ideen: {
    Anerkennung: [
      'Sag heute einmal ausdrücklich, was du am anderen schätzt.',
      'Bedanke dich für etwas, das sonst selbstverständlich ist.',
      'Schreib eine kurze Nachricht: „Ich bin froh, dass es dich gibt.“',
    ],
    Zweisamkeit: [
      'Nimm dir heute zehn Minuten nur zum Zuhören, ohne Handy.',
      'Frag nach dem Tag des anderen und bleib bei der Antwort.',
      'Plant zusammen etwas Kleines für die nächsten Tage.',
    ],
    Geschenke: [
      'Bring eine Kleinigkeit mit, die zeigt: Ich habe an dich gedacht.',
      'Leg eine kleine Notiz an einen Ort, an dem der andere sie findet.',
    ],
    Hilfsbereitschaft: [
      'Nimm dem anderen heute eine Aufgabe ab, ohne darüber zu reden.',
      'Frag: „Was kann ich dir heute abnehmen?“',
    ],
    Körperkontakt: [
      'Umarmt euch heute einmal so lange, bis ihr ruhiger werdet.',
      'Eine Hand auf der Schulter, im Vorbeigehen.',
    ],
  },
};
