// Anvil & Silk: Lantern Ring — main entry. Loop, screen routing, staged shots.
// Screenshots: ?shot=cover|guard|draft|ko renders one frozen staged frame.
import { boot } from './boot.js';
import { makeClock, clockTick } from './core/clock.js';
import { makeAppState, goTo, SCREEN_TITLE, SCREEN_SELECT, SCREEN_DUEL, SCREEN_TRAINING, SCREEN_CODEX, SCREEN_KO, SCREEN_LEDGER } from './core/state.js';
import { endFrameInput } from './core/input.js';
import { makeCodexState, codexInput } from './ui/codex-screen.js';
import { titleInput } from './ui/title.js';
import { selectInput } from './ui/select-screen.js';
import { pauseInput } from './ui/pause.js';
import { ledgerInput } from './ui/ledger-screen.js';
import { newMatchState, stepMatch } from './match.js';
import { drawScreen } from './draw.js';
import { stageShot } from './shots.js';
import { makeRng } from './core/rng.js';
import { stageByIndex } from './data/stages.js';
import { drawStage } from './render/stage.js';
import { drawSelect } from './render/select.js';
import { clear } from './render/canvas.js';

const { ctx, input, audio } = boot();
const app = makeAppState();
const clock = makeClock();
const codex = makeCodexState();
const query = new URLSearchParams(window.location.search);
const shotName = query.get('shot');
const seed = Number(query.get('seed') || 1);
const rng = makeRng(seed * 7919 + 13);
const G = { ctx, app, input, audio, clock, codex, rng, embers: [], match: newMatchState(app, seed) };

function frame(now) {
  clockTick(clock, now);
  const t = clock.frame;
  if (app.screen === SCREEN_TITLE) titleInput(app, input);
  else if (app.screen === SCREEN_SELECT) {
    const r = selectInput(app, input, audio);
    if (r === 'duel' || r === 'training') {
      G.match = newMatchState(app, seed);
      if (r === 'training') goTo(app, SCREEN_TRAINING);
    }
  } else if (app.screen === SCREEN_DUEL || app.screen === SCREEN_TRAINING) {
    const p = pauseInput(app, input);
    if (p !== 'paused' && !app.paused) stepMatch(G);
    if (input.pressed.has('KeyC')) goTo(app, SCREEN_CODEX);
  } else if (app.screen === SCREEN_CODEX) codexInput(app, input, codex);
  else if (app.screen === SCREEN_KO) {
    if (input.pressed.has('Enter')) goTo(app, SCREEN_LEDGER);
    if (input.pressed.has('Escape')) goTo(app, SCREEN_SELECT);
  } else if (app.screen === SCREEN_LEDGER) ledgerInput(app, input);
  drawScreen(G, t);
  endFrameInput(input);
  requestAnimationFrame(frame);
}

if (shotName) {
  // Frozen staged frame: draw once, no loop, fully deterministic.
  const staged = stageShot(shotName);
  G.match = staged.match;
  if (staged.app) {
    app.p1Pick = staged.app.p1Pick; app.p2Pick = staged.app.p2Pick; app.stagePick = staged.app.stagePick;
  }
  app.screen = staged.screen;
  const t = 40;
  if (staged.screen === 'select') {
    clear(ctx);
    drawStage(ctx, stageByIndex(2), t, true);
    drawSelect(ctx, app, t, G.match.draft);
  } else {
    drawScreen(G, t);
  }
  document.title = `shot:${shotName}`;
} else {
  requestAnimationFrame(frame);
}
export { app, G };
