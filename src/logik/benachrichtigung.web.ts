import type { ErinnerungsEinstellung } from './mitnahmen';

/** Im Browser gibt es keine geplanten Benachrichtigungen; die Einstellung wird nur gespeichert. */
export const benachrichtigungMoeglich = false;

export async function erinnerungPlanen(_e: ErinnerungsEinstellung, _titel: string, _text: string | undefined): Promise<boolean> {
  return true;
}
