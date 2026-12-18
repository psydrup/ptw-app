/**
 * INHALTS-EBENE: Datentypen.
 *
 * Inhalte (Texte, Listen, Übungen) sind reine Daten unter `src/content/<sprache>/`.
 * Bildschirme unter `src/app` zeigen sie nur an. Neue oder geänderte Texte
 * brauchen deshalb keine Änderung an der App-Logik.
 */

/** Kennung einer Zielgruppe. Neue Zielgruppen werden hier ergänzt. */
export type ZielgruppeId = 'paare' | 'suche' | 'patienten';

export type Zielgruppe = {
  id: ZielgruppeId;
  titel: string;
  /** Text auf dem Auswahl-Knopf beim ersten Start, z. B. „Ich bin in einer Beziehung“. */
  auswahl: string;
  beschreibung: string;
  /** Begrüßung auf der Startseite für diese Zielgruppe. */
  begruessung: string;
  /** false = Bereich ist vorbereitet, aber noch nicht sichtbar freigegeben. */
  aktiv: boolean;
};

/** Kennung eines Grafik-Platzhalters, siehe `src/content/grafiken.ts`. */
export type GrafikId =
  | 'start-titel'
  | 'modul-buch'
  | 'modul-dreieck'
  | 'modul-gebrauchsanweisung'
  | 'modul-notfall'
  | 'modul-uebungen'
  | 'modul-analyse'
  | 'modul-rituale'
  | 'modul-gespraech'
  | 'modul-toleranzfenster'
  | 'modul-satzbaukasten'
  | 'modul-versoehnung'
  | 'modul-pause'
  | 'modul-atmen'
  | 'modul-audios'
  | 'modul-suche'
  | 'modul-selbsteinschaetzung'
  | 'modul-beschuetzer'
  | 'modul-ressourcen'
  | 'modul-gegengift'
  | 'modul-reparatur'
  | 'modul-vom-anderen'
  | 'stil-anker'
  | 'stil-insel'
  | 'stil-welle'
  | 'hilfe';

export type ModulStatus = 'verfuegbar' | 'bald';

/** Die drei Bereiche der App, unten in der Leiste umschaltbar. */
export type ModusId = 'selbstexploration' | 'regulation' | 'therapiefokus';

export type Modus = {
  id: ModusId;
  /** Kurzer Name in der Leiste unten. */
  tabTitel: string;
  titel: string;
  einleitung: string;
  leer: string;
};

export type Modul = {
  id: string;
  /** In welchem Bereich das Modul erscheint. */
  modus: ModusId;
  /** Für welche Zielgruppen der Bereich auf der Startseite erscheint. */
  zielgruppen: ZielgruppeId[];
  titel: string;
  kurz: string;
  grafik: GrafikId;
  status: ModulStatus;
  /** Pfad der fertigen Seite (nur bei status "verfuegbar"), z. B. "/selbsteinschaetzung". */
  pfad?: string;
};

export type Hilfsangebot = {
  name: string;
  beschreibung: string;
  /** Wählbare Nummer ohne Leerzeichen, z. B. "08001110111". */
  telefon: string;
  /** Anzeige der Nummer, z. B. "0800 111 0 111". */
  telefonAnzeige: string;
};

export type Anbieter = {
  name: string;
  berufsbezeichnung: string;
  strasse: string;
  ort: string;
  web: string;
  /** Hinweis, solange die Angaben noch nicht final geprüft sind. */
  entwurfHinweis?: string;
};

export type AppTexte = {
  appName: string;
  untertitel: string;
  begruessung: string;
  datenHinweis: string;
  keinErsatzHinweis: string;
  hilfeKnopf: string;
  hilfeKnopfKurz: string;
  baldVerfuegbar: string;
  modulBaldText: string;
  zurStartseite: string;
  seiteNichtGefunden: string;
  impressum: string;
  datenschutz: string;
  datenschutzText: string[];
  hilfeTitel: string;
  hilfeEinleitung: string;
  hilfeNotfall: string;
  hilfeBeratung: string;
  willkommenTitel: string;
  willkommenText: string;
  willkommenFrage: string;
  willkommenHinweis: string;
  auswahlAendern: string;
  teilen: string;
  aufbauTitel: string;
  autoGespeichert: string;
  teilenBald: string;
  ueberDieApp: string;
};

/* ---------- Selbsteinschätzung Anker / Insel / Welle ---------- */

export type StilId = 'anker' | 'insel' | 'welle';

export type Stil = {
  id: StilId;
  name: string;
  /** Kurzbeschreibung in der Sprache des Buchs. */
  beschreibung: string;
  grafik: GrafikId;
};

