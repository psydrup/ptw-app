/**
 * Datei speichern und öffnen auf dem Handy: über das Teilen-Menü (dort auch „In Dateien sichern“)
 * und die Dateiauswahl des Geräts. Web-Variante: datei.web.ts.
 */
import { File, Paths } from 'expo-file-system';
import { shareAsync } from 'expo-sharing';

export async function textAlsDateiSpeichern(dateiname: string, text: string, typ = 'application/json'): Promise<void> {
  const datei = new File(Paths.cache, dateiname);
  try {
    datei.create({ overwrite: true });
    datei.write(text);
    await shareAsync(datei.uri, { mimeType: typ, UTI: 'public.json' });
  } finally {
    if (datei.exists) datei.delete();
  }
}

/** Gibt null zurück, wenn die Auswahl abgebrochen wurde. */
export async function textDateiOeffnen(): Promise<string | null> {
  const auswahl = await File.pickFileAsync();
  return auswahl.canceled ? null : auswahl.result.text();
}
