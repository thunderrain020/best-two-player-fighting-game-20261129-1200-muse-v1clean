// Match flow: create a match, step one duel frame (input, AI, physics, hits,
// round transitions). G is the shared game context {app, input, audio, clock, match}.
import { goTo, SCREEN_TRAINING } from './core/state.js';
import { makeFighter } from './entities/fighter.js';
import { makeMatch, awardRound, nextRound } from './systems/rounds.js';
import { makeTimer, timerTick, resetTimer, timeWinner } from './systems/timer.js';
import { makeParticles } from './entities/particle.js';
import { makeProjectiles, stepProjectiles } from './entities/projectile.js';
import { stepFighterPhysics, tryHit } from './systems/combat.js';
import { updateGuard } from './systems/guard.js';
import { makeAi, aiStep, aiAct } from './systems/ai.js';
import { makeTraining, trainingRead } from './systems/training.js';
import { makeDraft } from './systems/draft.js';
import { makeLedger } from './render/ledger.js';
import { combatInput, P1_KEYS, P2_KEYS } from './ui/controls.js';
import { stageByIndex } from './data/stages.js';
import { FIGHTERS } from './data/fighters.js';
import { stepParticles } from './entities/particle.js';
export function newMatchState(app, seed) {
  const m = {
    fighters: [], particles: makeParticles(), projectiles: makeProjectiles(),
    smear: null, callout: null, combo: null, ko: false, winner: -1,
    timer: makeTimer(), rounds: makeMatch(), stage: stageByIndex(app.stagePick),
    draft: makeDraft(seed), training: makeTraining(), ledger: makeLedger(),
    ai: null, cpu: app.cpu,
  };
  m.fighters = [
    makeFighter(FIGHTERS[app.p1Pick].id, 0, 420),
    makeFighter(FIGHTERS[app.p2Pick].id, 1, 860),
  ];
  if (app.cpu) m.ai = makeAi(2024);
  return m;
}
function faceEachOther(m) {
  const [a, b] = m.fighters;
  if (!a.move && !b.move) { a.facing = a.x < b.x ? 1 : -1; b.facing = b.x < a.x ? 1 : -1; }
}
function separate(m) {
  const [a, b] = m.fighters;
  const d = b.x - a.x;
  if (Math.abs(d) < 110) {
    const push = (110 - Math.abs(d)) / 2;
    const dir = d >= 0 ? 1 : -1;
    a.x -= push * dir; b.x += push * dir;
  }
  for (const f of m.fighters) f.x = Math.max(80, Math.min(1200, f.x));
}
export function stepMatch(G) {
  const { app, input, audio, clock, match } = G;
  const [a, b] = match.fighters;
  if (match.rounds.phase === 'fight') timerTick(match.timer);
  const wantBlockA = combatInput(input, a, P1_KEYS, false);
  let wantBlockB = false;
  if (match.cpu && match.ai) {
    aiStep(match.ai, b, a, input);
    aiAct(match.ai, b, a);
    wantBlockB = b.blocking;
  } else {
    wantBlockB = combatInput(input, b, P2_KEYS, false);
  }
  updateGuard(a, !!wantBlockA);
  updateGuard(b, !!wantBlockB);
  faceEachOther(match);
  stepFighterPhysics(a);
  stepFighterPhysics(b);
  separate(match);
  tryHit(a, b, match, clock, audio);
  tryHit(b, a, match, clock, audio);
  stepParticles(match.particles);
  stepProjectiles(match.projectiles);
  if (match.smear) { match.smear.t -= 1; if (match.smear.t <= 0) match.smear = null; }
  if (match.callout) { match.callout.t -= 1; if (match.callout.t <= 0) match.callout = null; }
  if (match.combo) { match.combo.t -= 1; if (match.combo.t <= 0) match.combo = null; }
  if (match.rounds.phase === 'fight') {
    if (match.ko || match.timer.over) {
      const winner = match.ko ? match.winner : timeWinner(a, b);
      if (winner >= 0) {
        awardRound(match.rounds, winner);
        match.rounds.phaseT = 0;
        if (match.rounds.over) { match.ledger = makeLedger(); goTo(app, 'ko'); }
      }
    }
  } else if (match.rounds.phase === 'roundEnd') {
    match.rounds.phaseT += 1;
    if (match.rounds.phaseT > 100) {
      nextRound(match.rounds);
      resetTimer(match.timer);
      match.fighters = [
        makeFighter(FIGHTERS[app.p1Pick].id, 0, 420),
        makeFighter(FIGHTERS[app.p2Pick].id, 1, 860),
      ];
      match.ko = false;
    }
  }
  if (app.screen === SCREEN_TRAINING) {
    trainingRead(match.training, a, b);
    if (input.pressed.has('KeyH')) match.training.showHitboxes = !match.training.showHitboxes;
  }
}
