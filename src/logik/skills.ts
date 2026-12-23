import type { Skill } from '@/content';

/** Eigene Bewertung je Skill: geholfen oder nicht. Fehlt ein Eintrag, ist der Skill noch nicht bewertet. */
export type SkillBewertungen = Record<string, 'ja' | 'nein'>;

/** Eigene Favoriten: alle selbst als hilfreich markierten Skills, unabhängig vom Toleranzfenster. */
export const favoriten = (liste: Skill[], b: SkillBewertungen) => liste.filter((s) => b[s.id] === 'ja');

export function bewerten(b: SkillBewertungen, id: string, wert: 'ja' | 'nein' | null): SkillBewertungen {
  const neu = { ...b };
  if (wert) neu[id] = wert;
  else delete neu[id];
  return neu;
}
