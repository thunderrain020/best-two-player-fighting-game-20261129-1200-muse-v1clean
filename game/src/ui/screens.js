// Screen router: picks the draw + update handler for the current screen.
import { SCREEN_TITLE, SCREEN_SELECT, SCREEN_DUEL, SCREEN_TRAINING, SCREEN_CODEX, SCREEN_KO, SCREEN_LEDGER } from '../core/state.js';
export function screenHandlers() {
  return {
    [SCREEN_TITLE]: 'title',
    [SCREEN_SELECT]: 'select',
    [SCREEN_DUEL]: 'duel',
    [SCREEN_TRAINING]: 'training',
    [SCREEN_CODEX]: 'codex',
    [SCREEN_KO]: 'ko',
    [SCREEN_LEDGER]: 'ledger',
  };
}
export function isCombatScreen(screen) {
  return screen === SCREEN_DUEL || screen === SCREEN_TRAINING;
}
export function isMenuScreen(screen) {
  return screen === SCREEN_TITLE || screen === SCREEN_SELECT || screen === SCREEN_CODEX;
}
