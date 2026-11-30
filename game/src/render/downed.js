// Downed fighter: lying flat on the floor — wide torso with belt, bent legs,
// head turned up with X eyes, dropped weapon beside the body.
import { INK } from '../core/constants.js';
export function drawDowned(c, f, t) {
  const def = f.def;
  c.save();
  c.translate(0, -30);
  c.lineWidth = 4; c.strokeStyle = INK;
  c.beginPath();
  c.moveTo(-118, -20); c.lineTo(28, -26); c.lineTo(52, -8); c.lineTo(40, 14); c.lineTo(-108, 16);
  c.closePath(); c.fillStyle = def.color; c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-118, -20); c.lineTo(28, -26); c.lineTo(20, -12); c.lineTo(-110, -6); c.closePath();
  c.fillStyle = 'rgba(0,0,0,0.22)'; c.fill();
  c.beginPath(); c.moveTo(40, 14); c.lineTo(-108, 16); c.lineWidth = 3;
  c.strokeStyle = 'rgba(255,240,210,0.7)'; c.stroke();
  c.fillStyle = '#2A2018'; c.fillRect(-58, -16, 16, 30);
  c.strokeStyle = def.accent; c.lineWidth = 3; c.strokeRect(-58, -16, 16, 30);
  c.strokeStyle = INK; c.lineWidth = 26; c.lineCap = 'round';
  c.beginPath(); c.moveTo(-112, -6); c.lineTo(-158, 2); c.lineTo(-196, 8); c.stroke();
  c.strokeStyle = def.cloth; c.lineWidth = 22;
  c.beginPath(); c.moveTo(-112, -6); c.lineTo(-158, 2); c.lineTo(-196, 8); c.stroke();
  c.strokeStyle = INK; c.lineWidth = 26;
  c.beginPath(); c.moveTo(-110, 10); c.lineTo(-150, 16); c.lineTo(-188, 20); c.stroke();
  c.strokeStyle = def.dark; c.lineWidth = 22;
  c.beginPath(); c.moveTo(-110, 10); c.lineTo(-150, 16); c.lineTo(-188, 20); c.stroke();
  c.fillStyle = '#2A2018';
  c.beginPath(); c.roundRect(-206, -2, 22, 14, 4); c.fill(); c.lineWidth = 3; c.strokeStyle = INK; c.stroke();
  c.beginPath(); c.roundRect(-198, 12, 22, 14, 4); c.fill(); c.stroke();
  c.save(); c.translate(78, -6);
  c.fillStyle = def.skin;
  c.beginPath(); c.arc(0, 0, 26, 0, Math.PI * 2); c.fill(); c.lineWidth = 4; c.strokeStyle = INK; c.stroke();
  c.strokeStyle = INK; c.lineWidth = 3;
  c.beginPath(); c.moveTo(-12, -8); c.lineTo(-4, 0); c.moveTo(-4, -8); c.lineTo(-12, 0); c.stroke();
  c.beginPath(); c.moveTo(6, -8); c.lineTo(14, 0); c.moveTo(14, -8); c.lineTo(6, 0); c.stroke();
  c.fillStyle = def.color;
  c.beginPath(); c.arc(-6, -14, 18, Math.PI, 0); c.fill(); c.stroke();
  c.restore();
  c.strokeStyle = '#C8D2DC'; c.lineWidth = 5; c.lineCap = 'round';
  c.beginPath(); c.moveTo(-30, 34); c.quadraticCurveTo(-6, 26, 10, 18); c.stroke();
  c.beginPath(); c.moveTo(-26, 42); c.quadraticCurveTo(-2, 34, 14, 26); c.stroke();
  c.restore();
  void t;
}
