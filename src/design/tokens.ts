/**
 * DESIGN-EBENE: Farben, Abstände, Schrift.
 *
 * Alle visuellen Werte der App stehen nur hier. Komponenten in `src/ui`
 * lesen ausschließlich diese Werte. Eine grafische Überarbeitung ändert
 * deshalb nur diese Datei (und ggf. Bilder unter `assets/`).
 *
 * Ruhige, warme Grundfarben mit sanften Farbtönen je Thema.
 */
export const farben = {
  hintergrund: '#EFEDE8',
  flaeche: '#FFFFFF',
  flaecheGedaempft: '#E3E1DA',
  rand: '#D5D3CB',
  text: '#1C2B2B',
  textLeise: '#53615F',
  akzent: '#164E4E',
  akzentText: '#FFFFFF',
  akzentSanft: '#D4E2DF',
  hilfe: '#9B2C2C',
  hilfeSanft: '#F6E1DF',
  platzhalter: '#A2ACA9',
  trenner: '#E2E0D9',
  /** Abgedunkelter Hintergrund hinter Info-Fenstern. */
  schleier: 'rgba(16, 40, 40, 0.45)',
} as const;

/** Sanfte Farbtöne für Symbole und Flächen je Thema (Fläche + Symbolfarbe). */
export const toene = {
  erde: { flaeche: '#DCE7E4', symbol: '#164E4E' },
  salbei: { flaeche: '#E2EBE3', symbol: '#4F7559' },
  sand: { flaeche: '#F3E9D6', symbol: '#94713F' },
  rose: { flaeche: '#F4E1DE', symbol: '#9E5249' },
  himmel: { flaeche: '#E1E9F0', symbol: '#4D6C87' },
  lavendel: { flaeche: '#E9E4F1', symbol: '#6A5A8C' },
} as const;

export type Ton = keyof typeof toene;

/** Weicher Schatten für Karten (Web und Handy). */
export const schatten = {
  karte: {
    shadowColor: '#103030',
    shadowOpacity: 0.07,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
} as const;

export const abstand = {
  xs: 4,
  s: 8,
  m: 16,
  l: 24,
  xl: 32,
  xxl: 48,
} as const;

export const radius = {
  s: 8,
  m: 16,
  l: 24,
  rund: 999,
} as const;

/** Montserrat, geladen in `src/app/_layout.tsx` (je Schriftstärke eine eigene Familie). */
const schriftFamilie = 'Montserrat_400Regular';
const schriftFamilieFett = 'Montserrat_600SemiBold';
const schriftFamilieTitel = 'Montserrat_600SemiBold';

export const schrift = {
  titel: { fontFamily: schriftFamilieTitel, fontSize: 30, lineHeight: 37, fontWeight: '600', letterSpacing: -0.3 },
  untertitel: { fontFamily: schriftFamilieTitel, fontSize: 21, lineHeight: 28, fontWeight: '600' },
  text: { fontFamily: schriftFamilie, fontSize: 17, lineHeight: 26, fontWeight: '400' },
  textFett: { fontFamily: schriftFamilieFett, fontSize: 17, lineHeight: 26, fontWeight: '600' },
  klein: { fontFamily: schriftFamilie, fontSize: 14, lineHeight: 20, fontWeight: '400' },
  etikett: { fontFamily: schriftFamilieFett, fontSize: 13, lineHeight: 18, fontWeight: '600', letterSpacing: 0.2 },
} as const;

export type SchriftArt = keyof typeof schrift;

/** Maximale Inhaltsbreite auf großen Bildschirmen (Web, Tablet). */
export const maxInhaltsbreite = 720;

/** Farben des Toleranzfensters: Übererregung, Fenster, Untererregung und der Punkt. */
export const zonenFarben = { hoch: '#F4E1DE', mittel: '#F3E9D6', niedrig: '#E2EBE3', ab: '#E1E9F0', rand: '#164E4E', punkt: '#164E4E' } as const;
