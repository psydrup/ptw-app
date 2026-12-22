/** LOGIK: Symptomtagebuch. Datenform und Aufbau der Exportdatei. Bewusst ohne Deutung der Angaben. */
import { symptomtagebuch as inhalt } from '@/content';

import { neueId } from './gebrauchsanweisung';

/** Ein Symptom in eigenen Worten, einmal angelegt. */
export type Symptom = { id: string; name: string };

export type SymptomEintrag = {
  id: string;
  symptomId: string;
  /** Zeitpunkt in Ortszeit mit Abstand zu UTC, z. B. 2026-12-22T14:05:00+01:00. */
  zeitpunkt: string;
  /** 1 bis 10; null nur, solange der Eintrag noch nicht gespeichert ist. */
  staerke: number | null;
  getan: string;
  gedacht: string;
  gefuehle: string[];
  beduerfnisse: string[];
};

export type SymptomDaten = { symptome: Symptom[]; eintraege: SymptomEintrag[] };

export const SYMPTOME_LEER: SymptomDaten = { symptome: [], eintraege: [] };

/** Ortszeit mit UTC-Abstand, damit die Uhrzeit auch nach Reisen oder Zeitumstellung stimmt. */
export function ortszeit(d: Date): string {
  const z = (n: number) => String(n).padStart(2, '0');
  const abstand = -d.getTimezoneOffset();
  const betrag = Math.abs(abstand);
  const tag = `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`;
  const zeit = `${z(d.getHours())}:${z(d.getMinutes())}:${z(d.getSeconds())}`;
  return `${tag}T${zeit}${abstand < 0 ? '-' : '+'}${z(Math.floor(betrag / 60))}:${z(betrag % 60)}`;
}

/** Datum und Uhrzeit so, wie sie am Ort des Eintrags waren (ohne Umrechnung in die heutige Zeitzone). */
const wanduhr = (zeitpunkt: string) => new Date(`${zeitpunkt.slice(0, 19)}Z`);

export const wochentag = (zeitpunkt: string) => wanduhr(zeitpunkt).toLocaleDateString('de-DE', { weekday: 'long', timeZone: 'UTC' });

export function zeitText(zeitpunkt: string): string {
  const tag = wanduhr(zeitpunkt).toLocaleDateString('de-DE', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
  return `${tag}, ${zeitpunkt.slice(11, 16)} Uhr`;
}

export const neuerSymptomEintrag = (symptomId: string): SymptomEintrag => ({
  id: neueId(),
  symptomId,
  zeitpunkt: ortszeit(new Date()),
  staerke: null,
  getan: '',
  gedacht: '',
  gefuehle: [],
  beduerfnisse: [],
});

const nachZeit = (a: SymptomEintrag, b: SymptomEintrag) => Date.parse(a.zeitpunkt) - Date.parse(b.zeitpunkt);

/** Kurz für die Grafik: Datum und Uhrzeit am Ort des Eintrags, z. B. „22.12.“ und „14:05“. */
export const kurzZeit = (zeitpunkt: string): [string, string] => [
  `${Number(zeitpunkt.slice(8, 10))}.${Number(zeitpunkt.slice(5, 7))}.`,
  zeitpunkt.slice(11, 16),
];

/** Einträge eines Symptoms, älteste zuerst. */
export const eintraegeVon = (daten: SymptomDaten, symptomId: string) =>
  daten.eintraege.filter((e) => e.symptomId === symptomId).sort(nachZeit);

/** Legt ein Symptom an. Gibt es den Namen schon, wird das vorhandene verwendet. */
export function symptomAnlegen(daten: SymptomDaten, eingabe: string): { daten: SymptomDaten; symptom: Symptom } {
  const name = eingabe.trim();
  const vorhanden = daten.symptome.find((s) => s.name.toLowerCase() === name.toLowerCase());
  if (vorhanden) return { daten, symptom: vorhanden };
  const symptom = { id: neueId(), name };
  return { daten: { ...daten, symptome: [...daten.symptome, symptom] }, symptom };
}

export const symptomUmbenennen = (daten: SymptomDaten, id: string, name: string): SymptomDaten => ({
  ...daten,
  symptome: daten.symptome.map((s) => (s.id === id ? { ...s, name: name.trim() } : s)),
});

/** Löscht das Symptom und alle seine Einträge. */
export const symptomLoeschen = (daten: SymptomDaten, id: string): SymptomDaten => ({
  symptome: daten.symptome.filter((s) => s.id !== id),
  eintraege: daten.eintraege.filter((e) => e.symptomId !== id),
});

/** Speichert einen Eintrag (neu oder bearbeitet). */
export function eintragSpeichern(daten: SymptomDaten, e: SymptomEintrag): SymptomDaten {
  const sauber = { ...e, getan: e.getan.trim(), gedacht: e.gedacht.trim() };
  return { ...daten, eintraege: [...daten.eintraege.filter((x) => x.id !== e.id), sauber] };
}

export const eintragLoeschen = (daten: SymptomDaten, id: string): SymptomDaten => ({
  ...daten,
  eintraege: daten.eintraege.filter((x) => x.id !== id),
});

/** Exportdatei: JSON, das sich selbst erklärt, damit Mensch oder Programm es ohne die App versteht. */
export function symptomExport({ symptome, eintraege }: SymptomDaten): string {
  const { beschreibung, felder } = inhalt.export;
  return JSON.stringify(
    {
      format: 'ptw-symptomtagebuch',
      version: 1,
      erstellt: ortszeit(new Date()),
      beschreibung,
      felder,
      anzahl: eintraege.length,
      eintraege: [...eintraege].sort(nachZeit).map((e) => ({
        zeitpunkt: e.zeitpunkt,
        wochentag: wochentag(e.zeitpunkt),
        symptom: symptome.find((s) => s.id === e.symptomId)?.name ?? null,
        staerke: e.staerke,
        vorher_gemacht: e.getan || null,
        vorher_gedacht: e.gedacht || null,
        vorher_gefuehlt: e.gefuehle,
        moegliche_beduerfnisse: e.beduerfnisse,
      })),
    },
    null,
    2,
  );
}
