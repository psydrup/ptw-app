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
    '/liste/beschuetzer': {
      text: 'Beschützer sind die Anteile in dir, die dich vor alten Verletzungen schützen wollen, zum Beispiel durch Rückzug, Angriff oder Kontrolle. Wenn du sie kennst und benennen kannst, bemerkst du im Streit schneller, wer da gerade spricht.',
      buch: 'Kapitel 6, Die innere Familie',
      vorher: {
        text: 'Deine Kernthemen eintragen',
        pfad: '/gebrauchsanweisung',
      },
    },
    '/ressourcen': {
      text: 'Ressourcen sind alles, was dich und euch trägt: Menschen, Fähigkeiten, Werte, schöne Momente. In schwierigen Zeiten fällt es schwer, daran zu denken. Deshalb sammelst du sie jetzt, in ruhigen Zeiten.',
      buch: 'Kapitel 18, Was ein Paar trägt: Ressourcen',
    },
    '/pausenvereinbarung': {
      text: 'Eine Pause hilft nur, wenn beide wissen, dass sie ein Ende hat. Hier legt ihr in ruhigen Zeiten fest, wie ihr eine Pause ankündigt, wie lange sie dauert und wie ihr wieder zusammenkommt. Die Vereinbarung erscheint später unter „Pause und Atem“.',
      buch: 'Kapitel 16, Aus dem Kreislauf aussteigen',
    },
    '/vom-anderen': {
      text: 'Hier liegt, was der Mensch an deiner Seite mit dir geteilt hat: Kernthemen, Gegengifte, Beschützer und Ressourcen. So lernst du die Gebrauchsanweisung des anderen kennen.',
      buch: 'Kapitel 15, Eure Gebrauchsanweisung (Sich gegenseitig übersetzen)',
      vorher: { text: 'Selbst etwas teilen', pfad: '/teilen' },
    },

    /* ---------- Alltag ---------- */
    '/meditation': {
      text: 'Die Meditationen helfen dir, dein Nervensystem zu beruhigen und dich selbst zu halten. Die Marken Insel und Welle zeigen, welche besonders gut zu deinem Stil passt.',
      buch: 'Kapitel 13, Einander halten und sich selbst halten',
    },
    '/uebungen': {
      text: 'Verstehen allein reicht oft nicht. Diese Übungen schaffen neue, gute Erfahrungen miteinander. Wenn du die Selbsteinschätzung gemacht hast, siehst du, welche Übungen besonders zu dir passen.',
      buch: 'Kapitel 12, Vom Verstehen zur neuen Erfahrung',
      vorher: { text: 'Anker, Insel, Welle', pfad: '/selbsteinschaetzung' },
    },
    '/liste/rituale': {
      text: 'Rituale sind kleine, wiederkehrende Momente, die eure Verbindung stärken. Am besten passen sie zu dem, was beim anderen wirklich ankommt, also zum Schlüssel zum Herzen des anderen.',
      buch: 'Kapitel 14, Der passende Schlüssel, und Kapitel 18, Ressourcen',
      vorher: { text: 'Was der andere geteilt hat', pfad: '/vom-anderen' },
    },
    '/atmen': {
      text: 'Stress ist ansteckend, Ruhe aber auch. Wenn ihr zwei Minuten gemeinsam ruhig atmet, beruhigen sich beide Nervensysteme, und ihr kommt wieder beieinander an.',
      buch: 'Kapitel 3, Aus dem Gleichgewicht, und Kapitel 13, Einander halten',
    },
    '/gespraech': {
      text: 'Einer spricht, einer hört zu, dann wird gewechselt. Die Regeln helfen, über Gefühle und Bedürfnisse zu sprechen statt über Vorwürfe. Wer zuhört, gibt mit eigenen Worten wieder, was angekommen ist.',
      buch: 'Kapitel 12, Vom Verstehen zur neuen Erfahrung (Wer zuhört)',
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
    '/notfall': {
      text: 'Wenn es kracht, hilft zuerst eine Pause, damit ihr wieder ins Toleranzfenster kommt. Hier findest du einen Pausen-Timer, Atemübungen und deinen Notfallplan.',
      buch: 'Kapitel 16, Aus dem Kreislauf aussteigen (Die Pause)',
      vorher: { text: 'Eure Pausen-Vereinbarung', pfad: '/pausenvereinbarung' },
    },

    /* ---------- Versöhnung ---------- */
    '/liste/versoehnung': {
      text: 'Wenn der Sturm vorbei ist, braucht es einen ersten Schritt. Hier formulierst du ein Versöhnungsangebot und schickst es als Karte oder Nachricht. Dabei hilft es, Auslöser und Ursache zu unterscheiden.',
      buch: 'Kapitel 17, Nach dem Sturm: Reparatur und Versöhnung',
    },
    '/reparatur': {
      text: 'Nach einem Streit sind selten beide gleich schnell wieder da. Hier zeigst du, wie weit du schon wieder da bist und was dir noch fehlt.',
      buch: 'Kapitel 17, Nach dem Sturm (Wann ein Streit vorbei ist)',
    },
    '/liste/konflikte': {
      text: 'Hier schaut ihr euch einen Streit in Ruhe noch einmal an: Was war der Trigger, welches Kernthema wurde berührt, welche Gefühle lagen darunter, welcher Beschützer hat reagiert? So wird aus dem Kreislauf etwas, das ihr gemeinsam verstehen könnt.',
      buch: 'Kapitel 7, Das Ebenenmodell, Kapitel 10, Der Teufelskreis, und Kapitel 15 (Einen Streit noch einmal ansehen)',
      vorher: {
        text: 'Deine Kernthemen eintragen',
        pfad: '/gebrauchsanweisung',
      },
    },

    /* ---------- Übungen für Paare (Text = Untertitel der Übung) ---------- */
    '/uebungen/u1': {
      buch: 'Kapitel 13, Einander halten (Wofür wir gemacht sind)',
    },
    '/uebungen/u2': {
      buch: 'Kapitel 13, Einander halten (Was beim Halten geschieht)',
    },
    '/uebungen/u3': {
      buch: 'Kapitel 13, Einander halten (Was beim Halten geschieht)',
    },
    '/uebungen/u26': {
      buch: 'Kapitel 1, Füreinander da sein (Prinzipien für eine erfüllte Partnerschaft)',
    },
    '/uebungen/u8': { buch: 'Kapitel 3, Aus dem Gleichgewicht' },
    '/uebungen/u9': {
      buch: 'Kapitel 5, Wunde Punkte',
      vorher: {
        text: 'Danach in deine Gebrauchsanweisung eintragen',
        pfad: '/gebrauchsanweisung',
      },
    },
    '/uebungen/u11': {
      buch: 'Kapitel 14, Der passende Schlüssel',
      vorher: {
        text: 'Deine Kernthemen eintragen',
        pfad: '/gebrauchsanweisung',
      },
    },
    '/uebungen/u12': {
      buch: 'Kapitel 6, Die innere Familie',
      vorher: {
        text: 'Deine Beschützer kennenlernen',
        pfad: '/liste/beschuetzer',
      },
    },
    '/uebungen/u13': {
      buch: 'Kapitel 12, Vom Verstehen zur neuen Erfahrung (Wer zuhört)',
    },
    '/uebungen/u19': {
      buch: 'Kapitel 13, Einander halten (Sich selbst halten lernen)',
    },
    '/uebungen/u20': {
      buch: 'Kapitel 16 (Wer den ersten Schritt macht) und Kapitel 18, Ressourcen',
      vorher: { text: 'Deine Ressourcen sammeln', pfad: '/ressourcen' },
    },
    '/uebungen/u24': {
      buch: 'Kapitel 13, Einander halten und sich selbst halten',
    },
    '/uebungen/u25': {
      buch: 'Kapitel 9, Was uns anzieht und was uns trennt (Nähe und Freiheit)',
    },
  },
};
