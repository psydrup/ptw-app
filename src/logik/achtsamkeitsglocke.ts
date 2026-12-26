/**
 * ACHTSAMKEITSGLOCKE
 *
 * Verteilt die gewünschten Signale auf Tage und Uhrzeiten. Hier wird nur
 * gerechnet; das Planen auf dem Gerät übernimmt `benachrichtigung.ts`.
 * Ob jemand auf ein Signal reagiert, wird bewusst nicht gespeichert.
 */
export type GlockenArt = 'zufaellig' | 'gleichmaessig';

/** Einstellung des Handys, wegen der die Glocke nicht erscheint oder nicht klingt. */
export type GlockenHindernis = 'keineErlaubnis' | 'tonAus' | null;

export type GlockenEinstellung = {
  aktiv: boolean;
  /** Signale pro Tag, 1 bis GLOCKE_MAX. */
  anzahl: number;
  art: GlockenArt;
  /** 1 = Sonntag … 7 = Samstag (wie bei den Benachrichtigungen) */
  wochentage: number[];
  ganztags: boolean;
  /** Volle Stunden; `bis` geht bis 24 und liegt immer nach `von`. */
  von: number;
  bis: number;
};

/** Ein Signal, das sich wiederholt: täglich (ohne Wochentag) oder wöchentlich. */
export type GlockenSignal = { wochentag?: number; stunde: number; minute: number };

export const GLOCKE_MAX = 10;

export const GLOCKE_LEER: GlockenEinstellung = {
  aktiv: false,
  anzahl: 5,
  art: 'zufaellig',
  wochentage: [1, 2, 3, 4, 5, 6, 7],
  ganztags: false,
  von: 9,
  bis: 20,
};

/**
 * Das iPhone hält höchstens 64 geplante Mitteilungen je App. Vier Plätze bleiben
 * für die anderen Erinnerungen frei.
 */
const PLAETZE = 60;

/** Setzt Anfang oder Ende und hält dabei mindestens eine Stunde Abstand. */
export function zeitfensterSetzen(e: GlockenEinstellung, teil: { von?: number; bis?: number }): GlockenEinstellung {
  if (teil.von !== undefined) return { ...e, von: teil.von, bis: Math.max(e.bis, teil.von + 1) };
  if (teil.bis !== undefined) return { ...e, bis: teil.bis, von: Math.min(e.von, teil.bis - 1) };
  return e;
}

/** Schaltet einen Wochentag um; der letzte gewählte Tag bleibt gewählt. */
export function wochentagUmschalten(e: GlockenEinstellung, tag: number): GlockenEinstellung {
  const wochentage = e.wochentage.includes(tag) ? e.wochentage.filter((t) => t !== tag) : [...e.wochentage, tag].sort();
  return wochentage.length ? { ...e, wochentage } : e;
}

/**
 * Das Zeitfenster wird in gleich große Abschnitte geteilt, in jedem klingt es einmal.
 * Zufällige Zeiten halten Abstand zum Rand des Abschnitts, damit nie zwei Signale
 * direkt aufeinander folgen.
 */
function zeitImAbschnitt(e: GlockenEinstellung, abschnitt: number, zufall: () => number) {
  const start = e.ganztags ? 0 : e.von * 60;
  const ende = e.ganztags ? 24 * 60 : e.bis * 60;
  const lage = e.art === 'zufaellig' ? 0.1 + zufall() * 0.8 : 0.5;
  const minuten = Math.floor(start + ((ende - start) / e.anzahl) * (abschnitt + lage));
  return { stunde: Math.floor(minuten / 60), minute: minuten % 60 };
}

/**
 * Alle Signale einer Woche. Jeder Wochentag bekommt eigene Zeiten. Reichen die Plätze
 * dafür nicht (9 oder 10 Signale an allen sieben Tagen), klingen ein bis zwei davon
 * täglich zur selben Zeit, denn ein tägliches Signal belegt nur einen Platz.
 */
export function glockenSignale(e: GlockenEinstellung, zufall: () => number = Math.random): GlockenSignal[] {
  if (!e.aktiv) return [];
  const jedenTag = e.wochentage.length === 7;
  let taeglich = jedenTag && e.art === 'gleichmaessig' ? e.anzahl : 0;
  while (jedenTag && taeglich + (e.anzahl - taeglich) * 7 > PLAETZE) taeglich++;

  return Array.from({ length: e.anzahl }, (_, i) => i).flatMap((abschnitt): GlockenSignal[] =>
    abschnitt < taeglich
      ? [zeitImAbschnitt(e, abschnitt, zufall)]
      : e.wochentage.map((wochentag) => ({ wochentag, ...zeitImAbschnitt(e, abschnitt, zufall) })),
  );
}
