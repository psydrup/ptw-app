import type { ListeId, ListenInhalt } from '../types';

import { beschuetzer } from './beschuetzer';
import { konflikte } from './konflikte';
import { rituale } from './rituale';
import { versoehnung } from './versoehnung';

/** Alle eigenen Listen. Eine neue Liste wird hier eingetragen. */
export const listen: Record<ListeId, ListenInhalt> = { beschuetzer, konflikte, rituale, versoehnung };
