import type { MeditationenInhalt } from '../types';

/** Deutsche Aufnahmen von UCLA Mindful: nur verlinkt, nicht mitgeliefert. */
const UCLA = 'https://d1cy5zxxhbcbkk.cloudfront.net/guided-meditations';
const UCLA_QUELLE = 'UCLA Mindful, Diana Winston und andere, © The Regents of the University of California, Lizenz CC BY-NC-ND 4.0';

const GESPROCHEN = 'Gesprochen von Uwe Waldmann';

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
 *      quelle: GESPROCHEN,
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
      id: 'koerper-zuhoeren',
      bereich: 'wahrnehmen',
      titel: 'Dem Körper zuhören',
      beschreibung: 'Spüren, was gerade in dir ist, und ein Wort dafür finden.',
      dauer: '15 Min.',
      datei: require('../../../assets/audio/uwe-dem-koerper-zuhoeren.mp3'),
      quelle: GESPROCHEN,
    },
    {
      id: 'anteil-kennenlernen',
      bereich: 'wahrnehmen',
      titel: 'Einen inneren Anteil kennenlernen',
      beschreibung: 'Einem Anteil in dir neugierig begegnen und verstehen, was er für dich tut.',
      dauer: '14 Min.',
      datei: require('../../../assets/audio/uwe-inneren-anteil-kennenlernen.mp3'),
      quelle: GESPROCHEN,
    },
    {
      id: 'bodyscan',
      bereich: 'wahrnehmen',
      titel: 'Bodyscan',
      beschreibung: 'Mit der Aufmerksamkeit durch den ganzen Körper wandern, von den Füßen bis zum Kopf.',
      dauer: '15 Min.',
      datei: require('../../../assets/audio/uwe-bodyscan.mp3'),
      quelle: GESPROCHEN,
    },
    {
      id: 'seemeditation',
      bereich: 'selbstregulation',
      titel: 'Seemeditation',
      beschreibung: 'Wie ein See: oben bewegt, in der Tiefe still.',
      dauer: '15 Min.',
      datei: require('../../../assets/audio/uwe-seemeditation.mp3'),
      quelle: GESPROCHEN,
    },
    {
      id: 'pfadmeditation',
      bereich: 'selbstregulation',
      titel: 'Pfadmeditation',
      beschreibung: 'Deine Anteile warten am Anfang des Weges, und du gehst ein Stück für dich.',
      dauer: '15 Min.',
      datei: require('../../../assets/audio/uwe-pfadmeditation.mp3'),
      quelle: GESPROCHEN,
    },
    {
      id: 'freundlich-mit-mir',
      bereich: 'selbstregulation',
      titel: 'Freundlich mit mir sein',
      beschreibung: 'Dir selbst so begegnen, wie du einem lieben Menschen begegnen würdest.',
      dauer: '15 Min.',
      datei: require('../../../assets/audio/uwe-freundlich-mit-mir-sein.mp3'),
      quelle: GESPROCHEN,
    },
    {
      id: 'gefuehle-bewegung',
      bereich: 'selbstregulation',
      titel: 'Gefühle in Bewegung bringen',
      beschreibung: 'Ein Gefühl im Körper spüren und ihm mit einer langsamen Bewegung Ausdruck geben. Im Stehen, auch im Sitzen möglich.',
      dauer: '15 Min.',
      datei: require('../../../assets/audio/uwe-gefuehle-in-bewegung.mp3'),
      quelle: GESPROCHEN,
    },
    {
      id: 'ausdruecken',
      bereich: 'koregulation',
      titel: 'Ausdrücken, was ich brauche',
      beschreibung: 'Vom Gefühl zum Bedürfnis und zu einem Satz, mit dem du um Unterstützung bitten kannst.',
      dauer: '12 Min.',
      datei: require('../../../assets/audio/uwe-ausdruecken-was-ich-brauche.mp3'),
      quelle: GESPROCHEN,
    },
    // Die drei folgenden Übungen bauen aufeinander auf und verweisen im Ton auf die jeweils nächste: Reihenfolge beibehalten.
    {
      id: 'was-fuehle-ich',
      bereich: 'koregulation',
      titel: 'Was fühle ich eigentlich?',
      beschreibung: 'Teil 1 von 3. Von „Du lässt mich im Stich“ zu dem Gefühl, das darunter liegt.',
      dauer: '13 Min.',
      datei: require('../../../assets/audio/uwe-was-fuehle-ich-eigentlich.mp3'),
      quelle: GESPROCHEN,
    },
    {
      id: 'was-brauche-ich',
      bereich: 'koregulation',
      titel: 'Was brauche ich gerade?',
      beschreibung: 'Teil 2 von 3. Vom Gefühl zum Bedürfnis: Spüre, welche Art von Zuwendung dir jetzt guttun würde.',
      dauer: '15 Min.',
      datei: require('../../../assets/audio/uwe-was-brauche-ich-gerade.mp3'),
      quelle: GESPROCHEN,
    },
    {
      id: 'wen-fragen',
      bereich: 'koregulation',
      titel: 'Wen kann ich fragen?',
      beschreibung: 'Teil 3 von 3. Herausfinden, wer dir gerade guttun könnte, und den Anteil verstehen, der dich am Fragen hindert.',
      dauer: '14 Min.',
      datei: require('../../../assets/audio/uwe-wen-kann-ich-fragen.mp3'),
      quelle: GESPROCHEN,
    },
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
