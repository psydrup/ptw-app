import { textAlsDateiSpeichern } from './datei';

/** Im Browser: Datei herunterladen. */
export async function textDateiTeilen(dateiname: string, text: string): Promise<void> {
  textAlsDateiSpeichern(dateiname, text);
}
