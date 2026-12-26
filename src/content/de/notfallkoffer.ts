import type { NotfallkofferInhalt } from '../types';

/** Notfallkoffer: in ruhigen Zeiten befüllen, in schweren Momenten öffnen. ENTWURF zur Durchsicht durch Uwe. */
export const notfallkoffer: NotfallkofferInhalt = {
  titel: 'Mein Notfallkoffer',
  befuellenTitel: 'Notfallkoffer befüllen',
  befuellenEinleitung: [
    'In schweren Momenten fällt es schwer, sich zu erinnern, was hilft. Pack deshalb jetzt, in einer ruhigen Zeit, deinen Notfallkoffer.',
    'Vieles kannst du mit einem Tippen aus deinen Ressourcen, Skills und Gegengiften übernehmen. Alles wird automatisch gespeichert.',
  ],
  ansichtEinleitung: 'Atme einmal langsam aus. Du hast vorgesorgt. Hier ist, was dir hilft.',
  leer: 'Dein Notfallkoffer ist noch leer. Pack ihn in einer ruhigen Zeit, dann ist er da, wenn du ihn brauchst.',
  zumBefuellen: 'Notfallkoffer befüllen',
  alleHilfe: 'Alle Hilfsangebote ansehen',
  fruehwarn: {
    titel: 'Mein Plan für schwierige Zeiten',
    hinweis:
      'Je früher du merkst, dass es enger wird, desto mehr kannst du selbst tun. Überlege für jede Stufe: Woran merke ich es? Was tue ich dann? Wer kann mir helfen?',
    stufen: {
      gruen: { titel: 'Grün: erste Anzeichen', beschreibung: 'Es fängt an. Noch hast du viel Spielraum.' },
      gelb: { titel: 'Gelb: es wird mehr', beschreibung: 'Die Anspannung wächst. Jetzt ist es Zeit, gut für dich zu sorgen.' },
      rot: { titel: 'Rot: Krise', beschreibung: 'Es ist zu viel. Hol dir jetzt Hilfe.' },
    },
    felder: {
      anzeichen: {
        titel: 'Woran merke ich es?',
        hinweis: 'Gedanken, Gefühle, Körper, Verhalten.',
        beispiel: 'Zum Beispiel: Ich schlafe schlecht und ziehe mich zurück.',
      },
      tun: {
        titel: 'Was tue ich dann?',
        hinweis: 'Was hilft dir auf dieser Stufe?',
        beispiel: 'Zum Beispiel: Spaziergang, Atemübung, früh ins Bett.',
      },
      helfen: {
        titel: 'Wer kann mir helfen?',
        hinweis: 'Menschen oder Stellen, an die du dich wendest.',
        beispiel: 'Zum Beispiel: meine Schwester anrufen',
      },
    },
    rotHinweis: 'Die wichtigen Nummern findest du direkt darunter.',
  },
  faecher: {
    skills: {
      titel: 'Was mir hilft',
      hinweis: 'Tippe an, welche Skills in deinen Koffer sollen.',
      leer: 'Markiere unter „Meine Skills“, was dir geholfen hat. Dann kannst du es hier übernehmen.',
      link: 'Zu meinen Skills',
      eigene: 'Weitere Dinge, die mir helfen',
    },
    ressourcen: {
      titel: 'Meine stärksten Ressourcen',
      hinweis: 'Tippe an, was in deinen Koffer soll. Die stärksten stehen oben.',
      leer: 'Trage zuerst unter „Meine Ressourcen“ ein, was dich stärkt.',
      link: 'Ressourcen eintragen',
    },
    menschen: {
      titel: 'Menschen, die mir nahe stehen',
      hinweis: 'Wen kannst du anrufen oder um Hilfe bitten? Trag am besten gleich die Telefonnummer ein.',
      aus: 'Aus deinen Ressourcen übernehmen:',
      name: 'Name',
      telefon: 'Telefon',
      neu: '+ Menschen hinzufügen',
    },
    gegengifte: {
      titel: 'Meine Gegengiftsätze',
      hinweis: 'Tippe an, welche Sätze in deinen Koffer sollen.',
      leer: 'Trage zuerst unter „Meine Kernverletzungen und Gegengifte“ deine Gegengifte ein.',
      link: 'Gegengifte eintragen',
    },
    satz: {
      titel: 'Ein Satz an mich selbst',
      hinweis: 'Was möchtest du dir in einem schweren Moment sagen?',
      beispiel: 'Zum Beispiel: Das geht vorbei. Ich habe es schon oft geschafft.',
    },
    nummern: {
      titel: 'Weitere Nummern',
      hinweis: 'Zum Beispiel deine Hausarztpraxis oder eine Beratungsstelle.',
      name: 'Name',
      telefon: 'Telefon',
      neu: '+ Nummer hinzufügen',
    },
  },
  festeTitel: 'Hilfe erreichen',
  feste: [
    {
      name: 'Praxis Psychotherapie Waldmann',
      telefon: '0931 4652610',
      info: 'Sprechzeiten siehe Homepage',
      link: 'https://www.psychotherapie-waldmann.de/',
    },
    { name: 'Krisendienste Bayern', telefon: '0800 655 3000', info: 'rund um die Uhr, kostenfrei' },
    { name: 'Telefonseelsorge', telefon: '0800 111 0 111', info: 'rund um die Uhr, kostenfrei' },
    { name: 'Telefonseelsorge', telefon: '0800 111 0 222', info: 'rund um die Uhr, kostenfrei' },
    { name: 'Ärztlicher Bereitschaftsdienst', telefon: '116 117' },
    { name: 'Notruf', telefon: '112', info: 'in akuter Gefahr' },
  ],
  aufnahmenTitel: 'Mit deiner eigenen Stimme',
  anrufen: 'Anrufen',
  homepage: 'Zur Homepage',
  entfernen: 'Entfernen',
};
