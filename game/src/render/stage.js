// Stage renderer: sky + glow, mid-ground props + bright mist band, floor, foreground.
import { W, H, FLOOR_Y } from '../core/constants.js';
import { drawMidProps, drawFarProps, drawForeground } from './stage-props.js';
export function drawStage(ctx, stage, t, dim) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, stage.sky[0]); g.addColorStop(0.55, stage.sky[1]); g.addColorStop(1, stage.sky[2]);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  drawSkyGlow(ctx, stage, t);
  drawFarGlow(ctx, stage);
  drawFarProps(ctx, stage);
  drawMist(ctx, stage);
  drawMidProps(ctx, stage, t);
  drawFloor(ctx, stage, t);
  drawForeground(ctx, stage, t);
  if (dim) { ctx.fillStyle = 'rgba(10,12,24,0.35)'; ctx.fillRect(0, 0, W, H); }
}
function drawMist(ctx, stage) {
  // Mist FIRST as a gradient (0.50 at y=160 -> 0.12 at y=620), so props stay crisp.
  const mg = ctx.createLinearGradient(0, 160, 0, 620);
  mg.addColorStop(0, `rgba(${stage.mistRGB},0.50)`);
  mg.addColorStop(1, `rgba(${stage.mistRGB},0.12)`);
  ctx.fillStyle = mg; ctx.fillRect(0, 160, W, 460);
}
function drawSkyGlow(ctx, stage, t) {
  const cx = stage.id === 'pagoda' ? 960 : 300;
  const cy = stage.id === 'pagoda' ? 150 : 170;
  const r = 220 + Math.sin(t * 0.01) * 6;
  const g = ctx.createRadialGradient(cx, cy, 10, cx, cy, r);
  g.addColorStop(0, stage.glow); g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.globalAlpha = 0.75; ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  ctx.globalAlpha = 1;
}
function drawFarGlow(ctx, stage) {
  // Far glow layer behind the fighters, per arena: wide soft halo at y=170.
  const g = ctx.createRadialGradient(640, 170, 20, 640, 170, 430);
  g.addColorStop(0, stage.glow); g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.globalAlpha = 0.30; ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(640, 170, 430, 0, Math.PI * 2); ctx.fill();
  ctx.globalAlpha = 1;
}
function drawFloor(ctx, stage, t) {
  const g = ctx.createLinearGradient(0, FLOOR_Y - 40, 0, H);
  g.addColorStop(0, stage.floor); g.addColorStop(1, stage.floorDark);
  ctx.fillStyle = g; ctx.fillRect(0, FLOOR_Y - 40, W, H - FLOOR_Y + 40);
  ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 2;
  for (let i = 0; i < 9; i++) { const y = FLOOR_Y - 20 + i * 12; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  // Vertical plank gaps, staggered per row so the floor reads as planks.
  ctx.strokeStyle = 'rgba(0,0,0,0.3)';
  for (let i = 0; i < 9; i++) {
    const y0 = FLOOR_Y - 20 + i * 12;
    const off = (i % 2) * 90;
    for (let x = off; x < W; x += 180) {
      ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y0 + 12); ctx.stroke();
    }
  }
  // 3 light pools on the floor (r=90, y=672), every arena.
  ctx.globalAlpha = 0.15; ctx.fillStyle = stage.glow;
  for (const px of [320, 640, 960]) { ctx.beginPath(); ctx.ellipse(px, 672, 90, 10, 0, 0, Math.PI * 2); ctx.fill(); }
  ctx.globalAlpha = 1;
  if (stage.id === 'forge') {
    ctx.fillStyle = 'rgba(255,110,40,0.35)';
    ctx.beginPath(); ctx.ellipse(640, 690, 420, 18, 0, 0, Math.PI * 2); ctx.fill();
  }
  void t;
}
export function contactShadow(ctx, x, w) {
  ctx.fillStyle = 'rgba(0,0,0,0.45)';
  ctx.beginPath(); ctx.ellipse(x, FLOOR_Y + 4, w, 10, 0, 0, Math.PI * 2); ctx.fill();
}
