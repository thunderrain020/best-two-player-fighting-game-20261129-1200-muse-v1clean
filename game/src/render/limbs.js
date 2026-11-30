// Articulated limbs + torso: two-segment arms/legs with bent knees, leaning torso,
// 2-tone cel (base + shadow band + rim highlight), rivets, buckles, folds.
import { INK } from '../core/constants.js';
export function limbWidth(def) { return def.build === 'broad' ? 26 : def.build === 'crouched' ? 23 : def.build === 'lean' ? 22 : def.build === 'slim' ? 21 : 24; }
export function drawLeg(ctx, hip, knee, foot, def, back) {
  const w = limbWidth(def);
  ctx.save();
  ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const col = back ? def.dark : def.cloth;
  ctx.strokeStyle = INK; ctx.lineWidth = w + 4;
  ctx.beginPath(); ctx.moveTo(hip[0], hip[1]); ctx.lineTo(knee[0], knee[1]); ctx.lineTo(foot[0], foot[1]); ctx.stroke();
  ctx.strokeStyle = col; ctx.lineWidth = w;
  ctx.beginPath(); ctx.moveTo(hip[0], hip[1]); ctx.lineTo(knee[0], knee[1]); ctx.lineTo(foot[0], foot[1]); ctx.stroke();
  // Boot / foot: angled wedge, never a plain tube end.
  ctx.fillStyle = back ? def.dark : '#2A2018';
  ctx.beginPath();
  ctx.moveTo(foot[0] - 10, foot[1]); ctx.lineTo(foot[0] + 20, foot[1]);
  ctx.lineTo(foot[0] + 22, foot[1] - 12); ctx.lineTo(foot[0] - 8, foot[1] - 12);
  ctx.closePath(); ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  ctx.restore();
}
export function drawArm(ctx, shoulder, elbow, hand, def, back) {
  const w = limbWidth(def) - 1;
  ctx.save();
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.strokeStyle = INK; ctx.lineWidth = w + 4;
  ctx.beginPath(); ctx.moveTo(shoulder[0], shoulder[1]); ctx.lineTo(elbow[0], elbow[1]); ctx.lineTo(hand[0], hand[1]); ctx.stroke();
  ctx.strokeStyle = back ? def.dark : def.color; ctx.lineWidth = w;
  ctx.beginPath(); ctx.moveTo(shoulder[0], shoulder[1]); ctx.lineTo(elbow[0], elbow[1]); ctx.lineTo(hand[0], hand[1]); ctx.stroke();
  // Fist: rounded knuckle block.
  ctx.fillStyle = def.skin;
  ctx.beginPath(); ctx.arc(hand[0], hand[1], 11, 0, Math.PI * 2); ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  ctx.restore();
}
export function drawTorso(ctx, hipC, shC, def, lean) {
  // Wide torso: half-width from the build, not a strip between the shoulder points.
  const hwH = def.build === 'broad' ? 54 : def.build === 'stocky' ? 48 : def.build === 'tall' ? 44 : 41;
  const hwS = hwH * 0.88;
  const hipL = [hipC[0] - hwH, hipC[1]], hipR = [hipC[0] + hwH, hipC[1]];
  const shL = [shC[0] - hwS, shC[1]], shR = [shC[0] + hwS, shC[1]];
  ctx.save();
  ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.lineJoin = 'round';
  const cx = (hipL[0] + hipR[0]) / 2;
  const topX = (shL[0] + shR[0]) / 2;
  ctx.beginPath();
  ctx.moveTo(hipL[0] - 4, hipL[1]);
  ctx.lineTo(shL[0] - 4, shL[1]);
  ctx.quadraticCurveTo(topX, shL[1] - 8, shR[0] + 4, shR[1]);
  ctx.lineTo(hipR[0] + 4, hipR[1]);
  ctx.quadraticCurveTo(cx, hipL[1] + 10, hipL[0] - 4, hipL[1]);
  ctx.closePath();
  ctx.fillStyle = def.color; ctx.fill(); ctx.stroke();
  // Shadow band on the trailing side + rim highlight on the leading side.
  ctx.beginPath();
  ctx.moveTo(hipL[0] - 4, hipL[1]); ctx.lineTo(shL[0] - 4, shL[1]);
  ctx.lineTo(shL[0] + 14, shL[1] + 6); ctx.lineTo(hipL[0] + 16, hipL[1] - 4);
  ctx.closePath(); ctx.fillStyle = 'rgba(0,0,0,0.22)'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(shR[0] - 2, shR[1] + 8); ctx.lineTo(hipR[0] - 2, hipR[1] - 6);
  ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,240,210,0.75)'; ctx.stroke();
  // Belt + buckle, seams, rivets.
  const w = hwH;
  ctx.fillStyle = '#2A2018'; ctx.fillRect(cx - w * 0.9, hipL[1] - 12, w * 1.8, 12);
  ctx.strokeStyle = def.accent; ctx.lineWidth = 3;
  ctx.strokeRect(cx - 9, hipL[1] - 11, 18, 10);
  ctx.fillStyle = def.accent;
  for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.arc(cx + i * 26, shL[1] + 34, 2.5, 0, Math.PI * 2); ctx.fill(); }
  ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(cx - w * 0.6, shL[1] + 22); ctx.quadraticCurveTo(cx, shL[1] + 30, cx + w * 0.6, shL[1] + 22); ctx.stroke();
  void lean;
  ctx.restore();
}
