import type { ListeId, ListenInhalt } from '../types';

import { anteile } from './anteile';

/** Alle eigenen Listen. Eine neue Liste wird hier eingetragen. */
export const listen: Record<ListeId, ListenInhalt> = { anteile };
