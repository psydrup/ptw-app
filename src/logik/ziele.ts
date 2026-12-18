/** LOGIK: Therapieziele mit Zielerreichung in Prozent und Verlauf. */
import { neueId } from './gebrauchsanweisung';

export type ErinnerungsTakt = 'keine' | 'woechentlich' | 'monatlich';
export type Ziel = {
  id: string;
  titel: string;
  woran: string;
  prozent: number;
  zieldatum: string;
  erinnerung: ErinnerungsTakt;
  verlauf: { datum: string; prozent: number }[];
};

export const MAX_ZIELE = 3;

export const neuesZiel = (): Ziel => ({
  id: neueId(),
  titel: '',
  woran: '',
  prozent: 0,
  zieldatum: '',
  erinnerung: 'keine',
  verlauf: [],
});

/** Speichert ein Ziel; hat sich die Zielerreichung geändert, kommt ein Punkt in den Verlauf. */
export function zielSpeichern(ziele: Ziel[], z: Ziel): Ziel[] {
  const letzter = z.verlauf[z.verlauf.length - 1];
  const mitVerlauf =
    !letzter || letzter.prozent !== z.prozent
      ? { ...z, verlauf: [...z.verlauf, { datum: new Date().toISOString(), prozent: z.prozent }] }
      : z;
  return ziele.some((x) => x.id === z.id) ? ziele.map((x) => (x.id === z.id ? mitVerlauf : x)) : [...ziele, mitVerlauf];
}
