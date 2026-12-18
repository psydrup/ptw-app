import type { MeditationenInhalt } from '../types';

/**
 * Meditationen. Neue Aufnahme einfügen:
 * 1. MP3 (Mono, 64–96 kbit/s reicht für Sprache) unter assets/audio/ ablegen,
 *    Dateiname ohne Umlaute/Leerzeichen, z. B. `uwe-sicherer-ort.mp3`.
 * 2. Unten in `liste` einen Block nach dieser Vorlage ergänzen:
 *
 *    {
 *      id: 'sicherer-ort',
 *      bereich: 'selbstregulation',  // 'wahrnehmen', 'selbstregulation' oder 'koregulation'
 *      titel: 'Der sichere Ort',
 *      beschreibung: 'Ein Ort in dir, an dem du zur Ruhe kommst.',
 *      dauer: '12 Min.',
 *      fuer: ['welle'],            // ['insel'], ['welle'] oder beide
 *      datei: require('../../../assets/audio/uwe-sicherer-ort.mp3'),
 *      quelle: 'Gesprochen von Uwe Waldmann',
 *    },
 *
 * Ohne `datei` erscheint der Eintrag mit „Aufnahme folgt“.
 * Audios werden in der Web-App nicht vorab offline gespeichert, sondern beim Abspielen geladen.
 */
export const meditationen: MeditationenInhalt = {
  titel: 'Übungen und Meditationen',
  stilName: { insel: 'Insel', welle: 'Welle' },
  einleitung:
    'Nimm dir ein paar Minuten. Setz oder leg dich bequem hin und lass dich von der Stimme begleiten. Palme und Welle zeigen, ob eine Übung besonders Inseln oder Wellen hilft.',
  folgt: 'Aufnahme folgt',
  abspielen: 'Abspielen',
  pause: 'Pause',
  zurueck15: '15 Sek. zurück',
  quelleLabel: 'Quelle',
  bereiche: {
    wahrnehmen: {
      titel: 'Wahrnehmen',
      seitenTitel: 'Wahrnehmungsübungen',
      text: 'Spüren, was gerade in dir los ist.',
      leer: 'Übungen folgen.',
    },
    selbstregulation: {
      titel: 'Selbstregulation',
      seitenTitel: 'Selbstregulationsübungen',
      text: 'Dich selbst beruhigen und halten.',
      leer: 'Übungen folgen.',
    },
    koregulation: {
      titel: 'Koregulation',
      seitenTitel: 'Koregulationsübungen',
      text: 'Ruhe und Halt in Verbindung mit anderen finden.',
      leer: 'Übungen folgen.',
    },
  },
  liste: [
    {
      id: 'atem-3min',
      bereich: 'selbstregulation',
      titel: 'Drei Minuten Atem',
      beschreibung: 'Eine kurze Atemmeditation mit Klangschale (englisch gesprochen).',
      dauer: '4 Min.',
      fuer: ['insel', 'welle'],
      datei: require('../../../assets/audio/freemindfulness-3-minute-breathing.mp3'),
      quelle:
        '„3 Minute Breathing Exercise with bells“ von Peter Morgan, Free Mindfulness Project (freemindfulness.org), Lizenz CC BY-NC-SA',
    },
  ],
};
