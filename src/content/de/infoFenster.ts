import type { InfoFensterInhalt } from '../types';

/**
 * Info-Fenster beim ersten Öffnen. ENTWURF, bitte gegenlesen (vor allem die Kapitelangaben).
 * Schlüssel ist der Pfad der Seite. Fehlt `text`, zeigt eine Übung ihren Untertitel.
 */
export const infoFenster: InfoFensterInhalt = {
  buchLabel: 'Im Buch',
  vorherLabel: 'Hilfreich vorher',
  los: 'Los geht’s',
  infoKnopf: 'Was ist das?',
  seiten: {
    /* ---------- Vorbereiten ---------- */
    '/selbsteinschaetzung': {
      text: 'Hier findest du heraus, wie du in Beziehungen auf Nähe und Stress antwortest: eher wie ein Anker, eine Insel oder eine Welle. Das ist keine Diagnose, sondern ein Hinweis, welche Übungen und Meditationen gut zu dir passen. Du kannst die Einschätzung jederzeit wiederholen.',
      buch: 'Kapitel 4, Wie wir lieben lernen, und Kapitel 8, Anker, Insel, Welle',
    },
    '/gebrauchsanweisung': {
      text: 'Hier sammelst du deine Kernthemen: Was bei dir Streit auslöst (Trigger), welcher Satz über dich dann berührt wird, welche Gefühle darunter liegen, welches Grundbedürfnis unerfüllt ist und was dir dann hilft (Gegengift). Viele andere Bereiche der App bauen darauf auf.',
      buch: 'Kapitel 5, Wunde Punkte, Kapitel 14, Der passende Schlüssel, und Kapitel 15, Eure Gebrauchsanweisung',
    },
    '/ressourcen': {
      text: 'Ressourcen sind alles, was dich und euch trägt: Menschen, Fähigkeiten, Werte, schöne Momente. In schwierigen Zeiten fällt es schwer, daran zu denken. Deshalb sammelst du sie jetzt, in ruhigen Zeiten.',
      buch: 'Kapitel 18, Was ein Paar trägt: Ressourcen',
    },

    /* ---------- Alltag ---------- */
    '/meditation': {
      text: 'Die Meditationen helfen dir, dein Nervensystem zu beruhigen und dich selbst zu halten. Die Marken Insel und Welle zeigen, welche besonders gut zu deinem Stil passt.',
      buch: 'Kapitel 13, Einander halten und sich selbst halten',
    },

    /* ---------- Konflikt ---------- */
    '/gegengift': {
      text: 'Hier siehst du die Gegengifte zu euren Kernthemen auf einen Blick: deine eigenen und die, die der andere mit dir geteilt hat. Im Streit kannst du die passende Karte groß zeigen.',
      buch: 'Kapitel 5, Wunde Punkte (Ein erster Blick auf das Gegengift), und Kapitel 14, Der passende Schlüssel',
      vorher: {
        text: 'Kernthemen und Gegengifte eintragen',
        pfad: '/gebrauchsanweisung',
      },
    },
    '/toleranzfenster': {
      text: 'Wie aufgewühlt bist du gerade? Solange wir im Toleranzfenster sind, können wir denken, fühlen und zuhören. Wer den eigenen Zustand kennt und mitteilt, kann früher eine Pause einlegen.',
      buch: 'Kapitel 3, Aus dem Gleichgewicht',
    },
    '/satzbaukasten': {
      text: 'Im Streit kommen oft Vorwürfe heraus, hinter denen Beschützer stehen. Der Satzbaukasten hilft dir, stattdessen über das zu sprechen, was darunter liegt: was passiert ist, was du eigentlich fühlst, was du brauchst und worum du bittest.',
      buch: 'Kapitel 2, Was wir brauchen, und Kapitel 7, Das Ebenenmodell',
    },

    /* ---------- Versöhnung ---------- */

    /* ---------- Übungen für Paare (Text = Untertitel der Übung) ---------- */
  },
};
