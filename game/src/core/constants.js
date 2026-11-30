// Shared constants: canvas, floor, timing, combat tuning.
export const W = 1280;
export const H = 720;
export const FLOOR_Y = 635;
export const HUD_TOP = 0;
export const HUD_BOTTOM = 108;
export const CALLOUT_TOP = 115;
export const CALLOUT_BOTTOM = 168;
export const BAND_TOP = 160;
export const BAND_BOTTOM = 645;
export const PILL_TOP = 654;
export const PILL_BOTTOM = 704;
export const FPS = 60;
export const HITSTOP = 13;
export const ROUND_TIME = 99;
export const ROUNDS_TO_WIN = 2;
export const INK = '#1A1614';
export const GRAVITY = 0.9;
export const WALK_SPEED = 3.4;
export const DASH_SPEED = 8.5;
export const JUMP_V = -13.5;
export const CHIP_RATE = 0.12;
export const COUNTER_BONUS = 1.2;
export const MAX_COMBO_SCALE = 0.45;
export function clamp(v, lo, hi) { return v < lo ? lo : v > hi ? hi : v; }
export function lerp(a, b, t) { return a + (b - a) * t; }
