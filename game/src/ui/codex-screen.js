// Codex-screen input: switch fighter, close back to the previous screen.
import { pressed } from '../core/input.js';
import { goTo } from '../core/state.js';
export function codexInput(app, input, codex) {
  if (pressed(input, 'ArrowLeft') || pressed(input, 'KeyA')) codex.fighter = (codex.fighter + 5) % 6;
  if (pressed(input, 'ArrowRight') || pressed(input, 'KeyD')) codex.fighter = (codex.fighter + 1) % 6;
  if (pressed(input, 'KeyC') || pressed(input, 'Escape') || pressed(input, 'Enter')) {
    goTo(app, app.prevScreen === 'codex' ? 'select' : app.prevScreen);
    return 'close';
  }
  return null;
}
export function makeCodexState() { return { fighter: 0 }; }
