/**
 * LOGIK: Was geteilt wird. Aus den eigenen Einträgen wird ein kompaktes
 * Paket gebaut; beim anderen wird es unter „Vom anderen“ gespeichert.
 */
import { gebrauchsanweisung, listen, ressourcen, type ListeId } from '@/content';

import { gefuehleText, themaVervollstaendigen, type Gebrauchsanweisung } from './gebrauchsanweisung';
import type { ListenEintrag } from './liste';

export type TeilId = 'kernthemen' | 'beschuetzer' | 'ressourcen' | 'konflikt' | 'rituale';

export type GeteiltesPaket = {
  /** Name, den die teilende Person angibt (optional). */
  n?: string;
  /** Zeitpunkt des Teilens (ISO). */
  t: string;
  k?: { s: string; a: string; f: string; b: string; g: string; w: string }[];
  l?: string[];
  p?: Record<string, string>[];
  r?: Record<string, string>;
  /** Weitere Listen: Konfliktanalyse (nur die letzte) und Rituale. */
  ls?: Partial<Record<ListeId, Record<string, string>[]>>;
};

export function paketBauen(
  auswahl: TeilId[],
  name: string,
  quellen: {
    g: Gebrauchsanweisung;
    beschuetzer: ListenEintrag[];
    ressourcen: Record<string, string>;
    konflikte: ListenEintrag[];
    rituale: ListenEintrag[];
  },
): GeteiltesPaket {
  const paket: GeteiltesPaket = { t: new Date().toISOString() };
  if (name.trim()) paket.n = name.trim();
  if (auswahl.includes('kernthemen')) {
    paket.k = (quellen.g.themen ?? []).map(themaVervollstaendigen).map((t) => ({
      s: t.kernsatz,
      a: t.ausloeser,
      f: gefuehleText(t),
      b: t.beduerfnisse
        .map((id) => gebrauchsanweisung.grundbeduerfnisse.find((x) => x.id === id)?.name ?? '')
        .filter(Boolean)
        .join(', '),
      g: t.gegengift,
      w: t.gegengiftWie,
    }));
  }
  if (auswahl.includes('beschuetzer')) paket.p = quellen.beschuetzer.map((e) => nurFelder('beschuetzer', e));
  const ls: GeteiltesPaket['ls'] = {};
  const letzterKonflikt = quellen.konflikte[quellen.konflikte.length - 1];
  if (auswahl.includes('konflikt') && letzterKonflikt) ls.konflikte = [nurFelder('konflikte', letzterKonflikt)];
  if (auswahl.includes('rituale') && quellen.rituale.length) ls.rituale = quellen.rituale.map((e) => nurFelder('rituale', e));
  if (Object.keys(ls).length) paket.ls = ls;
  if (auswahl.includes('ressourcen')) {
    // Nur „Bei mir“ und „Im anderen“; „In unserer Beziehung“ hat jeder selbst.
    const erlaubt = ressourcen.gruppen.filter((g) => g.id !== 'wir').flatMap((g) => g.bereiche.map((b) => b.id));
    paket.r = Object.fromEntries(Object.entries(quellen.ressourcen).filter(([k, v]) => erlaubt.includes(k) && v.trim()));
  }
  return paket;
}

/** Nur die ausgefüllten Felder, die die Liste kennt. */
function nurFelder(id: ListeId, e: ListenEintrag): Record<string, string> {
  const werte: Record<string, string> = {};
  for (const f of listen[id].felder) if (e.werte[f.id]) werte[f.id] = e.werte[f.id];
  return werte;
}

/** Ein Paket gilt als gültig, wenn es einen Zeitstempel hat. */
export const istPaket = (x: unknown): x is GeteiltesPaket =>
  !!x && typeof (x as GeteiltesPaket).t === 'string';
