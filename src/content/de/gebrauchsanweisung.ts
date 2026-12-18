import type { GebrauchsanweisungInhalt } from '../types';

/**
 * Meine Gebrauchsanweisung (Kapitel 5, 14 und 15 des Buchs sowie Arbeitsblatt
 * „Regulation in Beziehung“). Aufbau nach Vorgabe des Autors:
 * Situation → Trigger → Kernthema → Gefühl → Bedürfnis → Gegengift.
 */
export const gebrauchsanweisung: GebrauchsanweisungInhalt = {
  titel: 'Meine Gebrauchsanweisung',
  einleitung: [
    'Es gibt unzählige Trigger, aber meist nur wenige Kernthemen. Hier hältst du sie fest, zusammen mit dem, was dir dann wirklich hilft.',
    'Am besten gehst du von einer konkreten Situation aus, in der du getriggert warst: ein Streit, eine Bemerkung, ein Blick oder eine Erinnerung. Du kannst jeden Eintrag später wieder öffnen und nachschärfen, wenn du merkst, dass der eigentliche Satz noch etwas tiefer liegt.',
  ],
  kernthemenTitel: 'Meine Kernthemen',
  kernthemenLeer: 'Noch kein Kernthema eingetragen.',
  neu: 'Neues Kernthema erarbeiten',
  maxAnzahl: 8,
  maxHinweis:
    'Du hast 8 Kernthemen eingetragen. Mehr braucht es selten. Schau, ob sich manche überschneiden und dasselbe Grundthema darunter liegt, und fasse sie zusammen.',
  eintragTitel: 'Kernthema',
  felder: {
    streit: {
      titel: '1. Die Situation',
      hinweis: 'Beschreibe kurz eine Situation, in der du getriggert warst.',
      beispiel: 'Zum Beispiel: Sonntagabend, es ging eigentlich um den Einkauf …',
    },
    ausloeser: {
      titel: '2. Was hat mich getriggert?',
      hinweis: 'Was genau hat dich getriggert? Was wurde gesagt oder getan, was hast du gesehen oder gehört? Zähle die verschiedenen Trigger auf, einen pro Zeile.',
      beispiel: 'Zum Beispiel: „Das ist doch nicht so schlimm.“ / laute Stimme / ist aus dem Zimmer gegangen',
    },
    kernsatz: {
      titel: '3. Mein Kernthema',
      hinweis:
        'Welche Selbstaussage hat das in dir berührt? Ein zentraler Satz über dich. Er wird die Überschrift dieses Eintrags.',
      beispiel: 'Zum Beispiel: „Ich bin nichts wert.“ oder „Ich muss alles alleine machen.“',
    },
    gefuehle: {
      titel: '4. Welches Gefühl gehört dazu?',
      hinweis: 'Wähle aus, was passt, oder ergänze eigene Worte.',
    },
    gefuehleEigene: {
      titel: 'Eigene Worte',
      hinweis: '',
      beispiel: 'Zum Beispiel: wie ausgeschlossen',
    },
    beduerfnisse: {
      titel: '5. Welches Bedürfnis kommt zu kurz?',
      hinweis: 'Das Gegengift wirkt, wenn es dieses Bedürfnis beantwortet.',
    },
    gegengift: {
      titel: '6. Mein Gegengift: Was hilft mir?',
      hinweis:
        'Welcher Satz oder welches Verhalten würde dir helfen, wieder ruhiger zu werden? Beschreibe es so genau wie möglich.',
      beispiel: 'Zum Beispiel: „Du bist mir wichtig.“ Mich in den Arm nehmen.',
    },
    gegengiftWie: {
      titel: '7. Und wie soll es kommen?',
      hinweis: 'Tonfall, Blick, Nähe, Zeitpunkt: Was macht den Unterschied?',
      beispiel: 'Zum Beispiel: ruhig, mit Blickkontakt, nicht im Vorbeigehen',
    },
  },
  gefuehlVorschlaege: [
    'einsam',
    'wertlos',
    'ängstlich',
    'hilflos',
    'hoffnungslos',
    'angeekelt',
    'traurig',
    'wütend',
    'schuldig',
    'schamvoll',
  ],
  grundbeduerfnisse: [
    { id: 'sicherheit', name: 'Sicherheit', beschreibung: 'mich verlassen können, dass die Verbindung hält' },
    { id: 'orientierung', name: 'Orientierung', beschreibung: 'verstehen, was los ist, und wissen, woran ich bin' },
    { id: 'zuwendung', name: 'Zuwendung', beschreibung: 'gesehen, getröstet und gehalten werden' },
    { id: 'wertschaetzung', name: 'Wertschätzung', beschreibung: 'anerkannt werden, so wie ich bin' },
    { id: 'autonomie', name: 'Autonomie', beschreibung: 'eigene Wege gehen und Grenzen setzen dürfen' },
  ],
  kurz: { ausloeser: 'Trigger', gefuehle: 'Gefühl', gegengift: 'Gegengift' },
  sprachenTitel: 'Meine Sprachen der Liebe',
  sprachenEinleitung:
    'Nicht alles ist für jeden gleich wohltuend. Was kommt bei dir besonders an? (Die Einteilung stammt von Gary Chapman.)',
  sprachen: [
    { id: 'anerkennung', name: 'Anerkennung', beschreibung: 'Aufrichtige Komplimente, Dankbarkeit oder ermutigende Worte' },
    { id: 'zweisamkeit', name: 'Zweisamkeit', beschreibung: 'Ungeteilte Aufmerksamkeit und gemeinsame, bedeutsame Zeit' },
    { id: 'geschenke', name: 'Geschenke', beschreibung: 'Kleine Zeichen von Zuneigung und Wertschätzung' },
    { id: 'hilfsbereitschaft', name: 'Hilfsbereitschaft', beschreibung: 'Kleine oder große Hilfestellungen' },
    { id: 'koerperkontakt', name: 'Körperkontakt', beschreibung: 'Umarmungen, Küsse oder andere Formen von Berührung' },
  ],
  sprachenNotiz: {
    titel: 'Was ich mir konkret wünsche',
    hinweis: 'Optional: Woran würdest du merken, dass jemand in deiner Sprache spricht?',
  },
  teilenHinweis:
    'Deine Gebrauchsanweisung bleibt auf diesem Gerät.',
  speichern: 'Speichern',
  abbrechen: 'Abbrechen',
  loeschen: 'Kernthema löschen',
  loeschenBestaetigen: 'Wirklich löschen? Noch einmal tippen',
};
