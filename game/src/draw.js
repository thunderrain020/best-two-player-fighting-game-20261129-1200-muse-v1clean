// All screen drawing: duel (stage, fighters, FX, HUD, panels), title, select,
// codex, KO + ledger. G is the shared context {ctx, app, match, codex, embers, rng}.
import { SCREEN_TITLE, SCREEN_SELECT, SCREEN_DUEL, SCREEN_TRAINING, SCREEN_CODEX, SCREEN_KO, SCREEN_LEDGER } from './core/state.js';
import { clear } from './render/canvas.js';
import { drawStage } from './render/stage.js';
import { drawFighter, poseFor } from './render/fighter-draw.js';
import { drawStarburst, drawParticles } from './render/fx.js';
import { drawHud, drawRoundBanner } from './render/hud.js';
import { drawCallouts, drawFramePill, drawTimeline } from './render/callouts.js';
import { drawSelect } from './render/select.js';
import { drawKoScreen, makeLedger } from './render/ledger.js';
import { drawTrainingPanel, drawCodex, drawPause, drawTitle } from './render/panels.js';
import { trainingPanelLines } from './systems/training.js';
import { hurtbox, activeHitbox } from './entities/hitbox.js';
import { emberDrift } from './entities/particle.js';
import { stageByIndex } from './data/stages.js';
function drawHitboxes(G) {
  const { ctx, match } = G;
  const [a, b] = match.fighters;
  for (const f of [a, b]) {
    const hb = hurtbox(f);
    ctx.strokeStyle = 'rgba(90,220,255,0.9)'; ctx.lineWidth = 2;
    ctx.strokeRect(hb.x, hb.y, hb.w, hb.h);
    const ab = activeHitbox(f);
    if (ab) { ctx.fillStyle = 'rgba(255,60,40,0.35)'; ctx.fillRect(ab.x, ab.y, ab.w, ab.h); }
  }
  const reach = (a.move ? a.move.reach : 1.5) * 100;
  ctx.save();
  ctx.strokeStyle = '#FFE9A8'; ctx.lineWidth = 2; ctx.setLineDash([8, 6]);
  // Arc centred at chest height so it stays inside the playfield.
  ctx.beginPath(); ctx.arc(a.x, a.y - 200, reach, -Math.PI / 3, Math.PI / 3); ctx.stroke();
  ctx.restore();
  // Label clear of both fighters: out past the arc's edge, in the gap.
  ctx.font = '800 16px "Trebuchet MS", sans-serif'; ctx.textAlign = 'center';
  ctx.fillStyle = '#FFE9A8';
  ctx.fillText(`REACH ${(a.move ? a.move.reach : 1.5).toFixed(1)}m`, a.x + reach + 18, a.y - 180);
}
function drawDuel(G, t) {
  const { ctx, app, match, embers, rng } = G;
  const [a, b] = match.fighters;
  drawStage(ctx, match.stage, t, false);
  // Combat-band scrim: dark gradient behind the fighters so they pop off
  // the stage. Duel + training frames only (drawDuel is never used for KO /
  // select / title / codex). Stage sky, mist, glow and outlines untouched.
  const sc = ctx.createLinearGradient(300, 0, 980, 0);
  sc.addColorStop(0, 'rgba(16,12,20,0)'); sc.addColorStop(120 / 680, 'rgba(16,12,20,0.50)');
  sc.addColorStop(560 / 680, 'rgba(16,12,20,0.50)'); sc.addColorStop(1, 'rgba(16,12,20,0)');
  ctx.fillStyle = sc; ctx.fillRect(300, 160, 680, 485);
  emberDrift(embers, rng, 1280, 200, 620, 14);
  drawParticles(ctx, embers);
  // Starburst BEFORE the fighters: behind the attacker's weapon, so it never
  // hides the wrench or washes the defender pale. Numerals = combo damage.
  drawStarburst(ctx, match.smear, match.combo ? String(match.combo.dmg) : null);
  drawFighter(ctx, a, poseFor(a, t), t, 1);
  drawFighter(ctx, b, poseFor(b, t), t, 1);
  drawParticles(ctx, match.particles);
  drawHud(ctx, match.rounds, match.stage, match.timer, a, b);
  drawCallouts(ctx, match);
  if (match.rounds.phase === 'roundEnd') {
    drawRoundBanner(ctx, `ROUND ${match.rounds.round} — P${match.rounds.winner + 1} TAKES IT`, 'NEXT ROUND INCOMING');
  }
  if (app.screen === SCREEN_TRAINING) {
    if (match.training.showHitboxes) drawHitboxes(G);
    drawTrainingPanel(ctx, trainingPanelLines(match.training, b));
    drawTimeline(ctx, b.move ? b : a, 660);
  } else {
    drawFramePill(ctx, a.move ? a : b.move ? b : a);
    drawTimeline(ctx, a.move ? a : b.move ? b : a);
  }
  if (app.paused) drawPause(ctx);
}
export function drawScreen(G, t) {
  const { ctx, app, match, codex } = G;
  clear(ctx);
  if (app.screen === SCREEN_TITLE) {
    drawStage(ctx, stageByIndex(0), t, false);
    drawTitle(ctx, t);
  } else if (app.screen === SCREEN_SELECT) {
    drawStage(ctx, stageByIndex(2), t, true);
    drawSelect(ctx, app, t, match.draft);
  } else if (app.screen === SCREEN_DUEL || app.screen === SCREEN_TRAINING) {
    drawDuel(G, t);
  } else if (app.screen === SCREEN_CODEX) {
    drawStage(ctx, stageByIndex(0), t, true);
    drawCodex(ctx, codex.fighter);
  } else if (app.screen === SCREEN_KO || app.screen === SCREEN_LEDGER) {
    const [a, b] = match.fighters;
    drawStage(ctx, match.stage, t, false);
    drawFighter(ctx, a, poseFor(a, t), t, 1);
    drawFighter(ctx, b, poseFor(b, t), t, 1);
    drawKoScreen(ctx, match.rounds, match.ledger || makeLedger());
  }
}
