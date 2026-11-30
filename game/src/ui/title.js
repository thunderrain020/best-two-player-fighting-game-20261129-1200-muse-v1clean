// Title-screen input: Enter to select, C for codex.
import { pressed } from '../core/input.js';
import { goTo, SCREEN_SELECT, SCREEN_CODEX } from '../core/state.js';
export function titleInput(app, input) {
  if (pressed(input, 'Enter') || input.mouse.clicked) { goTo(app, SCREEN_SELECT); return 'select'; }
  if (pressed(input, 'KeyC')) { goTo(app, SCREEN_CODEX); return 'codex'; }
  return null;
}
