/**
 * MEINE WOCHE
 *
 * Merkt sich nur, an welchem Tag in welchem Bereich etwas eingetragen oder
 * geübt wurde. Keine Inhalte, keine Werte, keine Sitzungen (Sitzungsvorbereitung
 * und Mitnahmen zählen bewusst nicht mit).
 */
import { SCHLUESSEL } from './schluessel';
import { lesen, schreibenRoh } from './speicher';

/** Was als Tätigkeit zählt: diese Speicher-Schlüssel und das Anhören einer Übung. */
export const VERLAUF_ARTEN = [
  'liste:anteile',
  SCHLUESSEL.selbsteinschaetzungen,
  SCHLUESSEL.ressourcen,
  SCHLUESSEL.trigger,
  SCHLUESSEL.gebrauchsanweisung,
  SCHLUESSEL.sprachenDerLiebe,
  SCHLUESSEL.skillBewertungen,
  SCHLUESSEL.notfallkoffer,
  SCHLUESSEL.koerperkarte,
  SCHLUESSEL.aufnahmen,
  SCHLUESSEL.dankbarkeit,
  'liste:kreislauf',
  SCHLUESSEL.ziele,
  'uebung',
] as const;
export type VerlaufArt = (typeof VERLAUF_ARTEN)[number];

/** Tag (JJJJ-MM-TT, Ortszeit) → Arten, die an diesem Tag vorkamen. */
export type Verlauf = Record<string, VerlaufArt[]>;

export function tagSchluessel(d: Date): string {
  const z = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`;
}

export async function verlaufLesen(): Promise<Verlauf> {
  return (await lesen<Verlauf>(SCHLUESSEL.verlauf)) ?? {};
}

/** Wird beim Speichern aufgerufen; alles andere als VERLAUF_ARTEN wird ignoriert. */
export async function verlaufMerken(art: string): Promise<void> {
  if (!(VERLAUF_ARTEN as readonly string[]).includes(art)) return;
  const v = await verlaufLesen();
  const tag = tagSchluessel(new Date());
  const heute = v[tag] ?? [];
  if (heute.includes(art as VerlaufArt)) return;
  await schreibenRoh(SCHLUESSEL.verlauf, { ...v, [tag]: [...heute, art as VerlaufArt] });
}
