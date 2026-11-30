// Fighter runtime state: position, HP, guard, heat, move phase, pose.
import { FLOOR_Y } from '../core/constants.js';
import { fighterById } from '../data/fighters.js';
import { moveByKind } from '../data/moves.js';
export const POSE_IDLE = 'idle';
export const POSE_WALK = 'walk';
export const POSE_ATTACK = 'attack';
export const POSE_GUARD = 'guard';
export const POSE_HIT = 'hit';
export const POSE_DOWN = 'down';
export const POSE_WIN = 'win';
export const POSE_JUMP = 'jump';
export function makeFighter(defId, side, x) {
  const def = fighterById(defId);
  return {
    def, side, x, y: FLOOR_Y, vx: 0, vy: 0, facing: side === 0 ? 1 : -1,
    hp: 1000, maxHp: 1000, guard: 100, heat: 0, heatTier: 0, reads: 0,
    pose: POSE_IDLE, poseT: 0, move: null, moveT: 0, moveKind: null,
    blocking: false, crouching: false, airborne: false,
    hitstun: 0, blockstun: 0, flash: 0, combo: 0, comboDmg: 0,
    justGuardT: 0, throwTechT: 0, guardBreakT: 0, wins: 0,
    walkPhase: 0, idlePhase: Math.random() * 6.28, feats: [],
    lastMoveName: '', lastFrames: '', readNote: '',
  };
}
export function startMove(f, kind) {
  const move = moveByKind(f.def.id, kind);
  if (kind === 'super' && f.heat < 100) return false;
  f.move = move; f.moveKind = kind; f.moveT = 0; f.moveHitDone = false;
  f.pose = POSE_ATTACK; f.poseT = 0;
  f.lastMoveName = move.name;
  f.lastFrames = `${move.s}F / ${move.a}F / ${move.r}F · ${move.block >= 0 ? '+' : ''}${move.block} ON BLOCK · ${move.reach.toFixed(1)}m`;
  if (kind === 'super') { f.heat = 0; f.heatTier = 0; }
  return true;
}
export function movePhase(f) {
  if (!f.move) return 'none';
  if (f.moveT < f.move.s) return 'startup';
  if (f.moveT < f.move.s + f.move.a) return 'active';
  if (f.moveT < f.move.s + f.move.a + f.move.r) return 'recovery';
  return 'done';
}
export function endMove(f) { f.move = null; f.moveKind = null; f.moveT = 0; if (f.pose === POSE_ATTACK) { f.pose = POSE_IDLE; f.poseT = 0; } }
export function hurt(f, dmg, opts) {
  const o = opts || {};
  if (o.blocked) {
    f.hp -= Math.max(1, Math.round(dmg * 0.12));
    f.guard -= o.guardDmg || 18;
    f.blockstun = o.blockstun || 12;
    if (f.guard <= 0) { f.guard = 0; f.guardBreakT = 45; f.pose = POSE_HIT; f.poseT = 0; }
    return;
  }
  f.hp = Math.max(0, f.hp - dmg);
  f.hitstun = o.hitstun || 16;
  f.pose = POSE_HIT; f.poseT = 0; f.flash = 10;
  if (f.hp <= 0) { f.pose = POSE_DOWN; f.poseT = 0; }
}
export function gainHeat(f, n) {
  f.heat = Math.min(300, f.heat + n);
  f.heatTier = f.heat >= 300 ? 3 : f.heat >= 200 ? 2 : f.heat >= 100 ? 1 : 0;
}
export function heatTierName(f) { return ['—', 'EMBER', 'BLAZE', 'INFERNO'][f.heatTier]; }
