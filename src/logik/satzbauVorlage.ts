/**
 * Übergabe vom 3-Ebenen-Modell an den Satzbauer. Bewusst nur im Arbeitsspeicher und nie als
 * Parameter der Adresse: Im Browser ginge die Adresse beim Neuladen an den Server und stünde im Verlauf.
 */
import type { GrundbeduerfnisId } from '@/content';

export type SatzbauVorlage = {
  gefuehle: string[];
  eigenesGefuehl: string;
  beduerfnis: GrundbeduerfnisId | null;
  eigenesBeduerfnis: string;
};

const LEER: SatzbauVorlage = { gefuehle: [], eigenesGefuehl: '', beduerfnis: null, eigenesBeduerfnis: '' };
let vorlage = LEER;

export function satzbauVorlageMerken(v: SatzbauVorlage) {
  vorlage = v;
}

/** Gibt die Vorlage einmal heraus; danach beginnt der Satzbauer wieder leer. */
export function satzbauVorlageNehmen(): SatzbauVorlage {
  const v = vorlage;
  vorlage = LEER;
  return v;
}
