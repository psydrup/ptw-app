/**
 * Aufnahme-Dateien auf dem Handy: werden aus dem Zwischenspeicher in den Dokumente-Ordner
 * der App kopiert, damit sie bleiben. Web-Variante: aufnahmeDatei.web.ts.
 */
import { Directory, File, Paths } from "expo-file-system";

export async function aufnahmeDauerhaftSichern(
  tempUri: string,
  id: string,
): Promise<string> {
  const ordner = new Directory(Paths.document, "aufnahmen");
  if (!ordner.exists) ordner.create({ intermediates: true });
  const ziel = new File(ordner, `${id}-${Date.now()}.m4a`);
  await new File(tempUri).copy(ziel);
  return ziel.uri;
}

export function aufnahmeDateiLoeschen(uri: string) {
  try {
    const f = new File(uri);
    if (f.exists) f.delete();
  } catch {
    // Datei schon weg: nichts zu tun.
  }
}
