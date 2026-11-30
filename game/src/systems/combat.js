// Core combat step: move timers, hit resolution, hitstop, KO, round flow.
import { HITSTOP, FLOOR_Y, GRAVITY } from '../core/constants.js';
import { freeze } from '../core/clock.js';
import { activeHitbox, hurtbox, overlaps } from '../entities/hitbox.js';
import { endMove, hurt, gainHeat, movePhase } from '../entities/fighter.js';
import { burst } from '../entities/particle.js';
import { sfxHit, sfxBlock, sfxParry, sfxKo } from '../core/audio.js';
export function stepFighterPhysics(f) {
  if (f.airborne) {
    f.vy += GRAVITY; f.y += f.vy; f.x += f.vx;
    if (f.y >= FLOOR_Y) { f.y = FLOOR_Y; f.airborne = false; f.vy = 0; if (f.pose === 'jump') f.pose = 'idle'; }
  }
  if (f.flash > 0) f.flash -= 1;
  if (f.hitstun > 0) f.hitstun -= 1;
  if (f.blockstun > 0) f.blockstun -= 1;
  if (f.justGuardT > 0) f.justGuardT -= 1;
  if (f.guardBreakT > 0) { f.guardBreakT -= 1; if (f.guardBreakT === 0) f.guard = 100; }
  if (f.move) {
    f.moveT += 1;
    if (movePhase(f) === 'done') endMove(f);
  }
  if (f.poseT < 999) f.poseT += 1;
  f.walkPhase += 0.08;
}
export function tryHit(att, def, match, clock, audio) {
  const hb = activeHitbox(att);
  if (!hb || att.moveHitDone) return false;
  const body = hurtbox(def);
  if (!overlaps(hb, body)) return false;
  att.moveHitDone = true;
  const move = att.move;
  const counter = def.move && def.moveT < def.move.s;
  const justGuard = def.blocking && def.justGuardT > 0;
  let dmg = move.dmg;
  if (counter) dmg = Math.round(dmg * 1.2);
  if (att.combo > 0) dmg = Math.round(dmg * Math.max(0.45, 1 - att.combo * 0.08));
  const blocked = def.blocking && !counter && def.pose !== 'down';
  if (justGuard) {
    def.heat = Math.min(300, def.heat + 30);
    match.callout = { text: 'JUST GUARD! +4f', side: 'center', t: 50 };
    sfxParry(audio);
    burst(match.particles, def.x, def.y - 260, 777, 14);
    return true;
  }
  if (blocked) {
    hurt(def, dmg, { blocked: true, guardDmg: 16 + move.dmg / 12, blockstun: 10 + move.s });
    def.readNote = 'BLOCKED · ' + move.name;
    sfxBlock(audio);
  } else {
    hurt(def, dmg, { hitstun: 14 + move.dmg / 10 });
    att.combo += 1; att.comboDmg += dmg;
    match.combo = { who: att.side, hits: att.combo, dmg: att.comboDmg, t: 70 };
    if (counter) match.callout = { text: 'COUNTER! +' + dmg, side: 'left', t: 55 };
    gainHeat(att, 18 + move.dmg / 8); gainHeat(def, 8);
    burst(match.particles, (att.x + def.x) / 2, def.y - 260, 1000 + att.combo * 31, 16);
    match.smear = { x: (att.x + def.x) / 2, y: def.y - 260, t: 12, dir: att.facing };
    freeze(clock, HITSTOP);
    sfxHit(audio);
  }
  if (def.hp <= 0) {
    match.ko = true; match.winner = att.side;
    sfxKo(audio);
    burst(match.particles, def.x, def.y - 200, 4242, 18);
  }
  return true;
}
export function resetMoveHit(att) { att.moveHitDone = false; }
