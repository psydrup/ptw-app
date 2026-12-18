/**
 * DESIGN-EBENE: Symbole der Leiste unten (Ionicons aus @expo/vector-icons).
 * Für die grafische Überarbeitung nur hier austauschen.
 */
import type { ModusId } from '@/content';

/** Symbol für „Teilen“ oben rechts (Teilen per QR-Code). */
export const modusSymbol: Record<ModusId, { aktiv: string; inaktiv: string }> = {
  selbstexploration: { aktiv: 'compass', inaktiv: 'compass-outline' },
  regulation: { aktiv: 'water', inaktiv: 'water-outline' },
  therapiefokus: { aktiv: 'flag', inaktiv: 'flag-outline' },
};

/** Tab „Infos“ unten und die Symbole seiner Zeilen. */
export const infosTabSymbol = { aktiv: 'information-circle', inaktiv: 'information-circle-outline' };
export const infosSymbol: Record<string, string> = {
  hilfe: 'medkit-outline',
  profi: 'people-outline',
  einfuehrung: 'play-circle-outline',
  sicherung: 'save-outline',
  pin: 'lock-closed-outline',
  auswahl: 'swap-horizontal-outline',
  ueber: 'book-outline',
  impressum: 'document-text-outline',
  datenschutz: 'shield-checkmark-outline',
};

/** Tab „Therapie“ unten: das Blatt-Logo der Praxis (einfarbig, wird eingefärbt). */
export const therapieTabLogo = require('../../assets/images/tab-logo.png');
