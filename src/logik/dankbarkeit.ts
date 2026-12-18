/** Dankbarkeitstagebuch: je Eintrag drei Dinge, neueste zuerst; optional eine tägliche Erinnerung. */
import type { ErinnerungsEinstellung } from './mitnahmen';

export type DankbarkeitsEintrag = { id: string; datum: string; dinge: string[] };
export type DankbarkeitsDaten = { liste: DankbarkeitsEintrag[]; erinnerung: ErinnerungsEinstellung };

export const DANKBARKEIT_LEER: DankbarkeitsDaten = {
  liste: [],
  erinnerung: { takt: 'keine', stunde: 20, minute: 0, wochentag: 2 },
};

export const neuerDankbarkeitsEintrag = (): DankbarkeitsEintrag => ({
  id: Date.now().toString(36),
  datum: new Date().toISOString(),
  dinge: ['', '', ''],
});

/** Speichert einen Eintrag (neu oder bearbeitet), leere Zeilen fallen weg; neueste zuerst. */
export function dankbarkeitSpeichern(liste: DankbarkeitsEintrag[], e: DankbarkeitsEintrag): DankbarkeitsEintrag[] {
  const sauber = { ...e, dinge: e.dinge.map((d) => d.trim()).filter(Boolean) };
  return [sauber, ...liste.filter((x) => x.id !== e.id)].sort((a, b) => b.datum.localeCompare(a.datum));
}
