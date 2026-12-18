import type { EinfuehrungInhalt } from '../types';

/** Kurze Einführung beim ersten Öffnen; später über „Einführung“ auf Vorbereiten wieder aufrufbar. */
export const einfuehrung: EinfuehrungInhalt = {
  titel: 'So funktioniert die App',
  bereicheTitel: 'Vier Bereiche',
  bereicheText: 'Unten findest du drei Bereiche: „Entdecken“ hilft dir, dich selbst besser kennenzulernen. „Regulation“ ist für Momente da, in denen es dir zu viel oder zu wenig wird. „Therapie“ hilft dir, deine Sitzungen vorzubereiten und deine Ziele im Blick zu behalten. Unter „Infos“ findest du Hilfe, PIN-Sperre, deine Daten und das Impressum.',
  schritte: [
    {
      titel: 'Vier Bereiche',
      absaetze: [],
    },
    {
      titel: 'Miteinander teilen',
      absaetze: [
        'Vieles entfaltet seine Wirkung erst, wenn der Mensch an deiner Seite es kennt: deine Kernthemen und Gegengifte, deine Beschützer, eure Rituale.',
      ],
      punkte: [
        'Tippe oben rechts auf das QR-Symbol und wähle aus, was du teilen möchtest.',
        'QR-Code: Der andere scannt ihn mit der normalen Kamera seines Handys. Die Inhalte öffnen sich in seiner App, und er tippt auf „Speichern“.',
        'Als Nachricht: Schick die Inhalte per WhatsApp, Signal oder Telegram. Mit dem Link darin kann der andere sie ebenfalls speichern.',
        'Was der andere mit dir geteilt hat, findest du unter „Vom Menschen an meiner Seite“ und in „Unsere Gegengifte“.',
      ],
    },
    {
      titel: 'Deine Daten bleiben bei dir',
      absaetze: [
        'Alles, was du einträgst, bleibt nur auf deinem Handy. Es gibt kein Konto und keinen Server, und niemand liest mit.',
      ],
      punkte: [
        'Unter „Infos“ und dann „PIN-Sperre“ schützt du die App vor neugierigen Blicken.',
        'Unter „Infos“ und dann „Meine Daten“ machst du eine Sicherung, zum Beispiel vor einem Handywechsel.',
        'Oben rechts findest du immer „Hilfe“ mit Anlaufstellen in der Not.',
      ],
    },
  ],
  weiter: 'Weiter',
  zurueck: 'Zurück',
  ueberspringen: 'Überspringen',
  los: 'Los geht’s',
  linkText: 'Einführung',
};
