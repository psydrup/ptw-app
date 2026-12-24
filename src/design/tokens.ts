/**
 * DESIGN-EBENE: Farben, Abstände, Schrift.
 *
 * Alle visuellen Werte der App stehen nur hier. Komponenten in `src/ui`
 * lesen ausschließlich diese Werte. Eine grafische Überarbeitung ändert
 * deshalb nur diese Datei (und ggf. Bilder unter `assets/`).
 *
 * Ruhige, warme Grundfarben mit sanften Farbtönen je Thema.
 *
 * Dunkelmodus: Die App folgt beim Start der Einstellung des Geräts (bzw. des
 * Browsers). Die Farben werden einmal beim Laden gewählt; ein Wechsel wirkt
 * nach dem nächsten Öffnen der App.
 */
import { Appearance } from 'react-native';

export const dunkel = Appearance.getColorScheme() === 'dark';

const hell = {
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
};

const nacht: typeof hell = {
  hintergrund: '#0F1818',
  flaeche: '#1A2626',
  flaecheGedaempft: '#223030',
  rand: '#334343',
  text: '#E8E6E0',
  textLeise: '#A3B0AD',
  akzent: '#7CC1B8',
  akzentText: '#0F1818',
  akzentSanft: '#25403D',
  hilfe: '#F08A80',
  hilfeSanft: '#3D2422',
  platzhalter: '#6E7C79',
  trenner: '#2A3838',
  schleier: 'rgba(0, 0, 0, 0.6)',
};

export const farben = dunkel ? nacht : hell;

const toeneHell = {
  erde: { flaeche: '#DCE7E4', symbol: '#164E4E' },
  salbei: { flaeche: '#E2EBE3', symbol: '#4F7559' },
  sand: { flaeche: '#F3E9D6', symbol: '#94713F' },
  rose: { flaeche: '#F4E1DE', symbol: '#9E5249' },
  himmel: { flaeche: '#E1E9F0', symbol: '#4D6C87' },
  lavendel: { flaeche: '#E9E4F1', symbol: '#6A5A8C' },
};

const toeneNacht: typeof toeneHell = {
  erde: { flaeche: '#213634', symbol: '#7CC1B8' },
  salbei: { flaeche: '#243328', symbol: '#9CC2A5' },
  sand: { flaeche: '#3A3122', symbol: '#D9B67F' },
  rose: { flaeche: '#3D2826', symbol: '#E5A096' },
  himmel: { flaeche: '#22303D', symbol: '#9DBBD6' },
  lavendel: { flaeche: '#2E2A3B', symbol: '#BBAAD9' },
};

/** Sanfte Farbtöne für Symbole und Flächen je Thema (Fläche + Symbolfarbe). */
export const toene = dunkel ? toeneNacht : toeneHell;

export type Ton = keyof typeof toene;

/** Weicher Schatten für Karten (Web und Handy). */
export const schatten = {
  karte: {
    shadowColor: '#103030',
    shadowOpacity: dunkel ? 0 : 0.07,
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
const schriftFamilieTitel = 'Montserrat_700Bold';

export const schrift = {
  titel: { fontFamily: schriftFamilieTitel, fontSize: 32, lineHeight: 38, fontWeight: '700', letterSpacing: -0.8 },
  untertitel: { fontFamily: schriftFamilieTitel, fontSize: 21, lineHeight: 28, fontWeight: '600' },
  text: { fontFamily: schriftFamilie, fontSize: 17, lineHeight: 26, fontWeight: '400' },
  textFett: { fontFamily: schriftFamilieFett, fontSize: 17, lineHeight: 26, fontWeight: '600' },
  klein: { fontFamily: schriftFamilie, fontSize: 14, lineHeight: 20, fontWeight: '400' },
  etikett: { fontFamily: schriftFamilieFett, fontSize: 13, lineHeight: 18, fontWeight: '600', letterSpacing: 0.2 },
} as const;

/** Große Zahl neben einem Regler. */
export const grosseZahl = { ...schrift.titel, fontSize: 44, lineHeight: 50 } as const;

export type SchriftArt = keyof typeof schrift;

/** Maximale Inhaltsbreite auf großen Bildschirmen (Web, Tablet). */
export const maxInhaltsbreite = 720;

/** Farben des Toleranzfensters: Übererregung, Fenster, Untererregung und der Punkt. */
/** Farben des Frühwarnzeichenplans (Ampel). */
export const stufenFarben = dunkel
  ? { gruen: '#243328', gelb: '#3A3122', rot: '#3D2826' }
  : { gruen: '#E2EBE3', gelb: '#F3E9D6', rot: '#F4E1DE' };

export const zonenFarben = dunkel
  ? { hoch: '#3D2826', mittel: '#3A3122', niedrig: '#243328', ab: '#22303D', rand: '#7CC1B8', punkt: '#7CC1B8' }
  : { hoch: '#F4E1DE', mittel: '#F3E9D6', niedrig: '#E2EBE3', ab: '#E1E9F0', rand: '#164E4E', punkt: '#164E4E' };
