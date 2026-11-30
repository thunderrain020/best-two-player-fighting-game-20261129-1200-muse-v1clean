// 3-layer impact FX: (1) hit-flash (in fighter-draw), (2) 12-point starburst at
// contact, drawn BEHIND the attacker's weapon (see draw.js order) so it never
// hides the weapon or washes the defender pale, (3) mixed particle burst.
import { INK } from '../core/constants.js';
export function drawStarburst(ctx, smear, dmg) {
  if (!smear || smear.t <= 0) return;
  const a = Math.max(0, smear.t / 12);
  const x = smear.x, y = smear.y;
  ctx.save();
  ctx.globalAlpha = a;
  // 12-point starburst, r=70: #FFE9A8 core to #FF6A2A outer.
  const g = ctx.createRadialGradient(x, y, 4, x, y, 70);
  g.addColorStop(0, '#FFE9A8'); g.addColorStop(0.55, '#FFC95C'); g.addColorStop(1, '#FF6A2A');
  ctx.beginPath();
  for (let i = 0; i < 24; i++) {
    const r = i % 2 === 0 ? 70 : 26;
    const ang = (i / 24) * Math.PI * 2 - Math.PI / 2;
    const px = x + Math.cos(ang) * r, py = y + Math.sin(ang) * r;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = g; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  // Hot core.
  ctx.beginPath(); ctx.arc(x, y, 16, 0, Math.PI * 2);
  ctx.fillStyle = '#FFF6D8'; ctx.fill();
  // 48px bold damage numerals above the burst, ink-outlined.
  if (dmg != null) {
    ctx.font = '900 48px "Trebuchet MS", sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    ctx.lineWidth = 7; ctx.strokeStyle = INK;
    ctx.strokeText(String(dmg), x, y - 92);
    ctx.fillStyle = '#FFE9A8';
    ctx.fillText(String(dmg), x, y - 92);
  }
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
    ctx.lineTo(x + Math.cos(ang) * (64 + t), y + Math.sin(ang) * (64 + t)); ctx.stroke();
  }
  ctx.restore();
}
