/** Aufnahme-Dateien im Browser: als Daten-URL im App-Speicher, weil Blob-Adressen nach dem Neuladen verfallen. */
export async function aufnahmeDauerhaftSichern(tempUri: string, _id: string): Promise<string> {
  const blob = await (await fetch(tempUri)).blob();
  return new Promise((aufloesen, ablehnen) => {
    const leser = new FileReader();
    leser.onload = () => aufloesen(String(leser.result));
    leser.onerror = () => ablehnen(leser.error);
    leser.readAsDataURL(blob);
  });
}

export const aufnahmeAbspielbar = async (uri: string) => uri;
export const aufnahmeFuerSicherung = async (uri: string) => uri;
export const aufnahmeAusSicherung = async (uri: string, _id: string) => uri;

export function aufnahmeDateiLoeschen(_uri: string) {
  // Im Browser steckt die Aufnahme im Speicher-Eintrag selbst.
}

export function alleAufnahmeDateienLoeschen() {
  // Im Browser verschwinden die Aufnahmen mit den Einträgen.
}

export function unverschluesseltLoeschen(_uri: string) {
  // Im Browser entstehen keine Kopien.
}

export function unverschluesselteResteLoeschen() {
  // Im Browser entstehen keine Kopien.
}
