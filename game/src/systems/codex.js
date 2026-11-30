// Move Codex: every fighter's six moves with frame data, searchable by fighter.
import { FIGHTERS } from '../data/fighters.js';
import { movesFor } from '../data/moves.js';
export function codexRows(fighterId) {
  return movesFor(fighterId).map((m) => ({
    name: m.name, kind: m.kind, s: m.s, a: m.a, r: m.r, block: m.block, reach: m.reach, dmg: m.dmg,
  }));
}
export function codexFighterNames() { return FIGHTERS.map((f) => f.name); }
export function codexTip(kind) {
  const tips = {
    jab: 'Fast check; safe on block, short reach.',
    heavy: 'Big damage; very punishable on block.',
    special: 'Signature tool; long reach, gap-closer.',
    antiAir: 'Beats jump-ins clean; weak grounded.',
    rush: 'Throw / bind; unblockable up close.',
    super: 'Costs 100 Heat; huge damage, long recovery.',
  };
  return tips[kind] || '';
}
