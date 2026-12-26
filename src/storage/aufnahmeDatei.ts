/**
 * Aufnahme-Dateien auf dem Handy: liegen verschlüsselt im Dokumente-Ordner der App.
 * So sind sie auch dann nicht lesbar, wenn das Handy sie in eine Cloud-Sicherung mitnimmt.
 * Gespeichert wird nur der Dateiname, weil iOS den Ordnerpfad bei jedem App-Update ändert.
 * Zum Anhören entsteht eine entschlüsselte Kopie im Zwischenspeicher. Sie wird gelöscht, sobald
 * die Seite zu ist; was etwa nach einem Absturz übrig bleibt, verschwindet beim nächsten Start.
 * Web-Variante: aufnahmeDatei.web.ts.
 */
import { Directory, File, Paths } from 'expo-file-system';

import { base64ZuBytes, bytesZuBase64 } from './base64';
import { bytesEntschluesseln, bytesVerschluesseln } from './tresor';

const ordner = () => new Directory(Paths.document, 'aufnahmen');
const abspielOrdner = () => new Directory(Paths.cache, 'aufnahmen');
/** Hier legt expo-audio neue Aufnahmen unverschlüsselt ab, bevor die App sie übernimmt (iPhone, Android). */
const rohOrdner = () => [new Directory(Paths.cache, 'ExpoAudio'), new Directory(Paths.cache, 'Audio')];
let kopieNr = 0;

/** Verschlüsselt die Aufnahme dauerhaft ablegen und das unverschlüsselte Original löschen. */
export async function aufnahmeDauerhaftSichern(tempUri: string, id: string): Promise<string> {
  const original = new File(tempUri);
  const name = await verschluesseltAblegen(await original.bytes(), id);
  original.delete();
  return name;
}

async function verschluesseltAblegen(daten: Uint8Array, id: string): Promise<string> {
  if (!ordner().exists) ordner().create({ intermediates: true });
  const name = `${id}-${Date.now()}.enc`;
  const ziel = new File(ordner(), name);
  ziel.create();
  ziel.write(await bytesVerschluesseln(daten));
  return name;
}

const entschluesselteBytes = async (name: string) => bytesEntschluesseln(await new File(ordner(), name).bytes());

/** Für die Sicherung: dieselbe Daten-URL, die auch der Browser speichert. So passt die Datei überall. */
export async function aufnahmeFuerSicherung(name: string): Promise<string> {
  return `data:audio/mp4;base64,${bytesZuBase64(await entschluesselteBytes(name))}`;
}

export async function aufnahmeAusSicherung(datenUrl: string, id: string): Promise<string> {
  return verschluesseltAblegen(base64ZuBytes(datenUrl.slice(datenUrl.indexOf(',') + 1)), id);
}

/** Adresse, die der Player abspielen kann. Jeder Player bekommt eine eigene Kopie und löscht sie mit unverschluesseltLoeschen(). */
export async function aufnahmeAbspielbar(name: string): Promise<string> {
  const daten = await entschluesselteBytes(name);
  if (!abspielOrdner().exists) abspielOrdner().create({ intermediates: true });
  const kopie = new File(abspielOrdner(), name.replace(/\.enc$/, `-${++kopieNr}.m4a`));
  kopie.create({ overwrite: true });
  kopie.write(daten);
  return kopie.uri;
}

/** Löscht eine Abspielkopie oder eine nicht übernommene Aufnahme. */
export function unverschluesseltLoeschen(uri: string) {
  loeschenFallsDa(new File(uri));
}

/** Beim Start der App, bevor etwas aufgenommen oder abgespielt wird. */
export function unverschluesselteResteLoeschen() {
  [abspielOrdner(), ...rohOrdner()].forEach(loeschenFallsDa);
}

export function aufnahmeDateiLoeschen(name: string) {
  loeschenFallsDa(new File(ordner(), name));
}

export function alleAufnahmeDateienLoeschen() {
  loeschenFallsDa(ordner());
  unverschluesselteResteLoeschen();
}

function loeschenFallsDa(ziel: File | Directory) {
  try {
    if (ziel.exists) ziel.delete();
  } catch {
    // Schon weg: nichts zu tun.
  }
}
