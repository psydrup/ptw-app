/**
 * Text als Datei weitergeben (Handy): öffnet das Teilen-Menü des Geräts, dort auch „In Dateien sichern“.
 * Android kann über React Native nur Text teilen, keine Datei. Web-Variante: dateiTeilen.web.ts.
 */
import { File, Paths } from 'expo-file-system';
import { Platform, Share } from 'react-native';

export async function textDateiTeilen(dateiname: string, text: string): Promise<void> {
  if (Platform.OS !== 'ios') {
    await Share.share({ title: dateiname, message: text });
    return;
  }
  const datei = new File(Paths.cache, dateiname);
  try {
    datei.create({ overwrite: true });
    datei.write(text);
    await Share.share({ url: datei.uri });
  } finally {
    // Die unverschlüsselte Zwischendatei bleibt nicht auf dem Gerät liegen.
    if (datei.exists) datei.delete();
  }
}
