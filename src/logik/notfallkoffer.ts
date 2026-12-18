/** LOGIK: Datenform des Notfallkoffers. Übernommene Inhalte werden als Text gespeichert, damit der Koffer auch dann vollständig bleibt, wenn sich die Quelle ändert. */
import { neueId } from './gebrauchsanweisung';

export type Kontakt = { id: string; name: string; telefon: string };

export type Stufe = 'gruen' | 'gelb' | 'rot';
export const STUFEN: Stufe[] = ['gruen', 'gelb', 'rot'];
export type StufenPlan = { anzeichen: string; tun: string; helfen: string };
export type Fruehwarnplan = Record<Stufe, StufenPlan>;
const leereStufe: StufenPlan = { anzeichen: '', tun: '', helfen: '' };

export type Notfallkoffer = {
  /** Alt: freie Warnzeichen; werden beim Laden in die grüne Stufe übernommen. */
  warnzeichen: string;
  fruehwarn: Fruehwarnplan;
  skills: string[];
  skillsEigene: string;
  ressourcen: string[];
  menschen: Kontakt[];
  gegengifte: string[];
  satz: string;
  nummern: Kontakt[];
};

export const leererKoffer: Notfallkoffer = {
  warnzeichen: '',
  fruehwarn: { gruen: leereStufe, gelb: leereStufe, rot: leereStufe },
  skills: [],
  skillsEigene: '',
  ressourcen: [],
  menschen: [],
  gegengifte: [],
  satz: '',
  nummern: [],
};

export const neuerKontakt = (name = ''): Kontakt => ({ id: neueId(), name, telefon: '' });

/** Fügt einen Text hinzu oder nimmt ihn wieder heraus. */
export const umschalten = (liste: string[], text: string) => (liste.includes(text) ? liste.filter((x) => x !== text) : [...liste, text]);

/** Nur Ziffern und ein führendes Plus für den Anruf-Link. */
export const telLink = (nummer: string) => `tel:${nummer.replace(/[^\d+]/g, '')}`;

/** Gespeicherten Koffer mit Standardwerten auffüllen; alte Warnzeichen wandern in die grüne Stufe. */
export function kofferLaden(gespeichert: Partial<Notfallkoffer>): Notfallkoffer {
  const k: Notfallkoffer = { ...leererKoffer, ...gespeichert };
  const plan = { ...leererKoffer.fruehwarn, ...(gespeichert.fruehwarn ?? {}) };
  if (k.warnzeichen.trim() && !plan.gruen.anzeichen.trim()) plan.gruen = { ...plan.gruen, anzeichen: k.warnzeichen };
  return { ...k, fruehwarn: plan, warnzeichen: '' };
}

export const stufeLeer = (s: StufenPlan) => !s.anzeichen.trim() && !s.tun.trim() && !s.helfen.trim();
