import type { AppTexte } from '../types';

/** Allgemeine Texte der Oberfläche. */
export const texte: AppTexte = {
  appName: 'PTW App',
  gruss: { morgen: 'Guten Morgen', tag: 'Guten Tag', abend: 'Guten Abend' },
  mitnahmeKarte: 'Aus der letzten Sitzung',
  browserHinweis:
    'Du nutzt die App im Browser. Hier liegen deine Einträge unverschlüsselt, und die PIN verdeckt sie nur. Nutze die App deshalb nicht auf Geräten, die du mit anderen teilst.',
  datenHinweis: 'Alles, was du hier einträgst, bleibt auf diesem Gerät. Es gibt kein Konto, keinen Server und kein Tracking.',
  keinErsatzHinweis: 'Die App ist ein Arbeitsheft zur Selbstreflexion. Sie ersetzt keine Beratung, Therapie oder ärztliche Hilfe.',
  hilfeKnopf: 'Hilfe in Krisen',
  notfallkofferKnopf: 'Mein Notfallkoffer',
  aufnahmenTitel: 'Meine Gegengiftsätze',
  aufnahmenEinleitung:
    'Hier hörst du deine eigenen Aufnahmen. Neue Sätze nimmst du unter Entdecken bei deinen Kernverletzungen und Gegengiften auf.',
  baldVerfuegbar: 'kommt bald',
  modulBaldText: 'Dieser Bereich ist vorbereitet und wird in einem der nächsten Schritte gefüllt.',
  zurStartseite: 'Zur Startseite',
  seiteNichtGefunden: 'Diese Seite gibt es nicht.',
  eintragLoeschen: 'Eintrag löschen',
  impressum: 'Impressum',
  datenschutz: 'Datenschutz',
  datenschutzText: [
    {
      titel: 'Verantwortlich',
      absaetze: [
        'Dipl.-Psych. Uwe Waldmann, Wilhelmstraße 3, 97070 Würzburg, Telefon 0931 4652610. Die vollständige Datenschutzerklärung der Praxis findest du auf psychotherapie-waldmann.de/datenschutzerklaerung.',
      ],
    },
    {
      titel: 'Deine Einträge bleiben bei dir',
      absaetze: [
        'Alles, was du in der App einträgst oder aufnimmst, wird nur auf deinem Gerät gespeichert. Es wird nichts an die Praxis, an mich oder an Dritte übertragen. Ich kann deine Einträge nicht sehen.',
        'Es gibt keine Registrierung, kein Benutzerkonto, keine Werbung und keine Analyse- oder Tracking-Dienste.',
        'In der Handy-App sind deine Einträge verschlüsselt. Der Schlüssel liegt im geschützten Speicher deines Geräts. Im Browser liegen die Einträge unverschlüsselt im Browserspeicher.',
      ],
    },
    {
      titel: 'Berechtigungen',
      absaetze: [
        'Mikrofon: nur, wenn du selbst eine Aufnahme startest. Die Aufnahme bleibt auf deinem Gerät.',
        'Mitteilungen: nur, wenn du eine Erinnerung einschaltest. Die Erinnerungen plant dein Gerät selbst, ohne Server.',
        'Face ID oder Fingerabdruck: nur, wenn du es unter PIN-Sperre einschaltest. Die Erkennung übernimmt dein Gerät; die App erfährt nur, ob sie geklappt hat.',
      ],
    },
    {
      titel: 'Browser-Version',
      absaetze: [
        'Wenn du die App im Browser öffnest, wird sie von einem Server des Anbieters Cloudflare geladen. Dabei werden wie bei jeder Internetseite technisch notwendige Daten wie deine IP-Adresse kurzzeitig verarbeitet, um die Seite auszuliefern und vor Angriffen zu schützen (Art. 6 Abs. 1 lit. f DSGVO). Deine Einträge werden dabei nicht übertragen.',
      ],
    },
    {
      titel: 'Verlinkte Meditationen',
      absaetze: [
        'Einige Meditationen liegen nicht in der App, sondern auf Servern, die UCLA Mindful (University of California, Los Angeles) dafür nutzt. Erst wenn du auf „Im Browser anhören“ tippst, öffnet sich die Tondatei im Browser. Dabei erhält der Anbieter wie bei jeder Internetseite technische Daten wie deine IP-Adresse, möglicherweise auch in den USA. Deine Einträge werden dabei nicht übertragen.',
      ],
    },
    {
      titel: 'Sicherung und Löschen',
      absaetze: [
        'Wenn du den Browserspeicher löschst oder die App deinstallierst, sind deine Einträge weg. Unter „Meine Daten“ kannst du eine Sicherung als Datei speichern. Diese Datei ist mit einem Passwort verschlüsselt, das nur du kennst. Dort kannst du auch alle Einträge löschen.',
      ],
    },
    {
      titel: 'Deine Rechte',
      absaetze: [
        'Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch (Art. 15 bis 21 DSGVO). Da die App keine Daten an mich überträgt, kannst du die meisten dieser Rechte direkt in der App selbst ausüben.',
        'Du kannst dich bei einer Aufsichtsbehörde beschweren, zum Beispiel beim Bayerischen Landesamt für Datenschutzaufsicht (BayLDA), Promenade 18, 91522 Ansbach, www.lda.bayern.de.',
      ],
    },
    { titel: 'Stand', absaetze: ['Dezember 2026.'] },
  ],
  hilfeTitel: 'Hilfe in Krisen',
  hilfeEinleitung:
    'Du musst schwierige Zeiten nicht allein tragen. Diese Stellen sind kostenfrei und auf Wunsch anonym. Wann sie erreichbar sind, steht jeweils dabei.',
  hilfeNotfall: 'In akuter Gefahr: Notruf 112 (Rettung) oder 110 (Polizei).',
  hilfeBeratung: 'Wenn es dir zwischen den Sitzungen schlechter geht, sprich es in der nächsten Sitzung an oder melde dich in der Praxis.',
  willkommenTitel: 'Willkommen',
  willkommenText:
    'Diese App ist dein digitales Arbeitsheft zur Selbstreflexion, zur Verfügung gestellt von der Praxis Psychotherapie Waldmann. Hier findest du Übungen und Arbeitsblätter. Alles, was du einträgst, bleibt auf diesem Gerät.',
  autoGespeichert: 'Alles wird automatisch auf diesem Gerät gespeichert.',
  ueberDieApp: 'Über die App',
  zurueckZumMenue: 'Menü',
};
