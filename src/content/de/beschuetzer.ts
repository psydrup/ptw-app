import type { ListenInhalt } from '../types';

/**
 * Beschützerliste (Kapitel 6 „Die innere Familie“, nach Richard Schwartz).
 * ENTWURF zur Durchsicht durch den Autor.
 */
export const beschuetzer: ListenInhalt = {
  id: 'beschuetzer',
  titel: 'Meine Beschützer',
  grafik: 'modul-beschuetzer',
  einleitung: [
    'Beschützer sind Anteile in uns, die verhindern wollen, dass alte Wunden wieder wehtun. Meist zeigen sie sich als abwehrendes Verhalten, das die eigentlichen Gefühle schützt und weitere Verletzung vermeiden soll. Manche arbeiten vorbeugend, wie der innere Kritiker oder der Kümmerer. Andere springen ein, wenn der Schmerz schon da ist, wie die Wut oder der Rückzug.',
    'Beschützer sind keine Feinde. Jeder hat eine gute Absicht, auch wenn sein Verhalten manchmal Schaden anrichtet. Wer ihn kennt, kann ihm mit Neugier begegnen statt mit Kampf. Und ein Satz wie „Da war gerade mein Rückzug am Werk“ öffnet ein Gespräch, statt es zu beenden.',
  ],
  felder: [
    {
      id: 'name',
      titel: 'Name des Beschützers',
      hinweis: 'Gib ihm einen Namen, der zu ihm passt.',
      beispiel: 'Zum Beispiel: Der Antreiber, die Kümmerin, der Rückzug',
    },
    {
      id: 'tut',
      titel: 'Was er tut',
      hinweis: 'Woran erkennst du, dass er gerade übernimmt?',
      beispiel: 'Zum Beispiel: Ich werde still und gehe ins Arbeitszimmer.',
    },
    {
      id: 'schuetztVor',
      titel: 'Wovor er mich schützt',
      hinweis:
        'Was sind seine Sorgen? Was würde passieren, wenn er nicht da wäre? Und vor welchen Gefühlen schützt er dich, zum Beispiel einsam, wertlos, ängstlich, hilflos, hoffnungslos, angeekelt, traurig, wütend, schuldig oder schamvoll?',
      beispiel: 'Zum Beispiel: Dass ich überwältigt werde und mich hilflos und schamvoll fühle.',
    },
    {
      id: 'braucht',
      titel: 'Was er bräuchte, um sich etwas zu entspannen',
      hinweis: 'Was bräuchte er von mir selbst? Was vom Menschen an meiner Seite?',
      beispiel: 'Zum Beispiel: Von mir, dass ich eine Pause ankündigen darf. Von dir: „Wir reden später weiter, ich bin nicht weg.“',
    },
  ],
  vorschlaegeTitel: 'Häufige Beschützer',
  vorschlaege: [
    { name: 'Der innere Kritiker', beschreibung: 'treibt an, keine Fehler zu machen, damit wir keine Scham spüren müssen' },
    { name: 'Der Antreiber', beschreibung: 'sagt, wir müssten uns mehr anstrengen und alles allein schaffen' },
    { name: 'Der Kontrollierende', beschreibung: 'will alles im Blick behalten' },
    { name: 'Der Kümmerer', beschreibung: 'sorgt sich um die Gefühle der anderen, damit die Verbindung nicht abreißt' },
    { name: 'Der Wachsame', beschreibung: 'registriert jede Stimmung und jeden Tonfall' },
    { name: 'Der Vermeidende', beschreibung: 'hält Nähe, Konflikte oder Gefühle auf Abstand' },
    { name: 'Der Ablenker', beschreibung: 'holt uns weg vom Schmerz: Handy, Serien, Arbeit, Essen' },
    { name: 'Die Wut', beschreibung: 'schleudert den Schmerz nach außen, damit er innen nicht gespürt werden muss' },
    { name: 'Der Protest', beschreibung: 'kämpft laut um die Verbindung' },
    { name: 'Der Rückzug', beschreibung: 'bringt uns in Sicherheit, wenn es zu viel wird' },
  ],
  leer: 'Noch kein Beschützer eingetragen.',
  neu: 'Beschützer hinzufügen',
  eintragTitel: 'Beschützer',
  hinweis:
    'Verständnis für einen Beschützer ist keine Rechtfertigung für Gewalt. Wenn Wut bedrohlich wird, findest du unter „Hilfe“ Anlaufstellen.',
};
