// Six unique named moves per fighter: startup / active / recovery / on-block / reach.
// Reach in metres; 1m = 100px at the ring scale. Damage in HP points (1000 HP total).
export const MOVE_KINDS = ['jab', 'heavy', 'special', 'antiAir', 'rush', 'super'];
export const MOVES = {
  sora: [
    { kind: 'jab', name: 'SPARK TAP', s: 6, a: 2, r: 8, block: -3, reach: 0.7, dmg: 42 },
    { kind: 'heavy', name: 'WRENCH CLEAVE', s: 10, a: 3, r: 16, block: -14, reach: 1.2, dmg: 96 },
    { kind: 'special', name: 'RIVET RUSH', s: 13, a: 4, r: 19, block: -8, reach: 1.5, dmg: 110 },
    { kind: 'antiAir', name: 'CHIMNEY LIFT', s: 8, a: 4, r: 15, block: -9, reach: 0.9, dmg: 88 },
    { kind: 'rush', name: 'ANVIL GRAB', s: 9, a: 2, r: 20, block: 0, reach: 0.6, dmg: 120 },
    { kind: 'super', name: 'LANTERN FORGE', s: 14, a: 6, r: 24, block: -18, reach: 1.8, dmg: 240 },
  ],
  kaelen: [
    { kind: 'jab', name: 'GALE NICK', s: 5, a: 2, r: 7, block: -2, reach: 0.7, dmg: 38 },
    { kind: 'heavy', name: 'TWIN CLAW REND', s: 11, a: 3, r: 15, block: -12, reach: 1.1, dmg: 92 },
    { kind: 'special', name: 'CYCLONE STEP', s: 12, a: 5, r: 17, block: -6, reach: 1.6, dmg: 104 },
    { kind: 'antiAir', name: 'SKY HOOK', s: 7, a: 3, r: 14, block: -8, reach: 1.0, dmg: 84 },
    { kind: 'rush', name: 'WIND BIND', s: 10, a: 2, r: 18, block: 0, reach: 0.6, dmg: 112 },
    { kind: 'super', name: 'STORM REQUIEM', s: 12, a: 8, r: 22, block: -16, reach: 1.7, dmg: 230 },
  ],
  bram: [
    { kind: 'jab', name: 'KILN JAB', s: 7, a: 2, r: 9, block: -3, reach: 0.7, dmg: 46 },
    { kind: 'heavy', name: 'ANVIL SLAM', s: 13, a: 3, r: 20, block: -16, reach: 1.1, dmg: 110 },
    { kind: 'special', name: 'BUCKLER CHARGE', s: 15, a: 4, r: 18, block: -4, reach: 1.5, dmg: 118 },
    { kind: 'antiAir', name: 'EMBER UPPERCUT', s: 9, a: 4, r: 16, block: -10, reach: 0.9, dmg: 94 },
    { kind: 'rush', name: 'FURNACE THROW', s: 8, a: 2, r: 22, block: 0, reach: 0.6, dmg: 140 },
    { kind: 'super', name: 'MOLTEN QUAKE', s: 16, a: 6, r: 26, block: -20, reach: 1.4, dmg: 260 },
  ],
  yanmei: [
    { kind: 'jab', name: 'JADE FLICK', s: 6, a: 2, r: 8, block: -3, reach: 0.8, dmg: 40 },
    { kind: 'heavy', name: 'CENSER SWING', s: 11, a: 3, r: 16, block: -11, reach: 1.3, dmg: 94 },
    { kind: 'special', name: 'PORCELAIN MIST', s: 14, a: 6, r: 18, block: -5, reach: 1.6, dmg: 100 },
    { kind: 'antiAir', name: 'LOTUS RISE', s: 8, a: 4, r: 15, block: -9, reach: 1.0, dmg: 86 },
    { kind: 'rush', name: 'SILK BIND', s: 10, a: 2, r: 19, block: 0, reach: 0.6, dmg: 114 },
    { kind: 'super', name: 'ALCHEMIST DAWN', s: 15, a: 6, r: 24, block: -17, reach: 1.8, dmg: 235 },
  ],
  vespera: [
    { kind: 'jab', name: 'CHIME TAP', s: 7, a: 2, r: 9, block: -3, reach: 0.9, dmg: 40 },
    { kind: 'heavy', name: 'BELL SWEEP', s: 12, a: 3, r: 17, block: -13, reach: 1.6, dmg: 96 },
    { kind: 'special', name: 'TOLLING WAVE', s: 16, a: 5, r: 20, block: -6, reach: 1.8, dmg: 108 },
    { kind: 'antiAir', name: 'SPIRE GUARD', s: 9, a: 4, r: 15, block: -10, reach: 1.1, dmg: 88 },
    { kind: 'rush', name: 'SHAWL SNATCH', s: 11, a: 2, r: 19, block: 0, reach: 0.6, dmg: 116 },
    { kind: 'super', name: 'MIDNIGHT PEAL', s: 15, a: 8, r: 24, block: -18, reach: 1.8, dmg: 245 },
  ],
  taro: [
    { kind: 'jab', name: 'EMBER POKE', s: 5, a: 2, r: 7, block: -2, reach: 0.7, dmg: 38 },
    { kind: 'heavy', name: 'LANTERN CRACK', s: 10, a: 3, r: 15, block: -12, reach: 1.2, dmg: 92 },
    { kind: 'special', name: 'ROOFTOP FLIP', s: 13, a: 4, r: 17, block: -7, reach: 1.5, dmg: 106 },
    { kind: 'antiAir', name: 'HAT TRICK', s: 7, a: 3, r: 14, block: -8, reach: 1.0, dmg: 84 },
    { kind: 'rush', name: 'TRICKSTER TOSS', s: 9, a: 2, r: 20, block: 0, reach: 0.6, dmg: 118 },
    { kind: 'super', name: 'FESTIVAL BLAZE', s: 13, a: 6, r: 22, block: -15, reach: 1.7, dmg: 232 },
  ],
};
export function movesFor(id) { return MOVES[id] || MOVES.sora; }
export function moveByKind(id, kind) { return movesFor(id).find((m) => m.kind === kind) || movesFor(id)[0]; }
export function reachPx(move) { return Math.round(move.reach * 100); }
