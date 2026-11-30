// CPU AI: approaches, attacks in range, blocks, jumps in, supers when hot.
import { makeRng } from '../core/rng.js';
import { startMove } from '../entities/fighter.js';
export function makeAi(seed) { return { rng: makeRng(seed || 1234), think: 0, plan: 'idle', aggression: 0.6 }; }
export function aiStep(ai, me, foe, input) {
  ai.think -= 1;
  if (ai.think > 0) return ai.plan;
  ai.think = 8 + Math.floor(ai.rng() * 14);
  const d = Math.abs(foe.x - me.x);
  const r = ai.rng();
  if (me.hp < 250 && r < 0.3) { ai.plan = 'retreat'; return ai.plan; }
  if (me.heat >= 100 && d < 220 && r < 0.5) { startMove(me, 'super'); ai.plan = 'super'; return ai.plan; }
  if (d > 260) { ai.plan = r < 0.6 ? 'approach' : r < 0.8 ? 'jumpIn' : 'special'; }
  else if (d > 150) { ai.plan = r < 0.45 ? 'approach' : r < 0.7 ? 'heavy' : 'special'; }
  else { ai.plan = r < 0.35 ? 'jab' : r < 0.55 ? 'heavy' : r < 0.7 ? 'throw' : r < 0.85 ? 'block' : 'antiAir'; }
  return ai.plan;
}
export function aiAct(ai, me, foe) {
  const dir = foe.x > me.x ? 1 : -1;
  me.facing = dir;
  if (ai.plan === 'approach') { me.x += dir * me.def.speed; me.pose = 'walk'; }
  else if (ai.plan === 'retreat') { me.x -= dir * me.def.speed; me.pose = 'walk'; }
  else if (ai.plan === 'jumpIn') {
    if (!me.airborne) { me.airborne = true; me.vy = -12; me.vx = dir * 4; me.pose = 'jump'; }
  } else if (ai.plan === 'block') { me.blocking = true; me.pose = 'guard'; }
  else if (['jab', 'heavy', 'special', 'antiAir'].includes(ai.plan)) {
    if (!me.move) startMove(me, ai.plan === 'jab' ? 'jab' : ai.plan);
  } else if (ai.plan === 'throw') {
    if (!me.move && Math.abs(foe.x - me.x) < 90) startMove(me, 'rush');
  }
}
