// Axis-aligned hitboxes: hurtbox (body), active hitbox (attack), pushbox (spacing).
import { torsoHalfWidth } from '../render/limbs.js';
export function hurtbox(f) {
  // Hurtbox hugs the widened torso: full torso width per build.
  const w = torsoHalfWidth(f.def) * 2;
  const h = f.pose === 'down' ? 90 : f.crouching ? 300 : 400;
  const top = f.pose === 'down' ? f.y - 90 : f.y - h;
  return { x: f.x - w / 2, y: top, w, h, kind: 'hurt' };
}
export function activeHitbox(f) {
  if (!f.move) return null;
  const ph = f.moveT < f.move.s ? 'startup' : f.moveT < f.move.s + f.move.a ? 'active' : 'recovery';
  if (ph !== 'active') return null;
  const reach = f.move.reach * 100;
  const w = 60 + reach * 0.55;
  const x0 = f.facing === 1 ? f.x + 20 : f.x - 20 - w;
  const y0 = f.moveKind === 'antiAir' ? f.y - 380 : f.y - 300;
  return { x: x0, y: y0, w, h: 120, kind: 'active', move: f.move };
}
export function pushbox(f) {
  return { x: f.x - 42, y: f.y - 400, w: 84, h: 400, kind: 'push' };
}
export function overlaps(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}
export function reachArc(f) {
  return { x: f.x, y: f.y, r: (f.move ? f.move.reach : 1.2) * 100 };
}
