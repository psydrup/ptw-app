import { dankbarkeit, erinnerungen } from '@/content';
import { lesen, SCHLUESSEL } from '@/storage';

import { erinnerungPlanen } from './benachrichtigung';
import { DANKBARKEIT_LEER, type DankbarkeitsDaten } from './dankbarkeit';
import { MITNAHMEN_LEER, mitteilungsText, type MitnahmenDaten } from './mitnahmen';

/**
 * Bringt die geplanten Erinnerungen auf den Stand der gespeicherten Einstellung, beim Öffnen der App
 * und nach dem Einspielen einer Sicherung. So bleibt kein alter Text stehen. Fragt nie nach der Erlaubnis.
 */
export async function erinnerungenAuffrischen(): Promise<void> {
  const m = (await lesen<MitnahmenDaten>(SCHLUESSEL.mitnahmen)) ?? MITNAHMEN_LEER;
  await erinnerungPlanen('mitnahme', m.erinnerung, erinnerungen.benachrichtigungTitel, mitteilungsText(m), 'auffrischen');
  const d = (await lesen<DankbarkeitsDaten>(SCHLUESSEL.dankbarkeit)) ?? DANKBARKEIT_LEER;
  await erinnerungPlanen('dankbarkeit', d.erinnerung, dankbarkeit.benachrichtigungTitel, dankbarkeit.benachrichtigungText, 'auffrischen');
}