export type Aussage = { id: string; text: string; stil: StilId };

export type SelbsteinschaetzungInhalt = {
  titel: string;
  einleitung: string[];
  /** Hinweis, dass es keine Diagnose und kein Etikett ist. */
  hinweis: string;
  starten: string;
  wiederholen: string;
  skala: { wert: number; text: string }[];
  aussagen: Aussage[];
  stile: Stil[];
  ergebnisTitel: string;
  ergebnisZeigen: string;
  ergebnisEinleitung: string;
  ergebnisAehnlich: string;
  ergebnisStaerkster: string;
  verlaufTitel: string;
  verlaufLeer: string;
  loeschen: string;
  loeschenBestaetigen: string;
  zurueck: string;
  weiter: string;
  frageVon: string;
};

/* ---------- Meine Gebrauchsanweisung ---------- */

export type SpracheDerLiebeId = 'anerkennung' | 'zweisamkeit' | 'geschenke' | 'hilfsbereitschaft' | 'koerperkontakt';

export type Feldtext = { titel: string; hinweis: string; beispiel?: string };

export type GrundbeduerfnisId = 'sicherheit' | 'orientierung' | 'zuwendung' | 'wertschaetzung' | 'autonomie';

export type GebrauchsanweisungInhalt = {
  titel: string;
  einleitung: string[];
  kernthemenTitel: string;
  kernthemenLeer: string;
  neu: string;
  /** Höchstzahl der Kernthemen, damit es überschaubar bleibt. */
  maxAnzahl: number;
  maxHinweis: string;
  eintragTitel: string;
  /** Felder in der Reihenfolge des Ausfüllens. */
  felder: {
    streit: Feldtext;
    ausloeser: Feldtext;
    kernsatz: Feldtext;
    gefuehle: Feldtext;
    gefuehleEigene: Feldtext;
    beduerfnisse: Feldtext;
    gegengift: Feldtext;
    gegengiftWie: Feldtext;
  };
  gefuehlVorschlaege: string[];
  grundbeduerfnisse: { id: GrundbeduerfnisId; name: string; beschreibung: string }[];
  kurz: { ausloeser: string; gefuehle: string; gegengift: string };
  sprachenTitel: string;
  sprachenEinleitung: string;
  sprachen: { id: SpracheDerLiebeId; name: string; beschreibung: string }[];
  sprachenNotiz: Feldtext;
  teilenHinweis: string;
  speichern: string;
  abbrechen: string;
  loeschen: string;
  loeschenBestaetigen: string;
};

/* ---------- Eigene Listen (z. B. Beschützer) ---------- */

/** Kennung einer Liste; bestimmt Route und Speicher-Schlüssel. */
export type ListeId = 'beschuetzer' | 'konflikte' | 'rituale' | 'versoehnung';

export type ListenFeld = Feldtext & {
  id: string;
  /** Überschrift, die vor diesem Feld einen neuen Abschnitt beginnt. */
  abschnitt?: string;
};

/**
 * Bauplan einer Liste mit gleich aufgebauten Einträgen.
 * Neue Listen brauchen nur einen neuen Inhalt, keine neuen Bildschirme.
 */
export type ListenInhalt = {
  id: ListeId;
  titel: string;
  grafik: GrafikId;
  einleitung: string[];
  /** Das erste Feld ist der Name des Eintrags und erscheint in der Übersicht. */
  felder: ListenFeld[];
  vorschlaegeTitel: string;
  vorschlaege: { name: string; beschreibung: string }[];
  leer: string;
  neu: string;
  eintragTitel: string;
  hinweis?: string;
  /** Schaubilder über der Liste (z. B. Kreislauf und Ebenen bei der Konfliktanalyse). */
  schaubilder?: Schaubilder;
  /** Neue Einträge oben statt unten (z. B. Konfliktanalysen). */
  neuesteZuerst?: boolean;
  /** Im Formular zeigen, was der andere zu Gegengift und Sprachen der Liebe geteilt hat. */
  zeigeVomAnderen?: { titel: string; leer: string };
  /** Eintrag als große Karte zeigen (Text des Knopfs), z. B. Versöhnung. */
  karte?: string;
  /** Einträge als Kalendertermin (.ics) exportierbar (Rituale). */
  kalender?: KalenderInhalt;
};

export type Schaubilder = {
  kreislauf: {
    titel: string;
    erklaerung: string;
    a: string;
    b: string;
    trigger: string;
    kernthema: string;
    reaktion: string;
    etc: string;
  };
  ebenen: {
    titel: string;
    erklaerung: string;
    stufen: string[];
    oben: string;
    unten: string;
  };
};

