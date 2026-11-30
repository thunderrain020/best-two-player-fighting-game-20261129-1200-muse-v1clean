// Fixed-step frame clock: combat runs at 60fps, hitstop freezes both fighters.
import { FPS } from './constants.js';
export function makeClock() {
  return { frame: 0, time: 0, hitstop: 0, acc: 0, last: 0 };
}
export function clockTick(clock, nowMs) {
  if (!clock.last) clock.last = nowMs;
  let dt = (nowMs - clock.last) / 1000;
  clock.last = nowMs;
  if (dt > 0.25) dt = 0.25;
  clock.acc += dt;
  let steps = 0;
  const step = 1 / FPS;
  while (clock.acc >= step && steps < 5) {
    clock.acc -= step; steps += 1;
    if (clock.hitstop > 0) { clock.hitstop -= 1; continue; }
    clock.frame += 1; clock.time += step;
  }
  return steps;
}
export function freeze(clock, frames) { clock.hitstop = Math.max(clock.hitstop, frames); }
