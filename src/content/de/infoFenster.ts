import type { InfoFensterInhalt } from '../types';

/**
 * Info-Fenster beim ersten Öffnen einer Seite. ENTWURF zur Durchsicht durch Uwe.
 * Schlüssel ist der Pfad der Seite.
 */
export const infoFenster: InfoFensterInhalt = {
  vorherLabel: 'Hilfreich vorher',
  los: 'Los geht’s',
  infoKnopf: 'Was ist das?',
  seiten: {
    /* ---------- Entdecken ---------- */
    '/liste/anteile': {
      text: 'In uns gibt es Beschützer und verletzte Anteile. Mit dieser Übung lernst du sie kennen und kannst nach und nach eine bessere Beziehung zu ihnen entwickeln.',
    },
    '/selbsteinschaetzung': {
      text: 'Hier findest du heraus, wie du in Beziehungen auf Nähe und Stress antwortest: eher wie ein Anker, eine Insel oder eine Welle. Das ist keine Diagnose, sondern ein Hinweis, welche Übungen und Meditationen gut zu dir passen. Du kannst die Einschätzung jederzeit wiederholen.',
    },
    '/gebrauchsanweisung': {
      text: 'Hier sammelst du deine Kernverletzungen: was dich triggert, welcher Satz über dich dann berührt wird, welche Gefühle darunter liegen, welches Grundbedürfnis unerfüllt ist und was dir dann hilft (Gegengift).',
    },
    '/ressourcen': {
      text: 'Ressourcen sind alles, was dich trägt: Menschen, Fähigkeiten, Werte, schöne Momente. In schwierigen Zeiten fällt es schwer, daran zu denken. Deshalb sammelst du sie jetzt, in ruhigen Zeiten.',
    },
    '/trigger': {
      text: 'Hier sammelst du, was dich aus dem Gleichgewicht bringt, und wie stark. So siehst du, wo du in der Therapie ansetzen möchtest.',
    },

    '/notfallkoffer-befuellen': {
      text: 'Pack in einer ruhigen Zeit, was dir in schweren Momenten hilft. Unter „Regulation“ öffnest du den Koffer, wenn du ihn brauchst.',
    },

    /* ---------- Regulation ---------- */
    '/meditation': {
      text: 'Die Übungen zum Anhören helfen dir, wahrzunehmen, was in dir los ist, dich zu beruhigen und Halt in Verbindung zu finden. Die Marken Insel und Welle zeigen, welche besonders gut zu deinem Stil passt.',
    },
    '/gegengift': {
      text: 'Hier siehst du die Gegengifte zu deinen Kernverletzungen auf einen Blick. Tippe eine Karte an, um sie groß zu zeigen.',
      vorher: { text: 'Kernverletzungen und Gegengifte eintragen', pfad: '/gebrauchsanweisung' },
    },
    '/toleranzfenster': {
      text: 'Wie angespannt bist du gerade? Im Toleranzfenster kannst du fühlen und klar denken. Wenn du deinen Zustand kennst, findest du leichter, was dir jetzt hilft. Skills, die dir geholfen haben, erscheinen hier zuerst.',
    },
    '/skills': {
      text: 'Hier findest du alle Skills. Probiere sie aus und markiere, ob sie dir geholfen haben. Hilfreiche Skills schlägt dir das Toleranzfenster dann zuerst vor.',
    },
    '/satzbaukasten': {
      text: 'Wenn es schwierig wird, kommen oft Vorwürfe heraus, hinter denen Beschützer stehen. Der Satzbauer hilft dir, stattdessen über das zu sprechen, was darunter liegt: was passiert ist, was du eigentlich fühlst, was du brauchst und worum du bittest.',
    },
  },
};
