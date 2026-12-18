import type { TeilenInhalt } from '../types';

export const teilen: TeilenInhalt = {
  titel: 'Teilen',
  einleitung:
    'Zeig dem Menschen an deiner Seite, was du über dich herausgefunden hast. Du entscheidest, was du teilst. Es geht direkt von Handy zu Handy, ohne Server.',
  auswahlTitel: 'Was möchtest du teilen?',
  teile: [
    { id: 'kernthemen', name: 'Kernthemen und Gegengifte', beschreibung: 'Trigger, Kernthema, Gefühl, Bedürfnis, Gegengift' },
    { id: 'beschuetzer', name: 'Meine Beschützer', beschreibung: 'Wovor sie schützen und was sie bräuchten' },
    { id: 'ressourcen', name: 'Meine Ressourcen', beschreibung: '„Bei mir“ und „Im anderen“' },
    { id: 'konflikt', name: 'Meine letzte Konfliktanalyse', beschreibung: 'Mein Kreislauf und meine Vermutung über deinen' },
    { id: 'rituale', name: 'Unsere Rituale', beschreibung: 'Was wir einander schenken wollen, wann und wie oft' },
  ],
  name: { titel: 'Dein Name (optional)', hinweis: 'Damit der andere sieht, von wem es kommt.', beispiel: 'Zum Beispiel: Sarah' },
  erzeugen: 'QR-Code erstellen',
  alsNachricht: 'Als Nachricht senden',
  nachrichtHinweis:
    'Öffnet das Teilen-Menü deines Handys (zum Beispiel WhatsApp, Signal, Telegram). Wo das nicht geht, wird der Text kopiert, und du fügst ihn im Messenger ein. Der mitgeschickte Link speichert die Inhalte beim anderen in der App.',
  nachrichtKopiert: 'Text kopiert. Füge ihn in deinem Messenger ein.',
  nachrichtVon: 'Aus „Füreinander da“ von',
  nachrichtLink: 'Zum Speichern in deiner App „Füreinander da“:',
  qrHinweis:
    'Der andere scannt den Code mit der normalen Kamera seines Handys. Dann öffnet sich „Füreinander da“ mit deinen Inhalten.',
  zuGross:
    'Das ist zu viel für einen QR-Code. Wähle weniger aus oder teile in zwei Schritten, zum Beispiel erst die Kernthemen, dann die Ressourcen.',
  linkKopieren: 'Stattdessen Link kopieren',
  linkKopiert: 'Link kopiert',
  linkHinweis:
    'Den Link kannst du zum Beispiel per Messenger schicken. Der Inhalt steckt im Link selbst; er läuft dann über den Messenger, nicht über uns.',
  nichtVerfuegbar: 'Auf dem Handy kommt das Teilen mit der Store-Version. In der Web-App funktioniert es schon.',
  empfangenTitel: 'Geteilt mit dir',
  empfangenText: 'Möchtest du diese Inhalte auf deinem Gerät speichern? Ein früher geteilter Stand wird dabei ersetzt.',
  empfangenFehler: 'Dieser Link oder Code ist unvollständig oder beschädigt.',
  empfangenSpeichern: 'Auf meinem Gerät speichern',
  empfangenGespeichert: 'Gespeichert',
  vomAnderenTitel: 'Vom Menschen an meiner Seite',
  vomAnderenLeer: 'Noch nichts empfangen. Wenn der andere etwas mit dir teilt, erscheint es hier.',
  vomAnderenVon: 'Von',
  vomAnderenStand: 'Stand',
  vomAnderenLoeschen: 'Empfangenes löschen',
  vomAnderenLoeschenBestaetigen: 'Wirklich löschen? Noch einmal tippen',
  abschnitt: {
    kernthemen: 'Kernthemen und Gegengifte',
    sprachen: 'Sprachen der Liebe',
    beschuetzer: 'Beschützer',
    ressourcen: 'Ressourcen',
    konflikt: 'Konfliktanalyse',
    rituale: 'Rituale',
  },
  kurz: { ausloeser: 'Trigger', gefuehle: 'Gefühl', beduerfnis: 'Bedürfnis', gegengift: 'Was hilft', wie: 'Wie' },
};
