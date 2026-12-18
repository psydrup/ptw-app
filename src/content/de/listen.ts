import type { ListeId, ListenInhalt } from '../types';

import { anteile } from './anteile';
import { kreislauf } from './kreislauf';

/** Alle eigenen Listen. Eine neue Liste wird hier eingetragen. */
export const listen: Record<ListeId, ListenInhalt> = { anteile, kreislauf };
