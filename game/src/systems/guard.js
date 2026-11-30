// Guard: blocking, Just Guard timing, Guard-Break shield gauge.
export const JUST_GUARD_WINDOW = 6;
export function updateGuard(f, wantBlock) {
  f.blocking = wantBlock && !f.move && f.hitstun <= 0 && f.blockstun <= 0 && f.pose !== 'down';
  if (f.blocking && f.pose !== 'guard') { f.pose = 'guard'; f.poseT = 0; }
  if (!f.blocking && f.pose === 'guard') { f.pose = 'idle'; f.poseT = 0; }
}
export function pressGuard(f) { f.justGuardT = JUST_GUARD_WINDOW; }
export function guardBroken(f) { return f.guardBreakT > 0; }
export function guardBarFrac(f) { return Math.max(0, f.guard / 100); }
export function guardLabel(f) {
  if (f.guardBreakT > 0) return 'GUARD BREAK!';
  if (f.guard < 30) return 'GUARD LOW';
  return 'GUARD';
}
