/** Merkt sich, welche Bereiche zuletzt nicht gespeichert werden konnten, z. B. weil der Speicher voll ist. Anzeige: src/ui/SpeicherHinweis.tsx. */
const gescheitert = new Set<string>();
const zuhoerer = new Set<() => void>();

const melden = () => zuhoerer.forEach((f) => f());

/** Erst wenn derselbe Bereich wieder gespeichert ist, verschwindet der Hinweis von selbst. */
export function speicherFehlerSetzen(bereich: string, fehler: boolean) {
  if (fehler) gescheitert.add(bereich);
  else if (!gescheitert.delete(bereich)) return;
  melden();
}

export function speicherFehlerSchliessen() {
  gescheitert.clear();
  melden();
}

export const speicherFehlerLesen = () => gescheitert.size > 0;

export function speicherFehlerBeobachten(f: () => void) {
  zuhoerer.add(f);
  return () => void zuhoerer.delete(f);
}
