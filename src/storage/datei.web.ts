/** Datei speichern und öffnen im Browser, über Download und Dateiauswahl. */
export async function textAlsDateiSpeichern(dateiname: string, text: string, typ = 'application/json'): Promise<void> {
  const blob = new Blob([text], { type: typ });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = dateiname;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Gibt null zurück, wenn die Auswahl abgebrochen wurde. */
export function textDateiOeffnen(): Promise<string | null> {
  return new Promise((aufloesen) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/json,.json';
    input.onchange = () => {
      const datei = input.files?.[0];
      if (!datei) return aufloesen(null);
      datei.text().then(aufloesen, () => aufloesen(null));
    };
    input.oncancel = () => aufloesen(null);
    input.click();
  });
}

export function geteilteDateienLoeschen() {
  // Im Browser liegt nichts im Zwischenspeicher.
}
