import type { ErinnerungenInhalt } from '../types';

/** Sanfte Erinnerungen und Mitnahme-Protokoll. ENTWURF zur Durchsicht durch Uwe. */
export const erinnerungen: ErinnerungenInhalt = {
  titel: 'Sanfte Erinnerungen',
  einleitung:
    'Halte nach jeder Sitzung fest, was du mitnehmen möchtest. Die neueste Mitnahme kann dich sanft erinnern. Alle früheren bleiben als dein persönliches Protokoll erhalten.',
  aktuellTitel: 'Meine aktuelle Mitnahme',
  keineMitnahme: 'Noch keine Mitnahme. Trag nach deiner nächsten Sitzung ein, was du mitnehmen möchtest.',
  neu: 'Mitnahme aus der heutigen Sitzung',
  bearbeiten: 'Bearbeiten',
  felder: {
    text: {
      titel: 'Was nehme ich aus der Sitzung mit?',
      hinweis: 'Ein Satz, ein Gedanke oder eine kleine Aufgabe.',
      beispiel: 'Zum Beispiel: Ich darf Pausen machen, bevor ich antworte.',
    },
    veraendert: {
      titel: 'Was hat sich dadurch verändert? (später, freiwillig)',
      hinweis: 'Das kannst du auch erst vor der nächsten Sitzung ergänzen.',
      beispiel: 'Zum Beispiel: Ich war im Gespräch mit meinem Chef ruhiger.',
    },
  },
  erinnerungTitel: 'Erinnere mich',
  takte: [
    { id: 'keine', name: 'Gar nicht' },
    { id: 'taeglich', name: 'Täglich' },
    { id: 'woechentlich', name: 'Einmal pro Woche' },
  ],
  wochentagTitel: 'Am',
  wochentage: [
    { id: '2', name: 'Mo' },
    { id: '3', name: 'Di' },
    { id: '4', name: 'Mi' },
    { id: '5', name: 'Do' },
    { id: '6', name: 'Fr' },
    { id: '7', name: 'Sa' },
    { id: '1', name: 'So' },
  ],
  uhrzeitTitel: 'Um',
  stunde: 'Stunde',
  minuten: [
    { id: '0', name: ':00' },
    { id: '15', name: ':15' },
    { id: '30', name: ':30' },
    { id: '45', name: ':45' },
  ],
  nurInApp: 'Benachrichtigungen funktionieren nur in der Handy-App, nicht im Browser. Die Einstellung wird schon gespeichert.',
  keineErlaubnis: 'Benachrichtigungen sind nicht erlaubt. Du kannst sie in den Einstellungen deines Handys einschalten.',
  benachrichtigungText: 'Schau in der App auf deine aktuelle Mitnahme.',
  wortlaut: {
    name: 'Meinen Text in der Mitteilung zeigen',
    beschreibung: 'Dann können ihn auch andere lesen, die deinen Sperrbildschirm sehen.',
  },
  benachrichtigungTitel: 'Deine Mitnahme',
  protokollTitel: 'Mein Protokoll',
  protokollLeer: 'Hier erscheinen deine früheren Mitnahmen, die neueste zuerst.',
  veraendertLabel: 'Verändert:',
  speichern: 'Speichern',
  abbrechen: 'Abbrechen',
  loeschen: 'Löschen',
  loeschenBestaetigen: 'Wirklich löschen? Noch einmal tippen',
};
