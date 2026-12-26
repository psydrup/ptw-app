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

/** Ohne Nebenwirkung, weil React den ersten Aufbau einer Seite verwerfen und wiederholen kann. */
export const satzbauVorlageLesen = (): SatzbauVorlage => vorlage;

/** Sobald der Satzbauer sichtbar ist; beim nächsten Öffnen beginnt er wieder leer. */
export function satzbauVorlageLeeren() {
  vorlage = LEER;
}
