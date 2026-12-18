import type { ListenInhalt } from '../types';

/**
 * Rituale im Alltag: Was braucht der andere, und welche Handlung (Sprache der
 * Liebe) hilft, es zu bekommen? ENTWURF zur Durchsicht.
 */
export const rituale: ListenInhalt = {
  id: 'rituale',
  titel: 'Unsere Rituale',
  grafik: 'modul-rituale',
  einleitung: [
    'Rituale sind kleine, verlässliche Momente, in denen ihr einander gebt, was ihr braucht. Am besten knüpfen sie an das Gegengift des anderen an: Was braucht er oder sie, und welche Handlung hilft, es zu bekommen?',
    'Legt gemeinsam fest, was ihr tun wollt, wann und wie oft. Lieber klein und regelmäßig als groß und selten.',
  ],
  felder: [
    {
      id: 'name',
      titel: 'Unser Ritual',
      hinweis: 'Ein kurzer Name.',
      beispiel: 'Zum Beispiel: Sonntagsspaziergang',
    },
    {
      id: 'fuer',
      titel: 'Was braucht der andere?',
      hinweis: 'Welches Gegengift, welche Sprache der Liebe steckt dahinter?',
      beispiel: 'Zum Beispiel: Zuwendung, ungeteilte Aufmerksamkeit',
    },
    {
      id: 'wie',
      titel: 'Was wir konkret tun',
      hinweis: 'So konkret, dass ihr beide wisst, woran ihr es erkennt.',
      beispiel: 'Zum Beispiel: Eine Stunde ohne Handy spazieren gehen und erzählen.',
    },
    {
      id: 'wann',
      titel: 'Wann?',
      hinweis: 'Ein fester Zeitpunkt hilft, dass es nicht untergeht.',
      beispiel: 'Zum Beispiel: Sonntagnachmittag',
    },
    {
      id: 'wieOft',
      titel: 'Wie oft?',
      hinweis: 'Was ist realistisch?',
      beispiel: 'Zum Beispiel: Jede Woche',
    },
  ],
  vorschlaegeTitel: 'Ideen nach den Sprachen der Liebe',
  vorschlaege: [
    { name: 'Gespräch zu zweit', beschreibung: 'ungeteilte Zeit zum Erzählen und Zuhören' },
    { name: 'Etwas gemeinsam schaffen', beschreibung: 'kochen, gärtnern, ein Projekt angehen' },
    { name: 'Eine kleine Überraschung', beschreibung: 'ein Geschenk, das zeigt: Ich habe an dich gedacht' },
    { name: 'Dem anderen etwas abnehmen', beschreibung: 'eine Aufgabe übernehmen, die ihn oder sie belastet' },
    { name: 'Worte der Wertschätzung', beschreibung: 'sagen oder aufschreiben, was du am anderen schätzt' },
    { name: 'Berührung und Nähe', beschreibung: 'eine lange Umarmung, Massage, Kuscheln' },
    { name: 'Gemeinsam etwas Schönes erleben', beschreibung: 'Ausflug, Konzert, ein Abend wie früher' },
  ],
  leer: 'Noch kein Ritual eingetragen.',
  neu: 'Ritual hinzufügen',
  eintragTitel: 'Ritual',
  kalender: {
    knopf: 'In den Kalender eintragen',
    hinweis: 'Lädt eine Kalenderdatei herunter. Öffne sie, um den Termin in deinen Kalender zu übernehmen, und passe Tag und Uhrzeit dort an.',
    dateiname: 'ritual',
  },
  zeigeVomAnderen: {
    titel: 'Was der andere geteilt hat',
    leer: 'Wenn der andere seine Kernthemen und Gegengifte mit dir teilt, siehst du sie hier als Anregung.',
  },
};
