import type { Anbieter } from '../types';

/** Angaben für das Impressum, übernommen von psychotherapie-waldmann.de/impressum (Stand Dezember 2026). */
export const anbieter: Anbieter = {
  name: 'Dipl.-Psych. Uwe Waldmann',
  berufsbezeichnung: 'Psychologischer Psychotherapeut',
  strasse: 'Wilhelmstraße 3',
  ort: '97070 Würzburg',
  web: 'https://www.psychotherapie-waldmann.de',
  telefon: '0931 4652610',
  email: 'sekretariat@psychotherapie-waldmann.de',
  abschnitte: [
    {
      titel: 'Praxisgemeinschaft',
      text: 'Die Praxis teilt sich die Räume mit anderen, rechtlich selbstständigen Praxen (Praxisgemeinschaft, keine Gemeinschaftspraxis). Ein Behandlungsvertrag kommt jeweils nur mit der einzelnen Therapeutin oder dem einzelnen Therapeuten zustande.',
    },
    {
      titel: 'Berufsbezeichnung und Approbation',
      text: 'Psychologischer Psychotherapeut, verliehen in der Bundesrepublik Deutschland. Approbation vom 15.10.2018, Fachkunde tiefenpsychologisch fundierte Psychotherapie (Einzel und Gruppe).',
    },
    { titel: 'Zuständige Kammer', text: 'Psychotherapeutenkammer Bayern (PTK Bayern), Birketweg 30, 80639 München' },
    { titel: 'Kassenärztliche Vereinigung', text: 'Kassenärztliche Vereinigung Bayerns (KVB), Elsenheimerstraße 39, 80687 München' },
    {
      titel: 'Berufsrechtliche Regelungen',
      text: 'Psychotherapeutengesetz (PsychThG), Heilberufe-Kammergesetz Bayern (HKaG), Berufsordnung der PTK Bayern, Gebührenordnung für Psychotherapeuten (GOP). Die Regelungen sind über die Internetseiten der Kammer und des Bundes einsehbar.',
    },
    { titel: 'Berufshaftpflichtversicherung', text: 'Barmenia Allgemeine Versicherungs-AG, Wuppertal. Geltungsbereich: Deutschland.' },
    {
      titel: 'Streitschlichtung',
      text: 'Ich bin nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.',
    },
    {
      titel: 'Inhalte der App',
      text: 'Die App ist ein Begleitwerkzeug zur Psychotherapie und ersetzt keine Behandlung. Texte und Übungen sind urheberrechtlich geschützt.',
    },
  ],
  entwurfHinweis: 'Entwurf: bitte vor der Weitergabe an Patientinnen und Patienten prüfen.',
};
