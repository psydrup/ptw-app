/**
 * Datei speichern und öffnen auf dem Handy: über das Teilen-Menü (dort auch „In Dateien sichern“)
 * und die Dateiauswahl des Geräts. Web-Variante: datei.web.ts.
 */
import { Directory, File, Paths } from 'expo-file-system';
import { shareAsync } from 'expo-sharing';
import { Platform } from 'react-native';

const teilenOrdner = () => new Directory(Paths.cache, 'teilen');

/** Entfernt Dateien, die zum Teilen im Zwischenspeicher lagen. */
export function geteilteDateienLoeschen() {
  const ordner = teilenOrdner();
  if (ordner.exists) ordner.delete();
}

export async function textAlsDateiSpeichern(dateiname: string, text: string, typ = 'application/json'): Promise<void> {
  geteilteDateienLoeschen();
  teilenOrdner().create({ intermediates: true });
  const datei = new File(teilenOrdner(), dateiname);
  try {
    datei.create({ overwrite: true });
    datei.write(text);
    await shareAsync(datei.uri, { mimeType: typ, UTI: 'public.json' });
  } finally {
    // Android meldet das Teilen als fertig, bevor die andere App die Datei gelesen haben muss.
    // Dort bleibt sie deshalb bis zum nächsten Speichern oder bis „Alles löschen“ liegen.
    if (Platform.OS !== 'android') geteilteDateienLoeschen();
  }
}

/** Gibt null zurück, wenn die Auswahl abgebrochen wurde. */
export async function textDateiOeffnen(): Promise<string | null> {
  const auswahl = await File.pickFileAsync();
  return auswahl.canceled ? null : auswahl.result.text();
}
