// Heads.
import { INK } from '../core/constants.js';
export function drawHead(ctx, f, hx, hy, lean, scale, neckLen) {
  const def = f.def;
  const fa = def.face || [8, 5, 0, 0, 0];
  const w = def.id === 'bram' ? 40 : def.build === 'broad' || def.id === 'sora' ? 34 : 30;
  const h = 38;
  const nl = neckLen || 38;
  ctx.save();
  ctx.translate(hx, hy);
  ctx.rotate(lean * 0.5);
  ctx.scale(scale, scale);
  ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.lineJoin = 'round';
  // Neck.
  ctx.fillStyle = def.skin;
  ctx.beginPath();
  ctx.moveTo(-8, 8); ctx.lineTo(8, 8); ctx.lineTo(11, nl); ctx.lineTo(-11, nl); ctx.closePath();
  ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  // Jaw.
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
  ctx.fillStyle = 'rgba(0,0,0,0.28)'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(w * 0.7, -h + 2); ctx.quadraticCurveTo(w * 0.9, -h - 8, w * 0.6, -h - 20);
  ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,240,210,0.9)'; ctx.stroke();
  if (def.id === 'bram') { ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(-w * 0.55, -1, w * 1.1, 8); }
  // Brows + eyes.
  const bs = fa[3], tr = def.id === 'taro' ? -7 : 0;
  ctx.lineWidth = 4; ctx.strokeStyle = INK;
  ctx.beginPath(); ctx.moveTo(-w * 0.6, -h - 4 - bs * 4 + tr); ctx.lineTo(-w * 0.08, -h - 7 + bs * 8 + tr); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(w * 0.08, -h - 7 - bs * 8); ctx.lineTo(w * 0.6, -h - 4 + bs * 4); ctx.stroke();
  drawEye(ctx, -w * 0.38, -h + 6, 1, fa[0], fa[1], fa[2]);
  drawEye(ctx, w * 0.38, -h + 6, 1, fa[0], fa[1], fa[2]);
  // Nose.
  ctx.lineWidth = 2; ctx.strokeStyle = INK;
  ctx.beginPath(); ctx.moveTo(w * 0.42, -h + 2); ctx.lineTo(w * 0.52, -h + 8); ctx.stroke();
  // Mouth.
  ctx.lineWidth = 3;
  if (f.pose === 'hit') {
    ctx.fillStyle = '#3A1410';
    ctx.beginPath(); ctx.ellipse(0, 2, 4, 6, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else {
    const m = fa[4];
    if (m === 4) { ctx.fillStyle = '#3A1410'; ctx.fillRect(-6, -3, 12, 4); }
    else {
      const mw = m === 3 ? 9 : m === 2 ? 4 : 6, md = m === 3 ? 9 : m === 1 ? -2 : 1;
      ctx.beginPath(); ctx.moveTo(-mw, -2); ctx.quadraticCurveTo(0, md, mw, -2); ctx.stroke();
    }
  }
  drawGear(ctx, f, w, h);
  ctx.restore();
}
function drawEye(ctx, x, y, dir, ew, eh, ea) {
  ctx.fillStyle = '#FFF';
  ctx.beginPath(); ctx.ellipse(x, y, ew, eh, ea, 0, Math.PI * 2); ctx.fill();
  ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = '#20242A';
  ctx.beginPath(); ctx.arc(x + 3.5 * dir, y, eh * 0.7, 0, Math.PI * 2); ctx.fill();
}
function drawGear(ctx, f, w, h) {
  const def = f.def;
  ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.lineJoin = 'round';
  if (def.gear === 'goggles') {
    // Goggles.
    ctx.fillStyle = '#D9A441';
    ctx.beginPath(); ctx.roundRect(-w - 2, -h - 28, 24, 16, 4); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(w - 22, -h - 28, 24, 16, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#7FB3C8';
    ctx.beginPath(); ctx.roundRect(-w + 2, -h - 26, 16, 12, 3); ctx.fill();
    ctx.beginPath(); ctx.roundRect(w - 18, -h - 26, 16, 12, 3); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-w + 22, -h - 20); ctx.lineTo(w - 22, -h - 20); ctx.stroke();
  } else if (def.gear === 'cowl') {
    ctx.fillStyle = def.color;
    ctx.beginPath(); ctx.moveTo(-w - 6, -h - 18); ctx.quadraticCurveTo(0, -h - 46, w + 6, -h - 18);
    ctx.quadraticCurveTo(w + 2, -h - 30, 0, -h - 34); ctx.quadraticCurveTo(-w - 2, -h - 30, -w - 6, -h - 18);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (def.gear === 'jawguard') {
    // Guard.
    ctx.fillStyle = '#8A8F96';
    ctx.beginPath(); ctx.moveTo(-w * 0.7, 2); ctx.quadraticCurveTo(0, 12, w * 0.7, 2);
    ctx.lineTo(w * 0.6, 8); ctx.quadraticCurveTo(0, 16, -w * 0.6, 8); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#D9A441'; ctx.beginPath(); ctx.arc(0, 8, 2.5, 0, Math.PI * 2); ctx.fill();
  } else if (def.gear === 'talisman') {
    // Forehead strip.
    ctx.fillStyle = '#D9B84A'; ctx.beginPath(); ctx.roundRect(-6, -h - 32, 12, 26, 2); ctx.fill(); ctx.stroke();
  } else if (def.gear === 'horns') {
    ctx.fillStyle = def.color;
    ctx.beginPath(); ctx.moveTo(-w - 2, -h - 20); ctx.quadraticCurveTo(-w - 40, -h - 58, -w - 14, -h - 56);
    ctx.quadraticCurveTo(-w - 2, -h - 38, -w - 2, -h - 20); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(w + 2, -h - 20); ctx.quadraticCurveTo(w + 40, -h - 58, w + 14, -h - 56);
    ctx.quadraticCurveTo(w + 2, -h - 38, w + 2, -h - 20); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#C9A227';
    ctx.beginPath(); ctx.arc(-w - 18, -h - 52, 3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(w + 18, -h - 52, 3, 0, Math.PI * 2); ctx.fill();
  } else if (def.gear === 'hat') {
    // Hat.
    ctx.fillStyle = '#D9B84A';
    ctx.beginPath(); ctx.ellipse(0, -h - 24, w + 22, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-w - 22, -h - 24); ctx.quadraticCurveTo(0, -h - 52, w + 22, -h - 24);
    ctx.quadraticCurveTo(0, -h - 34, -w - 22, -h - 24); ctx.closePath();
    ctx.fillStyle = '#C9A227'; ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-w - 10, -h - 30); ctx.lineTo(w + 10, -h - 30); ctx.stroke();
    // Hat-brim shadow band across the forehead, above the eyes.
    ctx.fillStyle = 'rgba(0,0,0,0.28)'; ctx.fillRect(-w, -h - 16, w * 2, 5);
  }
}
