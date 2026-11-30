// Screen state machine: title, select, duel, training, codex, ko, ledger.
export const SCREEN_TITLE = 'title';
export const SCREEN_SELECT = 'select';
export const SCREEN_DUEL = 'duel';
export const SCREEN_TRAINING = 'training';
export const SCREEN_CODEX = 'codex';
export const SCREEN_KO = 'ko';
export const SCREEN_LEDGER = 'ledger';
export function makeAppState() {
  return {
    screen: SCREEN_TITLE, prevScreen: SCREEN_TITLE,
    p1Pick: 0, p2Pick: 3, stagePick: 0, cpu: false, training: false,
    featsP1: [], featsP2: [], draftPick: 0,
    round: 1, wins: [0, 0], timer: 99, paused: false, showHitboxes: false,
  };
}
export function goTo(state, screen) { state.prevScreen = state.screen; state.screen = screen; }
export function togglePause(state) { state.paused = !state.paused; }
