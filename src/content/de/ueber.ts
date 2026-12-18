import type { UeberInhalt } from '../types';

export const ueber: UeberInhalt = {
  titel: 'Über die App',
  absaetze: [
    'Die PTW App begleitet dich während deiner Psychotherapie in der Praxis Psychotherapie Waldmann. Sie bietet Übungen und Arbeitsblätter für die Zeit zwischen den Sitzungen.',
    'Die App ist eine Begleitung zur Therapie und ersetzt sie nicht. Sie stellt keine Diagnosen und wertet nichts aus.',
    'Es gibt keine Werbung, kein Konto und kein Tracking. Alles, was du einträgst, bleibt auf deinem Gerät.',
  ],
  quellenTitel: 'Quellen und Lizenzen',
  quellen: [
    {
      titel: 'Meditation „Drei Minuten Atem“',
      text: '„3 Minute Breathing Exercise with bells“ von Peter Morgan, Free Mindfulness Project (freemindfulness.org), Lizenz CC BY-NC-SA',
      link: 'https://www.freemindfulness.org',
    },
  ],
  version: 'Version 0.2',
};
