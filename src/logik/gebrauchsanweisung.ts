/** LOGIK: Datenform der eigenen Gebrauchsanweisung. */
import type { GrundbeduerfnisId, SpracheDerLiebeId } from '@/content';

/** Ein Kernthema (= Selbstaussage) mit Trigger, Gefühl, Bedürfnis und Gegengift. */
export type Kernthema = {
  id: string;
  streit: string;
  /** Trigger, einer pro Zeile. */
  ausloeser: string;
  kernsatz: string;
  gefuehle: string[];
  gefuehleEigene: string;
  beduerfnisse: GrundbeduerfnisId[];
  gegengift: string;
  gegengiftWie: string;
};

export type Gebrauchsanweisung = {
  themen: Kernthema[];
  sprachen: SpracheDerLiebeId[];
  sprachenNotiz: string;
};

export const leereGebrauchsanweisung: Gebrauchsanweisung = { themen: [], sprachen: [], sprachenNotiz: '' };

export const leeresThema = (): Kernthema => ({
  id: neueId(),
  streit: '',
  ausloeser: '',
  kernsatz: '',
  gefuehle: [],
  gefuehleEigene: '',
  beduerfnisse: [],
  gegengift: '',
  gegengiftWie: '',
});

/** Ergänzt fehlende Felder älterer Einträge, damit nichts verloren geht. */
export function themaVervollstaendigen(t: Partial<Kernthema> & { id: string }): Kernthema {
  return { ...leeresThema(), ...t };
}

/** Kurze, ausreichend eindeutige Kennung für lokale Einträge. */
export function neueId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

export function themaSetzen(g: Gebrauchsanweisung, thema: Kernthema): Gebrauchsanweisung {
  const gibtEs = g.themen.some((t) => t.id === thema.id);
  return {
    ...g,
    themen: gibtEs ? g.themen.map((t) => (t.id === thema.id ? thema : t)) : [...g.themen, thema],
  };
}

export function themaEntfernen(g: Gebrauchsanweisung, id: string): Gebrauchsanweisung {
  return { ...g, themen: g.themen.filter((t) => t.id !== id) };
}

/** Alle Gefühle eines Themas als ein Text. */
export function gefuehleText(t: Kernthema): string {
  return [...t.gefuehle, ...t.gefuehleEigene.split(',').map((x) => x.trim())].filter(Boolean).join(', ');
}
