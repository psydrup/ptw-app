import type { Skill, SkillArt, ToleranzBereich } from '@/content';

/** Eigene Bewertung je Skill: geholfen oder nicht. Fehlt ein Eintrag, ist der Skill noch nicht bewertet. */
export type SkillBewertungen = Record<string, 'ja' | 'nein'>;

/** Welcher Bereich gehört zu einem Wert auf der Skala? */
export function bereichFuer(wert: number, g: { ab: number; niedrig: number; mittel: number }): ToleranzBereich {
  if (wert <= g.ab) return 'ab';
  if (wert <= g.niedrig) return 'niedrig';
  if (wert <= g.mittel) return 'mittel';
  return 'hoch';
}

/**
 * Skills für einen Bereich: zuerst die als hilfreich markierten, dann je Art die noch
 * nicht bewerteten. Als „nicht hilfreich“ markierte werden nicht mehr vorgeschlagen.
 * Reine Sortierung nach der eigenen Einschätzung, keine Auswertung.
 */
export function skillsFuer(liste: Skill[], bereich: ToleranzBereich, reihenfolge: SkillArt[], b: SkillBewertungen) {
  const imBereich = liste.filter((s) => s.bereiche.includes(bereich));
  return {
    hilfreich: imBereich.filter((s) => b[s.id] === 'ja'),
    gruppen: reihenfolge
      .map((art) => ({ art, skills: imBereich.filter((s) => s.art === art && !b[s.id]) }))
      .filter((g) => g.skills.length > 0),
  };
}

export function bewerten(b: SkillBewertungen, id: string, wert: 'ja' | 'nein' | null): SkillBewertungen {
  const neu = { ...b };
  if (wert) neu[id] = wert;
  else delete neu[id];
  return neu;
}
