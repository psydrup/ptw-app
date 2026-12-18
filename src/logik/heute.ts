/** LOGIK: Tagesvorschlag „Heute für dich“ und Kalenderdatei für Rituale. */
import type { HeuteInhalt } from '@/content';

import type { ListenEintrag } from './liste';
import type { GeteiltesPaket } from './teilen';

export type Vorschlag = { text: string; herkunft: 'anderer' | 'ritual' };

/** Laufende Tagesnummer (lokal), damit der Vorschlag einen Tag lang gleich bleibt. */
export function tagesNummer(datum = new Date()): number {
  return Math.floor(Date.UTC(datum.getFullYear(), datum.getMonth(), datum.getDate()) / 86400000);
}

export function vorschlaege(paket: GeteiltesPaket | null, rituale: ListenEintrag[], inhalt: HeuteInhalt): Vorschlag[] {
  const liste: Vorschlag[] = [];
  for (const k of paket?.k ?? []) {
    const text = [k.g, k.w].filter(Boolean).join(' – ');
    if (text) liste.push({ text, herkunft: 'anderer' });
  }
  for (const sprache of paket?.l ?? []) for (const text of inhalt.ideen[sprache] ?? []) liste.push({ text, herkunft: 'anderer' });
  for (const r of rituale) {
    const text = [r.werte.name, r.werte.wie].filter(Boolean).join(': ');
    if (text) liste.push({ text, herkunft: 'ritual' });
  }
  return liste;
}

export function vorschlagFuerHeute(liste: Vorschlag[], tag = tagesNummer()): Vorschlag | null {
  return liste.length ? liste[tag % liste.length] : null;
}

const icsText = (t: string) => t.replace(/\\/g, '\\\\').replace(/([,;])/g, '\\$1').replace(/\n/g, '\\n');
const zwei = (n: number) => String(n).padStart(2, '0');

/** Kalenderdatei (iCalendar) für ein Ritual: morgen 18 Uhr, Wiederholung aus „Wie oft?“ geraten. */
export function ritualAlsIcs(e: ListenEintrag, jetzt = new Date()): string {
  const start = new Date(jetzt.getFullYear(), jetzt.getMonth(), jetzt.getDate() + 1, 18, 0);
  const ende = new Date(start.getTime() + 60 * 60 * 1000);
  const lokal = (d: Date) => `${d.getFullYear()}${zwei(d.getMonth() + 1)}${zwei(d.getDate())}T${zwei(d.getHours())}${zwei(d.getMinutes())}00`;
  const oft = (e.werte.wieOft ?? '').toLowerCase();
  const regel = /tag|täglich/.test(oft) ? 'DAILY' : /woch/.test(oft) ? 'WEEKLY' : /monat/.test(oft) ? 'MONTHLY' : null;
  const beschreibung = [e.werte.wie, e.werte.fuer && `Für: ${e.werte.fuer}`, e.werte.wann && `Wann: ${e.werte.wann}`, e.werte.wieOft && `Wie oft: ${e.werte.wieOft}`]
    .filter(Boolean)
    .join('\n');
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Fuereinander da//DE',
    'BEGIN:VEVENT',
    `UID:${e.id}-${jetzt.getTime()}@fuereinander-da`,
    `DTSTAMP:${jetzt.toISOString().replace(/[-:]/g, '').slice(0, 15)}Z`,
    `DTSTART:${lokal(start)}`,
    `DTEND:${lokal(ende)}`,
    ...(regel ? [`RRULE:FREQ=${regel}`] : []),
    `SUMMARY:${icsText(e.werte.name || 'Ritual')}`,
    ...(beschreibung ? [`DESCRIPTION:${icsText(beschreibung)}`] : []),
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}
