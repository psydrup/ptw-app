/** LOGIK: Symptomtagebuch. Datenform der Einträge und Aufbau der Exportdatei. Bewusst ohne Auswertung. */
import { symptomtagebuch as inhalt } from '@/content';

import { neueId } from './gebrauchsanweisung';

export type SymptomEintrag = {
  id: string;
  /** Zeitpunkt in Ortszeit mit Abstand zu UTC, z. B. 2026-12-22T14:05:00+01:00. */
  zeitpunkt: string;
  symptom: string;
  /** 1 bis 10, null = nicht angegeben. */
  staerke: number | null;
  getan: string;
  gedacht: string;
  gefuehle: string[];
  beduerfnisse: string[];
};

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

export const neuerSymptomEintrag = (): SymptomEintrag => ({
  id: neueId(),
  zeitpunkt: ortszeit(new Date()),
  symptom: '',
  staerke: null,
  getan: '',
  gedacht: '',
  gefuehle: [],
  beduerfnisse: [],
});

const nachZeit = (a: SymptomEintrag, b: SymptomEintrag) => Date.parse(a.zeitpunkt) - Date.parse(b.zeitpunkt);

/** Speichert einen Eintrag (neu oder bearbeitet); neueste zuerst. */
export function symptomSpeichern(liste: SymptomEintrag[], e: SymptomEintrag): SymptomEintrag[] {
  const sauber = { ...e, symptom: e.symptom.trim(), getan: e.getan.trim(), gedacht: e.gedacht.trim() };
  return [sauber, ...liste.filter((x) => x.id !== e.id)].sort((a, b) => nachZeit(b, a));
}

/** Vorschläge und dazu alle eigenen Symptome aus bisherigen Einträgen. */
export function symptomAuswahl(liste: SymptomEintrag[]): string[] {
  return [...new Set([...inhalt.symptom.vorschlaege, ...liste.map((x) => x.symptom)])];
}

/** Exportdatei: JSON, das sich selbst erklärt, damit Mensch oder Programm es ohne die App versteht. */
export function symptomExport(liste: SymptomEintrag[]): string {
  const { beschreibung, felder } = inhalt.export;
  return JSON.stringify(
    {
      format: 'ptw-symptomtagebuch',
      version: 1,
      erstellt: ortszeit(new Date()),
      beschreibung,
      felder,
      anzahl: liste.length,
      eintraege: [...liste].sort(nachZeit).map((e) => ({
        zeitpunkt: e.zeitpunkt,
        wochentag: wochentag(e.zeitpunkt),
        symptom: e.symptom,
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
