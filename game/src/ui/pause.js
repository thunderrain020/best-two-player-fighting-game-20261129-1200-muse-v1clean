// Pause handling: Esc/P freezes the duel; resume, codex, or quit to select.
import { pressed } from '../core/input.js';
import { togglePause, goTo, SCREEN_SELECT, SCREEN_CODEX } from '../core/state.js';
export function pauseInput(app, input) {
  if (pressed(input, 'Escape') || pressed(input, 'KeyP')) { togglePause(app); return 'toggle'; }
  if (!app.paused) return null;
  if (pressed(input, 'KeyC')) { goTo(app, SCREEN_CODEX); return 'codex'; }
  if (pressed(input, 'KeyQ')) { app.paused = false; goTo(app, SCREEN_SELECT); return 'select'; }
  return 'paused';
}
