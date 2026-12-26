import type { ToleranzBereich } from '@/content';

/** Von oben nach unten, wie die Streifen im Bild. */
export const ZONEN: ToleranzBereich[] = ['hoch', 'mittel', 'niedrig', 'ab'];

/**
 * Wo steht der Punkt? Streifen und Lage darin (0 = oben, 1 = unten).
 * Reine Darstellung des selbst eingestellten Werts: Er wählt nichts aus und wird nicht gespeichert.
 */
export function punktLage(wert: number, grenzen: Record<ToleranzBereich, { von: number; bis: number }>) {
  const zone = ZONEN.find((z) => wert >= grenzen[z].von) ?? 'ab';
  const { von, bis } = grenzen[zone];
  return { zone, anteil: (bis - wert) / (bis - von) };
}
