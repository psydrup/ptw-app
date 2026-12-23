import type { BeobachtungenInhalt } from '../types';

/**
 * Beobachtungen: selbst benennen, was man beobachten möchte, Einträge festhalten, Stärke als Grafik ansehen (Wunsch von Uwe).
 * Keine Deutung, keine Warnungen. ENTWURF zur Durchsicht durch Uwe.
 */
export const beobachtungen: BeobachtungenInhalt = {
  titel: 'Beobachtungen',
  einleitung:
    'Hier kannst du etwas an dir über eine Zeit beobachten: wann es sich zeigt, wie stark es ist und was vorher war. Trag einmal ein, was du beobachten möchtest. Danach wählst du es aus deiner Liste und fügst neue Einträge hinzu. Die App zeigt dir deine Angaben, bewertet sie aber nicht, und niemand liest mit. Wenn du Hilfe brauchst, tippe oben auf den Notfallkoffer.',
  beobachtungenTitel: 'Meine Beobachtungen',
  keineBeobachtungen: 'Noch nichts eingetragen.',
  anzahl: { keine: 'Noch kein Eintrag', einer: '1 Eintrag', mehrere: '{anzahl} Einträge' },
  neueBeobachtung: { titel: 'Was möchtest du gerne beobachten?', hinweis: 'Benenne es mit deinen eigenen Worten.' },
  anlegen: 'Hinzufügen',
  umbenennen: { titel: 'Was möchtest du gerne beobachten?', hinweis: 'Eine Änderung gilt für alle bisherigen Einträge.' },
  beobachtungBearbeiten: 'Beobachtung umbenennen oder löschen',
  beobachtungLoeschen: 'Beobachtung mit allen Einträgen löschen',
  neu: 'Neuer Eintrag',
  grafik: {
    titel: 'Wie stark war es?',
    hinweis: 'Tippe auf einen Punkt, um den Eintrag zu sehen. Die Punkte stehen der Reihe nach, der Abstand zeigt nicht, wie viel Zeit dazwischen lag.',
  },
  bearbeiten: 'Eintrag bearbeiten',
  zurueck: 'Zurück zu den Beobachtungen',
  staerke: {
    titel: 'Wie stark ist es ausgeprägt?',
    hinweis: '1 = kaum spürbar, 10 = so stark wie nur möglich. Diese Angabe ist nötig, alles andere kannst du ergänzen, wenn du magst.',
    kurz: 'Stärke {wert} von 10',
  },
  getan: {
    titel: 'Was habe ich vorher gemacht?',
    hinweis: '',
    beispiel: 'Zum Beispiel: Mit meiner Schwester telefoniert',
  },
  gedacht: {
    titel: 'Was habe ich vorher gedacht?',
    hinweis: '',
    beispiel: 'Zum Beispiel: „Ich mache es nie richtig.“',
  },
  gefuehltTitel: 'Was habe ich vorher gefühlt?',
  gefuehltHinweis: 'Tippe an, was passt. Mehreres ist möglich.',
  eigenesGefuehl: { titel: 'Eigenes Gefühl', hinweis: '', beispiel: 'Zum Beispiel: enttäuscht' },
  beduerfnisTitel: 'Auf welches Bedürfnis könnte es mich hinweisen?',
  beduerfnisHinweis: 'Eine Vermutung reicht. Mehreres ist möglich.',
  eigenesBeduerfnis: { titel: 'Eigenes Bedürfnis', hinweis: '', beispiel: 'Zum Beispiel: Ruhe' },
  speichern: 'Speichern',
  abbrechen: 'Abbrechen',
  loeschen: 'Löschen',
  loeschenBestaetigen: 'Wirklich löschen? Noch einmal tippen',
  leer: 'Noch keine Einträge. Füge den ersten hinzu, dann erscheint hier die Grafik.',
  kurz: { getan: 'Gemacht', gedacht: 'Gedacht', gefuehlt: 'Gefühlt', beduerfnis: 'Bedürfnis' },
  export: {
    titel: 'Einträge als Datei',
    text: 'Speichert alle Einträge aus deinen Beobachtungen in einer Datei, die auch andere Programme lesen können, zum Beispiel eine KI. Die App selbst verschickt nichts.',
    hinweis:
      'Die Datei ist nicht verschlüsselt und enthält sehr persönliche Angaben. Überlege gut, wem oder welchem Dienst du sie gibst. Sprich gern vorher in der Therapie darüber.',
    knopf: 'Datei erstellen',
    fehler: 'Die Datei konnte nicht erstellt werden. Bitte versuche es noch einmal.',
    dateiname: 'beobachtungen',
    beschreibung:
      'Persönliche Beobachtungen. Jede Person legt selbst fest, was sie beobachtet. Alle Angaben sind subjektive Angaben der schreibenden Person, keine Diagnosen und keine Messwerte. Einträge sind zeitlich aufsteigend sortiert. null oder eine leere Liste bedeutet: nicht angegeben.',
    felder: {
      zeitpunkt: 'Automatisch erfasster Zeitpunkt, zu dem der Eintrag begonnen wurde (ISO 8601, Ortszeit mit Abstand zu UTC)',
      wochentag: 'Wochentag des Zeitpunkts',
      beobachtung: 'Was die Person beobachtet, in ihren eigenen Worten',
      staerke: 'Selbst eingeschätzte Ausprägung, ganze Zahl von 1 (kaum spürbar) bis 10 (so stark wie nur möglich)',
      vorher_gemacht: 'Was die Person vorher gemacht hat (Freitext)',
      vorher_gedacht: 'Was die Person vorher gedacht hat (Freitext)',
      vorher_gefuehlt: 'Was die Person vorher gefühlt hat (Liste)',
      moegliche_beduerfnisse: 'Auf welche Bedürfnisse es nach Vermutung der Person hinweisen könnte (Liste)',
    },
  },
};
