/** Eigene Sprachaufnahmen der Gegengiftsätze, je Kernverletzung eine. Bleiben auf dem Gerät. */
import { aufnahmeDateiLoeschen, aufnahmeDauerhaftSichern } from './aufnahmeDatei';
import { SCHLUESSEL } from './schluessel';
import { lesen, schreiben } from './speicher';

/** `uri`: auf dem Handy der Dateiname, im Browser eine Daten-URL. Zum Abspielen durch aufnahmeAbspielbar() schicken. */
export type Aufnahme = { id: string; uri: string; erstellt: string };
export type Aufnahmen = Record<string, Aufnahme>;

export async function aufnahmeSpeichern(id: string, tempUri: string): Promise<Aufnahmen> {
  const alle = (await lesen<Aufnahmen>(SCHLUESSEL.aufnahmen)) ?? {};
  const uri = await aufnahmeDauerhaftSichern(tempUri, id);
  const neu = {
    ...alle,
    [id]: { id, uri, erstellt: new Date().toISOString() },
  };
  try {
    await schreiben(SCHLUESSEL.aufnahmen, neu);
  } catch (e) {
    aufnahmeDateiLoeschen(uri);
    throw e;
  }
  // Die alte Aufnahme erst löschen, wenn die neue sicher gespeichert ist.
  if (alle[id]) aufnahmeDateiLoeschen(alle[id].uri);
  return neu;
}

export async function aufnahmeLoeschen(id: string): Promise<Aufnahmen> {
  const alle = (await lesen<Aufnahmen>(SCHLUESSEL.aufnahmen)) ?? {};
  if (alle[id]) aufnahmeDateiLoeschen(alle[id].uri);
  const { [id]: _weg, ...rest } = alle;
  await schreiben(SCHLUESSEL.aufnahmen, rest);
  return rest;
}
