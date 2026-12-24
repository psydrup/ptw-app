/**
 * PIN-Sperre. Gespeichert wird nur ein Hash mit Salz, nie die PIN selbst.
 * Bewusst außerhalb des `fd:`-Präfixes: nicht Teil der Sicherung und nicht
 * von „Alles löschen“ betroffen (das Zurücksetzen entfernt sie eigens).
 * Hinweis: Die Sperre ist ein Sichtschutz, keine Verschlüsselung der Einträge.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CryptoDigestAlgorithm, digestStringAsync } from 'expo-crypto';

const SCHLUESSEL = 'fdpin';
/** Falsche Eingaben, damit die Wartezeit auch einen Neustart der App übersteht. */
const VERSUCHE = 'fdpinversuche';
const FREIE_VERSUCHE = 5;
const ERSTE_WARTEZEIT_MS = 30 * 1000;
const LAENGSTE_WARTEZEIT_MS = 15 * 60 * 1000;

type PinDaten = { salz: string; hash: string };
type Versuche = { falsch: number; seit: number };
export type PinErgebnis = 'richtig' | 'falsch' | 'gesperrt';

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
  await pinVersucheZuruecksetzen();
}

/** Wartezeit nach so vielen falschen Eingaben: ab der fünften 30 Sekunden, dann jedes Mal doppelt so lang. */
const dauerNach = (falsch: number) =>
  falsch < FREIE_VERSUCHE ? 0 : Math.min(ERSTE_WARTEZEIT_MS * 2 ** (falsch - FREIE_VERSUCHE), LAENGSTE_WARTEZEIT_MS);

async function versucheLesen(): Promise<Versuche> {
  try {
    return (JSON.parse((await AsyncStorage.getItem(VERSUCHE)) ?? 'null') as Versuche | null) ?? { falsch: 0, seit: 0 };
  } catch {
    return { falsch: 0, seit: 0 };
  }
}

/** So lange (in ms) nimmt die App noch keine PIN an. Eine zurückgestellte Uhr verlängert die Wartezeit nicht. */
export async function pinWartezeit(): Promise<number> {
  const { falsch, seit } = await versucheLesen();
  const dauer = dauerNach(falsch);
  return Math.min(dauer, Math.max(0, seit + dauer - Date.now()));
}

let laufendePruefung: Promise<unknown> = Promise.resolve();

/** Eingaben werden nacheinander geprüft, damit schnelles Tippen die Zählung nicht umgeht. */
export function pinPruefen(pin: string): Promise<PinErgebnis> {
  const ergebnis = laufendePruefung.then(() => einmalPruefen(pin));
  laufendePruefung = ergebnis.catch(() => undefined);
  return ergebnis;
}

async function einmalPruefen(pin: string): Promise<PinErgebnis> {
  const roh = await AsyncStorage.getItem(SCHLUESSEL);
  if (roh === null) return 'richtig';
  if ((await pinWartezeit()) > 0) return 'gesperrt';
  if (await pinStimmt(roh, pin)) {
    await pinVersucheZuruecksetzen();
    return 'richtig';
  }
  const { falsch } = await versucheLesen();
  await AsyncStorage.setItem(VERSUCHE, JSON.stringify({ falsch: falsch + 1, seit: Date.now() } satisfies Versuche));
  return 'falsch';
}

async function pinStimmt(roh: string, pin: string): Promise<boolean> {
  try {
    const d = JSON.parse(roh) as PinDaten;
    return (await hashen(d.salz, pin)) === d.hash;
  } catch {
    return false;
  }
}

/** Auch nach dem Öffnen mit Face ID oder Fingerabdruck. */
export async function pinVersucheZuruecksetzen(): Promise<void> {
  await AsyncStorage.removeItem(VERSUCHE);
}

export async function pinEntfernen(): Promise<void> {
  await AsyncStorage.multiRemove([SCHLUESSEL, VERSUCHE]);
}
