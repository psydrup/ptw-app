import type { ListenInhalt, Schaubilder } from '../types';

const schaubilder: Schaubilder = {
  kreislauf: {
    titel: 'Der Kreislauf',
    erklaerung:
      'Ein Verhalten des einen ist der Trigger für den anderen. Es berührt ein Kernthema, und die Reaktion darauf wird zum Trigger für den anderen. So dreht sich der Streit im Kreis.',
    a: 'A',
    b: 'B',
    trigger: 'Trigger',
    kernthema: 'Kernthema',
    reaktion: 'Reaktion',
    etc: 'und so weiter',
  },
  ebenen: {
    titel: 'Unter der Oberfläche',
    erklaerung:
      'Was im Streit sichtbar wird, liegt oben. Darunter liegen die eigentlichen Gefühle und ganz unten die Bedürfnisse. Die oberen Ebenen schützen, die unteren machen verletzlich und laden zu Mitgefühl ein.',
    stufen: ['Gedanken und Verhalten', 'Zuschreibende Gefühle', 'Deckemotionen', 'Eigentliche Gefühle', 'Bedürfnisse'],
    oben: 'Beschützer: abwehrendes Verhalten, Zuschreibungen, Deckemotionen',
    unten: 'Verletzte Anteile (Exiles): die eigentlichen Gefühle und Bedürfnisse',
  },
};

/**
 * Konfliktanalyse im Nachhinein, nach dem Kreislauf (Schaubild „Regulation in
 * Beziehung“: Trigger → Kernthema → Reaktion, bei beiden). ENTWURF zur Durchsicht.
 */
