import { erinnerungen } from '@/content';

/** Mitnahmen aus den Sitzungen: je Sitzung eine, die neueste ist die aktuelle (mit Erinnerung). */
export type MitnahmeTakt = 'keine' | 'taeglich' | 'woechentlich';

export type Mitnahme = {
  id: string;
  datum: string; // ISO-Datum der Sitzung bzw. des Eintrags
  text: string;
  veraendert: string; // Was hat sich dadurch verändert? (optional, für das Protokoll)
};

export type ErinnerungsEinstellung = {
  takt: MitnahmeTakt;
  stunde: number;
  minute: number;
  /** 1 = Sonntag … 7 = Samstag (wie bei den Benachrichtigungen) */
  wochentag: number;
};

export type MitnahmenDaten = {
  liste: Mitnahme[];
  erinnerung: ErinnerungsEinstellung;
  /** Mitteilung zeigt den eigenen Text statt eines neutralen Satzes. Nur auf ausdrücklichen Wunsch. */
  wortlautZeigen?: boolean;
};

export const MITNAHMEN_LEER: MitnahmenDaten = {
  liste: [],
  erinnerung: { takt: 'keine', stunde: 9, minute: 0, wochentag: 2 },
};

export function neueMitnahme(): Mitnahme {
  return { id: Date.now().toString(36), datum: new Date().toISOString(), text: '', veraendert: '' };
}

/** Speichert eine Mitnahme (neu oder bearbeitet); neueste zuerst. */
export function mitnahmeSpeichern(liste: Mitnahme[], m: Mitnahme): Mitnahme[] {
  const ohne = liste.filter((x) => x.id !== m.id);
  return [m, ...ohne].sort((a, b) => b.datum.localeCompare(a.datum));
}

export const aktuelleMitnahme = (d: MitnahmenDaten): Mitnahme | undefined => d.liste[0];

/** Text der Mitteilung. Ohne Mitnahme gibt es nichts zu erinnern. */
export function mitteilungsText(d: MitnahmenDaten): string | undefined {
  const text = aktuelleMitnahme(d)?.text;
  return text && !d.wortlautZeigen ? erinnerungen.benachrichtigungText : text;
}
