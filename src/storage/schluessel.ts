/** Beginn aller Einträge im Gerätespeicher. */
export const PRAEFIX = 'fd:';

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
  koerperkarte: 'koerperkarte',
  infoGesehen: 'info-gesehen',
  skillBewertungen: 'skill-bewertungen',
  verlauf: 'verlauf',
} as const;
