import type { InfosInhalt } from '../types';

/** Tab „Infos“ unten: alles rund um die App, getrennt von den Inhalten. */
export const infos: InfosInhalt = {
  tabTitel: 'Infos',
  titel: 'Infos',
  gruppen: [
    {
      titel: 'Hilfe',
      eintraege: [
        { id: 'hilfe', titel: 'Hilfe in Krisen', kurz: 'Notruf und Telefone, rund um die Uhr', pfad: '/hilfe' },
        {
          id: 'profi',
          titel: 'Professionelle Hilfe',
          kurz: 'Paarberatung oder Therapie in eurer Nähe finden',
          pfad: '/professionelle-hilfe',
        },
      ],
    },
    {
      titel: 'Die App',
      eintraege: [
        { id: 'einfuehrung', titel: 'Einführung ansehen', kurz: 'Wie die App aufgebaut ist', pfad: '/einfuehrung' },
        { id: 'sicherung', titel: 'Meine Daten', kurz: 'Sicherung speichern und wiederherstellen', pfad: '/sicherung' },
        { id: 'pin', titel: 'PIN-Sperre', kurz: 'Die App mit einer PIN schützen', pfad: '/pin' },
        { id: 'auswahl', titel: 'Auswahl ändern', kurz: 'In Beziehung oder auf der Suche', pfad: '/willkommen' },
      ],
    },
    {
      titel: 'Über die App',
      eintraege: [
        { id: 'ueber', titel: 'Über die App', kurz: 'Zum Buch und zur App', pfad: '/ueber' },
        { id: 'impressum', titel: 'Impressum', kurz: 'Wer hinter der App steht', pfad: '/impressum' },
        { id: 'datenschutz', titel: 'Datenschutz', kurz: 'Eure Daten bleiben auf diesem Gerät', pfad: '/datenschutz' },
      ],
    },
  ],
};
