// Select-screen input: P1/P2 pick fighters, choose arena, start duel/training.
import { FIGHTERS } from '../data/fighters.js';
import { pressed } from '../core/input.js';
import { goTo, SCREEN_DUEL, SCREEN_TRAINING, SCREEN_CODEX } from '../core/state.js';
import { sfxSelect } from '../core/audio.js';
export function selectInput(app, input, audio) {
  if (pressed(input, 'ArrowLeft')) { app.p2Pick = (app.p2Pick + 5) % 6; sfxSelect(audio); }
  if (pressed(input, 'ArrowRight')) { app.p2Pick = (app.p2Pick + 1) % 6; sfxSelect(audio); }
  if (pressed(input, 'KeyA')) { app.p1Pick = (app.p1Pick + 5) % 6; sfxSelect(audio); }
  if (pressed(input, 'KeyD')) { app.p1Pick = (app.p1Pick + 1) % 6; sfxSelect(audio); }
  if (pressed(input, 'KeyW')) { app.stagePick = (app.stagePick + 5) % 6; sfxSelect(audio); }
  if (pressed(input, 'KeyS')) { app.stagePick = (app.stagePick + 1) % 6; sfxSelect(audio); }
  if (pressed(input, 'ArrowUp')) { app.stagePick = (app.stagePick + 5) % 6; sfxSelect(audio); }
  if (pressed(input, 'ArrowDown')) { app.stagePick = (app.stagePick + 1) % 6; sfxSelect(audio); }
  if (pressed(input, 'Enter')) { goTo(app, SCREEN_DUEL); sfxSelect(audio); return 'duel'; }
  if (pressed(input, 'KeyT')) { goTo(app, SCREEN_TRAINING); sfxSelect(audio); return 'training'; }
  if (pressed(input, 'KeyC')) { goTo(app, SCREEN_CODEX); sfxSelect(audio); return 'codex'; }
  void FIGHTERS;
  return null;
}
