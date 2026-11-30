// Boot: canvas + input wiring, then hand the loop to main.
import { setupCanvas, fitCanvas } from './render/canvas.js';
import { makeInput, bindInput } from './core/input.js';
import { makeAudio, ensureAudio } from './core/audio.js';
export function boot() {
  const canvas = document.getElementById('game');
  const ctx = setupCanvas(canvas);
  const input = makeInput();
  bindInput(input, canvas);
  const audio = makeAudio();
  window.addEventListener('pointerdown', () => ensureAudio(audio), { once: true });
  window.addEventListener('keydown', () => ensureAudio(audio), { once: true });
  fitCanvas(canvas);
  window.addEventListener('resize', () => fitCanvas(canvas));
  return { canvas, ctx, input, audio };
}
