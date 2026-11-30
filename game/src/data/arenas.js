// Arena pills shown on the select screen; each maps to one of the six stages.
import { STAGES } from './stages.js';
export const ARENAS = STAGES.map((s, i) => ({ id: s.id, name: s.name.toUpperCase(), stage: i }));
export function arenaByIndex(i) { return ARENAS[i % ARENAS.length]; }
export function arenaNames() { return ARENAS.map((a) => a.name); }
