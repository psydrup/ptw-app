import type { NotfallInhalt } from '../types';

/**
 * Pause und Atem (Kapitel „Die Pause“ und Kapitel 2 zu Selbst-, Ko- und Autoregulation).
 * Atemrhythmus: langsames Atmen um 6 Atemzüge pro Minute mit betonter Ausatmung
 * (Balban u. a. 2023, Cell Reports Medicine; Lin u. a. 2014, Appl Psychophysiol Biofeedback).
 */
export const notfall: NotfallInhalt = {
  titel: 'Pause und Atem',
  einleitung:
    'Wer überflutet ist, kann weder zuhören noch klar denken. Dann hilft eine Pause, wenn sie angekündigt wird und man zurückkommt.',
  leitsatz: 'Eine Pause ist nur dann eine Pause, wenn man zurückkommt.',
  wahlIch: 'Ich brauche eine Pause',
  wahlIchText: 'Pause ankündigen, Timer stellen, zur Ruhe kommen.',
  wahlAndere: 'Der andere macht eine Pause',
  wahlAndereText: 'Die Zeit des Wartens gut überbrücken.',
  dauerTitel: 'Wie lange brauchst du?',
  dauerAndereTitel: 'Wie lange hat der andere angekündigt?',
  dauerHinweis:
    'So kurz wie nötig. Je länger die Pause dauert, desto schwerer wird oft die Rückkehr, weil der andere so lange allein mit seinen Gefühlen ist.',
  minuten: [5, 10, 15, 20, 30],
  minutenEinheit: 'Min.',
  ankuendigenTitel: 'Sag es, bevor du gehst',
  ankuendigenSatz: '„Ich bin gerade total überfordert. Ich brauche eine Pause. Ich bin in {min} Minuten wieder da.“',
  starten: 'Pause starten',
  pauseIchTitel: 'Deine Pause',
  pauseAndereTitel: 'Die Pause des anderen',
  pauseAndereText:
    'Wende dich deinen eigenen Gefühlen zu, atme, schreib vielleicht etwas auf. Es geht nicht darum, es perfekt zu machen, sondern die Zeit zu überbrücken.',
  einatmen: 'Einatmen',
  ausatmen: 'Ausatmen',
  rhythmusTitel: 'Atemrhythmus',
  rhythmen: [
    { id: '4-6', name: '4 ein, 6 aus', ein: 4, aus: 6 },
    { id: '5-5', name: '5 ein, 5 aus', ein: 5, aus: 5 },
    { id: '4-8', name: '4 ein, 8 aus', ein: 4, aus: 8 },
  ],
  atemQuelle:
    'Langsames Atmen mit etwa sechs Atemzügen pro Minute und einer längeren Ausatmung beruhigt nachweislich. Atme durch die Nase ein und langsam durch den Mund aus.',
  meineRessourcen: 'Was dir hilft',
  beenden: 'Pause beenden',
  endeIchFrage: 'Hast du schon genug Ressourcen, um zurückzugehen?',
  endeJa: 'Ja, ich gehe zurück',
  endeJaText:
    'Gut. Ein erster Satz kann ganz einfach sein: „Ich bin wieder da.“ Ihr müsst nicht sofort alles klären.',
  endeNein: 'Ich brauche noch etwas Zeit',
  endeNeinText:
    'Das ist in Ordnung. Denk aber daran: Für den anderen wird jede weitere Minute oft schwerer. Sag kurz Bescheid, zum Beispiel: „Ich brauche noch zehn Minuten. Ich komme wieder.“',
  endeAndereFrage: 'Die angekündigte Zeit ist um.',
  endeAndereText:
    'Wenn der andere noch nicht zurück ist, darfst du kurz nachfragen. Atme weiter und schau auf das, was dir hilft.',
  verlaengern: 'Verlängern um',
  fertig: 'Fertig',
  planTitel: 'Mein Notfallplan',
  planEinleitung:
    'Es gibt drei Wege zurück ins Gleichgewicht. Bei der Selbstregulation beantwortest du dein Bedürfnis selbst. Bei der Koregulation hilft dir ein anderer Mensch. Bei der Autoregulation lenkst du dich ab: Das Gefühl wird leiser, aber nicht beantwortet. Manchmal ist das trotzdem in Ordnung, wenn gerade nichts anderes geht.',
  plan: {
    selbst: {
      titel: 'Selbstregulation: Was hilft mir, mich meinen Gefühlen und Bedürfnissen zuzuwenden?',
      hinweis: 'Eine Sache pro Zeile.',
      beispiel: 'Zum Beispiel: Hand aufs Herz legen. Benennen, was ich fühle. Mir sagen: „Er kommt wieder.“',
    },
    ko: {
      titel: 'Koregulation: Welche Menschen kann ich im Notfall anrufen?',
      hinweis: 'Menschen, die zuhören können, ohne Partei zu ergreifen.',
      beispiel: 'Zum Beispiel: meine Schwester, mein Freund Jonas',
    },
    ablenkung: {
      titel: 'Weniger schädliche Ablenkungen',
      hinweis: 'Was überbrückt die Zeit, ohne zu schaden?',
      beispiel: 'Zum Beispiel: Spaziergang mit Musik, duschen, aufräumen',
    },
  },
  koHinweis:
    'Gut ist jemand, der dich tröstet, ohne deinen Beschützer zu bestärken. Sätze wie „Das musst du dir nicht gefallen lassen“ gießen eher Öl ins Feuer.',
};
