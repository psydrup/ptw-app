/** LOGIK: Einträge einer eigenen Liste (Felder frei nach Inhalt). */
import { neueId } from './gebrauchsanweisung';

export type ListenEintrag = { id: string; werte: Record<string, string> };

export const neuerEintrag = (): ListenEintrag => ({ id: neueId(), werte: {} });

export function eintragSetzen(liste: ListenEintrag[], e: ListenEintrag): ListenEintrag[] {
  return liste.some((x) => x.id === e.id) ? liste.map((x) => (x.id === e.id ? e : x)) : [...liste, e];
}

export function eintragEntfernen(liste: ListenEintrag[], id: string): ListenEintrag[] {
  return liste.filter((x) => x.id !== id);
}

/** Speicher-Schlüssel einer Liste. */
export const listenSchluessel = (listeId: string) => `liste:${listeId}`;
