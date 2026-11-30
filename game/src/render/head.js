// Heads: angled jaw, brow + two eyes, unique headgear.
import { INK } from '../core/constants.js';
export function drawHead(ctx, f, hx, hy, lean, scale, neckLen) {
  const def = f.def;
  const w = def.build === 'broad' ? 34 : 30;
  const h = 38;
  const nl = neckLen || 38;
  ctx.save();
  ctx.translate(hx, hy);
  ctx.rotate(lean * 0.5);
  ctx.scale(scale, scale);
  ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.lineJoin = 'round';
  // Neck: 16px skin trapezoid from the jaw to the shoulder line, drawn first.
  ctx.fillStyle = def.skin;
  ctx.beginPath();
  ctx.moveTo(-8, 8); ctx.lineTo(8, 8); ctx.lineTo(11, nl); ctx.lineTo(-11, nl); ctx.closePath();
  ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  // Jaw profile: angled chin, not a circle.
  ctx.beginPath();
  ctx.moveTo(-w, -h + 8);
  ctx.quadraticCurveTo(-w - 3, -h - 14, -w * 0.55, -h - 22);
  ctx.quadraticCurveTo(0, -h - 28, w * 0.55, -h - 22);
  ctx.quadraticCurveTo(w + 3, -h - 14, w, -h + 8);
  ctx.quadraticCurveTo(w * 0.7, 2, w * 0.3, 6);
  ctx.quadraticCurveTo(0, 12, -w * 0.3, 6);
  ctx.quadraticCurveTo(-w * 0.7, 2, -w, -h + 8);
  ctx.closePath();
  ctx.fillStyle = def.skin; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-w, -h + 8); ctx.quadraticCurveTo(-w * 0.7, 2, -w * 0.3, 6);
  ctx.quadraticCurveTo(-w * 0.4, -h + 2, -w * 0.45, -h - 20); ctx.quadraticCurveTo(-w - 3, -h - 14, -w, -h + 8);
  ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(w * 0.7, -h + 2); ctx.quadraticCurveTo(w * 0.9, -h - 8, w * 0.6, -h - 20);
  ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,240,210,0.8)'; ctx.stroke();
  // Brow + two distinct eyes.
  ctx.lineWidth = 4; ctx.strokeStyle = INK;
  ctx.beginPath(); ctx.moveTo(-w * 0.6, -h - 4); ctx.lineTo(-w * 0.08, -h - 7); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(w * 0.08, -h - 7); ctx.lineTo(w * 0.6, -h - 4); ctx.stroke();
  drawEye(ctx, -w * 0.38, -h + 6, 1);
  drawEye(ctx, w * 0.38, -h + 6, 1);
  // Nose: 6px line on the facing side.
  ctx.lineWidth = 2; ctx.strokeStyle = INK;
  ctx.beginPath(); ctx.moveTo(w * 0.42, -h + 2); ctx.lineTo(w * 0.52, -h + 8); ctx.stroke();
  // Mouth: open 8px oval on a hit, small determined line otherwise.
  ctx.lineWidth = 3;
  if (f.pose === 'hit') {
    ctx.fillStyle = '#3A1410';
    ctx.beginPath(); ctx.ellipse(0, 2, 4, 6, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else {
    ctx.beginPath(); ctx.moveTo(-6, -2); ctx.quadraticCurveTo(0, 1, 6, -2); ctx.stroke();
  }
  drawGear(ctx, f, w, h);
  ctx.restore();
}
function drawEye(ctx, x, y, dir) {
  ctx.fillStyle = '#FFF';
  ctx.beginPath(); ctx.ellipse(x, y, 8, 5, 0, 0, Math.PI * 2); ctx.fill();
  ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = '#20242A';
  ctx.beginPath(); ctx.arc(x + 3.5 * dir, y, 3.5, 0, Math.PI * 2); ctx.fill();
}
function drawGear(ctx, f, w, h) {
  const def = f.def;
  ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.lineJoin = 'round';
  if (def.gear === 'goggles') {
    // Brass welding goggles perched on the FOREHEAD, above the eyes.
    ctx.fillStyle = '#D9A441';
    ctx.beginPath(); ctx.roundRect(-w - 2, -h - 26, 15, 11, 4); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(w - 13, -h - 26, 15, 11, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#7FB3C8';
    ctx.beginPath(); ctx.roundRect(-w + 1, -h - 24, 9, 7, 3); ctx.fill();
    ctx.beginPath(); ctx.roundRect(w - 10, -h - 24, 9, 7, 3); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-w + 13, -h - 21); ctx.lineTo(w - 13, -h - 21); ctx.stroke();
  } else if (def.gear === 'cowl') {
    ctx.fillStyle = def.color;
    ctx.beginPath(); ctx.moveTo(-w - 6, -h - 18); ctx.quadraticCurveTo(0, -h - 46, w + 6, -h - 18);
    ctx.quadraticCurveTo(w + 2, -h - 30, 0, -h - 34); ctx.quadraticCurveTo(-w - 2, -h - 30, -w - 6, -h - 18);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (def.gear === 'jawguard') {
    // Iron jawguard: a chin strap BELOW the mouth, eyes and mouth stay clear.
    ctx.fillStyle = '#8A8F96';
    ctx.beginPath(); ctx.moveTo(-w * 0.7, 2); ctx.quadraticCurveTo(0, 12, w * 0.7, 2);
    ctx.lineTo(w * 0.6, 8); ctx.quadraticCurveTo(0, 16, -w * 0.6, 8); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#D9A441'; ctx.beginPath(); ctx.arc(0, 8, 2.5, 0, Math.PI * 2); ctx.fill();
  } else if (def.gear === 'talisman') {
    ctx.fillStyle = '#2E4A3E';
    ctx.beginPath(); ctx.moveTo(-w - 4, -h - 14); ctx.quadraticCurveTo(0, -h - 40, w + 4, -h - 14);
    ctx.lineTo(w, -h - 22); ctx.quadraticCurveTo(0, -h - 32, -w, -h - 22); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#D9B84A'; ctx.beginPath(); ctx.arc(0, -h - 30, 4, 0, Math.PI * 2); ctx.fill();
  } else if (def.gear === 'horns') {
    ctx.fillStyle = def.color;
    ctx.beginPath(); ctx.moveTo(-w - 2, -h - 20); ctx.quadraticCurveTo(-w - 26, -h - 44, -w - 10, -h - 52);
    ctx.quadraticCurveTo(-w - 2, -h - 38, -w - 2, -h - 20); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(w + 2, -h - 20); ctx.quadraticCurveTo(w + 26, -h - 44, w + 10, -h - 52);
    ctx.quadraticCurveTo(w + 2, -h - 38, w + 2, -h - 20); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#C9A227';
    ctx.beginPath(); ctx.arc(-w - 12, -h - 48, 3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(w + 12, -h - 48, 3, 0, Math.PI * 2); ctx.fill();
  } else if (def.gear === 'hat') {
    // Wide woven bamboo hat ABOVE the head, never across the face.
    ctx.fillStyle = '#D9B84A';
    ctx.beginPath(); ctx.ellipse(0, -h - 24, w + 22, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-w - 22, -h - 24); ctx.quadraticCurveTo(0, -h - 52, w + 22, -h - 24);
    ctx.quadraticCurveTo(0, -h - 34, -w - 22, -h - 24); ctx.closePath();
    ctx.fillStyle = '#C9A227'; ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-w - 10, -h - 30); ctx.lineTo(w + 10, -h - 30); ctx.stroke();
  }
}
