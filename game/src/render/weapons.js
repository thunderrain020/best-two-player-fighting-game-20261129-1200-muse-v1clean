// Weapons + trailing cloth: held low and forward, never across the wearer's face.
import { INK } from '../core/constants.js';
export function drawWeapon(ctx, f, hand, angle) {
  const def = f.def;
  ctx.save();
  ctx.translate(hand[0], hand[1]);
  ctx.rotate(angle);
  ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.lineJoin = 'round';
  if (def.weapon === 'wrench') {
    ctx.fillStyle = '#8A8F96';
    ctx.beginPath(); ctx.roundRect(-6, -9, 80, 18, 8); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(80, 0, 15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#2A2018'; ctx.beginPath(); ctx.arc(80, 0, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#D9A441'; ctx.beginPath(); ctx.arc(10, 0, 4, 0, Math.PI * 2); ctx.fill();
  } else if (def.weapon === 'claws') {
    ctx.strokeStyle = '#C8D2DC'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath(); ctx.moveTo(0, i * 8); ctx.quadraticCurveTo(32, i * 10 - 8, 52, i * 11 - 20); ctx.stroke();
    }
  } else if (def.weapon === 'buckler') {
    ctx.fillStyle = '#7A6A55';
    ctx.beginPath(); ctx.arc(10, 0, 28, 0, Math.PI * 2); ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
    ctx.fillStyle = '#D9A441'; ctx.beginPath(); ctx.arc(10, 0, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ctx.beginPath(); ctx.arc(10 + Math.cos(a) * 18, Math.sin(a) * 18, 3, 0, Math.PI * 2); ctx.fill();
    }
  } else if (def.weapon === 'censer') {
    ctx.strokeStyle = '#8A6A2A'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(22, 18); ctx.stroke();
    ctx.fillStyle = '#D9B84A';
    ctx.beginPath(); ctx.ellipse(42, 32, 20, 25, 0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#8A8F96'; ctx.beginPath(); ctx.arc(42, 6, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (def.weapon === 'halberd') {
    ctx.fillStyle = '#6B4A2A'; ctx.beginPath(); ctx.roundRect(-5, -110, 10, 150, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#C9A227';
    ctx.beginPath(); ctx.moveTo(0, -150); ctx.lineTo(16, -108); ctx.lineTo(0, -118); ctx.lineTo(-16, -108); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -120); ctx.quadraticCurveTo(26, -110, 22, -92); ctx.quadraticCurveTo(8, -100, 0, -104); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (def.weapon === 'tonfa') {
    ctx.fillStyle = '#D94E28';
    ctx.beginPath(); ctx.roundRect(-4, -6, 52, 12, 5); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.roundRect(30, -2, 12, 26, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#F2C14E'; ctx.beginPath(); ctx.arc(48, 0, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }
  ctx.restore();
}
export function drawCloth(ctx, f, hip, t) {
  const def = f.def;
  const wave = Math.sin(t * 0.08 + hip[1] * 0.01) * 10;
  ctx.save();
  ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.lineJoin = 'round';
  if (def.id === 'kaelen') {
    // Cyan scarf trailing BEHIND the neck, flowing away from the face.
    ctx.fillStyle = '#59D8E8';
    ctx.beginPath();
    ctx.moveTo(hip[0] - 20, hip[1] - 130);
    ctx.quadraticCurveTo(hip[0] - 100, hip[1] - 118 + wave, hip[0] - 172, hip[1] - 86 + wave);
    ctx.quadraticCurveTo(hip[0] - 100, hip[1] - 74 + wave, hip[0] - 24, hip[1] - 106);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (def.id === 'yanmei') {
    ctx.fillStyle = '#D9B84A';
    ctx.beginPath();
    ctx.moveTo(hip[0] - 16, hip[1] - 140);
    ctx.quadraticCurveTo(hip[0] - 70, hip[1] - 150 + wave, hip[0] - 110, hip[1] - 120 + wave);
    ctx.quadraticCurveTo(hip[0] - 60, hip[1] - 110, hip[0] - 18, hip[1] - 118);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#C93B32'; ctx.font = '800 13px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('福', hip[0] - 84, hip[1] - 118 + wave * 0.4);
  } else if (def.id === 'vespera') {
    ctx.fillStyle = def.cloth;
    ctx.beginPath();
    ctx.moveTo(hip[0] - 18, hip[1] - 120);
    ctx.quadraticCurveTo(hip[0] - 70, hip[1] - 60 + wave, hip[0] - 96, hip[1] + 10 + wave);
    ctx.lineTo(hip[0] - 60, hip[1] + 6); ctx.lineTo(hip[0] - 22, hip[1] - 90);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (def.id === 'sora') {
    ctx.fillStyle = def.cloth;
    ctx.beginPath();
    ctx.moveTo(hip[0] - 20, hip[1] - 60);
    ctx.quadraticCurveTo(hip[0] - 60, hip[1] - 20 + wave, hip[0] - 78, hip[1] + 30 + wave);
    ctx.lineTo(hip[0] - 44, hip[1] + 26); ctx.lineTo(hip[0] - 22, hip[1] - 30);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  ctx.restore();
}