/* ---------- Ressourcen ---------- */

export type RessourcenBereich = Feldtext & { id: string };

export type RessourcenGruppe = {
  id: string;
  titel: string;
  einleitung: string;
  /** Für welche Zielgruppen die Gruppe erscheint. */
  zielgruppen: ZielgruppeId[];
  bereiche: RessourcenBereich[];
};

export type RessourcenInhalt = {
  titel: string;
  einleitung: string[];
  gruppen: RessourcenGruppe[];
  ansehen: string;
  bearbeiten: string;
  ansehenLeer: string;
  ansehenEinleitung: string;
};

/* ---------- Datensicherung ---------- */

export type SicherungInhalt = {
  titel: string;
  einleitung: string[];
  speichernTitel: string;
  speichernText: string;
  speichernKnopf: string;
  einspielenTitel: string;
  einspielenText: string;
  einspielenKnopf: string;
  einspielenErfolg: string;
  einspielenFehler: string;
  nichtVerfuegbar: string;
  loeschenTitel: string;
  loeschenText: string;
  loeschenKnopf: string;
  loeschenBestaetigen: string;
  geloescht: string;
  dateiname: string;
};

/* ---------- Über die App ---------- */

export type UeberInhalt = {
  titel: string;
  absaetze: string[];
  buchTitel: string;
  buchText: string;
  unterstuetzenTitel: string;
  unterstuetzenText: string;
  /** Spendenlink (z. B. PayPal oder Ko-fi). Leer = Abschnitt ausblenden. */
  unterstuetzenLink: string;
  unterstuetzenKnopf: string;
  quellenTitel: string;
  /** Quellenangaben für fremde Inhalte (z. B. Audios), mit Lizenz. */
  quellen: { titel: string; text: string; link?: string }[];
  version: string;
};

/* ---------- Gegengift-Karte ---------- */

export type GegengiftKarteInhalt = {
  titel: string;
  einleitung: string;
  leer: string;
  zurGebrauchsanweisung: string;
  themaLabel: string;
  hilftLabel: string;
  wieLabel: string;
  zurueck: string;
  tabIch: string;
  tabAnderer: string;
  leerAnderer: string;
  themaLabelAnderer: string;
  hilftLabelAnderer: string;
  antippen: string;
};

/* ---------- Pause und Atem (Notfall) ---------- */

export type AtemRhythmus = { id: string; name: string; ein: number; aus: number };

export type NotfallInhalt = {
  titel: string;
  einleitung: string;
  leitsatz: string;
  wahlIch: string;
  wahlIchText: string;
  wahlAndere: string;
  wahlAndereText: string;
  dauerTitel: string;
  dauerAndereTitel: string;
  dauerHinweis: string;
  minuten: number[];
  minutenEinheit: string;
  ankuendigenTitel: string;
  /** {min} wird durch die Minuten ersetzt. */
  ankuendigenSatz: string;
  starten: string;
  pauseIchTitel: string;
  pauseAndereTitel: string;
  pauseAndereText: string;
  einatmen: string;
  ausatmen: string;
  rhythmusTitel: string;
  rhythmen: AtemRhythmus[];
  atemQuelle: string;
  meineRessourcen: string;
  beenden: string;
  endeIchFrage: string;
  endeJa: string;
  endeJaText: string;
  endeNein: string;
  endeNeinText: string;
  endeAndereFrage: string;
  endeAndereText: string;
  verlaengern: string;
  fertig: string;
  planTitel: string;
  planEinleitung: string;
  plan: { selbst: Feldtext; ko: Feldtext; ablenkung: Feldtext };
  koHinweis: string;
};

/* ---------- Reparatur ---------- */

export type ReparaturInhalt = {
  titel: string;
  einleitung: string;
  frage: string;
  /** {prozent} wird ersetzt. */
  satz: string;
  brauche: Feldtext;
  braucheLabel: string;
  zeigen: string;
  bearbeiten: string;
  weniger: string;
  mehr: string;
};

/* ---------- Meditationen ---------- */

export type Meditation = {
  id: string;
  titel: string;
  beschreibung: string;
  /** Dauer zur Anzeige, z. B. "10 Min." */
  dauer: string;
  /** Mitgelieferte Audiodatei, z. B. require('../../../assets/audio/ankommen.mp3'). null = folgt. */
  datei: number | null;
  /** Quellenangabe mit Lizenz bei fremden Aufnahmen. */
  quelle?: string;
  /** Für wen besonders hilfreich. Leer = für alle. */
  fuer: FuerStil[];
};

