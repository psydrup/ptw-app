import type { MeditationenInhalt } from '../types';

/** Deutsche Aufnahmen von UCLA Mindful: nur verlinkt, nicht mitgeliefert. */
const UCLA = 'https://d1cy5zxxhbcbkk.cloudfront.net/guided-meditations';
const UCLA_QUELLE = 'UCLA Mindful, Diana Winston und andere, © The Regents of the University of California, Lizenz CC BY-NC-ND 4.0';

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
 *      datei: require('../../../assets/audio/uwe-sicherer-ort.mp3'),
 *      quelle: 'Gesprochen von Uwe Waldmann',
 *    },
 *
 * Fremde Aufnahme nur verlinken: `datei: null` und `link: 'https://…'` setzen.
 * Ohne `datei` und `link` erscheint der Eintrag mit „Aufnahme folgt“.
 * Audios werden in der Web-App nicht vorab offline gespeichert, sondern beim Abspielen geladen.
 */
export const meditationen: MeditationenInhalt = {
  titel: 'Übungen und Meditationen',
  einleitung:
    'Nimm dir ein paar Minuten. Setz oder leg dich bequem hin und lass dich von der Stimme begleiten.',
  folgt: 'Aufnahme folgt',
  abspielen: 'Abspielen',
  pause: 'Pause',
  zurueck15: '15 Sek. zurück',
  imBrowser: 'Im Browser anhören',
  imBrowserHinweis: 'Öffnet eine Tondatei außerhalb der App und braucht Internet.',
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
      datei: require('../../../assets/audio/freemindfulness-3-minute-breathing.mp3'),
      quelle:
        '„3 Minute Breathing Exercise with bells“ von Peter Morgan, Free Mindfulness Project (freemindfulness.org), Lizenz CC BY-NC-SA',
    },
    {
      id: 'ucla-bodyscan-kurz',
      bereich: 'wahrnehmen',
      titel: 'Kurzer Bodyscan',
      beschreibung: 'Mit der Aufmerksamkeit einmal durch den Körper.',
      dauer: '3 Min.',
      datei: null,
      link: `${UCLA}/German-ShortBodyscan.mp3`,
      quelle: UCLA_QUELLE,
    },
    {
      id: 'ucla-atem',
      bereich: 'selbstregulation',
      titel: 'Atem',
      beschreibung: 'Dem eigenen Atem folgen.',
      dauer: '6 Min.',
      datei: null,
      link: `${UCLA}/German-Breath.mp3`,
      quelle: UCLA_QUELLE,
    },
    {
      id: 'ucla-schwieriges',
      bereich: 'selbstregulation',
      titel: 'Umgang mit Schwierigem',
      beschreibung: 'Unangenehmem Raum geben und zu etwas Angenehmem zurückkehren.',
      dauer: '7 Min.',
      datei: null,
      link: `${UCLA}/German-WWD.mp3`,
      quelle: UCLA_QUELLE,
    },
    {
      id: 'ucla-liebende-guete',
      bereich: 'selbstregulation',
      titel: 'Liebende Güte',
      beschreibung: 'Anderen und dir selbst freundliche Wünsche schicken.',
      dauer: '8 Min.',
      datei: null,
      link: `${UCLA}/German-LK.mp3`,
      quelle: UCLA_QUELLE,
    },
    {
      id: 'ucla-atem-geraeusche-koerper',
      bereich: 'selbstregulation',
      titel: 'Atem, Geräusche, Körper',
      beschreibung: 'Nacheinander Atem, Geräusche und Körper wahrnehmen.',
      dauer: '12 Min.',
      datei: null,
      link: `${UCLA}/German-BreathSoundBody.mp3`,
      quelle: UCLA_QUELLE,
    },
    {
      id: 'ucla-bodyscan-einschlafen',
      bereich: 'selbstregulation',
      titel: 'Bodyscan zum Einschlafen',
      beschreibung: 'Von Kopf bis Fuß durch den Körper, zum Tagesausklang.',
      dauer: '14 Min.',
      datei: null,
      link: `${UCLA}/German-BodyScanSleep.mp3`,
      quelle: UCLA_QUELLE,
    },
    {
      id: 'ucla-ausfuehrlich',
      bereich: 'selbstregulation',
      titel: 'Ausführliche Meditation',
      beschreibung: 'Eine längere, Schritt für Schritt angeleitete Meditation.',
      dauer: '19 Min.',
      datei: null,
      link: `${UCLA}/German-Complete.mp3`,
      quelle: UCLA_QUELLE,
    },
  ],
};
