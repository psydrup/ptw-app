import type { ListenInhalt } from '../types';

/** Innere-Anteile-Mapping. ENTWURF zur Durchsicht durch Uwe. */
export const anteile: ListenInhalt = {
  id: 'anteile',
  titel: 'Meine inneren Anteile',
  grafik: 'modul-beschuetzer',
  einleitung: [
    'In uns gibt es verschiedene Anteile: solche, die uns antreiben, schützen oder zurückziehen, und solche, die alte Verletzungen tragen. Jeder Anteil hat eine gute Absicht, auch wenn sein Verhalten uns manchmal im Weg steht.',
    'Hier kannst du deine Anteile sammeln und mit Neugier kennenlernen. Was du einträgst, kannst du in die Therapie mitbringen.',
  ],
  felder: [
    {
      id: 'name',
      titel: 'Bezeichnung',
      hinweis: 'Gib dem Anteil einen Namen, der zu ihm passt.',
      beispiel: 'Zum Beispiel: Der Antreiber, die Kümmerin, die Kleine',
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
      id: 'beziehung',
      titel: 'Wie ist deine Beziehung zu ihm?',
      hinweis: 'Von -10 (ich lehne ihn ab) über 0 (neutral) bis 10 (ich bin ihm zugewandt).',
      regler: { min: -10, max: 10, start: 0, links: '-10 Ablehnung', mitte: '0', rechts: '10 Zuwendung' },
    },
  ],
  vorschlaegeTitel: 'Häufige Anteile',
  vorschlaege: [
    { name: 'Der innere Kritiker', beschreibung: 'treibt an, keine Fehler zu machen, damit wir keine Scham spüren müssen' },
    { name: 'Der Antreiber', beschreibung: 'sagt, wir müssten uns mehr anstrengen und alles allein schaffen' },
    { name: 'Der Kontrollierende', beschreibung: 'will alles im Blick behalten' },
    { name: 'Der Kümmerer', beschreibung: 'sorgt sich um die Gefühle der anderen' },
    { name: 'Der Wachsame', beschreibung: 'registriert jede Stimmung und jeden Tonfall' },
    { name: 'Der Vermeidende', beschreibung: 'hält Nähe, Konflikte oder Gefühle auf Abstand' },
    { name: 'Der Ablenker', beschreibung: 'holt uns weg vom Schmerz: Handy, Serien, Arbeit, Essen' },
    { name: 'Die Wut', beschreibung: 'schleudert den Schmerz nach außen, damit er innen nicht gespürt werden muss' },
    { name: 'Der Rückzug', beschreibung: 'bringt uns in Sicherheit, wenn es zu viel wird' },
    { name: 'Das verletzte Kind', beschreibung: 'trägt alten Schmerz, Angst oder Scham' },
  ],
  leer: 'Noch kein Anteil eingetragen.',
  neu: 'Anteil hinzufügen',
  eintragTitel: 'Anteil',
  hinweis:
    'Verständnis für einen Anteil ist keine Rechtfertigung für Gewalt. Wenn es dir nicht gut geht, findest du unter „Hilfe“ Anlaufstellen.',
};
