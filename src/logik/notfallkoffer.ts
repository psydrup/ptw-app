/** LOGIK: Datenform des Notfallkoffers. Übernommene Inhalte werden als Text gespeichert, damit der Koffer auch dann vollständig bleibt, wenn sich die Quelle ändert. */
import { neueId } from './gebrauchsanweisung';

export type Kontakt = { id: string; name: string; telefon: string };

export type Notfallkoffer = {
  warnzeichen: string;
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
export const umschalten = (liste: string[], text: string) =>
  liste.includes(text) ? liste.filter((x) => x !== text) : [...liste, text];

/** Nur Ziffern und ein führendes Plus für den Anruf-Link. */
export const telLink = (nummer: string) => `tel:${nummer.replace(/[^\d+]/g, '')}`;
