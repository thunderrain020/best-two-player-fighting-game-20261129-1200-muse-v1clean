// Top HUD (y=0..108): segmented HP bars + white trailing damage, Guard bar,
// 3-tier Heat bar, centred clock + round pips, stage pill.
import { INK } from '../core/constants.js';
import { text, outlineText, pill } from './text.js';
import { heatName, heatColor, heatFrac } from '../systems/heat.js';
import { guardBarFrac } from '../systems/guard.js';
export function drawHud(ctx, match, stage, timer, a, b) {
  // Backdrop strip so bars read on any stage.
  ctx.fillStyle = 'rgba(12,10,10,0.55)';
  ctx.fillRect(0, 0, 1280, 108);
  drawFighterHud(ctx, a, 40, 1);
  drawFighterHud(ctx, b, 1240, -1);
  // Clock + round pips + stage pill, centred.
  pill(ctx, 596, 10, 88, 56, '#1A1614', '#D9A441');
  outlineText(ctx, String(timer.t), 640, 56, 40, '#FFF', 'center', 900);
  text(ctx, `${match.wins[0]}`, 592, 56, 22, '#F2C14E', 'right', 900);
  text(ctx, `${match.wins[1]}`, 688, 56, 22, '#F2C14E', 'left', 900);
  text(ctx, `ROUND ${match.round}`, 640, 88, 14, '#E8DCC8', 'center', 800);
  text(ctx, stage.name.toUpperCase(), 640, 104, 12, '#C9BFA8', 'center', 700);
}
function drawFighterHud(ctx, f, x, dir) {
  const w = 460;
  const x0 = dir === 1 ? x : x - w;
  // Name.
  text(ctx, f.def.name.toUpperCase(), dir === 1 ? x0 : x0 + w, 26, 17, '#FFF', dir === 1 ? 'left' : 'right', 900);
  text(ctx, f.def.title.toUpperCase(), dir === 1 ? x0 : x0 + w, 44, 11, '#C9BFA8', dir === 1 ? 'left' : 'right', 700);
  // Segmented HP bar with white trailing damage bar.
  const frac = Math.max(0, f.hp / f.maxHp);
  const trail = Math.min(1, frac + 0.08);
  ctx.fillStyle = '#3A2A24'; ctx.fillRect(x0, 50, w, 18);
  ctx.fillStyle = '#FFF'; ctx.fillRect(x0 + (dir === 1 ? 0 : w * (1 - trail)), 50, w * trail, 18);
  const grad = ctx.createLinearGradient(x0, 0, x0 + w, 0);
  grad.addColorStop(0, '#E8722A'); grad.addColorStop(1, f.def.color);
  ctx.fillStyle = grad;
  ctx.fillRect(x0 + (dir === 1 ? 0 : w * (1 - frac)), 50, w * frac, 18);
  ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.strokeRect(x0, 50, w, 18);
  for (let i = 1; i < 5; i++) { ctx.beginPath(); ctx.moveTo(x0 + (w / 5) * i, 50); ctx.lineTo(x0 + (w / 5) * i, 68); ctx.stroke(); }
  // Guard bar (thin, under HP).
  ctx.fillStyle = '#2A2A30'; ctx.fillRect(x0, 72, w, 7);
  ctx.fillStyle = '#7FB3C8'; ctx.fillRect(x0 + (dir === 1 ? 0 : w * (1 - guardBarFrac(f))), 72, w * guardBarFrac(f), 7);
  // Heat bar: 3 tiers, 16px tall with ticks + 14px bold tier label.
  ctx.fillStyle = '#2A2018'; ctx.fillRect(x0, 82, w, 16);
  ctx.fillStyle = heatColor(f);
  ctx.fillRect(x0 + (dir === 1 ? 0 : w * (1 - heatFrac(f))), 82, w * heatFrac(f), 16);
  for (let i = 1; i < 3; i++) { ctx.fillStyle = '#1A1614'; ctx.fillRect(x0 + (w / 3) * i - 1, 82, 2, 16); }
  ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.strokeRect(x0, 82, w, 16);
  text(ctx, heatName(f), dir === 1 ? x0 + w + 8 : x0 - 8, 96, 14, heatColor(f), dir === 1 ? 'left' : 'right', 900);
  // SUPER READY pill on the heat row when tier >= 1.
  if (f.heatTier >= 1) {
    const px = dir === 1 ? x0 + w - 110 : x0;
    pill(ctx, px, 82, 110, 18, '#1A1614', heatColor(f));
    text(ctx, 'SUPER READY', px + 55, 96, 11, heatColor(f), 'center', 900);
  }
  // READ diamonds: 3 x 12px at y=100 by the HP bar, plus READ n/3.
  const reads = f.reads || 0;
  const dx0 = dir === 1 ? x0 + 6 : x0 + w - 6;
  for (let i = 0; i < 3; i++) {
    const cx = dir === 1 ? dx0 + i * 18 : dx0 - i * 18;
    ctx.fillStyle = i < reads ? '#59D8E8' : '#3A2A24';
    ctx.beginPath(); ctx.moveTo(cx, 94); ctx.lineTo(cx + 6, 101); ctx.lineTo(cx, 108); ctx.lineTo(cx - 6, 101); ctx.closePath(); ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke();
  }
  text(ctx, `READ ${reads}/3`, dir === 1 ? dx0 + 58 : dx0 - 58, 105, 11, '#E8DCC8', dir === 1 ? 'left' : 'right', 700);
}
export function drawRoundBanner(ctx, label, sub) {
  ctx.fillStyle = 'rgba(12,10,10,0.6)'; ctx.fillRect(440, 300, 400, 110);
  outlineText(ctx, label, 640, 352, 54, '#F2C14E', 'center', 900);
  if (sub) text(ctx, sub, 640, 388, 18, '#FFF', 'center', 700);
}
