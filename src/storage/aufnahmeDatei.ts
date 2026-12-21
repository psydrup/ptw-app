/**
 * Aufnahme-Dateien auf dem Handy: liegen verschlüsselt im Dokumente-Ordner der App.
 * So sind sie auch dann nicht lesbar, wenn das Handy sie in eine Cloud-Sicherung mitnimmt.
 * Gespeichert wird nur der Dateiname, weil iOS den Ordnerpfad bei jedem App-Update ändert.
 * Zum Anhören entsteht eine entschlüsselte Kopie im Zwischenspeicher.
 * Web-Variante: aufnahmeDatei.web.ts.
 */
import { Directory, File, Paths } from 'expo-file-system';

import { bytesEntschluesseln, bytesVerschluesseln } from './tresor';

const ordner = () => new Directory(Paths.document, 'aufnahmen');
const abspielOrdner = () => new Directory(Paths.cache, 'aufnahmen');
const abspielDatei = (name: string) => new File(abspielOrdner(), name.replace(/\.enc$/, '.m4a'));

/** Verschlüsselt die Aufnahme dauerhaft ablegen und das unverschlüsselte Original löschen. */
export async function aufnahmeDauerhaftSichern(tempUri: string, id: string): Promise<string> {
  if (!ordner().exists) ordner().create({ intermediates: true });
  const name = `${id}-${Date.now()}.enc`;
  const original = new File(tempUri);
  const ziel = new File(ordner(), name);
  ziel.create();
  ziel.write(await bytesVerschluesseln(await original.bytes()));
  original.delete();
  return name;
}

/** Adresse, die der Player abspielen kann. */
export async function aufnahmeAbspielbar(name: string): Promise<string> {
  const kopie = abspielDatei(name);
  if (!kopie.exists) {
    const daten = await bytesEntschluesseln(await new File(ordner(), name).bytes());
    if (!abspielOrdner().exists) abspielOrdner().create({ intermediates: true });
    kopie.create({ overwrite: true });
    kopie.write(daten);
  }
  return kopie.uri;
}

export function aufnahmeDateiLoeschen(name: string) {
  loeschenFallsDa(new File(ordner(), name));
  loeschenFallsDa(abspielDatei(name));
}

export function alleAufnahmeDateienLoeschen() {
  loeschenFallsDa(ordner());
  loeschenFallsDa(abspielOrdner());
}

function loeschenFallsDa(ziel: File | Directory) {
  try {
    if (ziel.exists) ziel.delete();
  } catch {
    // Schon weg: nichts zu tun.
  }
}
