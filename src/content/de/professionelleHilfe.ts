import type { ProfiHilfeInhalt } from '../types';

/**
 * Professionelle Hilfe. Nur unabhängige, kostenfreie Verzeichnisse und Telefone,
 * keine bezahlten Verweise. Links und Nummern bitte regelmäßig prüfen.
 */
export const professionelleHilfe: ProfiHilfeInhalt = {
  titel: 'Professionelle Hilfe',
  einleitung:
    'Manchmal reicht es nicht, allein weiterzuarbeiten. Das ist kein Scheitern. Hier findet ihr Stellen, die euch beim nächsten Schritt unterstützen.',
  gruppen: [
    {
      titel: 'Paar- und Eheberatung finden',
      eintraege: [
        {
          name: 'DAJEB-Beratungsführer',
          beschreibung:
            'Verzeichnis von Ehe-, Familien- und Lebensberatungsstellen in ganz Deutschland, oft kostenfrei oder gegen Spende.',
          link: 'https://www.dajeb.de',
          linkText: 'dajeb.de öffnen',
        },
      ],
    },
    {
      titel: 'Psychotherapie finden',
      eintraege: [
        {
          name: 'therapie.de',
          beschreibung: 'Suche nach Psychotherapeutinnen und Psychotherapeuten in eurer Nähe, auch für Paartherapie.',
          link: 'https://www.therapie.de',
          linkText: 'therapie.de öffnen',
        },
      ],
    },
    {
      titel: 'Sofort jemanden sprechen',
      eintraege: [
        {
          name: 'Telefonseelsorge',
          beschreibung: 'Rund um die Uhr, kostenfrei und anonym. Auch per Chat und Mail.',
          telefon: '08001110111',
          telefonAnzeige: '0800 111 0 111',
          link: 'https://www.telefonseelsorge.de',
          linkText: 'telefonseelsorge.de öffnen',
        },
        {
          name: 'Telefonseelsorge (zweite Nummer)',
          beschreibung: 'Falls die erste Nummer besetzt ist.',
          telefon: '08001110222',
          telefonAnzeige: '0800 111 0 222',
        },
      ],
    },
    {
      titel: 'Bei Gewalt in der Beziehung',
      eintraege: [
        {
          name: 'Hilfetelefon „Gewalt gegen Frauen“',
          beschreibung: 'Rund um die Uhr, kostenfrei, anonym und in vielen Sprachen.',
          telefon: '08000116016',
          telefonAnzeige: '08000 116 016',
          link: 'https://www.hilfetelefon.de',
          linkText: 'hilfetelefon.de öffnen',
        },
        {
          name: 'Hilfetelefon „Gewalt an Männern“',
          beschreibung: 'Beratung für Männer, telefonisch und online.',
          telefon: '08001239900',
          telefonAnzeige: '0800 123 99 00',
          link: 'https://www.maennerhilfetelefon.de',
          linkText: 'maennerhilfetelefon.de öffnen',
        },
        {
          name: 'Polizei',
          beschreibung: 'In akuter Gefahr.',
          telefon: '110',
          telefonAnzeige: '110',
        },
      ],
    },
  ],
  hinweis: 'Diese Verweise sind unabhängig und werden nicht bezahlt. Die App gibt keine Daten an diese Stellen weiter.',
};
