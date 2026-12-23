import { lesen, SCHLUESSEL } from '@/storage';

import { GLOCKE_LEER, type GlockenEinstellung } from './achtsamkeitsglocke';
import { glockePlanen } from './benachrichtigung';

/**
 * Bringt die geplanten Signale auf den Stand der gespeicherten Einstellung und lost
 * zufällige Zeiten einmal am Tag neu aus. Fragt nie nach der Erlaubnis.
 */
export async function glockeAuffrischen(): Promise<void> {
  const e = (await lesen<GlockenEinstellung>(SCHLUESSEL.glocke)) ?? GLOCKE_LEER;
  await glockePlanen(e, 'auffrischen');
}
