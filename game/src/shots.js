// Staged screenshot scenes: each one sets up a real match state and freezes it,
// so the captured frame is exactly what the game draws in play. Deterministic.
import { makeFighter, startMove } from './entities/fighter.js';
import { makeMatch } from './systems/rounds.js';
import { makeTimer } from './systems/timer.js';
import { makeDraft } from './systems/draft.js';
import { makeTraining } from './systems/training.js';
import { makeParticles, burst } from './entities/particle.js';
import { makeLedger } from './render/ledger.js';
import { stageByIndex } from './data/stages.js';
import { FIGHTERS } from './data/fighters.js';
export function makeShotMatch() {
  return {
    fighters: [], particles: makeParticles(), projectiles: [],
    smear: null, callout: null, combo: null, ko: false, winner: -1,
    timer: makeTimer(), rounds: makeMatch(), stage: stageByIndex(0),
    draft: makeDraft(7), training: makeTraining(), ledger: makeLedger(),
    ai: null, cpu: false,
  };
}
export function stageShot(name) {
  const m = makeShotMatch();
  if (name === 'cover') {
    m.stage = stageByIndex(0);
    const sora = makeFighter('sora', 0, 470);
    const kaelen = makeFighter('kaelen', 1, 745);
    sora.hp = 820; kaelen.hp = 610;
    sora.heat = 210; sora.heatTier = 2; sora.reads = 2; // BLAZE + SUPER READY
    kaelen.heat = 120; kaelen.heatTier = 1; kaelen.reads = 1; // EMBER
    startMove(sora, 'heavy'); sora.moveT = 10; // active frame of WRENCH CLEAVE
    kaelen.pose = 'hit'; kaelen.poseT = 4; kaelen.flash = 10;
    m.fighters = [sora, kaelen];
    m.timer.t = 47;
    m.callout = { text: 'COUNTER! +180', side: 'left', t: 55 };
    m.combo = { who: 0, hits: 5, dmg: 184, t: 70 };
    m.read = 'READ +1 · COUNTER! SORA CAUGHT KAELEN IN STARTUP — 5-HIT · 184 DMG';
    m.smear = { x: 640, y: 400, t: 12, dir: 1 };
    burst(m.particles, 640, 400, 2024, 28);
    return { match: m, screen: 'duel' };
  }
  if (name === 'guard') {
    m.stage = stageByIndex(1);
    const bram = makeFighter('bram', 0, 440);
    const yanmei = makeFighter('yanmei', 1, 830);
    bram.pose = 'guard'; bram.poseT = 6; bram.hp = 940;
    bram.heat = 310; bram.heatTier = 3; bram.reads = 3; // INFERNO + SUPER READY
    yanmei.hp = 880; yanmei.reads = 1;
    startMove(yanmei, 'heavy'); yanmei.moveT = 12; // active frame of CENSER SWING
    yanmei.lastMoveName = 'CENSER SWING';
    m.fighters = [bram, yanmei];
    m.timer.t = 62;
    m.callout = { text: 'JUST GUARD! +4f', side: 'center', t: 50 };
    m.read = 'READ +1 · WHIFF PUNISHED — CENSER SWING MISSED, BRAM PUNISHED 3f INTO 18f RECOVERY';
    m.training.showHitboxes = true;
    m.training.frameText = 'S12 / A3 / R18';
    m.training.read = 'WHIFF PUNISHED · 3f INTO 18f RECOVERY';
    return { match: m, screen: 'training' };
  }
  if (name === 'draft') {
    m.stage = stageByIndex(2);
    return { match: m, screen: 'select', app: { p1Pick: 4, p2Pick: 5, stagePick: 2 } };
  }
  // ko (default)
  m.stage = stageByIndex(3);
  const sora = makeFighter('sora', 0, 335);
  const kaelen = makeFighter('kaelen', 1, 770);
  sora.pose = 'win'; sora.poseT = 20; sora.hp = 540; sora.reads = 3;
  kaelen.pose = 'down'; kaelen.poseT = 40; kaelen.hp = 0;
  m.fighters = [sora, kaelen];
  m.rounds.wins = [2, 1]; m.rounds.winner = 0; m.rounds.over = true;
  m.timer.t = 12;
  m.ko = true; m.winner = 0;
  return { match: m, screen: 'ko' };
}
export function shotFighterNames() { return FIGHTERS.map((f) => f.id); }
