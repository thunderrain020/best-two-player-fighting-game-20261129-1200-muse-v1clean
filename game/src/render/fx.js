// 3-layer impact FX: (1) hit-flash (in fighter-draw), (2) curved weapon smear +
// dual shockwave rings, (3) mixed particle burst (needles, smoke, shards).
import { INK } from '../core/constants.js';
export function drawSmear(ctx, smear) {
  if (!smear || smear.t <= 0) return;
  const a = Math.max(0, smear.t / 12);
  const x = smear.x, y = smear.y, dir = smear.dir || 1;
  ctx.save();
  ctx.globalAlpha = a;
  ctx.translate(x, y); ctx.scale(dir * 1.35, 1.35);
  // Wide tapered crescent slash, ~190px across at full scale.
  ctx.beginPath();
  ctx.moveTo(-70, -30);
  ctx.quadraticCurveTo(0, -70, 70, -10);
  ctx.quadraticCurveTo(20, -20, -20, 10);
  ctx.quadraticCurveTo(-50, 0, -70, -30);
  ctx.closePath();
  ctx.fillStyle = '#FFE9A8'; ctx.fill();
  ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-60, 10);
  ctx.quadraticCurveTo(0, -30, 60, 20);
  ctx.lineWidth = 7; ctx.strokeStyle = '#FFF3C8'; ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-52, 22);
  ctx.quadraticCurveTo(0, -12, 52, 30);
  ctx.lineWidth = 3; ctx.strokeStyle = '#FF9A2A'; ctx.stroke();
  // Dual concentric shockwave rings.
  ctx.beginPath(); ctx.arc(0, 0, 34 + (1 - a) * 40, 0, Math.PI * 2);
  ctx.lineWidth = 4; ctx.strokeStyle = '#FFD27A'; ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, 18 + (1 - a) * 26, 0, Math.PI * 2);
  ctx.lineWidth = 2; ctx.strokeStyle = '#FFF'; ctx.stroke();
  ctx.restore();
}
export function drawParticles(ctx, list) {
  for (const p of list) {
    const a = Math.max(0, 1 - p.t / p.life);
    ctx.save(); ctx.globalAlpha = a;
    if (p.kind === 'needle') {
      ctx.strokeStyle = p.color; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(p.x, p.y);
      ctx.lineTo(p.x - p.vx * 2, p.y - p.vy * 2); ctx.stroke();
    } else if (p.kind === 'smoke') {
      ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.size * (1 + p.t / 12), 0, Math.PI * 2); ctx.fill();
    } else if (p.kind === 'ember') {
      ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
    } else {
      // Metallic shard: small rotated diamond.
      ctx.fillStyle = p.color;
      ctx.translate(p.x, p.y); ctx.rotate(p.t * 0.3);
      ctx.beginPath(); ctx.moveTo(0, -p.size); ctx.lineTo(p.size * 0.6, 0); ctx.lineTo(0, p.size); ctx.lineTo(-p.size * 0.6, 0); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }
}
export function drawHitSpark(ctx, x, y, t) {
  const a = Math.max(0, 1 - t / 10);
  ctx.save(); ctx.globalAlpha = a;
  ctx.strokeStyle = '#FFE9A8'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2;
    ctx.beginPath(); ctx.moveTo(x + Math.cos(ang) * 8, y + Math.sin(ang) * 8);
    ctx.lineTo(x + Math.cos(ang) * (18 + t), y + Math.sin(ang) * (18 + t)); ctx.stroke();
  }
  ctx.restore();
}
