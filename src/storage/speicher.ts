/**
 * LOKALE SPEICHERUNG
 *
 * Alle Einträge bleiben auf dem Gerät (Web: Browserspeicher, Handy: App-Speicher).
 * Es gibt bewusst keinen Server. Jeder Bereich speichert unter einem eigenen
 * Schlüssel mit dem Präfix `fd:`. Das Format trägt eine Versionsnummer, damit
 * spätere Änderungen alte Einträge sauber übernehmen können.
 * In der Handy-App ist jeder Eintrag verschlüsselt (siehe tresor.ts).
 */
import AsyncStorage from '@react-native-async-storage/async-storage';

import { alleAufnahmeDateienLoeschen } from './aufnahmeDatei';
import { entschluesseln, verschluesseln } from './tresor';
import { verlaufMerken } from './verlauf';

const PRAEFIX = 'fd:';
export const SPEICHER_VERSION = 1;

type Umschlag<T> = { v: number; daten: T; geaendert: string };

export async function lesen<T>(schluessel: string): Promise<T | null> {
  const roh = await AsyncStorage.getItem(PRAEFIX + schluessel);
  if (roh === null) return null;
  try {
    const umschlag = JSON.parse(await entschluesseln(roh)) as Umschlag<T>;
    return umschlag.daten;
  } catch {
    return null;
  }
}

export async function schreiben<T>(schluessel: string, daten: T): Promise<void> {
  await schreibenRoh(schluessel, daten);
  // Merkt nur den Tag und den Bereich für „Meine Woche“, nie den Inhalt.
  await verlaufMerken(schluessel).catch(() => undefined);
}

export async function schreibenRoh<T>(schluessel: string, daten: T): Promise<void> {
  const umschlag: Umschlag<T> = {
    v: SPEICHER_VERSION,
    daten,
    geaendert: new Date().toISOString(),
  };
  await AsyncStorage.setItem(PRAEFIX + schluessel, await verschluesseln(JSON.stringify(umschlag)));
}

export async function loeschen(schluessel: string): Promise<void> {
  await AsyncStorage.removeItem(PRAEFIX + schluessel);
}

/** Sicherung: alle Einträge der App als ein Objekt (Grundlage für Export als Datei). */
export type Sicherung = {
  app: 'fuereinander-da';
  v: number;
  erstellt: string;
  eintraege: Record<string, string>;
};

export async function sicherungErstellen(): Promise<Sicherung> {
  const alle = await AsyncStorage.getAllKeys();
  const eigene = alle.filter((k) => k.startsWith(PRAEFIX));
  const paare = await AsyncStorage.multiGet(eigene);
  const eintraege: Record<string, string> = {};
  for (const [k, wert] of paare) if (wert !== null) eintraege[k.slice(PRAEFIX.length)] = await entschluesseln(wert);
  return {
    app: 'fuereinander-da',
    v: SPEICHER_VERSION,
    erstellt: new Date().toISOString(),
    eintraege,
  };
}

export async function sicherungEinspielen(sicherung: Sicherung): Promise<number> {
  if (sicherung.app !== 'fuereinander-da') throw new Error('Keine Sicherung dieser App.');
  const paare = await Promise.all(
    Object.entries(sicherung.eintraege).map(async ([k, wert]) => [PRAEFIX + k, await verschluesseln(wert)] as [string, string]),
  );
  await AsyncStorage.multiSet(paare);
  return paare.length;
}

/** Löscht alle Einträge dieser App auf dem Gerät. */
export async function allesLoeschen(): Promise<void> {
  const alle = await AsyncStorage.getAllKeys();
  await AsyncStorage.multiRemove(alle.filter((k) => k.startsWith(PRAEFIX)));
  alleAufnahmeDateienLoeschen();
}

/** Ein Eintrag der Sicherung muss lesbar sein, sonst überschreibt eine beschädigte Datei gute Einträge. */
function istUmschlag(wert: unknown): boolean {
  if (typeof wert !== 'string') return false;
  try {
    const u = JSON.parse(wert) as Umschlag<unknown> | null;
    return typeof u === 'object' && u !== null && 'daten' in u;
  } catch {
    return false;
  }
}

/** Prüft, ob ein eingelesenes Objekt eine Sicherung dieser App ist. */
export function istSicherung(x: unknown): x is Sicherung {
  const s = x as Sicherung;
  if (!s || s.app !== 'fuereinander-da' || typeof s.eintraege !== 'object' || s.eintraege === null || Array.isArray(s.eintraege)) return false;
  return Object.values(s.eintraege).every(istUmschlag);
}
