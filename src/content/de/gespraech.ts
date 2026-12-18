import type { GespraechInhalt } from '../types';

/**
 * „Sprechen und Zuhören“, angelehnt an die Sprecher- und Zuhörerregeln aus
 * KEK/EPL bzw. KOMKOM, einfach formuliert. ENTWURF zur Durchsicht.
 */
export const gespraech: GespraechInhalt = {
  titel: 'Sprechen und Zuhören',
  einleitung:
    'Legt das Handy zwischen euch. Einer spricht, der andere hört zu, dann wechselt ihr. Der Timer sorgt dafür, dass beide gleich viel Raum bekommen.',
  regelnTitel: 'Die Regeln',
  regelnSprechen: [
    'Sprich von dir: „Ich …“ statt „Du …“.',
    'Bleib bei einer konkreten Situation.',
    'Sag, was du fühlst und was du brauchst, nicht was der andere falsch gemacht hat.',
    'Lieber kurze Abschnitte, damit der andere folgen kann.',
  ],
  regelnZuhoeren: [
    'Hör nur zu. Nicht unterbrechen, nicht bewerten, nicht verteidigen.',
    'Zeig mit Blick und Haltung, dass du da bist.',
    'Gib danach in eigenen Worten wieder, was du gehört hast.',
    'Frag nach, wenn du etwas nicht verstanden hast.',
  ],
  zeitTitel: 'Sprechzeit pro Runde',
  zeiten: [2, 3, 5, 10],
  minuten: 'Min.',
  starten: 'Gespräch beginnen',
  person: { a: 'Person 1', b: 'Person 2' },
  sprichtJetzt: 'spricht',
  hoertZu: 'hört zu',
  satzanfaengeTitel: 'Satzanfänge für das, was darunter liegt',
  satzanfaenge: [
    'Ich fühle mich … (einsam, traurig, ängstlich, hilflos, wertlos, schamvoll …)',
    'Das berührt bei mir das Thema …',
    'Was ich mir eigentlich wünsche, ist …',
    'Es würde mir helfen, wenn du …',
  ],
  checkTitel: 'Kurzer Check',
  check:
    'Klingt dein Satz nach „ver-letzt, ent-täuscht, über-gangen“ oder nach einem Vorwurf? Dann ist gerade ein Beschützer am Wort. Halte kurz inne: Was fühlst du darunter eigentlich?',
  spiegelnTitel: 'Spiegeln',
  spiegeln: [
    'Ich habe gehört, dass du dich … gefühlt hast.',
    'Dir ist wichtig, dass …',
    'Habe ich dich richtig verstanden? Möchtest du noch etwas ergänzen?',
  ],
  zeitUm: 'Die Zeit ist um.',
  weiterSpiegeln: 'Jetzt spiegeln',
  wechseln: 'Rollen wechseln',
  beenden: 'Gespräch beenden',
  ende: 'Danke euch beiden. Vielleicht mögt ihr euch zum Abschluss kurz in den Arm nehmen.',
};
