/**
 * DESIGN-EBENE: Symbole der Leiste unten (Ionicons aus @expo/vector-icons).
 * Für die grafische Überarbeitung nur hier austauschen.
 */
import type { ModusId } from '@/content';

/** Symbol für „Teilen“ oben rechts (Teilen per QR-Code). */
export const teilenSymbol = 'qr-code-outline';

export const modusSymbol: Record<ModusId, { aktiv: string; inaktiv: string }> = {
  vorbereiten: { aktiv: 'book', inaktiv: 'book-outline' },
  alltag: { aktiv: 'sunny', inaktiv: 'sunny-outline' },
  konflikt: { aktiv: 'flash', inaktiv: 'flash-outline' },
  versoehnung: { aktiv: 'heart', inaktiv: 'heart-outline' },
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
