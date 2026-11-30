// Text helpers: outlined display text, pills, labels — all canvas-native, no fonts fetched.
import { INK } from '../core/constants.js';
export function font(size, weight) { return `${weight || 800} ${size}px "Trebuchet MS", Verdana, sans-serif`; }
export function text(ctx, str, x, y, size, color, align, weight) {
  ctx.font = font(size, weight);
  ctx.textAlign = align || 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = color || '#FFF';
  ctx.fillText(str, x, y);
}
export function outlineText(ctx, str, x, y, size, color, align, weight, outline) {
  ctx.font = font(size, weight);
  ctx.textAlign = align || 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.lineWidth = Math.max(3, size / 7);
  ctx.lineJoin = 'round';
  ctx.strokeStyle = outline || INK;
  ctx.strokeText(str, x, y);
  ctx.fillStyle = color || '#FFF';
  ctx.fillText(str, x, y);
}
export function pill(ctx, x, y, w, h, fill, stroke) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, h / 2);
  ctx.fillStyle = fill; ctx.fill();
  if (stroke) { ctx.lineWidth = 2; ctx.strokeStyle = stroke; ctx.stroke(); }
}
export function panel(ctx, x, y, w, h, fill, stroke) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 10);
  ctx.fillStyle = fill; ctx.fill();
  ctx.lineWidth = 2; ctx.strokeStyle = stroke || 'rgba(255,255,255,0.25)'; ctx.stroke();
}
export function measure(ctx, str, size, weight) {
  ctx.font = font(size, weight);
  return ctx.measureText(str).width;
}
