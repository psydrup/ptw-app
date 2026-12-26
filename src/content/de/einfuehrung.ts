import type { EinfuehrungInhalt } from '../types';

/** Kurze Einführung beim ersten Öffnen; später unter „Infos“ wieder aufrufbar. */
export const einfuehrung: EinfuehrungInhalt = {
  titel: 'So funktioniert die App',
  bereicheText: 'Unten findest du drei Bereiche: „Entdecken“ hilft dir, dich selbst besser kennenzulernen. „Regulation“ ist für Momente da, in denen es dir zu viel oder zu wenig wird. „Therapie“ hilft dir, deine Sitzungen vorzubereiten und deine Ziele im Blick zu behalten. Unter „Infos“ findest du Hilfe, PIN-Sperre, deine Daten und das Impressum.',
  schritte: [
    {
      titel: 'Was diese App ist',
      absaetze: [
        'Die PTW App ist ein digitales Arbeitsheft, das eine Richtlinienpsychotherapie begleitet. Du kannst darin nachdenken, festhalten und üben.',
        'Sie ist keine Digitale Gesundheitsanwendung (DiGA) und kein Medizinprodukt. Sie stellt keine Diagnosen und behandelt keine Krankheiten.',
        'Die App ersetzt deine Therapie nicht. Wenn es dir schlecht geht, sprich in der Therapie darüber oder melde dich in der Praxis. In akuter Gefahr wähle 112.',
      ],
    },
    {
      titel: 'Drei Bereiche',
      zeigtBereiche: true,
      absaetze: [],
    },
    {
      titel: 'Deine Daten bleiben bei dir',
      absaetze: [
        'Alles, was du einträgst, bleibt nur auf deinem Handy. Es gibt kein Konto und keinen Server, und niemand liest mit.',
        'Auf ein neues Handy ziehen deine Einträge nicht von selbst um. Dafür brauchst du eine Sicherungsdatei.',
      ],
      punkte: [
        'Unter „Infos“ und dann „PIN-Sperre“ schützt du die App vor neugierigen Blicken.',
        'Unter „Infos“ und dann „Meine Daten“ machst du eine Sicherung, zum Beispiel vor einem Handywechsel.',
        'Das Koffer-Symbol oben rechts öffnet deinen Notfallkoffer mit wichtigen Nummern. Alle Anlaufstellen stehen unter „Infos“ und dann „Hilfe in Krisen“.',
      ],
    },
  ],
  weiter: 'Weiter',
  zurueck: 'Zurück',
  ueberspringen: 'Überspringen',
  los: 'Los geht’s',
};
