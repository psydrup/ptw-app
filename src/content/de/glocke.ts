import type { GlockeInhalt } from '../types';

/** Achtsamkeitsglocke auf der Seite „Sanfte Erinnerungen“. ENTWURF zur Durchsicht durch Uwe. */
export const glocke: GlockeInhalt = {
  titel: 'Achtsamkeitsglocke',
  einleitung: 'Eine Klangschale lädt dich mehrmals am Tag ein, kurz innezuhalten.',
  nurHandyApp:
    'Im Browser kann die Glocke nicht von selbst klingen. Das geht nur in der Handy-App. Hier kannst du dir den Klang anhören und die Einstellungen ansehen.',
  anhoeren: 'Klang anhören',
  schalter: [
    { id: 'aus', name: 'Aus' },
    { id: 'an', name: 'An' },
  ],
  anzahlTitel: '{anzahl}-mal am Tag',
  anzahlEinmal: 'Einmal am Tag',
  anzahlRegler: 'Anzahl am Tag',
  artTitel: 'Wann genau?',
  arten: [
    { id: 'zufaellig', name: 'Zufällig' },
    { id: 'gleichmaessig', name: 'Gleichmäßig verteilt' },
  ],
  tageTitel: 'An diesen Tagen',
  zeitTitel: 'Uhrzeit',
  zeiten: [
    { id: 'fenster', name: 'Von – bis' },
    { id: 'ganztags', name: 'Ganzer Tag' },
  ],
  ganztagsHinweis: 'Die Glocke kann dann auch nachts klingen.',
  fenster: 'Von {von} bis {bis} Uhr',
  vonRegler: 'Von (Stunde)',
  bisRegler: 'Bis (Stunde)',
  stummHinweis: 'Ist dein Handy stumm geschaltet, hörst du keinen Klang.',
  keineErlaubnis: 'Benachrichtigungen sind nicht erlaubt. Du kannst sie in den Einstellungen deines Handys einschalten.',
  signalText: 'Halte einen Moment inne.',
};
