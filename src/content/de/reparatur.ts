import type { ReparaturInhalt } from '../types';

export const reparatur: ReparaturInhalt = {
  titel: 'Wie weit bin ich wieder da?',
  einleitung:
    'Nach einem Streit ist man oft noch nicht ganz zurück. Statt so zu tun, als wäre alles gut, kannst du ehrlich zeigen, wo du gerade stehst, und sagen, was dir noch fehlt.',
  frage: 'Wie sehr bist du gerade wieder bei dem anderen?',
  satz: 'Ich bin zu {prozent} % wieder bei dir.',
  brauche: {
    titel: 'Was ich noch brauche, um auf 90 oder 100 % zu kommen',
    hinweis: 'Ein Satz, eine Geste, etwas Zeit?',
    beispiel: 'Zum Beispiel: Dass du sagst, dass dir der Ton leidtut. Noch eine halbe Stunde für mich.',
  },
  braucheLabel: 'Was ich noch brauche:',
  zeigen: 'Dem anderen zeigen',
  bearbeiten: 'Ändern',
  weniger: '- 10 %',
  mehr: '+ 10 %',
};
