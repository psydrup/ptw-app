/**
 * VERSCHLÜSSELUNG AUF DEM HANDY
 *
 * Jeder Eintrag wird vor dem Speichern mit XChaCha20-Poly1305 verschlüsselt.
 * Der Schlüssel wird beim ersten Start zufällig erzeugt und liegt nur im
 * sicheren Schlüsselspeicher des Geräts (iOS-Schlüsselbund, Android Keystore).
 * Er verlässt das Gerät nie. Ältere, unverschlüsselte Einträge werden weiter
 * gelesen und beim nächsten Speichern verschlüsselt.
 * Fehlt der Schlüssel, obwohl es verschlüsselte Einträge gibt, entsteht kein neuer:
 * Sonst würden neue Einträge die alten überschreiben (siehe SchluesselFehlt in src/ui).
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import { xchacha20poly1305 } from '@noble/ciphers/chacha.js';
import { bytesToHex, bytesToUtf8, concatBytes, hexToBytes, utf8ToBytes } from '@noble/ciphers/utils.js';
import { getRandomBytes } from 'expo-crypto';
import * as SecureStore from 'expo-secure-store';

import { PRAEFIX } from './schluessel';

const SCHLUESSEL_NAME = 'ptw-schluessel';
const KENNUNG = 'enc1:';
let schluessel: Promise<Uint8Array> | null = null;

function holeSchluessel(): Promise<Uint8Array> {
  schluessel ??= (async () => {
    const opt = {
      keychainAccessible: SecureStore.AFTER_FIRST_UNLOCK_THIS_DEVICE_ONLY,
    };
    const vorhanden = await SecureStore.getItemAsync(SCHLUESSEL_NAME, opt);
    if (vorhanden) return hexToBytes(vorhanden);
    if (await verschluesselteEintraegeDa()) throw new Error('Der Schlüssel zu den Einträgen fehlt.');
    const neu = getRandomBytes(32);
    await SecureStore.setItemAsync(SCHLUESSEL_NAME, bytesToHex(neu), opt);
    return neu;
  })().catch((e) => {
    // Nicht merken, damit ein neuer Versuch möglich ist.
    schluessel = null;
    throw e;
  });
  return schluessel;
}

async function verschluesselteEintraegeDa(): Promise<boolean> {
  const namen = (await AsyncStorage.getAllKeys()).filter((k) => k.startsWith(PRAEFIX));
  return (await AsyncStorage.multiGet(namen)).some(([, wert]) => wert?.startsWith(KENNUNG));
}

/** Prüft beim Start, ob die Einträge lesbar sind. */
export async function schluesselDa(): Promise<boolean> {
  return holeSchluessel().then(
    () => true,
    () => false,
  );
}

export async function bytesVerschluesseln(daten: Uint8Array): Promise<Uint8Array> {
  const nonce = getRandomBytes(24);
  return concatBytes(nonce, xchacha20poly1305(await holeSchluessel(), nonce).encrypt(daten));
}

export async function bytesEntschluesseln(bytes: Uint8Array): Promise<Uint8Array> {
  return xchacha20poly1305(await holeSchluessel(), bytes.slice(0, 24)).decrypt(bytes.slice(24));
}

export async function verschluesseln(text: string): Promise<string> {
  return KENNUNG + bytesToHex(await bytesVerschluesseln(utf8ToBytes(text)));
}

export async function entschluesseln(roh: string): Promise<string> {
  if (!roh.startsWith(KENNUNG)) return roh; // alter, unverschlüsselter Eintrag
  return bytesToUtf8(await bytesEntschluesseln(hexToBytes(roh.slice(KENNUNG.length))));
}
