import { INK } from '../core/constants.js';
export function limbWidth(d) { return { broad: 34, crouched: 23, lean: 18, slim: 18 }[d.build] || 24; }
export function torsoHalfWidth(d) { return { broad: 78, stocky: 64, tall: 60, slim: 46, lean: 44, crouched: 50 }[d.build] || 50; }
function shd(c, a, b, d, k) {
  c.lineWidth = 4; c.strokeStyle = k;
  c.beginPath(); c.moveTo(a[0] - 12, a[1]); c.lineTo(b[0] - 10, b[1]); c.lineTo(d[0] - 9, d[1]); c.stroke();
  c.strokeStyle = 'rgba(255,240,210,0.6)';
  c.beginPath(); c.moveTo(a[0] + 12, a[1]); c.lineTo(b[0] + 10, b[1]); c.lineTo(d[0] + 9, d[1]); c.stroke();
}
export function drawLeg(ctx, hip, knee, foot, def, back) {
  const col = back ? def.dark : def.cloth;
  ctx.save();
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.strokeStyle = INK; ctx.lineWidth = 34;
  ctx.beginPath(); ctx.moveTo(hip[0], hip[1]); ctx.lineTo(knee[0], knee[1]); ctx.stroke();
  ctx.lineWidth = 24;
  ctx.beginPath(); ctx.moveTo(knee[0], knee[1]); ctx.lineTo(foot[0], foot[1]); ctx.stroke();
  ctx.strokeStyle = col; ctx.lineWidth = 30;
  ctx.beginPath(); ctx.moveTo(hip[0], hip[1]); ctx.lineTo(knee[0], knee[1]); ctx.stroke();
  ctx.lineWidth = 20;
  ctx.beginPath(); ctx.moveTo(knee[0], knee[1]); ctx.lineTo(foot[0], foot[1]); ctx.stroke();
  shd(ctx, hip, knee, foot, def.dark);
  ctx.fillStyle = col; ctx.lineWidth = 3; ctx.strokeStyle = INK;
  ctx.beginPath(); ctx.moveTo(knee[0] - 7, knee[1] - 9); ctx.lineTo(knee[0] + 12, knee[1]); ctx.lineTo(knee[0] - 7, knee[1] + 9); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = back ? def.dark : '#2A2018';
  ctx.beginPath();
  ctx.moveTo(foot[0] - 8, foot[1]); ctx.lineTo(foot[0] + 20, foot[1]);
  ctx.lineTo(foot[0] + 22, foot[1] - 14); ctx.lineTo(foot[0] - 6, foot[1] - 14);
  ctx.closePath(); ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  ctx.restore();
}
export function drawArm(ctx, shoulder, elbow, hand, def, back) {
  const w = limbWidth(def) - 1;
  ctx.save();
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.strokeStyle = INK; ctx.lineWidth = w + 4;
  ctx.beginPath(); ctx.moveTo(shoulder[0], shoulder[1]); ctx.lineTo(elbow[0], elbow[1]); ctx.stroke();
  ctx.lineWidth = w - 2;
  ctx.beginPath(); ctx.moveTo(elbow[0], elbow[1]); ctx.lineTo(hand[0], hand[1]); ctx.stroke();
  ctx.strokeStyle = back ? def.dark : def.color; ctx.lineWidth = w;
  ctx.beginPath(); ctx.moveTo(shoulder[0], shoulder[1]); ctx.lineTo(elbow[0], elbow[1]); ctx.stroke();
  ctx.lineWidth = w - 6;
  ctx.beginPath(); ctx.moveTo(elbow[0], elbow[1]); ctx.lineTo(hand[0], hand[1]); ctx.stroke();
  shd(ctx, shoulder, elbow, hand, def.dark);
  ctx.fillStyle = back ? def.dark : def.color; ctx.lineWidth = 3; ctx.strokeStyle = INK;
  ctx.beginPath(); ctx.moveTo(elbow[0] - 5, elbow[1] - 8); ctx.lineTo(elbow[0] + 10, elbow[1]); ctx.lineTo(elbow[0] - 5, elbow[1] + 8); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = def.skin;
  ctx.beginPath(); ctx.arc(hand[0], hand[1], 14, 0, 6.3); ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  ctx.restore();
}
export function drawTorso(ctx, hipC, shC, def) {
  const hwH = torsoHalfWidth(def);
  const hwS = hwH * 0.88;
  const hipL = [hipC[0] - hwH, hipC[1]], hipR = [hipC[0] + hwH, hipC[1]];
  const shL = [shC[0] - hwS, shC[1]], shR = [shC[0] + hwS, shC[1]];
  ctx.save();
  ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.lineJoin = 'round';
  const cx = (hipL[0] + hipR[0]) / 2;
  const topX = (shL[0] + shR[0]) / 2;
  const midY = (hipL[1] + shL[1]) / 2;
  const wL = cx - hwH * 0.82, wR = cx + hwH * 0.82;
  ctx.beginPath();
  ctx.moveTo(hipL[0] - 4, hipL[1]);
  ctx.quadraticCurveTo(wL - 6, midY, shL[0] - 4, shL[1]);
  ctx.quadraticCurveTo(topX, shL[1] - 8, shR[0] + 4, shR[1]);
  ctx.quadraticCurveTo(wR + 6, midY, hipR[0] + 4, hipR[1]);
  ctx.quadraticCurveTo(cx, hipL[1] + 10, hipL[0] - 4, hipL[1]);
  ctx.closePath();
  const tg = ctx.createLinearGradient(0, shL[1], 0, hipL[1]);
  tg.addColorStop(0, def.color); tg.addColorStop(1, def.dark);
  ctx.fillStyle = tg; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(shL[0] - 2, shL[1] + 4, 14, 0, 6.3); ctx.fillStyle = def.color; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(shR[0] + 2, shR[1] + 4, 14, 0, 6.3); ctx.fill(); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(hipL[0] - 4, hipL[1]); ctx.lineTo(shL[0] - 4, shL[1]);
  ctx.lineTo(shL[0] + 14, shL[1] + 6); ctx.lineTo(hipL[0] + 16, hipL[1] - 4);
  ctx.closePath(); ctx.fillStyle = 'rgba(0,0,0,0.30)'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(shR[0] - 2, shR[1] + 8); ctx.lineTo(hipR[0] - 2, hipR[1] - 6);
  ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,240,210,0.75)'; ctx.stroke();
  if (def.id === 'sora') {
    ctx.fillStyle = def.cloth;
    ctx.beginPath();
    ctx.moveTo(cx - hwH * 0.55, shL[1] + 8);
    ctx.lineTo(cx + hwH * 0.55, shL[1] + 8);
    ctx.lineTo(cx + hwH * 0.45, hipL[1] - 12);
    ctx.lineTo(cx - hwH * 0.45, hipL[1] - 12);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - hwH * 0.4, shL[1] + 8); ctx.lineTo(cx - hwH * 0.3, shL[1] - 4); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx + hwH * 0.4, shL[1] + 8); ctx.lineTo(cx + hwH * 0.3, shL[1] - 4); ctx.stroke();
  }
  const w = hwH;
  ctx.fillStyle = '#2A2018'; ctx.fillRect(cx - w * 0.9, hipL[1] - 12, w * 1.8, 12);
  ctx.strokeStyle = def.accent; ctx.lineWidth = 3;
  ctx.strokeRect(cx - 9, hipL[1] - 11, 18, 10);
  ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(cx - w * 0.6, shL[1] + 22); ctx.quadraticCurveTo(cx, shL[1] + 30, cx + w * 0.6, shL[1] + 22); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx - w * 0.55, shL[1] + 44); ctx.quadraticCurveTo(cx, shL[1] + 50, cx + w * 0.55, shL[1] + 44); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx - w * 0.5, shL[1] + 68); ctx.lineTo(cx + w * 0.5, shL[1] + 68); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx - w * 0.45, shL[1] + 92); ctx.lineTo(cx + w * 0.45, shL[1] + 92); ctx.stroke();
  ctx.restore();
}
