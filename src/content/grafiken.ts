import type { ImageSourcePropType } from 'react-native';

import type { GrafikId } from './types';

/**
 * Zuordnung Grafik-Platzhalter → Bilddatei.
 *
 * Solange hier `null` steht, zeigt die App einen gestalteten Platzhalter mit
 * Beschriftung. Für eine echte Grafik die Datei unter `assets/grafiken/`
 * ablegen und hier eintragen, z. B. `require('../../assets/grafiken/hilfe.png')`.
 */
export const grafiken: Record<GrafikId, { beschreibung: string; bild: ImageSourcePropType | null }> = {
  'start-titel': { beschreibung: 'Titelbild: zwei Menschen, die einander halten', bild: null },
  'modul-buch': { beschreibung: 'Buch', bild: null },
  'modul-dreieck': { beschreibung: 'Dreieck auf der Spitze', bild: null },
  'modul-trigger': { beschreibung: 'Blitz', bild: null },
  'modul-gebrauchsanweisung': { beschreibung: 'Notizbuch', bild: null },
  'modul-notfall': { beschreibung: 'Notfallkoffer', bild: null },
  'modul-uebungen': { beschreibung: 'Zwei Hände', bild: null },
  'modul-analyse': { beschreibung: 'Kreislauf aus zwei Pfeilen', bild: null },
  'modul-rituale': { beschreibung: 'Kalender mit Herz', bild: null },
  'modul-gespraech': { beschreibung: 'Zwei Sprechblasen', bild: null },
  'modul-toleranzfenster': { beschreibung: 'Fenster mit Wellenlinie', bild: null },
  'modul-satzbaukasten': { beschreibung: 'Sprechblase mit Bausteinen', bild: null },
  'modul-versoehnung': { beschreibung: 'Ausgestreckte Hand', bild: null },
  'modul-pause': { beschreibung: 'Stopp-Hand', bild: null },
  'modul-atmen': { beschreibung: 'Blatt', bild: null },
  'modul-audios': { beschreibung: 'Kopfhörer / Welle', bild: null },
  'modul-suche': { beschreibung: 'Kompass', bild: null },
  'modul-selbsteinschaetzung': { beschreibung: 'Anker, Insel und Welle nebeneinander', bild: null },
  'modul-beschuetzer': { beschreibung: 'Schutzschild / Mantel', bild: null },
  'modul-ressourcen': { beschreibung: 'Schatzkiste / Quelle', bild: null },
  'modul-gegengift': { beschreibung: 'Schlüssel zum Herzen', bild: null },
  'modul-reparatur': { beschreibung: 'Brücke', bild: null },
  'modul-vom-anderen': { beschreibung: 'Zwei Sprechblasen', bild: null },
  'modul-koerper': { beschreibung: 'Männchen', bild: null },
  'modul-dankbarkeit': { beschreibung: 'Sonne', bild: null },
  'modul-stift': { beschreibung: 'Stift', bild: null },
  'modul-flagge': { beschreibung: 'Flagge', bild: null },
  'modul-erinnerung': { beschreibung: 'Glocke', bild: null },
  'modul-herz': { beschreibung: 'Herz', bild: null },
  'modul-koffer': { beschreibung: 'Koffer', bild: null },
  'modul-skills': { beschreibung: 'Werkzeug', bild: null },
  'modul-sprechblasen': { beschreibung: 'Zwei Sprechblasen', bild: null },
  'modul-woche': { beschreibung: 'Kalender', bild: null },
  'modul-self': { beschreibung: 'Sonne / Selbst', bild: null },
  'modul-symptome': { beschreibung: 'Tagebuch', bild: null },
  'modul-pendeln': { beschreibung: 'Pendel', bild: null },
  'modul-emdr': { beschreibung: 'Auge', bild: null },
  'stil-anker': { beschreibung: 'Anker', bild: null },
  'stil-insel': { beschreibung: 'Insel', bild: null },
  'stil-welle': { beschreibung: 'Welle', bild: null },
  hilfe: { beschreibung: 'Rettungsring', bild: null },
};
