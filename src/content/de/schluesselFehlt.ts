import type { SchluesselFehltInhalt } from '../types';

/** Erscheint nur, wenn das Handy den Schlüssel zu den Einträgen nicht (mehr) hergibt. ENTWURF zur Durchsicht durch Uwe. */
export const schluesselFehlt: SchluesselFehltInhalt = {
  titel: 'Deine Einträge lassen sich gerade nicht öffnen',
  absaetze: [
    'Deine Einträge sind verschlüsselt, und dein Handy gibt den Schlüssel dazu nicht heraus. Das kann zum Beispiel nach einem Handywechsel passieren.',
    'Versuche es zuerst noch einmal oder starte dein Handy neu. Bis dahin bleibt alles unverändert.',
    'Wenn das nicht hilft, kannst du neu beginnen. Hast du eine Sicherungsdatei, spielst du sie danach unter „Meine Daten“ wieder ein.',
  ],
  nochmal: 'Noch einmal versuchen',
  hilfe: 'Hilfe in Krisen',
  neu: 'Neu beginnen',
  neuBestaetigen: 'Alle Einträge löschen? Noch einmal tippen',
};
