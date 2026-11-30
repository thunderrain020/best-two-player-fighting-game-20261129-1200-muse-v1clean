// Panels: Training Lab (bottom-left), Move Codex overlay, pause, title screen.
import { text, outlineText, panel, pill } from './text.js';
import { FIGHTERS } from '../data/fighters.js';
import { movesFor } from '../data/moves.js';
export function drawTrainingPanel(ctx, lines) {
  panel(ctx, 36, 520, 420, 118, 'rgba(20,16,14,0.9)', '#7FE8FF');
  let y = 548;
  lines.forEach((line, i) => {
    const wrapped = wrapLine(line, 46);
    wrapped.forEach((wline, j) => {
      text(ctx, wline, 52, y, i === 0 && j === 0 ? 16 : 14, i === 0 && j === 0 ? '#7FE8FF' : '#E8DCC8', 'left', i === 0 && j === 0 ? 900 : 700);
      y += 24;
    });
  });
}
function wrapLine(str, maxChars) {
  if (str.length <= maxChars) return [str];
  const words = str.split(' ');
  const out = [];
  let line = '';
  for (const w of words) {
    if ((line + w).length > maxChars) { out.push(line.trim()); line = ''; }
    line += w + ' ';
  }
  if (line.trim()) out.push(line.trim());
  return out;
}
export function drawCodex(ctx, fighterIdx) {
  ctx.fillStyle = 'rgba(10,8,8,0.82)'; ctx.fillRect(0, 0, 1280, 720);
  panel(ctx, 240, 60, 800, 600, '#1E1815', '#D9A441');
  outlineText(ctx, 'MOVE CODEX', 640, 116, 36, '#FFE9A8', 'center', 900);
  FIGHTERS.forEach((f, i) => {
    const x = 270 + i * 128;
    pill(ctx, x, 132, 116, 30, i === fighterIdx ? f.color : 'rgba(255,255,255,0.12)');
    text(ctx, f.name.split(' ')[0].toUpperCase(), x + 58, 152, 12, '#FFF', 'center', 900);
  });
  const f = FIGHTERS[fighterIdx];
  text(ctx, `${f.name} — ${f.title}`, 640, 196, 18, '#FFF', 'center', 900);
  const moves = movesFor(f.id);
  text(ctx, 'MOVE', 280, 228, 13, '#7FE8FF', 'left', 900);
  text(ctx, 'START / ACTIVE / RECOVER', 640, 228, 13, '#7FE8FF', 'center', 900);
  text(ctx, 'BLOCK   REACH   DMG', 1010, 228, 13, '#7FE8FF', 'right', 900);
  moves.forEach((m, i) => {
    const y = 258 + i * 46;
    text(ctx, m.name, 280, y, 16, '#FFF', 'left', 800);
    text(ctx, `${m.s}F  /  ${m.a}F  /  ${m.r}F`, 640, y, 16, '#E8DCC8', 'center', 700);
    text(ctx, `${m.block >= 0 ? '+' : ''}${m.block}      ${m.reach.toFixed(1)}m      ${m.dmg}`, 1010, y, 16, '#E8DCC8', 'right', 700);
    text(ctx, m.kind.toUpperCase(), 280, y + 20, 11, f.accent, 'left', 700);
  });
  text(ctx, 'C / ESC — CLOSE     ·     ← → — SWITCH FIGHTER', 640, 620, 14, '#C9BFA8', 'center', 700);
}
export function drawPause(ctx) {
  ctx.fillStyle = 'rgba(10,8,8,0.7)'; ctx.fillRect(0, 0, 1280, 720);
  outlineText(ctx, 'PAUSED', 640, 330, 54, '#FFE9A8', 'center', 900);
  text(ctx, 'P1: WASD + F/G/H/T/R      ·      P2: ARROWS + J/K/L/U/O', 640, 380, 16, '#FFF', 'center', 700);
  text(ctx, 'C — MOVE CODEX     ·     H — HITBOXES (TRAINING)     ·     ESC — RESUME', 640, 412, 14, '#C9BFA8', 'center', 700);
}
export function drawTitle(ctx, t) {
  outlineText(ctx, 'ANVIL & SILK', 640, 250, 84, '#F2C14E', 'center', 900);
  outlineText(ctx, 'LANTERN RING', 640, 330, 52, '#FFE9A8', 'center', 900);
  text(ctx, 'A TWO-PLAYER TECHNICAL FIGHTING GAME', 640, 372, 18, '#FFF', 'center', 700);
  text(ctx, 'SIX DUELISTS  ·  FRAME DATA  ·  JUST GUARD  ·  HEAT & SUPER ARTS', 640, 404, 14, '#C9BFA8', 'center', 700);
  if (Math.floor(t / 30) % 2 === 0) text(ctx, 'PRESS ENTER — CHOOSE YOUR DUELISTS', 640, 470, 20, '#FFE9A8', 'center', 900);
  text(ctx, '1P — WASD + F/G/H/T/R      ·      2P — ARROWS + J/K/L/U/O      ·      C — CODEX', 640, 540, 14, '#E8DCC8', 'center', 700);
  text(ctx, 'BEST OF 3  ·  99 SECONDS  ·  FIRST TO 2 ROUNDS', 640, 568, 13, '#C9BFA8', 'center', 700);
}
