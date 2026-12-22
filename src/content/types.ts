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
  | 'modul-trigger'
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
  | 'modul-koerper'
  | 'modul-dankbarkeit'
  | 'modul-stift'
  | 'modul-flagge'
  | 'modul-erinnerung'
  | 'modul-herz'
  | 'modul-koffer'
  | 'modul-skills'
  | 'modul-sprechblasen'
  | 'modul-woche'
  | 'modul-self'
  | 'modul-symptome'
  | 'modul-pendeln'
  | 'modul-emdr'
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
  /** Optionale Gliederung der Module in Abschnitte (z. B. Regulation). */
  abschnitte?: { id: string; titel: string; text: string }[];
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
  /** Abschnitt innerhalb des Bereichs (siehe Modus.abschnitte). */
  abschnitt?: string;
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
  telefon: string;
  /** Leer lassen, bis die Adresse feststeht. */
  email: string;
  /** Weitere Pflichtangaben als Abschnitte (Kammer, KV, Berufsrecht …). */
  abschnitte: { titel: string; text: string }[];
  /** Hinweis, solange die Angaben noch nicht final geprüft sind. */
  entwurfHinweis?: string;
};

export type AppTexte = {
  appName: string;
  gruss: { morgen: string; tag: string; abend: string };
  mitnahmeKarte: string;
  datenHinweis: string;
  keinErsatzHinweis: string;
  hilfeKnopf: string;
  hilfeKnopfKurz: string;
  notfallkofferKnopf: string;
  aufnahmenTitel: string;
  aufnahmenEinleitung: string;
  baldVerfuegbar: string;
  modulBaldText: string;
  zurStartseite: string;
  seiteNichtGefunden: string;
  eintragLoeschen: string;
  impressum: string;
  datenschutz: string;
  datenschutzText: { titel: string; absaetze: string[] }[];
  hilfeTitel: string;
  hilfeEinleitung: string;
  hilfeNotfall: string;
  hilfeBeratung: string;
  willkommenTitel: string;
  willkommenText: string;
  autoGespeichert: string;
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
export type ListeId = 'anteile' | 'kreislauf';

export type ListenFeld = Feldtext & {
  id: string;
  /** Überschrift, die vor diesem Feld einen neuen Abschnitt beginnt. */
  abschnitt?: string;
  /** Statt Text ein Regler mit ganzen Zahlen, z. B. -10 bis 10. */
  regler?: { min: number; max: number; start: number; links: string; mitte?: string; rechts: string };
  /** Statt Text eine Auswahl aus festen Möglichkeiten (gespeichert wird die id). */
  auswahl?: { id: string; name: string; beschreibung?: string }[];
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
  /** Landkarte über der Liste: Einträge als Kreise um „Ich“, gruppiert nach einem Auswahl-Feld, Abstand nach einem Regler-Feld. */
  landkarte?: { titel: string; erklaerung: string; ich: string; artFeld: string; naeheFeld: string; offen: string };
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

/** Liste nach Lebensbereichen mit Wert je Eintrag (Trigger 0 bis -10, Ressourcen 0 bis +10). */
export type BereichsListeInhalt = {
  titel: string;
  einleitung: string[];
  bereiche: { id: string; titel: string; beispiel?: string }[];
  /** Skala; die Seite mit dem größeren Betrag ist „stark“ (z. B. min -10 bei Triggern). */
  skala: { min: number; max: number; links: string; rechts: string };
  wertFrage: string;
  textTitel: string;
  neu: string;
  speichern: string;
  abbrechen: string;
  loeschen: string;
  leer: string;
  hinweis?: string;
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
  /** Spendenlink (z. B. PayPal oder Ko-fi). Leer = Abschnitt ausblenden. */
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
  antippen: string;
};

/* ---------- Pause und Atem (Notfall) ---------- */

/* ---------- Reparatur ---------- */

/* ---------- Meditationen ---------- */

export type UebungsBereich = 'wahrnehmen' | 'selbstregulation' | 'koregulation';

export type Meditation = {
  id: string;
  /** Unter welcher Überschrift die Übung erscheint. */
  bereich: UebungsBereich;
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
  /** Namen der Bindungsanteile für die Marken an den Übungen. */
  stilName: { insel: string; welle: string };
  einleitung: string;
  folgt: string;
  abspielen: string;
  pause: string;
  zurueck15: string;
  quelleLabel: string;
  bereiche: Record<UebungsBereich, { titel: string; seitenTitel: string; text: string; leer: string }>;
  liste: Meditation[];
};

/* ---------- Teilen ---------- */

/* ---------- Übungen ---------- */

/** Für wen eine Übung oder Meditation besonders hilfreich ist. Leer = für alle. */
export type FuerStil = 'insel' | 'welle';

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
  biometrie: string;
  biometrieHinweis: string;
  biometrieGrund: string;
  biometrieAbbrechen: string;
  biometrieKnopf: string;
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

/* ---------- Toleranzfenster ---------- */

export type ToleranzBereich = 'hoch' | 'mittel' | 'niedrig' | 'ab';

/* ---------- Skills ---------- */

/** nb = Notbremse, sr = Selbstregulation, v = Vorbeugen, kr = Koregulation (mit anderen). */
export type SkillArt = 'nb' | 'sr' | 'v' | 'kr';

export type Skill = { id: string; art: SkillArt; name: string; bereiche: ToleranzBereich[]; anleitung: string };

export type SkillListeInhalt = {
  titel: string;
  einleitung: string;
  arten: Record<SkillArt, { titel: string; text: string }>;
  bereichNamen: Record<ToleranzBereich, string>;
  hatGeholfen: string;
  hatNichtGeholfen: string;
  zuruecksetzen: string;
  hilfreichMarke: string;
  nichtHilfreichMarke: string;
  mehrZeigen: string;
  wenigerZeigen: string;
  alleSkills: string;
  liste: Skill[];
};

export type ToleranzfensterInhalt = {
  titel: string;
  fensterTitel: string;
  aufnahmenTitel: string;
  einleitung: string;
  reglerFrage: string;
  /** Beschriftung der Skala an den Werten min, 0 und max. */
  skala: { min: string; null: string; max: string };
  /** Skala von `min` bis `max`. Bis `ab` abgeschaltet, bis `niedrig` niedrige, bis `mittel` mittlere Spannung, darüber Hochspannung. */
  grenzen: { min: number; max: number; ab: number; niedrig: number; mittel: number };
  zonen: Record<ToleranzBereich, string>;
  bereiche: Record<
    ToleranzBereich,
    {
      titel: string;
      text: string;
      links: { text: string; pfad: string }[];
      /** Reihenfolge der Skill-Arten bei den Vorschlägen, z. B. erst Notbremse, dann Selbstregulation. */
      reihenfolge: SkillArt[];
    }
  >;
  ressourcenTitel: string;
  hilfreichTitel: string;
  hilfreichLeer: string;
  vorschlaegeTitel: Record<SkillArt, string>;
  anteilTitel: string;
  anteilHinweis: string;
  gefuehlTitel: string;
  gefuehlHinweis: string;
  /** Nur eigentliche Gefühle, keine zuschreibenden (ver-, über-, ent-). */
  eigentlicheGefuehle: string[];
  hinweis: string;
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
    /** Hängt an das Gefühl an. */
    weil: string;
    /** Bedürfnis ohne Gefühl, nach „Was ist passiert?“. */
    beduerfnis: string;
    /** Bedürfnis ohne Gefühl und ohne Situation. */
    beduerfnisOhneSituation: string;
    /** Verbindet Grundbedürfnis und eigenes Bedürfnis. */
    und: string;
    bitte: string;
  };
  eigenesGefuehl: Feldtext;
  eigenesBeduerfnis: Feldtext;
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
  /** Was vorher hilfreich oder nötig ist, mit Link dorthin. */
  vorher?: { text: string; pfad: string };
};

export type InfoFensterInhalt = {
  vorherLabel: string;
  los: string;
  infoKnopf: string;
  /** Schlüssel = Pfad der Seite, z. B. "/gegengift" oder "/uebungen/u9". */
  seiten: Record<string, SeitenInfo>;
};

/* ---------- Notfallkoffer ---------- */

export type NotfallkofferInhalt = {
  titel: string;
  befuellenTitel: string;
  befuellenEinleitung: string[];
  ansichtEinleitung: string;
  leer: string;
  zumBefuellen: string;
  alleHilfe: string;
  fruehwarn: {
    titel: string;
    hinweis: string;
    stufen: Record<'gruen' | 'gelb' | 'rot', { titel: string; beschreibung: string }>;
    felder: Record<'anzeichen' | 'tun' | 'helfen', Feldtext>;
    rotHinweis: string;
  };
  faecher: {
    skills: { titel: string; hinweis: string; leer: string; link: string; eigene: string };
    ressourcen: { titel: string; hinweis: string; leer: string; link: string };
    menschen: { titel: string; hinweis: string; aus: string; name: string; telefon: string; neu: string };
    gegengifte: { titel: string; hinweis: string; leer: string; link: string };
    satz: { titel: string; hinweis: string; beispiel: string };
    nummern: { titel: string; hinweis: string; name: string; telefon: string; neu: string };
  };
  feste: { name: string; telefon: string; info?: string; link?: string }[];
  festeTitel: string;
  aufnahmenTitel: string;
  anrufen: string;
  homepage: string;
  entfernen: string;
};

/* ---------- Koregulation ---------- */

export type KoregulationInhalt = {
  titel: string;
  einleitung: string;
  menschenTitel: string;
  menschenLeer: string;
  neu: string;
  satzbauer: string;
  uebungen: string;
};

/* ---------- Sprachaufnahmen ---------- */

export type AufnahmeInhalt = {
  titel: string;
  hinweis: string;
  aufnehmen: string;
  neuAufnehmen: string;
  stopp: string;
  laeuft: string;
  anhoeren: string;
  anhalten: string;
  schleifeHinweis: string;
  loeschen: string;
  loeschenBestaetigen: string;
  keineErlaubnis: string;
  fehler: string;
  erstNachSpeichern: string;
  /** Pause zwischen den Wiederholungen in Sekunden. */
  pauseSekunden: number;
};

/* ---------- Sprachen der Liebe (Selbsttest) ---------- */

export type SprachenTestInhalt = {
  titel: string;
  einleitung: string[];
  starten: string;
  frageVon: string;
  zurueck: string;
  weiter: string;
  ergebnisZeigen: string;
  skala: { wert: number; text: string }[];
  sprachen: { id: SpracheDerLiebeId; name: string; beschreibung: string }[];
  aussagen: { id: string; sprache: SpracheDerLiebeId; text: string }[];
  ergebnisTitel: string;
  ergebnisHinweis: string;
  auswahlTitel: string;
  auswahlHinweis: string;
  weitereTitel: string;
  weitere: string[];
  eigeneTitel: string;
  eigeneBeispiel: string;
  hinzufuegen: string;
  nochmal: string;
  meineTitel: string;
  leer: string;
  zumTest: string;
};

/* ---------- Ziele ---------- */

export type ZieleInhalt = {
  titel: string;
  einleitung: string;
  /** Ab dieser Prozentzahl wird gefragt, ob ein neues Ziel dran ist. */
  fastErreichtAb: number;
  fastErreicht: string;
  fastErreichtJa: string;
  triggerTitel: string;
  triggerHinweis: string;
  triggerLeer: string;
  triggerLink: string;
  leer: string;
  neu: string;
  maxErreicht: string;
  felder: {
    titel: { titel: string; hinweis: string; beispiel: string };
    woran: { titel: string; hinweis: string; beispiel: string };
    prozent: string;
    zieldatum: { titel: string; hinweis: string; beispiel: string };
    erinnerung: string;
  };
  takte: { id: 'keine' | 'woechentlich' | 'monatlich'; name: string }[];
  erinnerungFolgt: string;
  alsErreicht: string;
  wiederAufnehmen: string;
  erreichtTitel: string;
  bis: string;
  speichern: string;
  abbrechen: string;
  loeschen: string;
  loeschenBestaetigen: string;
};

/* ---------- Sitzungsvorbereitung ---------- */

export type SitzungInhalt = {
  titel: string;
  einleitung: string;
  ansprechen: { titel: string; hinweis: string; beispiel: string };
  mitnahme: { titel: string; hinweis: string; beispiel: string };
  nachher: string;
  nachherText: string;
  leeren: string;
  leerenBestaetigen: string;
};

/* ---------- Körperlandkarte ---------- */

export type KoerperSeite = 'vorne' | 'hinten';

export type KoerperkarteInhalt = {
  titel: string;
  einleitung: string;
  seiten: Record<KoerperSeite, string>;
  bereiche: Record<string, Partial<Record<KoerperSeite, string>> & { alle?: string }>;
  antippen: string;
  empfindung: { titel: string; hinweis: string; vorschlaege: string[]; eigene: string };
  wann: { titel: string; hinweis: string; beispiel: string };
  gefuehl: { titel: string; hinweis: string; beispiel: string };
  beduerfnis: { titel: string; hinweis: string; beispiel: string };
  optional: string;
  speichern: string;
  abbrechen: string;
  loeschen: string;
  eintraegeTitel: string;
  leer: string;
};

/* ---------- Sanfte Erinnerungen ---------- */

type Feld = { titel: string; hinweis: string; beispiel: string };
type Wahl<T extends string = string> = { id: T; name: string };

export type ErinnerungenInhalt = {
  titel: string;
  einleitung: string;
  aktuellTitel: string;
  keineMitnahme: string;
  neu: string;
  bearbeiten: string;
  felder: { text: Feld; veraendert: Feld };
  erinnerungTitel: string;
  takte: Wahl<'keine' | 'taeglich' | 'woechentlich'>[];
  wochentagTitel: string;
  wochentage: Wahl[];
  uhrzeitTitel: string;
  stunde: string;
  minuten: Wahl[];
  nurInApp: string;
  keineErlaubnis: string;
  benachrichtigungTitel: string;
  protokollTitel: string;
  protokollLeer: string;
  veraendertLabel: string;
  speichern: string;
  abbrechen: string;
  loeschen: string;
  loeschenBestaetigen: string;
};

/* ---------- 3-Ebenen-Modell ---------- */

export type DreiEbenenInhalt = {
  titel: string;
  einleitung: string;
  schaubild: Schaubilder['ebenen'];
  ebene1: Feldtext;
  ebene2Titel: string;
  ebene2Hinweis: string;
  eigenesGefuehl: Feldtext;
  ebene3Titel: string;
  ebene3Hinweis: string;
  eigenesBeduerfnis: Feldtext;
  weiter: string;
  weiterHinweis: string;
  neu: string;
};

/* ---------- Dankbarkeitstagebuch ---------- */

export type DankbarkeitInhalt = {
  titel: string;
  einleitung: string;
  neu: string;
  felder: Feldtext[];
  speichern: string;
  abbrechen: string;
  loeschen: string;
  loeschenBestaetigen: string;
  erinnerungTitel: string;
  erinnerungOptionen: { id: 'keine' | 'taeglich'; name: string }[];
  uhrzeitTitel: string;
  stunde: string;
  benachrichtigungTitel: string;
  benachrichtigungText: string;
  listeTitel: string;
  leer: string;
};

/* ---------- Symptomtagebuch ---------- */

export type SymptomtagebuchInhalt = {
  titel: string;
  einleitung: string;
  neu: string;
  symptom: { titel: string; hinweis: string; vorschlaege: string[]; eigenes: Feldtext };
  /** `kurz` mit Platzhalter {wert}. */
  staerke: { titel: string; hinweis: string; kurz: string };
  getan: Feldtext;
  gedacht: Feldtext;
  gefuehltTitel: string;
  gefuehltHinweis: string;
  eigenesGefuehl: Feldtext;
  beduerfnisTitel: string;
  beduerfnisHinweis: string;
  eigenesBeduerfnis: Feldtext;
  speichern: string;
  abbrechen: string;
  loeschen: string;
  loeschenBestaetigen: string;
  listeTitel: string;
  leer: string;
  kurz: { getan: string; gedacht: string; gefuehlt: string; beduerfnis: string };
  export: {
    titel: string;
    text: string;
    hinweis: string;
    knopf: string;
    fehler: string;
    dateiname: string;
    /** Steht in der Datei selbst und erklärt sie. */
    beschreibung: string;
    /** Feldname in der Datei → Erklärung. */
    felder: Record<string, string>;
  };
};

/** „Meine Woche“: welche Bereiche an welchem Tag genutzt wurden (ohne Inhalte). */
export type WocheInhalt = {
  titel: string;
  einleitung: string;
  dieseWoche: string;
  vorherige: string;
  naechste: string;
  wochentage: string[];
  leerTag: string;
  leerWoche: string;
  oeffnen: string;
  /** Speicher-Schlüssel bzw. „uebung“ → Anzeige. */
  arten: Record<string, { titel: string; grafik: GrafikId; pfad: string }>;
};

/** Self-Check: die 8 Cs nach IFS, ohne Speichern. */
export type SelfCheckInhalt = {
  titel: string;
  einleitung: string;
  frage: string;
  qualitaeten: { id: string; name: string; beschreibung: string }[];
  ausklang: string;
};

/** Pendeln (Somatic Experiencing): zwischen Anspannung und angenehmer Stelle wechseln. */
export type PendelnInhalt = {
  titel: string;
  einleitung: string;
  schritt1: string;
  schritt2: string;
  gewaehltAnspannung: string;
  gewaehltAngenehm: string;
  dauerTitel: string;
  dauerHinweis: string;
  sekunden: string;
  starten: string;
  neuWaehlen: string;
  zurAnspannung: string;
  zurAnspannungText: string;
  zumAngenehmen: string;
  zumAngenehmenText: string;
  stopp: string;
  ende: string;
  endeText: string;
  nochmal: string;
};

export type EmdrRichtung = 'waagerecht' | 'senkrecht' | 'diagonal-ab' | 'diagonal-auf';

/** Bilaterale Stimulation (EMDR) mit Punkt und/oder Ton. */
export type EmdrInhalt = {
  titel: string;
  hinweis: string;
  einleitung: string;
  punkt: string;
  ton: string;
  tonHinweis: string;
  tempo: string;
  langsam: string;
  schnell: string;
  richtungTitel: string;
  richtungen: { id: EmdrRichtung; name: string }[];
  starten: string;
  stopp: string;
  ende: string;
  nochmal: string;
};
