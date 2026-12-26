import { allesLoeschen } from '@/storage';

import { alleMitteilungenEntfernen } from './benachrichtigung';

/** „Alles löschen“: Einträge, Aufnahmen und geplante Mitteilungen, denn auch dort kann eigener Text stehen. */
export async function allesZuruecksetzen(): Promise<void> {
  await alleMitteilungenEntfernen().catch(() => undefined);
  await allesLoeschen();
}