export type MeditationenInhalt = {
  titel: string;
  einleitung: string;
  folgt: string;
  abspielen: string;
  pause: string;
  zurueck15: string;
  quelleLabel: string;
  liste: Meditation[];
};

/* ---------- Teilen ---------- */

export type TeilenInhalt = {
  titel: string;
  einleitung: string;
  auswahlTitel: string;
  teile: { id: 'kernthemen' | 'beschuetzer' | 'ressourcen' | 'konflikt' | 'rituale'; name: string; beschreibung: string }[];
  name: Feldtext;
  erzeugen: string;
  alsNachricht: string;
  nachrichtHinweis: string;
  nachrichtKopiert: string;
  nachrichtVon: string;
  nachrichtLink: string;
  qrHinweis: string;
  zuGross: string;
  linkKopieren: string;
  linkKopiert: string;
  linkHinweis: string;
  nichtVerfuegbar: string;
  empfangenTitel: string;
  empfangenText: string;
  empfangenFehler: string;
  empfangenSpeichern: string;
  empfangenGespeichert: string;
  vomAnderenTitel: string;
  vomAnderenLeer: string;
  vomAnderenVon: string;
  vomAnderenStand: string;
  vomAnderenLoeschen: string;
  vomAnderenLoeschenBestaetigen: string;
  abschnitt: { kernthemen: string; sprachen: string; beschuetzer: string; ressourcen: string; konflikt: string; rituale: string };
  kurz: { ausloeser: string; gefuehle: string; beduerfnis: string; gegengift: string; wie: string };
};

/* ---------- Übungen ---------- */

/** Für wen eine Übung oder Meditation besonders hilfreich ist. Leer = für alle. */
export type FuerStil = 'insel' | 'welle';

export type UebungBereich = 'verbindung' | 'verstehen' | 'sprechen' | 'regulieren' | 'naehe';

export type Uebung = {
  id: string;
  bereich: UebungBereich;
  titel: string;
  untertitel: string;
  ansatz: string;
  fuerText: string;
  zeit: string;
  fuer: FuerStil[];
  worum: string[];
  schritte: string[];
  gutZuWissen: string;
  austausch: string[];
};

export type UebungenInhalt = {
  titel: string;
  einleitung: string;
  bereiche: Record<UebungBereich, string>;
  filter: { alle: string; insel: string; welle: string; beide: string };
  stilName: Record<FuerStil, string>;
  /** {stil} wird ersetzt. */
  hinweisSelbsteinschaetzung: string;
  labels: { ansatz: string; zeit: string; worum: string; schritte: string; gutZuWissen: string; austausch: string };
  liste: Uebung[];
};

/* ---------- PIN-Sperre ---------- */

export type PinInhalt = {
  titel: string;
  einleitung: string[];
  festlegen: string;
  aendern: string;
  entfernen: string;
  entfernt: string;
  gesetzt: string;
  neuePin: string;
  wiederholen: string;
  ungleich: string;
  zuKurz: string;
  speichern: string;
  sperreTitel: string;
  sperreText: string;
  eingabe: string;
  entsperren: string;
  falsch: string;
  vergessen: string;
  vergessenText: string;
  vergessenBestaetigen: string;
  hilfe: string;
};

/* ---------- Heute für dich ---------- */

export type HeuteInhalt = {
  titel: string;
  vonAnderem: string;
  ausRitual: string;
  leer: string;
  /** Kleine Ideen je Sprache der Liebe (Name wie in der Gebrauchsanweisung). */
  ideen: Record<string, string[]>;
};

export type KalenderInhalt = { knopf: string; hinweis: string; dateiname: string };

/* ---------- Sprechen und Zuhören ---------- */

export type GespraechInhalt = {
  titel: string;
  einleitung: string;
  regelnTitel: string;
  regelnSprechen: string[];
  regelnZuhoeren: string[];
  zeitTitel: string;
  zeiten: number[];
  minuten: string;
  starten: string;
  person: { a: string; b: string };
  sprichtJetzt: string;
  hoertZu: string;
  satzanfaengeTitel: string;
  satzanfaenge: string[];
  checkTitel: string;
  check: string;
  spiegelnTitel: string;
  spiegeln: string[];
  zeitUm: string;
  weiterSpiegeln: string;
  wechseln: string;
  beenden: string;
  ende: string;
};

/* ---------- Toleranzfenster ---------- */

export type ToleranzBereich = 'fenster' | 'rand' | 'ueber' | 'unter';

