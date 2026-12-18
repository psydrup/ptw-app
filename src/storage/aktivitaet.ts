/** Kleines Protokoll gemeinsamer Aktivitäten für die sanfte Anerkennung (nur lokal). */
import type { AktivitaetArt } from '@/content';

import { SCHLUESSEL } from './schluessel';
import { lesen, schreiben } from './speicher';

export type Aktivitaet = { a: AktivitaetArt; d: string };

export async function aktivitaetMerken(a: AktivitaetArt): Promise<void> {
  const alt = (await lesen<Aktivitaet[]>(SCHLUESSEL.aktivitaeten)) ?? [];
  // Nur die letzten 500 Einträge behalten.
  await schreiben(SCHLUESSEL.aktivitaeten, [...alt, { a, d: new Date().toISOString() }].slice(-500));
}

/** Anzahl je Art im laufenden Monat. */
export function imMonat(liste: Aktivitaet[], jetzt = new Date()): Partial<Record<AktivitaetArt, number>> {
  const praefix = jetzt.toISOString().slice(0, 7);
  const zaehler: Partial<Record<AktivitaetArt, number>> = {};
  for (const x of liste) if (x.d.startsWith(praefix)) zaehler[x.a] = (zaehler[x.a] ?? 0) + 1;
  return zaehler;
}
