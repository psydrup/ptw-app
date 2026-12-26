import type { GlockenEinstellung, GlockenHindernis } from './achtsamkeitsglocke';
import type { ErinnerungsEinstellung } from './mitnahmen';

/** Im Browser gibt es keine geplanten Benachrichtigungen; die Einstellung wird nur gespeichert. */
export const benachrichtigungMoeglich = false;

export type ErinnerungsKennung = 'mitnahme' | 'dankbarkeit';

export async function erinnerungPlanen(
  _kennung: ErinnerungsKennung,
  _e: ErinnerungsEinstellung,
  _titel: string,
  _text: string | undefined,
  _anlass: 'geaendert' | 'auffrischen' = 'geaendert',
): Promise<boolean> {
  return true;
}

export async function alleMitteilungenEntfernen(): Promise<void> {}

export async function glockeHindernis(): Promise<GlockenHindernis> {
  return null;
}

export async function glockePlanen(_e: GlockenEinstellung, _anlass: 'geaendert' | 'auffrischen'): Promise<boolean | null> {
  return true;
}
