/**
 * LOGIK: Auswertung der Selbsteinschätzung. Reine Funktionen ohne Oberfläche,
 * damit sie unabhängig von Inhalt und Design bleiben.
 */
import type { Aussage, StilId } from '@/content';

export type Antworten = Record<string, number>;
export type Anteile = Record<StilId, number>;

export type Einschaetzung = {
  /** ISO-Zeitpunkt, dient zugleich als Kennung. */
  datum: string;
  anteile: Anteile;
  antworten: Antworten;
};

const STILE: StilId[] = ['anker', 'insel', 'welle'];

/** Mittelwert je Stil (Skala 1–5) umgerechnet in 0–100 %. */
export function auswerten(aussagen: Aussage[], antworten: Antworten): Anteile {
  const anteile = { anker: 0, insel: 0, welle: 0 } as Anteile;
  for (const stil of STILE) {
    const werte = aussagen
      .filter((a) => a.stil === stil && antworten[a.id] !== undefined)
      .map((a) => antworten[a.id]);
    if (werte.length === 0) continue;
    const mittel = werte.reduce((s, w) => s + w, 0) / werte.length;
    anteile[stil] = Math.round(((mittel - 1) / 4) * 100);
  }
  return anteile;
}

/** Stile absteigend nach Anteil. */
export function sortiert(anteile: Anteile): StilId[] {
  return [...STILE].sort((a, b) => anteile[b] - anteile[a]);
}

/** true, wenn die zwei stärksten Anteile nah beieinander liegen. */
export function aehnlichStark(anteile: Anteile, abstand = 10): boolean {
  const [erster, zweiter] = sortiert(anteile);
  return anteile[erster] - anteile[zweiter] < abstand;
}
