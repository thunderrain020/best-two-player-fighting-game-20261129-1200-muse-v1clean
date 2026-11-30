// Articulated limbs + torso: tapered legs (30px thigh -> 20px calf, knee bulge),
// thick forearms, wide torsos with waist pinch + shoulder mass, 2-tone cel.
import { INK } from '../core/constants.js';
export function limbWidth(def) { return def.build === 'broad' ? 26 : def.build === 'crouched' ? 23 : def.build === 'lean' ? 22 : def.build === 'slim' ? 21 : 24; }
// Torso half-width per build: +12px over V1 so silhouettes differ by BODY.
export function torsoHalfWidth(def) {
  return def.build === 'broad' ? 66 : def.build === 'stocky' ? 60 : def.build === 'tall' ? 56 :
    def.build === 'slim' ? 50 : def.build === 'lean' ? 53 : def.build === 'crouched' ? 53 : 50;
}
export function drawLeg(ctx, hip, knee, foot, def, back) {
  const col = back ? def.dark : def.cloth;
  ctx.save();
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  // Thigh 30px, calf 20px: ink outline first, then colour, per segment.
  ctx.strokeStyle = INK; ctx.lineWidth = 34;
  ctx.beginPath(); ctx.moveTo(hip[0], hip[1]); ctx.lineTo(knee[0], knee[1]); ctx.stroke();
  ctx.lineWidth = 24;
  ctx.beginPath(); ctx.moveTo(knee[0], knee[1]); ctx.lineTo(foot[0], foot[1]); ctx.stroke();
  ctx.strokeStyle = col; ctx.lineWidth = 30;
  ctx.beginPath(); ctx.moveTo(hip[0], hip[1]); ctx.lineTo(knee[0], knee[1]); ctx.stroke();
  ctx.lineWidth = 20;
  ctx.beginPath(); ctx.moveTo(knee[0], knee[1]); ctx.lineTo(foot[0], foot[1]); ctx.stroke();
  // Bent-knee bulge: +8px over the calf half-width.
  ctx.fillStyle = col;
  ctx.beginPath(); ctx.arc(knee[0], knee[1], 18, 0, Math.PI * 2); ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  // Boot / foot: 28px wedge, never a plain tube end.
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
  // Upper arm at build width; forearm a full 24px.
  ctx.strokeStyle = INK; ctx.lineWidth = w + 4;
  ctx.beginPath(); ctx.moveTo(shoulder[0], shoulder[1]); ctx.lineTo(elbow[0], elbow[1]); ctx.stroke();
  ctx.lineWidth = 28;
  ctx.beginPath(); ctx.moveTo(elbow[0], elbow[1]); ctx.lineTo(hand[0], hand[1]); ctx.stroke();
  ctx.strokeStyle = back ? def.dark : def.color; ctx.lineWidth = w;
  ctx.beginPath(); ctx.moveTo(shoulder[0], shoulder[1]); ctx.lineTo(elbow[0], elbow[1]); ctx.stroke();
  ctx.lineWidth = 24;
  ctx.beginPath(); ctx.moveTo(elbow[0], elbow[1]); ctx.lineTo(hand[0], hand[1]); ctx.stroke();
  // Fist: 14px-radius knuckle block.
  ctx.fillStyle = def.skin;
  ctx.beginPath(); ctx.arc(hand[0], hand[1], 14, 0, Math.PI * 2); ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  ctx.restore();
}
export function drawTorso(ctx, hipC, shC, def, lean) {
  // Wide torso: half-width from the build, not a strip between the shoulder points.
  const hwH = torsoHalfWidth(def);
  const hwS = hwH * 0.88;
  const hipL = [hipC[0] - hwH, hipC[1]], hipR = [hipC[0] + hwH, hipC[1]];
  const shL = [shC[0] - hwS, shC[1]], shR = [shC[0] + hwS, shC[1]];
  ctx.save();
  ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.lineJoin = 'round';
  const cx = (hipL[0] + hipR[0]) / 2;
  const topX = (shL[0] + shR[0]) / 2;
  // Waist pinch: sides curve in at mid-torso before flaring to the shoulders.
  const midY = (hipL[1] + shL[1]) / 2;
  const wL = cx - hwH * 0.82, wR = cx + hwH * 0.82;
  ctx.beginPath();
  ctx.moveTo(hipL[0] - 4, hipL[1]);
  ctx.quadraticCurveTo(wL - 6, midY, shL[0] - 4, shL[1]);
  ctx.quadraticCurveTo(topX, shL[1] - 8, shR[0] + 4, shR[1]);
  ctx.quadraticCurveTo(wR + 6, midY, hipR[0] + 4, hipR[1]);
  ctx.quadraticCurveTo(cx, hipL[1] + 10, hipL[0] - 4, hipL[1]);
  ctx.closePath();
  ctx.fillStyle = def.color; ctx.fill(); ctx.stroke();
  // Shoulder mass: rounded caps at both shoulders.
  ctx.beginPath(); ctx.arc(shL[0] - 2, shL[1] + 4, 14, 0, Math.PI * 2); ctx.fillStyle = def.color; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(shR[0] + 2, shR[1] + 4, 14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  // Shadow band on the trailing side + rim highlight on the leading side.
  ctx.beginPath();
  ctx.moveTo(hipL[0] - 4, hipL[1]); ctx.lineTo(shL[0] - 4, shL[1]);
  ctx.lineTo(shL[0] + 14, shL[1] + 6); ctx.lineTo(hipL[0] + 16, hipL[1] - 4);
  ctx.closePath(); ctx.fillStyle = 'rgba(0,0,0,0.22)'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(shR[0] - 2, shR[1] + 8); ctx.lineTo(hipR[0] - 2, hipR[1] - 6);
  ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,240,210,0.75)'; ctx.stroke();
  // Sora's smith apron: darker front panel with straps, over the torso.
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
