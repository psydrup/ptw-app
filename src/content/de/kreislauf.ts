import type { ListenInhalt } from '../types';

/**
 * Kreislaufmodell aus der Paarapp („Konflikt im Nachhinein verstehen“), angepasst an die
 * Therapiebegleitung: ein Konflikt mit einem wichtigen Menschen. ENTWURF zur Durchsicht durch Uwe.
 */
export const kreislauf: ListenInhalt = {
  id: 'kreislauf',
  titel: 'Den Kreislauf verstehen',
  grafik: 'modul-analyse',
  einleitung: [
    'Konflikte mit wichtigen Menschen folgen oft einem Kreislauf: Ein Verhalten der anderen Person triggert dich, eine Kernverletzung wird berührt, und deine Reaktion darauf wird wiederum zum Trigger für die andere Person.',
    'Schau dir einen Konflikt erst an, wenn du wieder ruhig bist. Bei der anderen Person trägst du ein, was du vermutest. So erkennst du mit der Zeit, welcher Kreislauf wieder läuft und wo du aussteigen kannst.',
  ],
  felder: [
    {
      id: 'worum',
      titel: 'Worum ging es, und mit wem?',
      hinweis: 'Ein kurzer Name für den Konflikt.',
      beispiel: 'Zum Beispiel: Streit mit meiner Schwester am Telefon',
    },
    {
      id: 'ausloeser',
      abschnitt: 'Bei mir',
      titel: 'Was war der Trigger?',
      hinweis: 'Was genau hat die andere Person gesagt oder getan? So konkret wie möglich, ohne Bewertung.',
      beispiel: 'Zum Beispiel: Sie hat mitten im Satz das Thema gewechselt.',
    },
    {
      id: 'wahrgenommen',
      titel: 'Was habe ich bei mir wahrgenommen?',
      hinweis: 'Welche Gedanken, Bilder, Deutungen kamen?',
      beispiel: 'Zum Beispiel: Der Gedanke „Was ich sage, ist egal“.',
    },
    {
      id: 'thema',
      titel: 'Welche Kernverletzung hat es berührt?',
      hinweis: 'Welche Selbstaussage über dich wurde berührt? Kernverletzungen hängen meist mit einem unerfüllten Bedürfnis zusammen.',
      beispiel: 'Zum Beispiel: Ich bin nicht wichtig.',
    },
    {
      id: 'reaktion',
      titel: 'Wie habe ich reagiert?',
      hinweis:
        'Was habe ich gesagt oder getan? Abwehrendes Verhalten ist meist ein Beschützer, der die eigentlichen Gefühle schützen will.',
      beispiel: 'Zum Beispiel: Ich bin laut geworden und habe aufgelegt.',
    },
    {
      id: 'koerper',
      abschnitt: 'Wie fühle ich mich wirklich?',
      titel: 'Wo spüre ich es im Körper?',
      hinweis: 'Enge, Druck, Hitze, Kloß im Hals …',
      beispiel: 'Zum Beispiel: Druck auf der Brust',
    },
    {
      id: 'gefuehle',
      titel: 'Was fühle ich darunter eigentlich?',
      hinweis: 'Zum Beispiel traurig, einsam, wertlos, hilflos, hoffnungslos, wütend, schamvoll, schuldig, ängstlich.',
      beispiel: 'Zum Beispiel: einsam und traurig',
    },
    {
      id: 'beduerfnis',
      titel: 'Zu welchem Bedürfnis führt das Gefühl?',
      hinweis: 'Sicherheit, Orientierung, Zuwendung, Wertschätzung oder Autonomie, oder ein eigenes.',
      beispiel: 'Zum Beispiel: Wertschätzung',
    },
    {
      id: 'antwort',
      titel: 'Was hätte mir geholfen?',
      hinweis: 'Wie müsste das Bedürfnis beantwortet werden, damit das Gefühl weniger wird? Von mir selbst oder von der anderen Person.',
      beispiel: 'Zum Beispiel: Wenn sie nachgefragt hätte, wie es mir geht.',
    },
    {
      id: 'andererAusloeser',
      abschnitt: 'Bei der anderen Person (meine Vermutung)',
      titel: 'Was war vielleicht ihr Trigger?',
      hinweis: 'Was an meinem Verhalten könnte die andere Person getriggert haben?',
      beispiel: 'Zum Beispiel: Mein vorwurfsvoller Ton',
    },
    {
      id: 'andererThema',
      titel: 'Welche Kernverletzung könnte es bei der anderen Person berührt haben?',
      hinweis: 'Eine Vermutung reicht.',
      beispiel: 'Zum Beispiel: Ich mache alles falsch.',
    },
    {
      id: 'andererBeduerfnis',
      titel: 'Was könnte die andere Person gebraucht haben?',
      hinweis: 'Welches Bedürfnis steckte vielleicht hinter ihrer Reaktion?',
      beispiel: 'Zum Beispiel: Ruhe und Abstand',
    },
    {
      id: 'mitnehmen',
      abschnitt: 'Für das nächste Mal',
      titel: 'Wo kann ich aus dem Kreislauf aussteigen?',
      hinweis: 'Woran erkenne ich den Kreislauf früher? Was kann ich dann tun oder sagen? Der Satzbauer hilft dir dabei.',
      beispiel: 'Zum Beispiel: Wenn ich merke, dass ich laut werde, sage ich: „Ich brauche kurz eine Pause.“',
    },
  ],
  vorschlaegeTitel: '',
  vorschlaege: [],
  leer: 'Noch kein Konflikt eingetragen.',
  neu: 'Konflikt eintragen',
  eintragTitel: 'Konflikt',
  neuesteZuerst: true,
  schaubilder: {
    kreislauf: {
      titel: 'Der Kreislauf',
      erklaerung:
        'Das Verhalten der einen Person ist der Trigger für die andere. Es berührt eine Kernverletzung, und die Reaktion darauf wird wieder zum Trigger. So dreht sich der Konflikt im Kreis.',
      a: 'Ich',
      b: 'Andere',
      trigger: 'Trigger',
      kernthema: 'Kernverletzung',
      reaktion: 'Reaktion',
      etc: 'und so weiter',
    },
    ebenen: {
      titel: 'Unter der Oberfläche',
      erklaerung:
        'Was im Konflikt sichtbar wird, liegt oben. Darunter liegen die eigentlichen Gefühle und ganz unten die Bedürfnisse. Die obere Ebene schützt, die unteren machen verletzlich und laden zu Mitgefühl ein.',
      stufen: ['Gedanken und Verhalten', 'Gefühle', 'Bedürfnisse'],
      oben: 'Beschützer: Gedanken, Vorwürfe, abwehrendes Verhalten',
      unten: 'Verletzte Anteile (Exiles): die eigentlichen Gefühle und Bedürfnisse',
    },
  },
};