export type ToleranzfensterInhalt = {
  titel: string;
  einleitung: string;
  reglerFrage: string;
  /** Beschriftung der Skala an den Werten min, 0 und max. */
  skala: { min: string; null: string; max: string };
  /**
   * Skala von `min` bis `max` (negativ = Untererregung, Erstarren).
   * Bis `unten` ist man unter dem Fenster, ab `rand` wird es eng, ab `ausserhalb` ist man darüber.
   */
  grenzen: { min: number; max: number; unten: number; rand: number; ausserhalb: number };
  zonen: { ueber: string; fenster: string; unter: string };
  bereiche: Record<
    ToleranzBereich,
    {
      titel: string;
      text: string;
      links: { text: string; pfad: string }[];
      nachricht: string;
    }
  >;
  beschuetzerTitel: string;
  beschuetzerHinweis: string;
  beschuetzerSatz: string;
  gefuehlTitel: string;
  gefuehlHinweis: string;
  /** Nur eigentliche Gefühle, keine zuschreibenden (ver-, über-, ent-). */
  eigentlicheGefuehle: string[];
  gefuehlSatz: string;
  vorschau: string;
  senden: string;
  kopiert: string;
  anderenTitel: string;
  gegengiftLink: string;
};

/* ---------- Einführung ---------- */

export type EinfuehrungSchritt = { titel: string; absaetze: string[]; punkte?: string[] };

export type EinfuehrungInhalt = {
  titel: string;
  bereicheTitel: string;
  bereicheText: string;
  schritte: EinfuehrungSchritt[];
  weiter: string;
  zurueck: string;
  ueberspringen: string;
  los: string;
  linkText: string;
};

/* ---------- Pausen-Vereinbarung, Atmen zu zweit, Anerkennung ---------- */

export type PausenVereinbarungInhalt = {
  titel: string;
  einleitung: string[];
  felder: (Feldtext & { id: string })[];
  imKonfliktTitel: string;
  bearbeiten: string;
};

export type AtmenZuZweitInhalt = {
  titel: string;
  einleitung: string;
  schritte: string[];
  starten: string;
  einatmen: string;
  ausatmen: string;
  fertig: string;
  nochmal: string;
};

export type AktivitaetArt = 'ritual' | 'gespraech' | 'atmen' | 'versoehnung' | 'konflikt';

export type AnerkennungInhalt = {
  titel: string;
  leer: string;
  zeilen: Record<AktivitaetArt, string>;
  schluss: string;
  ritualGemacht: string;
  ritualGezaehlt: string;
};

/* ---------- Satzbaukasten und Mentalisieren ---------- */

export type SatzbaukastenInhalt = {
  titel: string;
  einleitung: string;
  situation: Feldtext;
  gefuehlTitel: string;
  beduerfnisTitel: string;
  bitte: Feldtext;
  vorschau: string;
  satz: {
    situation: string;
    gefuehl: string;
    /** Wenn „Was ist passiert?“ leer bleibt. */
    gefuehlOhneSituation: string;
    beduerfnis: string;
    bitte: string;
  };
  gross: string;
  zurueck: string;
};

/** Tab „Infos“: Hilfe, Einstellungen, Rechtliches. */
export type InfosInhalt = {
  tabTitel: string;
  titel: string;
  gruppen: {
    titel: string;
    eintraege: { id: string; titel: string; kurz: string; pfad: string }[];
  }[];
};

/** Seite „Professionelle Hilfe“: Stellen, die bei der Suche nach Beratung helfen. */
export type ProfiHilfeInhalt = {
  titel: string;
  einleitung: string;
  gruppen: {
    titel: string;
    eintraege: {
      name: string;
      beschreibung: string;
      link?: string;
      linkText?: string;
      telefon?: string;
      telefonAnzeige?: string;
    }[];
  }[];
  hinweis: string;
};

/** Info-Fenster beim ersten Öffnen einer Seite: Erklärung, Buchbezug, nötiger Vorschritt. */
export type SeitenInfo = {
  /** Kurze Erklärung. Bei Übungen ohne Text wird der Untertitel der Übung genommen. */
  text?: string;
  /** Bezug zum Buch, z. B. „Kapitel 5, Wunde Punkte“. */
  buch: string;
  /** Was vorher hilfreich oder nötig ist, mit Link dorthin. */
  vorher?: { text: string; pfad: string };
};

export type InfoFensterInhalt = {
  buchLabel: string;
  vorherLabel: string;
  los: string;
  infoKnopf: string;
  /** Schlüssel = Pfad der Seite, z. B. "/gegengift" oder "/uebungen/u9". */
  seiten: Record<string, SeitenInfo>;
};
