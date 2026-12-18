/** LOGIK: Einträge nach Lebensbereichen, jeder mit einem Wert auf einer Skala (z. B. Trigger, Ressourcen). */
import { neueId } from './gebrauchsanweisung';

export type BereichsEintrag = { id: string; text: string; wert: number };
export type BereichsDaten = Record<string, BereichsEintrag[]>;

export const neuerBereichsEintrag = (wert: number): BereichsEintrag => ({ id: neueId(), text: '', wert });

/** Stärkste zuerst: bei negativer Skala der kleinste Wert, bei positiver der größte. */
export function sortiert(eintraege: BereichsEintrag[], negativ: boolean) {
  return [...eintraege].sort((a, b) => (negativ ? a.wert - b.wert : b.wert - a.wert));
}

export function eintragSpeichern(daten: BereichsDaten, bereich: string, e: BereichsEintrag): BereichsDaten {
  const liste = daten[bereich] ?? [];
  const neu = liste.some((x) => x.id === e.id) ? liste.map((x) => (x.id === e.id ? e : x)) : [...liste, e];
  return { ...daten, [bereich]: neu };
}

export function eintragLoeschen(daten: BereichsDaten, bereich: string, id: string): BereichsDaten {
  return { ...daten, [bereich]: (daten[bereich] ?? []).filter((x) => x.id !== id) };
}

/** Die stärksten Einträge über alle Bereiche, z. B. die tragendsten Ressourcen. */
export function staerkste(daten: BereichsDaten, anzahl: number, negativ: boolean) {
  const alle = Object.values(daten).flat().filter((e) => e.text.trim() && e.wert !== 0);
  return sortiert(alle, negativ).slice(0, anzahl);
}
