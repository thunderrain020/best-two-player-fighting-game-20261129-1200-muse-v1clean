// Dedicated Character & Arena Select + Feat Draft screen (full-screen, S3 dimmed).
import { FIGHTERS } from '../data/fighters.js';
import { ARENAS } from '../data/arenas.js';
import { movesFor } from '../data/moves.js';
import { text, outlineText, pill, panel } from './text.js';
import { drawFighterLayer, poseFor, LAYER_W, LAYER_CX } from './fighter-draw.js';
import { makeFighter } from '../entities/fighter.js';
export function drawSelect(ctx, app, t, draft) {
  // Title scrim so rain streaks never cross the title/header text.
  ctx.fillStyle = 'rgba(26,22,20,0.55)'; ctx.fillRect(240, 20, 800, 72);
  outlineText(ctx, 'CHOOSE YOUR DUELISTS', 640, 62, 40, '#FFE9A8', 'center', 900);
  text(ctx, 'P1 — WASD + F/G/H/T/R      ·      P2 — ARROWS + J/K/L/U/O', 640, 78, 14, '#C9BFA8', 'center', 700);
  // 6 portrait cards in a 2x3 centre grid (x=380..900, y=96..340).
  const cw = 164, ch = 112, gap = 14;
  for (let i = 0; i < 6; i++) {
    const col = i % 3, row = Math.floor(i / 3);
    const x = 380 + col * (cw + gap), y = 96 + row * (ch + gap);
    const f = FIGHTERS[i];
    const sel = app.p1Pick === i || app.p2Pick === i;
    panel(ctx, x, y, cw, ch, sel ? '#3A2A24' : 'rgba(26,22,20,0.85)', sel ? f.color : 'rgba(255,255,255,0.2)');
    ctx.fillStyle = f.color; ctx.fillRect(x + 10, y + 10, 34, 34);
    ctx.fillStyle = '#1A1614'; ctx.font = '900 22px "Trebuchet MS", sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(f.name[0], x + 27, y + 34);
    text(ctx, f.name.toUpperCase(), x + 52, y + 26, 12, '#FFF', 'left', 900);
    text(ctx, f.title.toUpperCase(), x + 52, y + 42, 9, '#C9BFA8', 'left', 700);
    text(ctx, `SPD ${f.speed.toFixed(1)}  ·  HT ${f.height}`, x + 10, y + 66, 11, '#E8DCC8', 'left', 700);
    text(ctx, f.gear.toUpperCase() + ' · ' + f.weapon.toUpperCase(), x + 10, y + 86, 10, f.accent, 'left', 800);
    if (app.p1Pick === i) { pill(ctx, x + cw - 44, y + ch - 28, 36, 20, '#C93B32'); text(ctx, 'P1', x + cw - 26, y + ch - 13, 12, '#FFF', 'center', 900); }
    if (app.p2Pick === i) { pill(ctx, x + cw - 44, y + ch - 28, 36, 20, '#3462B8'); text(ctx, 'P2', x + cw - 26, y + ch - 13, 12, '#FFF', 'center', 900); }
  }
  // 6 arena pills (y=352) with distinct short labels.
  const ARENA_SHORT = ['WHARF', 'KILN', 'PAGODA', 'FORGE', 'GARDEN', 'MARKET'];
  for (let i = 0; i < 6; i++) {
    const x = 380 + i * 90, y = 352;
    pill(ctx, x, y, 82, 30, app.stagePick === i ? '#D9A441' : 'rgba(26,22,20,0.85)', '#D9A441');
    text(ctx, ARENA_SHORT[i], x + 41, y + 20, 11, app.stagePick === i ? '#1A1614' : '#FFE9A8', 'center', 900);
  }
  // Centre summary under the arena pills.
  text(ctx, `${FIGHTERS[app.p1Pick].name}  VS  ${FIGHTERS[app.p2Pick].name}`, 640, 420, 20, '#FFF', 'center', 900);
  text(ctx, `STAGE: ${ARENAS[app.stagePick].name}  ·  BEST OF 3  ·  99s`, 640, 446, 14, '#C9BFA8', 'center', 700);
  text(ctx, 'ENTER — FIGHT     ·     T — TRAINING LAB     ·     C — MOVE CODEX', 640, 478, 14, '#FFE9A8', 'center', 800);
  // Matchup line: each pick's longest-reach move, longer one first — never hardcoded.
  const m1 = movesFor(FIGHTERS[app.p1Pick].id).reduce((a, b) => (b.reach > a.reach ? b : a));
  const m2 = movesFor(FIGHTERS[app.p2Pick].id).reduce((a, b) => (b.reach > a.reach ? b : a));
  const hi = m1.reach >= m2.reach ? m1 : m2, lo = m1.reach >= m2.reach ? m2 : m1;
  text(ctx, `MATCHUP: ${hi.name} ${hi.reach.toFixed(1)}m OUT-RANGES ${lo.name} ${lo.reach.toFixed(1)}m`, 640, 498, 13, '#7FE8FF', 'center', 800);
  // P1 / P2 full-body previews + 5-row frame tables (x=40..360 & x=920..1240, y=96..540).
  drawPreview(ctx, app.p1Pick, 200, 1, t);
  drawPreview(ctx, app.p2Pick, 1080, -1, t);
  drawFrameTable(ctx, app.p1Pick, 40, 'P1 · ' + FIGHTERS[app.p1Pick].name.toUpperCase());
  drawFrameTable(ctx, app.p2Pick, 920, 'P2 · ' + FIGHTERS[app.p2Pick].name.toUpperCase());
  // 3-card Feat Draft (y=560..675).
  if (draft) drawDraftRow(ctx, draft, t);
  text(ctx, 'ARROWS / WASD — CHOOSE    ·    ENTER — CONFIRM    ·    1/2/3 — DRAFT A FEAT', 640, 700, 13, '#C9BFA8', 'center', 700);
}
function drawPreview(ctx, idx, cx, facing, t) {
  const f = makeFighter(FIGHTERS[idx].id, 0, cx);
  f.facing = facing;
  const pose = poseFor(f, t);
  const layer = drawFighterLayer(f, pose, t);
  const s = 0.52;
  ctx.drawImage(layer, cx - (LAYER_CX * s), 340 - 472 * s, LAYER_W * s, 480 * s);
  text(ctx, FIGHTERS[idx].name.toUpperCase(), cx, 356, 16, '#FFF', 'center', 900);
}
function drawFrameTable(ctx, idx, x, title) {
  panel(ctx, x, 372, 320, 168, 'rgba(26,22,20,0.88)', 'rgba(255,255,255,0.25)');
  text(ctx, title, x + 14, 394, 13, '#FFE9A8', 'left', 900);
  const moves = movesFor(FIGHTERS[idx].id).slice(0, 5);
  moves.forEach((m, i) => {
    const y = 416 + i * 24;
    text(ctx, m.name, x + 14, y, 12, '#FFF', 'left', 800);
    text(ctx, `${m.s}F/${m.a}F/${m.r}F  ${m.block >= 0 ? '+' : ''}${m.block}  ${m.reach.toFixed(1)}m`, x + 306, y, 12, '#E8DCC8', 'right', 700);
  });
}
function drawDraftRow(ctx, draft, t) {
  text(ctx, 'FEAT DRAFT — PICK ONE', 640, 556, 15, '#F2C14E', 'center', 900);
  draft.offered.forEach((feat, i) => {
    const x = 340 + i * 210, y = 566;
    const picked = draft.picked[0] === feat || draft.picked[1] === feat;
    panel(ctx, x, y, 196, 100, picked ? '#3A2A24' : 'rgba(26,22,20,0.9)', picked ? '#F2C14E' : 'rgba(255,255,255,0.25)');
    text(ctx, `[${i + 1}] ${feat.name}`, x + 12, y + 26, 12, '#FFE9A8', 'left', 900);
    text(ctx, feat.tag, x + 184, y + 90, 9, '#7FE8FF', 'right', 800);
    wrapText(ctx, feat.text, x + 12, y + 48, 172, 13);
  });
  void t;
}
function wrapText(ctx, str, x, y, maxW, size) {
  ctx.font = `700 ${size}px "Trebuchet MS", sans-serif`;
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  const words = str.split(' ');
  let line = '', yy = y;
  for (const w of words) {
    if (ctx.measureText(line + w).width > maxW) { ctx.fillStyle = '#E8DCC8'; ctx.fillText(line, x, yy); line = ''; yy += 16; }
    line += w + ' ';
  }
  ctx.fillStyle = '#E8DCC8'; ctx.fillText(line, x, yy);
}
