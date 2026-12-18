/**
 * Datei speichern und öffnen. Im Browser über Download und Dateiauswahl.
 * Auf dem Handy folgt das mit der Store-Version (expo-sharing / document-picker).
 */
import { Platform } from "react-native";

export const dateiFunktionenVerfuegbar = Platform.OS === "web";

export function textAlsDateiSpeichern(
  dateiname: string,
  text: string,
  typ = "application/json",
) {
  const blob = new Blob([text], { type: typ });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = dateiname;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function textDateiOeffnen(): Promise<string | null> {
  return new Promise((aufloesen) => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "application/json,.json";
    input.onchange = () => {
      const datei = input.files?.[0];
      if (!datei) return aufloesen(null);
      datei.text().then(aufloesen, () => aufloesen(null));
    };
    input.click();
  });
}
