// Ledger-screen input: rematch or back to select.
import { pressed } from '../core/input.js';
import { goTo, SCREEN_DUEL, SCREEN_SELECT } from '../core/state.js';
export function ledgerInput(app, input) {
  if (pressed(input, 'Enter')) { goTo(app, SCREEN_DUEL); return 'rematch'; }
  if (pressed(input, 'Escape')) { goTo(app, SCREEN_SELECT); return 'select'; }
  return null;
}
