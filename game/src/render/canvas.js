// Canvas setup: fixed 1280x720 internal resolution, offscreen layer helper.
import { W, H } from '../core/constants.js';
export function setupCanvas(canvas) {
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = true;
  return ctx;
}
export function clear(ctx) { ctx.clearRect(0, 0, W, H); }
export function makeLayer(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}
export function fitCanvas(canvas) {
  const scale = Math.min(window.innerWidth / W, window.innerHeight / H);
  canvas.style.width = `${Math.floor(W * scale)}px`;
  canvas.style.height = `${Math.floor(H * scale)}px`;
}
