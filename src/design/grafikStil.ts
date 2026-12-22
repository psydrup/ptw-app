/**
 * DESIGN-EBENE: Solange keine Bilddatei hinterlegt ist, zeigt jede Grafik
 * ein Symbol (Ionicons) auf einer sanften Farbfläche. Hier wird festgelegt,
 * welches Symbol und welcher Farbton zu welcher Grafik gehört.
 */
import type { GrafikId } from '@/content';

import type { Ton } from './tokens';

export const grafikStil: Record<GrafikId, { symbol: string; ton: Ton }> = {
  'start-titel': { symbol: 'heart-circle-outline', ton: 'erde' },
  'modul-buch': { symbol: 'book-outline', ton: 'sand' },
  'modul-dreieck': { symbol: 'triangle-outline', ton: 'sand' },
  'modul-trigger': { symbol: 'flash-outline', ton: 'rose' },
  'modul-gebrauchsanweisung': { symbol: 'key-outline', ton: 'sand' },
  'modul-notfall': { symbol: 'medkit-outline', ton: 'rose' },
  'modul-uebungen': { symbol: 'people-outline', ton: 'himmel' },
  'modul-analyse': { symbol: 'sync-outline', ton: 'lavendel' },
  'modul-rituale': { symbol: 'calendar-outline', ton: 'salbei' },
  'modul-gespraech': { symbol: 'chatbubbles-outline', ton: 'sand' },
  'modul-toleranzfenster': { symbol: 'pulse-outline', ton: 'rose' },
  'modul-satzbaukasten': { symbol: 'chatbox-ellipses-outline', ton: 'sand' },
  'modul-versoehnung': { symbol: 'hand-left-outline', ton: 'lavendel' },
  'modul-pause': { symbol: 'hand-right-outline', ton: 'himmel' },
  'modul-atmen': { symbol: 'leaf-outline', ton: 'salbei' },
  'modul-audios': { symbol: 'headset-outline', ton: 'lavendel' },
  'modul-suche': { symbol: 'compass-outline', ton: 'himmel' },
  'modul-selbsteinschaetzung': { symbol: 'compass-outline', ton: 'himmel' },
  'modul-beschuetzer': { symbol: 'shield-half-outline', ton: 'lavendel' },
  'modul-ressourcen': { symbol: 'sparkles-outline', ton: 'salbei' },
  'modul-gegengift': { symbol: 'key-outline', ton: 'erde' },
  'modul-reparatur': { symbol: 'git-merge-outline', ton: 'rose' },
  'modul-vom-anderen': { symbol: 'chatbubbles-outline', ton: 'rose' },
  'modul-koerper': { symbol: 'body-outline', ton: 'salbei' },
  'modul-dankbarkeit': { symbol: 'sunny-outline', ton: 'sand' },
  'modul-stift': { symbol: 'create-outline', ton: 'sand' },
  'modul-flagge': { symbol: 'flag-outline', ton: 'rose' },
  'modul-erinnerung': { symbol: 'notifications-outline', ton: 'himmel' },
  'modul-herz': { symbol: 'heart-outline', ton: 'rose' },
  'modul-koffer': { symbol: 'briefcase-outline', ton: 'salbei' },
  'modul-skills': { symbol: 'construct-outline', ton: 'sand' },
  'modul-sprechblasen': { symbol: 'chatbubbles-outline', ton: 'sand' },
  'modul-woche': { symbol: 'calendar-outline', ton: 'himmel' },
  'modul-self': { symbol: 'sunny-outline', ton: 'sand' },
  'modul-symptome': { symbol: 'journal-outline', ton: 'himmel' },
  'modul-pendeln': { symbol: 'swap-horizontal-outline', ton: 'salbei' },
  'modul-emdr': { symbol: 'eye-outline', ton: 'himmel' },
  'stil-anker': { symbol: 'boat-outline', ton: 'himmel' },
  'stil-insel': { symbol: 'sunny-outline', ton: 'sand' },
  'stil-welle': { symbol: 'water-outline', ton: 'salbei' },
  hilfe: { symbol: 'call-outline', ton: 'rose' },
};
