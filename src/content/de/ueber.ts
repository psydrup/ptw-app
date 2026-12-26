import type { UeberInhalt } from '../types';

export const ueber: UeberInhalt = {
  titel: 'Über die App',
  absaetze: [
    'Die PTW App ist ein digitales Arbeitsheft. Sie dient der Selbstreflexion und dem persönlichen Wohlbefinden und begleitet eine Richtlinienpsychotherapie. Sie richtet sich an Erwachsene, die sich mit ihren Gefühlen, Beziehungen und Stärken beschäftigen möchten. Die Praxis Psychotherapie Waldmann stellt sie ihren Patientinnen und Patienten zur Verfügung.',
    'Die App bietet Platz für eigene Notizen, allgemeine Informationen sowie Achtsamkeits- und Entspannungsübungen. Welche Inhalte du nutzt, entscheidest du selbst. Die App stellt keine Diagnosen, bewertet deine Einträge nicht medizinisch und gibt keine persönlichen Behandlungsempfehlungen.',
    'Die App ist keine Digitale Gesundheitsanwendung (DiGA) und kein Medizinprodukt. Sie ist nicht dazu bestimmt, Krankheiten zu erkennen, zu überwachen, zu behandeln, zu lindern oder ihnen vorzubeugen. Sie ist kein Ersatz für Psychotherapie oder ärztliche Hilfe und nicht für Notfälle gedacht. Der Notfallkoffer enthält nur deine eigenen Notizen und wichtige Telefonnummern. In akuter Gefahr wähle 112.',
    'Es gibt keine Werbung, kein Konto und kein Tracking. Alles, was du einträgst, bleibt auf deinem Gerät.',
  ],
  quellenTitel: 'Quellen und Lizenzen',
  quellen: [
    {
      titel: 'Meditation „Drei Minuten Atem“',
      text: '„3 Minute Breathing Exercise with bells“ von Peter Morgan, Free Mindfulness Project (freemindfulness.org), Lizenz CC BY-NC-SA',
      link: 'https://www.freemindfulness.org',
    },
    {
      titel: 'Meditationen von UCLA Mindful (verlinkt)',
      text: 'Diana Winston und andere, © The Regents of the University of California, Lizenz CC BY-NC-ND 4.0 (creativecommons.org/licenses/by-nc-nd/4.0). Die UCLA ist an dieser App nicht beteiligt.',
      link: 'https://www.uclahealth.org/uclamindful/guided-meditations',
    },
  ],
  version: 'Version {version}',
};
