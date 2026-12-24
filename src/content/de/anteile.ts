import type { ListenInhalt } from '../types';

/** Innere-Anteile-Mapping. ENTWURF zur Durchsicht durch Uwe. */
export const anteile: ListenInhalt = {
  id: 'anteile',
  titel: 'Meine inneren Anteile',
  grafik: 'modul-beschuetzer',
  einleitung: [
    'In uns gibt es verschiedene Anteile. Verletzte Anteile (Exiles) tragen die Lasten alter Gefühle und Erfahrungen. Beschützer wollen verhindern, dass diese alten Wunden wieder wehtun: Manager planen, kontrollieren und treiben an, damit es gar nicht erst so weit kommt. Firefighter springen ein, wenn der Schmerz doch hochkommt, und löschen ihn schnell, etwa durch Ablenkung, Rückzug oder Betäubung.',
    'Mit dieser Übung lernst du deine Anteile kennen, um nach und nach eine bessere Beziehung zu ihnen zu entwickeln. Was du einträgst, kannst du in die Therapie mitbringen.',
  ],
  felder: [
    {
      id: 'name',
      titel: 'Bezeichnung',
      hinweis: 'Gib dem Anteil einen Namen, der zu ihm passt.',
      beispiel: 'Zum Beispiel: Der Antreiber, die Kümmerin, die Kleine',
    },
    {
      id: 'art',
      titel: 'Welche Art von Anteil ist es?',
      hinweis: 'Wenn du unsicher bist, lass es offen.',
      auswahl: [
        { id: 'exile', name: 'Verletzter Anteil (Exile)', beschreibung: 'Verletzt, trägt alte Gefühle wie Scham, Angst oder Einsamkeit' },
        { id: 'manager', name: 'Vorbeugender Beschützer (Manager)', beschreibung: 'Beugt vor: plant, kontrolliert, treibt an, passt auf' },
        {
          id: 'firefighter',
          name: 'Löschender Beschützer (Firefighter)',
          beschreibung: 'Löscht den Schmerz, wenn er da ist: lenkt ab, betäubt, zieht sich zurück',
        },
      ],
    },
    {
      id: 'seit',
      titel: 'Seit wann gibt es ihn?',
      hinweis: 'Wann ist er zum ersten Mal aufgetaucht? Wie alt warst du da ungefähr?',
      beispiel: 'Zum Beispiel: Seit der Grundschule, etwa mit acht Jahren',
    },
    {
      id: 'wo',
      titel: 'Wo zeigt er sich?',
      hinweis: 'Wo spürst du ihn im Körper? In welchen Situationen meldet er sich?',
      beispiel: 'Zum Beispiel: Enge in der Brust, vor allem bei der Arbeit',
    },
    {
      id: 'schuetztVor',
      titel: 'Wovor schützt er dich?',
      hinweis: 'Was würde passieren, wenn er nicht da wäre? Vor welchen Gefühlen bewahrt er dich?',
      beispiel: 'Zum Beispiel: Vor dem Gefühl, nicht gut genug zu sein',
    },
    {
      id: 'befuerchtet',
      titel: 'Was befürchtet er?',
      hinweis: 'Was würde passieren, wenn er seine Aufgabe nicht mehr erfüllt?',
      beispiel: 'Zum Beispiel: Dass ich ausgelacht und verlassen werde',
    },
    {
      id: 'wuenscht',
      titel: 'Was wünscht er sich?',
      hinweis: 'Was bräuchte er von dir, um sich zu entspannen?',
      beispiel: 'Zum Beispiel: Dass ich ihn sehe und er nicht alles allein tragen muss',
    },
    {
      id: 'beziehung',
      titel: 'Wie ist deine Beziehung zu ihm?',
      hinweis: 'Von -10 (ich lehne ihn ab) über 0 (neutral) bis 10 (ich bin ihm zugewandt).',
      regler: { min: -10, max: 10, start: 0, links: '-10 Ablehnung', mitte: '0', rechts: '10 Zuwendung' },
    },
  ],
  vorschlaegeTitel: '',
  vorschlaege: [],
  landkarte: {
    titel: 'Meine Anteile-Landkarte',
    erklaerung: 'Du bist in der Mitte. Je zugewandter deine Beziehung zu einem Anteil ist, desto näher steht er bei dir.',
    ich: 'Ich',
    artFeld: 'art',
    naeheFeld: 'beziehung',
    offen: 'Noch ohne Art',
  },
  leer: 'Noch kein Anteil eingetragen.',
  neu: 'Anteil hinzufügen',
  eintragTitel: 'Anteil',
  hinweis:
    'Verständnis für einen Anteil ist keine Rechtfertigung für Gewalt. Wenn es dir nicht gut geht, findest du Anlaufstellen unter „Infos“ und dann „Hilfe in Krisen“.',
};
