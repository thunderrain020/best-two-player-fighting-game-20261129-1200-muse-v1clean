// Articulated fighter renderer: multi-segment skeleton, dynamic lean, bent knees,
// asymmetric arms, trailing cloth — never a capsule/stick doll. Draws to an
// offscreen layer so hit-flash can tint the silhouette white/gold.
import { FLOOR_Y, INK } from '../core/constants.js';
import { makeLayer } from './canvas.js';
import { drawHead } from './head.js';
import { drawLeg, drawArm, drawTorso } from './limbs.js';
import { drawWeapon, drawCloth } from './weapons.js';
import { drawDowned } from './downed.js';
import { contactShadow } from './stage.js';
import { rad } from '../core/math.js';
// Fighter layer: 540 wide so the 120px wrench and the downed body (which
// span ~270px from centre) are never clipped by the layer edge.
export const LAYER_W = 540;
export const LAYER_H = 480;
export const LAYER_CX = 270;
export function poseFor(f, t) {
  const p = { lean: 6, crouch: 0, attack: 0, guard: false, hit: false, down: false, win: false, jump: false };
  const wob = Math.sin(t * 0.05 + f.idlePhase) * 2;
  const baseLean = f.def.id === 'kaelen' ? 20 : 6;
  p.lean = baseLean + wob;
  if (f.pose === 'attack' && f.move) {
    const ph = f.moveT < f.move.s ? 0 : f.moveT < f.move.s + f.move.a ? 1 : 0.5;
    p.attack = ph; p.lean = ph === 1 ? 20 : 14;
  } else if (f.pose === 'hit') { p.hit = true; p.lean = -15; }
  else if (f.pose === 'guard') { p.guard = true; p.lean = 2; }
  else if (f.pose === 'down') { p.down = true; }
  else if (f.pose === 'win') { p.win = true; p.lean = -4; }
  else if (f.pose === 'jump') { p.jump = true; p.lean = 10; }
  else if (f.pose === 'walk') { p.lean = 10 + Math.sin(f.walkPhase) * 3; }
  if (f.crouching) { p.crouch = 1; p.lean = 12; }
  return p;
}
function joints(f, pose, t) {
  const def = f.def;
  const crouchDrop = pose.crouch || def.build === 'crouched' ? 26 : 0;
  const hipOff = { broad: 12, stocky: 6, lean: -6, tall: -12, slim: 0, crouched: 25 }[def.build] || 0;
  const hipY = -195 + crouchDrop + hipOff;
  const shY = hipY - 135;
  const headY = shY - 38 + (def.build === 'crouched' ? 15 : 0);
  const lean = rad(pose.lean);
  const hip = [0, hipY];
  const rot = (x, y) => {
    const dx = x - hip[0], dy = y - hip[1];
    return [hip[0] + dx * Math.cos(lean) - dy * Math.sin(lean), hip[1] + dx * Math.sin(lean) + dy * Math.cos(lean)];
  };
  const shF = rot(34, shY), shB = rot(-34, shY), shC = rot(0, shY);
  const head = rot(4, headY);
  const step = Math.sin(f.walkPhase) * 6;
  const j = {
    hip, hipL: [-26, hipY], hipR: [26, hipY], shF, shB, shC, head,
    kneeF: [62, -95 + crouchDrop], footF: [58 + step, 0],
    kneeB: [-30, -98 + crouchDrop], footB: [-72 - step, 0],
    shY, headY,
  };
  if (pose.attack === 1) {
    j.elbowF = [78, shY + 6]; j.handF = [128, shY + 26];
    j.elbowB = [-52, shY + 34]; j.handB = [-72, shY + 72];
  } else if (pose.attack === 0.5) {
    j.elbowF = [62, shY + 30]; j.handF = [92, shY + 62];
    j.elbowB = [-48, shY + 40]; j.handB = [-58, shY + 84];
  } else if (pose.guard) {
    // Hands up at CHEST height to guard — never up by the face.
    j.elbowF = [52, shY + 52]; j.handF = [44, shY + 46];
    j.elbowB = [16, shY + 56]; j.handB = [20, shY + 50];
  } else if (pose.hit) {
    j.elbowF = [-6, shY + 20]; j.handF = [-34, shY + 48];
    j.elbowB = [-52, shY + 10]; j.handB = [-78, shY + 44];
  } else if (pose.win) {
    j.elbowF = [52, shY + 66]; j.handF = [56, hipY + 34];
    j.elbowB = [-40, shY + 30]; j.handB = [-34, hipY + 34];
  } else {
    const sw = Math.sin(t * 0.05 + f.idlePhase) * 5;
    j.elbowF = [52, shY + 52]; j.handF = [46 + sw, shY + 96];
    j.elbowB = [-48, shY + 48]; j.handB = [-40 - sw, shY + 92];
  }
  return j;
}
export function drawFighterLayer(f, pose, t) {
  if (!f._layer) f._layer = makeLayer(LAYER_W, LAYER_H);
  const c = f._layer.getContext('2d');
  c.clearRect(0, 0, LAYER_W, LAYER_H);
  c.save();
  c.translate(LAYER_CX, 472);
  c.scale(f.facing, 1);
  if (pose.down) { drawDowned(c, f, t); c.restore(); return f._layer; }
  const j = joints(f, pose, t);
  drawCloth(c, f, j.hip, t);
  // Bram (kiln-door panel) and Vespera (floating bell-cowl) have no legs.
  if (f.def.id !== 'bram' && f.def.id !== 'vespera') {
    drawLeg(c, j.hipL, j.kneeB, j.footB, f.def, true);
    drawLeg(c, j.hipR, j.kneeF, j.footF, f.def, false);
  }
  drawArm(c, j.shB, j.elbowB, j.handB, f.def, true);
  drawTorso(c, j.hip, j.shC, f.def);
  // Neck first: jaw (head centre +10px) to the shoulder line, so heads never float.
  drawHead(c, f, j.head[0], j.head[1], rad(pose.lean), 1.12, j.shY - j.headY);
  drawArm(c, j.shF, j.elbowF, j.handF, f.def, false);
  const wAngle = pose.attack === 1 ? -0.08 : pose.win ? 0.35 : pose.guard ? 0.3 : 0.55;
  drawWeapon(c, f, j.handF, wAngle);
  c.restore();
  return f._layer;
}
function ctxFill(c, def) { void c; void def; }
export function drawFighter(ctx, f, pose, t, scale) {
  const s = scale || 1;
  const layer = drawFighterLayer(f, pose, t);
  const w = LAYER_W * s, h = LAYER_H * s;
  // Vespera floats: her bell-cowl hangs 14px above the floor.
  const lift = f.def.id === 'vespera' ? 14 : 0;
  ctx.drawImage(layer, f.x - LAYER_CX * s, FLOOR_Y - 472 * s - lift, w, h);
  if (f.flash > 0) {
    const flash = makeLayer(LAYER_W, LAYER_H);
    const fc = flash.getContext('2d');
    fc.drawImage(layer, 0, 0);
    fc.globalCompositeOperation = 'source-atop';
    fc.globalAlpha = 0.45;
    fc.fillStyle = '#FFE9A8';
    fc.fillRect(0, 0, LAYER_W, LAYER_H);
    ctx.drawImage(flash, f.x - LAYER_CX * s, FLOOR_Y - 472 * s - lift, w, h);
  }
  contactShadow(ctx, f.x, 90 * s);
}
export function fighterTopY(f) {
  // Analytic top: head centre -66px (h=38 head), plus headgear overhang per fighter.
  const gearTop = { sora: 0, kaelen: 18, bram: 0, yanmei: 12, vespera: 24, taro: 24 }[f.def.id] || 0;
  const hipOff = { broad: 12, stocky: 6, lean: -6, tall: -12, slim: 0, crouched: 25 }[f.def.build] || 0;
  const lift = f.def.id === 'vespera' ? 14 : 0;
  const crouch = f.def.build === 'crouched' ? 26 : 0;
  return FLOOR_Y - (368 + 66 + gearTop - hipOff + lift - crouch);
}
