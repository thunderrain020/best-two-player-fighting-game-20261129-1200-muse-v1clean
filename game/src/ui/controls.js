// Combat controls: maps keys to movement, attacks, throws, guard per player.
import { P1_KEYS, P2_KEYS, held, pressed } from '../core/input.js';
import { startMove } from '../entities/fighter.js';
import { pressGuard } from '../systems/guard.js';
import { WALK_SPEED, JUMP_V } from '../core/constants.js';
export function combatInput(input, f, keys, isCpu) {
  if (isCpu || f.pose === 'down' || f.hitstun > 0 || f.blockstun > 0) return;
  const left = held(input, keys.left), right = held(input, keys.right);
  const wantBlock = (f.facing === 1 ? left : right) && !f.move;
  if (pressed(input, keys.left) || pressed(input, keys.right)) {
    if (wantBlock) pressGuard(f);
  }
  if (!f.move && !f.airborne) {
    if (right && f.facing === 1) { f.x += WALK_SPEED; f.pose = 'walk'; }
    else if (left && f.facing === -1) { f.x += WALK_SPEED; f.pose = 'walk'; }
    else if (left || right) { f.x += (right ? 1 : -1) * WALK_SPEED; f.pose = 'walk'; }
    else if (f.pose === 'walk') f.pose = 'idle';
    f.crouching = held(input, keys.down);
    if (pressed(input, keys.up)) { f.airborne = true; f.vy = JUMP_V; f.vx = (right ? 1 : left ? -1 : 0) * 2; f.pose = 'jump'; }
  }
  if (pressed(input, keys.jab)) startMove(f, 'jab');
  else if (pressed(input, keys.heavy)) startMove(f, 'heavy');
  else if (pressed(input, keys.special)) startMove(f, 'special');
  else if (pressed(input, keys.antiAir)) startMove(f, 'antiAir');
  else if (pressed(input, keys.super)) startMove(f, 'super');
  else if (pressed(input, keys.throw)) startMove(f, 'rush');
  return wantBlock;
}
export { P1_KEYS, P2_KEYS };
