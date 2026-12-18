/**
 * VERSCHLÜSSELUNG AUF DEM HANDY
 *
 * Jeder Eintrag wird vor dem Speichern mit XChaCha20-Poly1305 verschlüsselt.
 * Der Schlüssel wird beim ersten Start zufällig erzeugt und liegt nur im
 * sicheren Schlüsselspeicher des Geräts (iOS-Schlüsselbund, Android Keystore).
 * Er verlässt das Gerät nie. Ältere, unverschlüsselte Einträge werden weiter
 * gelesen und beim nächsten Speichern verschlüsselt.
 */
import { xchacha20poly1305 } from "@noble/ciphers/chacha.js";
import {
  bytesToHex,
  bytesToUtf8,
  concatBytes,
  hexToBytes,
  utf8ToBytes,
} from "@noble/ciphers/utils.js";
import { getRandomBytes } from "expo-crypto";
import * as SecureStore from "expo-secure-store";

const SCHLUESSEL_NAME = "ptw-schluessel";
const KENNUNG = "enc1:";
let schluessel: Promise<Uint8Array> | null = null;

function holeSchluessel(): Promise<Uint8Array> {
  schluessel ??= (async () => {
    const opt = {
      keychainAccessible: SecureStore.AFTER_FIRST_UNLOCK_THIS_DEVICE_ONLY,
    };
    const vorhanden = await SecureStore.getItemAsync(SCHLUESSEL_NAME, opt);
    if (vorhanden) return hexToBytes(vorhanden);
    const neu = getRandomBytes(32);
    await SecureStore.setItemAsync(SCHLUESSEL_NAME, bytesToHex(neu), opt);
    return neu;
  })();
  return schluessel;
}

export async function verschluesseln(text: string): Promise<string> {
  const k = await holeSchluessel();
  const nonce = getRandomBytes(24);
  const daten = xchacha20poly1305(k, nonce).encrypt(utf8ToBytes(text));
  return KENNUNG + bytesToHex(concatBytes(nonce, daten));
}

export async function entschluesseln(roh: string): Promise<string> {
  if (!roh.startsWith(KENNUNG)) return roh; // alter, unverschlüsselter Eintrag
  const k = await holeSchluessel();
  const bytes = hexToBytes(roh.slice(KENNUNG.length));
  return bytesToUtf8(
    xchacha20poly1305(k, bytes.slice(0, 24)).decrypt(bytes.slice(24)),
  );
}
