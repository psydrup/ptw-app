/**
 * SICHERUNG ALS DATEI
 *
 * Alle Einträge samt Sprachaufnahmen in einer Datei, verschlüsselt mit einem Passwort.
 * Aus dem Passwort wird mit scrypt ein Schlüssel, damit verschlüsselt XChaCha20-Poly1305.
 * Das Passwort wird nirgends gespeichert: Wer es vergisst, kann die Datei nicht mehr öffnen.
 * Alte Sicherungen ohne Passwort (Version 1, nur Browser) lassen sich weiter einspielen.
 */
import { xchacha20poly1305 } from '@noble/ciphers/chacha.js';
import { bytesToUtf8, concatBytes, utf8ToBytes } from '@noble/ciphers/utils.js';
import { scryptAsync } from '@noble/hashes/scrypt.js';
import { getRandomBytes } from 'expo-crypto';

import { aufnahmeAusSicherung, aufnahmeDateiLoeschen, aufnahmeFuerSicherung } from './aufnahmeDatei';
import type { Aufnahmen } from './aufnahmen';
import { base64ZuBytes, bytesZuBase64 } from './base64';
import { SCHLUESSEL } from './schluessel';
import { alleRohLesen, alleRohSchreiben, istUmschlag, lesen } from './speicher';

const APP = 'fuereinander-da';
/** Rechenaufwand gegen das Durchprobieren von Passwörtern (32 MB Speicher, auf dem Handy einige Sekunden). */
const SCRYPT = { N: 2 ** 15, r: 8, p: 1 };
export const PASSWORT_MINDESTLAENGE = 10;

type Eintraege = Record<string, string>;
type OffeneSicherung = { app: typeof APP; v: 1; erstellt: string; eintraege: Eintraege };
type VerschluesselteSicherung = { app: typeof APP; v: 2; erstellt: string; salz: string; daten: string };
export type Sicherung = OffeneSicherung | VerschluesselteSicherung;

export class FalschesPasswort extends Error {}

const schluesselAus = (passwort: string, salz: Uint8Array) =>
  scryptAsync(utf8ToBytes(passwort.normalize('NFC')), salz, { ...SCRYPT, dkLen: 32 });

/** `fehlend`: Kennungen der Aufnahmen, die sich nicht lesen ließen und deshalb nicht in der Datei sind. */
export async function sicherungErstellen(passwort: string): Promise<{ sicherung: VerschluesselteSicherung; fehlend: string[] }> {
  const eintraege = await alleRohLesen();
  let fehlend: string[] = [];
  if (eintraege[SCHLUESSEL.aufnahmen]) {
    const umgewandelt = await aufnahmenUmwandeln(eintraege[SCHLUESSEL.aufnahmen], (uri) => aufnahmeFuerSicherung(uri));
    fehlend = umgewandelt.fehlend;
    eintraege[SCHLUESSEL.aufnahmen] = JSON.stringify({ ...umgewandelt.umschlag, fehlend });
  }
  const salz = getRandomBytes(16);
  const nonce = getRandomBytes(24);
  const chiffre = xchacha20poly1305(await schluesselAus(passwort, salz), nonce).encrypt(utf8ToBytes(JSON.stringify(eintraege)));
  const sicherung: VerschluesselteSicherung = {
    app: APP,
    v: 2,
    erstellt: new Date().toISOString(),
    salz: bytesZuBase64(salz),
    daten: bytesZuBase64(concatBytes(nonce, chiffre)),
  };
  return { sicherung, fehlend };
}

/** Liest den Dateitext. Gibt null zurück, wenn es keine Sicherung dieser App ist. */
export function sicherungLesen(text: string): Sicherung | null {
  try {
    const s = JSON.parse(text) as Sicherung | null;
    if (s?.app !== APP) return null;
    if (s.v === 2) return typeof s.salz === 'string' && typeof s.daten === 'string' ? s : null;
    return s.v === 1 && typeof s.eintraege === 'object' && s.eintraege !== null && !Array.isArray(s.eintraege) ? s : null;
  } catch {
    return null;
  }
}

/**
 * Spielt die Einträge ein. Prüft Passwort und Inhalt, bevor etwas geändert wird.
 * Aufnahmen, die in der Datei fehlen oder kaputt sind, bleiben auf dem Gerät erhalten, falls es sie dort gibt.
 */
export async function sicherungEinspielen(s: Sicherung, passwort: string): Promise<{ anzahl: number; fehlendeAufnahmen: number }> {
  const eintraege = s.v === 1 ? { ...s.eintraege } : await entschluesselt(s, passwort);
  if (!Object.values(eintraege).every(istUmschlag)) throw new Error('Die Sicherung ist beschädigt.');
  let fehlendeAufnahmen = 0;
  if (eintraege[SCHLUESSEL.aufnahmen]) {
    const bisher = (await lesen<Aufnahmen>(SCHLUESSEL.aufnahmen)) ?? {};
    const { umschlag, fehlend } = await aufnahmenUmwandeln(eintraege[SCHLUESSEL.aufnahmen], aufnahmeAusSicherung);
    const { fehlend: schonVorher = [], ...rest } = umschlag;
    const daten = { ...umschlag.daten };
    for (const id of [...schonVorher, ...fehlend]) {
      if (bisher[id]) daten[id] = bisher[id];
      else fehlendeAufnahmen++;
    }
    eintraege[SCHLUESSEL.aufnahmen] = JSON.stringify({ ...rest, daten });
    await alleRohSchreiben(eintraege);
    for (const [id, a] of Object.entries(bisher)) if (daten[id] !== a) aufnahmeDateiLoeschen(a.uri);
  } else {
    await alleRohSchreiben(eintraege);
  }
  return { anzahl: Object.keys(eintraege).length, fehlendeAufnahmen };
}

async function entschluesselt(s: VerschluesselteSicherung, passwort: string): Promise<Eintraege> {
  const bytes = base64ZuBytes(s.daten);
  const schluessel = await schluesselAus(passwort, base64ZuBytes(s.salz));
  let klartext: Uint8Array;
  try {
    klartext = xchacha20poly1305(schluessel, bytes.slice(0, 24)).decrypt(bytes.slice(24));
  } catch {
    throw new FalschesPasswort();
  }
  return JSON.parse(bytesToUtf8(klartext)) as Eintraege;
}

type AufnahmenUmschlag = { daten: Aufnahmen; fehlend?: string[] };

/** Wandelt die Tonspur jeder Aufnahme um (Datei ↔ Text). Nicht lesbare Aufnahmen stehen in `fehlend`. */
async function aufnahmenUmwandeln(
  roh: string,
  umwandeln: (uri: string, id: string) => Promise<string>,
): Promise<{ umschlag: AufnahmenUmschlag; fehlend: string[] }> {
  const umschlag = JSON.parse(roh) as AufnahmenUmschlag;
  const fehlend: string[] = [];
  const daten: Aufnahmen = {};
  for (const [id, a] of Object.entries(umschlag.daten)) {
    try {
      daten[id] = { ...a, uri: await umwandeln(a.uri, id) };
    } catch {
      // Eine kaputte Aufnahme soll nicht die ganze Sicherung verhindern.
      fehlend.push(id);
    }
  }
  return { umschlag: { ...umschlag, daten }, fehlend };
}