export const konflikte: ListenInhalt = {
  id: 'konflikte',
  titel: 'Konflikt im Nachhinein verstehen',
  grafik: 'modul-analyse',
  einleitung: [
    'Ein Streit folgt oft einem Kreislauf: Ein Verhalten des einen triggert den anderen, ein Kernthema wird berührt, und die Reaktion darauf wird wiederum zum Trigger für den anderen.',
    'Schaut euch den Konflikt erst an, wenn beide wieder ruhig sind. Am besten macht ihr es zusammen: Jeder füllt seinen Teil aus, und ihr sprecht darüber. Wenn der andere nicht dabei ist, trägst du bei ihm deine Vermutung ein.',
    'Alles bleibt gespeichert. So könnt ihr bei späteren Konflikten nachsehen, welcher Kreislauf wieder läuft.',
  ],
  felder: [
    {
      id: 'worum',
      titel: 'Worum ging es?',
      hinweis: 'Ein kurzer Name für den Konflikt, gern mit Datum.',
      beispiel: 'Zum Beispiel: Samstag, Streit um den Einkauf',
    },
    {
      id: 'ausloeser',
      abschnitt: 'Bei mir',
      titel: 'Was war der Trigger?',
      hinweis: 'Was genau hat der andere gesagt oder getan? So konkret wie möglich, ohne Bewertung.',
      beispiel: 'Zum Beispiel: Du hast aufs Handy geschaut, als ich von meinem Tag erzählt habe.',
    },
    {
      id: 'wahrgenommen',
      titel: 'Was habe ich bei mir wahrgenommen?',
      hinweis: 'Welche Gedanken, Bilder, Deutungen kamen? Wie habe ich das Verhalten des anderen verstanden?',
      beispiel: 'Zum Beispiel: Der Gedanke „Es interessiert dich nicht“.',
    },
    {
      id: 'thema',
      titel: 'Welches Kernthema hat es berührt?',
      hinweis: 'Welche Selbstaussage über dich wurde berührt? Kernthemen hängen meist mit einem unerfüllten Bedürfnis zusammen.',
      beispiel: 'Zum Beispiel: Ich bin nicht wichtig.',
    },
    {
      id: 'reaktion',
      titel: 'Wie habe ich reagiert?',
      hinweis: 'Was habe ich gesagt oder getan? Abwehrendes Verhalten ist meist ein Beschützer, der die eigentlichen Gefühle schützen und weitere Verletzung vermeiden will.',
      beispiel: 'Zum Beispiel: Ich bin laut geworden und habe dir Vorwürfe gemacht.',
    },
    {
      id: 'zuschreibend',
      abschnitt: 'Wie fühle ich mich wirklich?',
      titel: 'Zuschreibende Gefühle',
      hinweis:
        'Sätze, die wie Gefühle klingen, aber beschreiben, was der andere getan hat. Man erkennt sie oft an Vorsilben: ent-täuscht, ver-letzt, über-gangen, im Stich gelassen.',
      beispiel: 'Zum Beispiel: Ich fühle mich übergangen.',
    },
    {
      id: 'deck',
      titel: 'Deckemotion',
      hinweis:
        'Welches Gefühl lag obenauf und hat vielleicht ein anderes verdeckt? Deckemotionen gehören zu den Beschützern. Häufig Wut, Gereiztheit, Angst, Weinen, Sarkasmus, Erschöpfung, Leere. Wellen spüren oft starke Wut oder Angst. Bei Inseln zeigt sich eher Gereiztheit, Rückzug oder gar nichts mehr.',
    },
    {
      id: 'koerper',
      titel: 'Wo spüre ich es im Körper?',
      hinweis:
        'Enge, Druck, Hitze, Kloß im Hals, Unruhe, Leere? Gerade wenn Gefühle schwer greifbar sind (oft bei Inseln), ist der Körper ein guter Zugang. Ist es sehr stark (oft bei Wellen), erst beruhigen, dann hinschauen.',
    },
    {
      id: 'gefuehle',
      titel: 'Was fühle ich darunter eigentlich?',
      hinweis:
        'Die eigentlichen Gefühle gehören zu den verletzten Anteilen (Exiles). Es sind nur wenige: Traurigkeit, Einsamkeit, Angst, Wertlosigkeit, Hilflosigkeit, Scham, Schuld, Wut, Ekel.',
      beispiel: 'Zum Beispiel: Ich war traurig und habe mich allein gefühlt.',
    },
    {
      id: 'beduerfnis',
      titel: 'Zu welchem Bedürfnis führt das Gefühl?',
      hinweis: 'Sicherheit, Orientierung, Zuwendung, Wertschätzung oder Autonomie?',
    },
    {
      id: 'antwort',
      titel: 'Wie müsste es beantwortet werden, damit es weniger wird?',
      hinweis: 'Was könnte ich mir selbst geben? Was bräuchte ich vom anderen?',
      beispiel: 'Zum Beispiel: Dass du dich mir zuwendest und sagst: „Erzähl, ich höre dir zu.“',
    },
    {
      id: 'andererAusloeser',
      abschnitt: 'Beim anderen',
      titel: 'Was war dein Trigger?',
      hinweis: 'Am besten füllt der andere diesen Teil selbst aus. Wenn nicht, schreib deine Vermutung. Oft ist es die eigene Reaktion, die beim anderen etwas auslöst.',
      beispiel: 'Zum Beispiel: Dein lauter Ton und deine Vorwürfe.',
    },
    {
      id: 'andererWahrgenommen',
      titel: 'Was hast du bei dir wahrgenommen?',
      hinweis: 'Gedanken, Bilder, Deutungen.',
    },
    {
      id: 'andererThema',
      titel: 'Welches Kernthema hat es bei dir berührt?',
      hinweis: 'Welche Selbstaussage wurde berührt?',
      beispiel: 'Zum Beispiel: Ich mache es nie richtig.',
    },
    {
      id: 'andererReaktion',
      titel: 'Wie hast du reagiert?',
      hinweis: 'Was hast du gesagt oder getan? Welcher Beschützer war am Werk?',
      beispiel: 'Zum Beispiel: Rückzug, bin ins andere Zimmer gegangen.',
    },
    {
      id: 'andererDeck',
      titel: 'Deckemotion',
      hinweis: 'Welches Gefühl lag bei dir obenauf?',
    },
    {
      id: 'andererGefuehle',
      titel: 'Was hast du darunter eigentlich gefühlt?',
      hinweis: 'Traurigkeit, Einsamkeit, Angst, Wertlosigkeit, Hilflosigkeit, Scham, Schuld, Wut, Ekel.',
    },
    {
      id: 'andererBeduerfnis',
      titel: 'Welches Bedürfnis steckte dahinter?',
      hinweis: 'Sicherheit, Orientierung, Zuwendung, Wertschätzung oder Autonomie?',
    },
    {
      id: 'andererAntwort',
      titel: 'Was hätte dir geholfen?',
      hinweis: 'Was hättest du von dir selbst, was vom anderen gebraucht?',
    },
    {
      id: 'mitnehmen',
      abschnitt: 'Gemeinsam',
      titel: 'Was wir beim nächsten Mal anders machen wollen',
      hinweis: 'Woran erkennt ihr den Kreislauf früher? Wer kann wie aussteigen?',
      beispiel: 'Zum Beispiel: Wenn ich laut werde, sagst du „Time-out“, und wir machen 20 Minuten Pause.',
    },
  ],
  vorschlaegeTitel: '',
  vorschlaege: [],
  leer: 'Noch kein Konflikt eingetragen.',
  neu: 'Konflikt eintragen',
  eintragTitel: 'Konflikt',
  hinweis: 'Unter „Teilen“ kannst du deine letzte Konfliktanalyse an den Menschen an deiner Seite schicken.',
  neuesteZuerst: true,
  karte: 'Zum Nachlesen anzeigen',
  schaubilder,
};
