/**
 * DESIGN-EBENE: Symbole für Insel und Welle (MaterialCommunityIcons).
 */
import type { FuerStil } from '@/content';

import { toene, type Ton } from './tokens';

export const stilSymbol: Record<FuerStil, { symbol: string; ton: Ton }> = {
  insel: { symbol: 'palm-tree', ton: 'sand' },
  welle: { symbol: 'waves', ton: 'himmel' },
};

export const stilTon = (s: FuerStil) => toene[stilSymbol[s].ton];
