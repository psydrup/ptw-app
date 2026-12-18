import type { PausenVereinbarungInhalt } from '../types';

/** Pausen-Vereinbarung: in ruhigen Zeiten gemeinsam festlegen. ENTWURF. */
export const pausenvereinbarung: PausenVereinbarungInhalt = {
  titel: 'Unsere Pausen-Vereinbarung',
  einleitung: [
    'Wenn einer von euch aus dem Fenster gerät, hilft eine Pause. Damit sie sich nicht wie ein Abbruch anfühlt, legt ihr in ruhigen Zeiten gemeinsam fest, wie sie abläuft.',
    'Die Vereinbarung erscheint im Konflikt bei „Pause und Atem“, damit ihr sie im entscheidenden Moment vor Augen habt.',
  ],
  felder: [
    {
      id: 'zeichen',
      titel: 'Unser Stopp-Zeichen',
      hinweis: 'Ein Wort oder eine Geste, auf die ihr euch einigt.',
      beispiel: 'Zum Beispiel: „Time-out“ oder beide Hände zu einem T',
    },
    {
      id: 'satz',
      titel: 'Was wir dabei sagen',
      hinweis: 'Ein Satz, der zeigt: Ich gehe nicht weg von dir, ich brauche nur Zeit.',
      beispiel: 'Zum Beispiel: „Ich brauche eine Pause. Ich komme in 30 Minuten wieder zu dir.“',
    },
    {
      id: 'dauer',
      titel: 'Wie lange die Pause dauert',
      hinweis: 'Meist 20 bis 30 Minuten. Der Körper braucht Zeit, um sich zu beruhigen.',
      beispiel: 'Zum Beispiel: 30 Minuten',
    },
    {
      id: 'ortA',
      titel: 'Wohin ich gehe',
      hinweis: 'Ein Ort, an dem du Zeit für dich hast.',
      beispiel: 'Zum Beispiel: ins Arbeitszimmer oder eine Runde um den Block',
    },
    {
      id: 'ortB',
      titel: 'Wohin du gehst',
      hinweis: 'Und wo ist der andere in dieser Zeit?',
      beispiel: 'Zum Beispiel: auf den Balkon oder ins Wohnzimmer',
    },
    {
      id: 'tun',
      titel: 'Was uns in der Pause hilft',
      hinweis: 'Etwas, das beruhigt, nicht etwas, das den Streit im Kopf weiterführt.',
      beispiel: 'Zum Beispiel: atmen, Musik hören, kurz an die frische Luft',
    },
    {
      id: 'zurueck',
      titel: 'Wie wir wieder zusammenkommen',
      hinweis: 'Wer geht auf wen zu, und womit beginnt ihr?',
      beispiel: 'Zum Beispiel: Wer die Pause genommen hat, kommt zurück. Wir beginnen mit einer Umarmung.',
    },
  ],
  imKonfliktTitel: 'Eure Pausen-Vereinbarung',
  bearbeiten: 'Bearbeiten',
};
