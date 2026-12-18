/** LOGIK: Therapieziele mit Zielerreichung in Prozent (bewusst ohne Verlauf und ohne Datum). Bis zu drei aktuelle Ziele, erreichte stehen gesondert. */
import { neueId } from './gebrauchsanweisung';

export type ErinnerungsTakt = 'keine' | 'woechentlich' | 'monatlich';
export type Ziel = {
  id: string;
  titel: string;
  woran: string;
  prozent: number;
  zieldatum: string;
  erinnerung: ErinnerungsTakt;
  erreicht?: boolean;
};

export const MAX_ZIELE = 3;

export const neuesZiel = (): Ziel => ({
  id: neueId(),
  titel: '',
  woran: '',
  prozent: 0,
  zieldatum: '',
  erinnerung: 'keine',
});

/** Speichert ein Ziel (neu oder bearbeitet); ein alter Verlauf aus früheren Versionen wird verworfen. */
export function zielSpeichern(ziele: Ziel[], z: Ziel): Ziel[] {
  const { verlauf: _alt, ...sauber } = z as Ziel & { verlauf?: unknown };
  return ziele.some((x) => x.id === z.id) ? ziele.map((x) => (x.id === z.id ? sauber : x)) : [...ziele, sauber];
}

export const aktuelle = (ziele: Ziel[]) => ziele.filter((z) => !z.erreicht);
export const erreichte = (ziele: Ziel[]) => ziele.filter((z) => z.erreicht);
