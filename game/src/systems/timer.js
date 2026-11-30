// Round timer: 99s countdown, time-over decides by HP.
import { ROUND_TIME } from '../core/constants.js';
export function makeTimer() { return { t: ROUND_TIME, frames: 0, over: false }; }
export function timerTick(timer) {
  timer.frames += 1;
  if (timer.frames >= 60) { timer.frames = 0; timer.t -= 1; }
  if (timer.t <= 0) { timer.t = 0; timer.over = true; }
}
export function resetTimer(timer) { timer.t = ROUND_TIME; timer.frames = 0; timer.over = false; }
export function timeWinner(a, b) {
  if (a.hp === b.hp) return -1;
  return a.hp > b.hp ? a.side : b.side;
}
