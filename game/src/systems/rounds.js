// Best-of-3 rounds: wins, round pips, match end, reset for the next round.
import { ROUNDS_TO_WIN } from '../core/constants.js';
export function makeMatch() {
  return { round: 1, wins: [0, 0], over: false, winner: -1, phase: 'fight', phaseT: 0, ko: false };
}
export function awardRound(match, side) {
  match.wins[side] += 1;
  match.phase = 'roundEnd'; match.phaseT = 0;
  if (match.wins[side] >= ROUNDS_TO_WIN) { match.over = true; match.winner = side; match.phase = 'matchEnd'; }
}
export function nextRound(match) {
  match.round += 1; match.phase = 'fight'; match.phaseT = 0; match.ko = false;
}
export function roundLabel(match) { return `ROUND ${match.round}`; }
export function scoreLabel(match) { return `${match.wins[0]} - ${match.wins[1]}`; }
