import type { ErinnerungsEinstellung } from './mitnahmen';

/** Im Browser gibt es keine geplanten Benachrichtigungen; die Einstellung wird nur gespeichert. */
export const benachrichtigungMoeglich = false;

export type ErinnerungsKennung = 'mitnahme' | 'dankbarkeit';

export async function erinnerungPlanen(
  _kennung: ErinnerungsKennung,
  _e: ErinnerungsEinstellung,
  _titel: string,
  _text: string | undefined,
): Promise<boolean> {
  return true;
}
