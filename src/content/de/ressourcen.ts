import type { RessourcenInhalt } from '../types';

/** Ressourcenliste (Kapitel zu Ressourcen und Regulation). ENTWURF zur Durchsicht. */
export const ressourcen: RessourcenInhalt = {
  titel: 'Meine Ressourcen',
  einleitung: [
    'Ressourcen sind alles, was dich stärkt und dir hilft, wieder zu dir zu finden. Wir sammeln sie hier, damit du dich in schwierigen Momenten an sie erinnern kannst. Sie helfen dir, in dir selbst und in eurer Beziehung Halt zu finden und den anderen wieder besser zu sehen.',
    'Schreib in jeden Bereich, was dir einfällt, gern eine Sache pro Zeile. Es muss nicht vollständig sein.',
  ],
  gruppen: [
    {
      id: 'ich',
      titel: 'Bei mir',
      einleitung: 'Menschen, Orte, Tätigkeiten und Seiten an dir, die dir guttun.',
      zielgruppen: ['paare', 'suche', 'patienten'],
      bereiche: [
        { id: 'familie', titel: 'Menschen', hinweis: 'Wer aus Familie und Freundeskreis stärkt dich? Mit wem kannst du lachen, reden, schweigen?', beispiel: 'Zum Beispiel: Telefonate mit meiner Schwester' },
        { id: 'beruhigt', titel: 'Was mich schnell beruhigt', hinweis: 'Was hilft dir in einem aufgewühlten Moment, wieder bei dir anzukommen?', beispiel: 'Zum Beispiel: langsam ausatmen, „Das geht vorbei“, ums Haus gehen' },
        { id: 'koerper', titel: 'Körper und Sinne', hinweis: 'Was tut deinem Körper gut?', beispiel: 'Zum Beispiel: Musik, eine warme Dusche, Natur, Sport' },
        { id: 'erinnerungen', titel: 'Gute Erinnerungen und innere Bilder', hinweis: 'Ein sicherer Ort, Menschen, bei denen du dich gehalten gefühlt hast.' },
        { id: 'hobbys', titel: 'Hobbys und Orte', hinweis: 'Was machst du gern? Wo fühlst du dich wohl?' },
        { id: 'eigenschaften', titel: 'Eigenschaften', hinweis: 'Was mögen andere an dir? Was magst du selbst?' },
        { id: 'faehigkeiten', titel: 'Fähigkeiten', hinweis: 'Was kannst du gut? Was hast du schon gemeistert?' },
        { id: 'werte', titel: 'Werte', hinweis: 'Was ist dir wichtig im Leben?' },
        { id: 'sinn', titel: 'Sinn und Halt', hinweis: 'Was trägt dich? Glaube, Spiritualität, eine Überzeugung.' },
      ],
    },
    {
      id: 'anderer',
      titel: 'Im anderen',
      einleitung: 'Damit du den Menschen an deiner Seite auch in schwierigen Momenten wieder sehen kannst.',
      zielgruppen: ['paare'],
      bereiche: [
        { id: 'liebe', titel: 'Was ich an dir liebe', hinweis: 'Eigenschaften, Gesten, Kleinigkeiten.' },
        { id: 'staerken', titel: 'Deine Stärken', hinweis: 'Was kannst du gut? Was bewundere ich an dir?' },
        { id: 'tutFuerMich', titel: 'Was du für mich tust', hinweis: 'Großes und Kleines, oft Selbstverständliches.' },
        { id: 'besteSeite', titel: 'Wenn ich dich von deiner besten Seite erlebe', hinweis: 'Momente, in denen ich dich ganz bei dir erlebe.' },
      ],
    },
    {
      id: 'wir',
      titel: 'In unserer Beziehung',
      einleitung: 'Was euch verbindet und was ihr schon gemeinsam getragen habt.',
      zielgruppen: ['paare'],
      bereiche: [
        { id: 'momente', titel: 'Besondere Momente', hinweis: 'Erinnerungen, an die du gern zurückdenkst.' },
        { id: 'geschafft', titel: 'Was wir schon geschafft haben', hinweis: 'Krisen, Umzüge, Abschiede, Projekte, die ihr zusammen bewältigt habt.' },
        { id: 'verbindet', titel: 'Was uns verbindet', hinweis: 'Gemeinsame Werte, Rituale, Humor, Träume.' },
      ],
    },
  ],
  ansehen: 'Alles ansehen',
  bearbeiten: 'Bearbeiten',
  ansehenLeer: 'Noch nichts eingetragen. Tippe auf „Bearbeiten“, um anzufangen.',
  ansehenEinleitung: 'Das alles gehört zu dir. Nimm dir einen Moment und lass es wirken.',
};
