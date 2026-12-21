/**
 * PIN-Sperre. Gespeichert wird nur ein Hash mit Salz, nie die PIN selbst.
 * Bewusst außerhalb des `fd:`-Präfixes: nicht Teil der Sicherung und nicht
 * von „Alles löschen“ betroffen (das Zurücksetzen entfernt sie eigens).
 * Hinweis: Die Sperre ist ein Sichtschutz, keine Verschlüsselung der Einträge.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CryptoDigestAlgorithm, digestStringAsync } from 'expo-crypto';

const SCHLUESSEL = 'fdpin';

type PinDaten = { salz: string; hash: string };

async function hashen(salz: string, pin: string): Promise<string> {
  const text = `${salz}:${pin}`;
  const subtle = globalThis.crypto?.subtle;
  if (subtle) {
    const puffer = await subtle.digest('SHA-256', new TextEncoder().encode(text));
    return Array.from(new Uint8Array(puffer), (b) => b.toString(16).padStart(2, '0')).join('');
  }
  // Handy-App: dort gibt es kein WebCrypto, daher derselbe Hash über das Betriebssystem.
  return digestStringAsync(CryptoDigestAlgorithm.SHA256, text);
}

export const pinGueltig = (pin: string) => /^\d{4,6}$/.test(pin);

export async function pinVorhanden(): Promise<boolean> {
  return (await AsyncStorage.getItem(SCHLUESSEL)) !== null;
}

export async function pinSetzen(pin: string): Promise<void> {
  const salz = Math.random().toString(36).slice(2) + Date.now().toString(36);
  const daten: PinDaten = { salz, hash: await hashen(salz, pin) };
  await AsyncStorage.setItem(SCHLUESSEL, JSON.stringify(daten));
}

export async function pinPruefen(pin: string): Promise<boolean> {
  const roh = await AsyncStorage.getItem(SCHLUESSEL);
  if (roh === null) return true;
  try {
    const d = JSON.parse(roh) as PinDaten;
    return (await hashen(d.salz, pin)) === d.hash;
  } catch {
    return false;
  }
}

export async function pinEntfernen(): Promise<void> {
  await AsyncStorage.removeItem(SCHLUESSEL);
}
