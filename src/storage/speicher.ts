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
import { geteilteDateienLoeschen } from './datei';
import { PRAEFIX } from './schluessel';
import { speicherFehlerSetzen } from './speicherFehler';
import { entschluesseln, verschluesseln } from './tresor';
import { verlaufMerken } from './verlauf';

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
  await mitFehlermeldung(schluessel, async () => AsyncStorage.setItem(PRAEFIX + schluessel, await verschluesseln(JSON.stringify(umschlag))));
}

export async function loeschen(schluessel: string): Promise<void> {
  await AsyncStorage.removeItem(PRAEFIX + schluessel);
}

/** Alle Einträge entschlüsselt, Schlüssel ohne Präfix (Grundlage der Sicherung, siehe sicherung.ts). */
export async function alleRohLesen(): Promise<Record<string, string>> {
  const alle = await AsyncStorage.getAllKeys();
  const paare = await AsyncStorage.multiGet(alle.filter((k) => k.startsWith(PRAEFIX)));
  const eintraege: Record<string, string> = {};
  for (const [k, wert] of paare) if (wert !== null) eintraege[k.slice(PRAEFIX.length)] = await entschluesseln(wert);
  return eintraege;
}

export async function alleRohSchreiben(eintraege: Record<string, string>): Promise<void> {
  const paare = await Promise.all(
    Object.entries(eintraege).map(async ([k, wert]) => [PRAEFIX + k, await verschluesseln(wert)] as [string, string]),
  );
  await mitFehlermeldung('alles', () => AsyncStorage.multiSet(paare));
}

/** Scheitert das Speichern, erscheint ein Hinweis; der Fehler geht trotzdem weiter, damit Eingaben offen bleiben. */
async function mitFehlermeldung(bereich: string, speichern: () => Promise<unknown>): Promise<void> {
  try {
    await speichern();
    speicherFehlerSetzen(bereich, false);
  } catch (e) {
    speicherFehlerSetzen(bereich, true);
    throw e;
  }
}

/** Löscht alle Einträge dieser App auf dem Gerät. */
export async function allesLoeschen(): Promise<void> {
  const alle = await AsyncStorage.getAllKeys();
  await AsyncStorage.multiRemove(alle.filter((k) => k.startsWith(PRAEFIX)));
  alleAufnahmeDateienLoeschen();
  geteilteDateienLoeschen();
}

/** Ein Eintrag der Sicherung muss lesbar sein, sonst überschreibt eine beschädigte Datei gute Einträge. */
export function istUmschlag(wert: unknown): boolean {
  if (typeof wert !== 'string') return false;
  try {
    const u = JSON.parse(wert) as Umschlag<unknown> | null;
    return typeof u === 'object' && u !== null && 'daten' in u;
  } catch {
    return false;
  }
}
