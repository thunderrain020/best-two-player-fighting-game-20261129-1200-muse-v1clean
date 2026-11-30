// Stage props: mid-ground silhouettes (crane, furnace, moon, chains, lanterns,
// stalls) and foreground props (lantern posts, tapestries, rain, anvil, barrel).
// Far layer (0.35).
export function drawFarProps(ctx, stage) {
  ctx.save(); ctx.fillStyle = '#241A18'; ctx.strokeStyle = '#241A18';
  if (stage.props === 'crane') {
    ctx.globalAlpha = 0.35;
    for (const r of [[60, 240, 90, 140], [200, 200, 70, 180], [900, 220, 80, 160], [1050, 260, 120, 120], [150, 180, 10, 200], [1100, 200, 10, 180], [120, 170, 60, 10], [1080, 190, 60, 10]]) ctx.fillRect(r[0], r[1], r[2], r[3]);
  } else if (stage.props === 'furnace') {
    ctx.globalAlpha = 0.35; ctx.fillStyle = '#1E1210';
    ctx.beginPath(); ctx.arc(640, 330, 190, Math.PI, 0); ctx.fill();
    ctx.fillRect(450, 330, 380, 90);
  } else if (stage.props === 'moon') {
    // Moon is a light disc: full alpha in the far layer.
    ctx.globalAlpha = 0.85; ctx.fillStyle = '#E8F0F8';
    ctx.beginPath(); ctx.arc(960, 150, 95, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 0.35; ctx.strokeStyle = '#1B263B'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(960, 150, 125, 0, 6.3); ctx.stroke();
  } else if (stage.props === 'anvil') {
    ctx.globalAlpha = 0.35;
    for (let i = 0; i < 4; i++) { ctx.fillRect(180 + i * 260, 60, 8, 200); ctx.fillRect(176 + i * 260, 250, 16, 10); }
  } else {
    ctx.globalAlpha = 0.35; ctx.fillStyle = '#2E1E33';
    for (let i = 0; i < 5; i++) { ctx.fillRect(120 + i * 230, 200, 120, 120); ctx.beginPath(); ctx.moveTo(110 + i * 230, 200); ctx.lineTo(180 + i * 230, 160); ctx.lineTo(250 + i * 230, 200); ctx.closePath(); ctx.fill(); }
  }
  ctx.restore();
}
export function drawMidProps(ctx, stage, t) {
  ctx.save(); ctx.globalAlpha = 0.85; ctx.fillStyle = '#241A18'; ctx.strokeStyle = '#241A18';
  if (stage.props === 'crane') {
    ctx.fillRect(120, 90, 28, 290); ctx.fillRect(50, 130, 240, 14);
    ctx.beginPath(); ctx.moveTo(50, 130); ctx.lineTo(180, 60); ctx.lineTo(290, 130); ctx.closePath(); ctx.fill();
    ctx.fillRect(1020, 160, 24, 220); ctx.fillRect(1100, 130, 20, 250);
    ctx.beginPath(); ctx.moveTo(1020, 160); ctx.lineTo(1080, 110); ctx.lineTo(1140, 160); ctx.closePath(); ctx.fill();
    ctx.fillRect(880, 300, 260, 10);
  } else if (stage.props === 'furnace') {
    const fg = ctx.createRadialGradient(640, 330, 20, 640, 330, 190);
    fg.addColorStop(0, '#FFD27A'); fg.addColorStop(0.5, '#FF7A2A'); fg.addColorStop(1, 'rgba(255,90,20,0)');
    ctx.fillStyle = fg; ctx.beginPath(); ctx.arc(640, 330, 190, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 0.35;
    for (let i = 0; i < 8; i++) { ctx.fillRect(500 + i * 36, 340, 4, 70); }
  } else if (stage.props === 'moon') {
    ctx.globalAlpha = 0.35; ctx.strokeStyle = '#1B263B'; ctx.lineWidth = 5;
    for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(820 + i * 8, 300); ctx.lineTo(700 + i * 8, 420); ctx.stroke(); }
  } else if (stage.props === 'lanterns') {
    ctx.globalAlpha = 0.85; ctx.fillStyle = '#F2D06B';
    for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(140 + i * 200, 130 + (i % 2) * 40, 34, 0, Math.PI * 2); ctx.fill(); }
  }
  ctx.restore();
}
export function drawForeground(ctx, stage, t) {
  // Near posts framing both edges (wharf / pagoda / forge).
  if (stage.id === 'wharf' || stage.id === 'pagoda' || stage.id === 'forge') {
    ctx.globalAlpha = 0.85; ctx.fillStyle = '#14100E';
    ctx.fillRect(0, 420, 70, 300); ctx.fillRect(1210, 420, 70, 300);
    ctx.globalAlpha = 1;
  }
  if (stage.id === 'wharf') {
    ctx.fillStyle = stage.glow;
    ctx.beginPath(); ctx.arc(35, 414, 20, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(1245, 414, 20, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(180, 140); ctx.lineTo(1100, 140); ctx.strokeStyle = 'rgba(20,16,14,0.6)'; ctx.lineWidth = 2; ctx.stroke();
    for (let i = 0; i < 12; i++) {
      const x = 220 + i * 74;
      ctx.fillStyle = i % 2 ? '#C93B32' : '#D9A441';
      ctx.beginPath(); ctx.moveTo(x, 140); ctx.lineTo(x + 22, 140); ctx.lineTo(x + 11, 162); ctx.closePath(); ctx.fill();
    }
  }
  if (stage.id === 'kiln') {
    ctx.fillStyle = '#7A4A3A';
    ctx.fillRect(40, 180, 60, 200); ctx.fillRect(1180, 180, 60, 200);
    ctx.fillStyle = '#D9A441';
    for (let i = 0; i < 3; i++) { ctx.fillRect(52, 210 + i * 56, 36, 8); ctx.fillRect(1192, 210 + i * 56, 36, 8); }
  }
  if (stage.id === 'pagoda') {
    ctx.strokeStyle = 'rgba(200,220,245,0.5)'; ctx.lineWidth = 2;
    for (let i = 0; i < 24; i++) {
      const x = (i * 137 + t * 3) % 1400 - 60;
      ctx.beginPath(); ctx.moveTo(x, 60); ctx.lineTo(x - 40, 260); ctx.stroke();
    }
  }
  if (stage.id === 'forge') {
    ctx.fillStyle = '#2A1E18';
    ctx.beginPath(); ctx.moveTo(90, 640); ctx.lineTo(150, 640); ctx.lineTo(140, 600); ctx.lineTo(100, 600); ctx.closePath(); ctx.fill();
    ctx.fillRect(1120, 590, 70, 50);
    ctx.strokeStyle = '#14100E'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(1050, 60); ctx.lineTo(1050, 300); ctx.stroke();
  }
  if (stage.id === 'garden') {
    // Near-silhouette bushes + stones at the bottom corners.
    ctx.fillStyle = '#16241A';
    ctx.beginPath(); ctx.moveTo(0, 720); ctx.lineTo(0, 650); ctx.quadraticCurveTo(110, 610, 210, 660); ctx.lineTo(250, 720); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(1280, 720); ctx.lineTo(1280, 650); ctx.quadraticCurveTo(1170, 610, 1070, 660); ctx.lineTo(1030, 720); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.arc(60, 700, 26, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(1220, 700, 26, 0, Math.PI * 2); ctx.fill();
  }
  if (stage.id === 'market') {
    // Near-silhouette stall posts + awning corners at the frame edges.
    ctx.fillStyle = '#1E1218';
    ctx.fillRect(0, 580, 70, 140); ctx.fillRect(1210, 580, 70, 140);
    ctx.beginPath(); ctx.moveTo(0, 580); ctx.lineTo(90, 580); ctx.lineTo(45, 540); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(1190, 580); ctx.lineTo(1280, 580); ctx.lineTo(1235, 540); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#3A2430'; ctx.fillRect(8, 640, 54, 40); ctx.fillRect(1218, 640, 54, 40);
  }
}
