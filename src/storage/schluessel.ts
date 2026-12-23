/** Alle Speicher-Schlüssel an einer Stelle, damit nichts doppelt vergeben wird. */
export const SCHLUESSEL = {
  profil: 'profil',
  selbsteinschaetzungen: 'selbsteinschaetzungen',
  gebrauchsanweisung: 'gebrauchsanweisung',
  ressourcen: 'ressourcen-bereiche',
  trigger: 'trigger',
  notfallkoffer: 'notfallkoffer',
  aufnahmen: 'aufnahmen',
  sprachenDerLiebe: 'sprachen-der-liebe',
  ziele: 'ziele',
  sitzung: 'sitzung',
  mitnahmen: 'mitnahmen',
  glocke: 'achtsamkeitsglocke',
  dankbarkeit: 'dankbarkeit',
  // Zählt bewusst nicht für „Meine Woche“ (siehe verlauf.ts): Beobachtungen bleiben aus der Zeitleiste heraus.
  beobachtungen: 'beobachtungen',
  koerperkarte: 'koerperkarte',
  infoGesehen: 'info-gesehen',
  skillBewertungen: 'skill-bewertungen',
  verlauf: 'verlauf',
} as const;
