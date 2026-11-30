// Callouts (y=115..168): at most 1–2 crisp corner callouts, never a full-width
// banner wall. Bottom frame pill (y=654..704): one compact centred pill.
import { text, outlineText, pill, measure } from './text.js';
export function drawCallouts(ctx, match) {
  if (match.read) {
    // THE READ strip: one centred pill naming the read just made (y=168..200).
    // Strings are long, so shrink the font until the line fits the 600px pill.
    let fs = 17;
    while (fs > 11 && measure(ctx, match.read, fs, 800) > 560) fs--;
    pill(ctx, 340, 168, 600, 32, 'rgba(26,22,20,0.85)', '#7FE8FF');
    text(ctx, match.read, 640, 190, fs, '#7FE8FF', 'center', 800);
  }
  if (match.callout && match.callout.t > 0) {
    const c = match.callout;
    if (c.side === 'center') {
      outlineText(ctx, c.text, 640, 152, 30, '#7FE8FF', 'center', 900);
    } else if (c.side === 'left') {
      pill(ctx, 36, 118, 300, 44, 'rgba(26,22,20,0.85)', '#F2C14E');
      outlineText(ctx, c.text, 186, 149, 26, '#FFD27A', 'center', 900);
    } else {
      pill(ctx, 944, 118, 300, 44, 'rgba(26,22,20,0.85)', '#F2C14E');
      outlineText(ctx, c.text, 1094, 149, 26, '#FFD27A', 'center', 900);
    }
  }
  if (match.combo && match.combo.t > 0 && match.combo.hits > 1) {
    const label = `${match.combo.hits}-HIT! · ${match.combo.dmg} DMG`;
    pill(ctx, 944, 118, 300, 44, 'rgba(26,22,20,0.85)', '#F2C14E');
    outlineText(ctx, label, 1094, 149, 26, '#FFD27A', 'center', 900);
  }
}
export function drawFramePill(ctx, f) {
  const label = f.lastMoveName
    ? `${f.lastMoveName} · ${f.lastFrames} · HITSTOP 13f`
    : 'WRENCH CLEAVE · 10F / 3F / 16F · -14 ON BLOCK · 1.2m · HITSTOP 13f';
  const w = Math.min(760, 40 + label.length * 9.2);
  const x = (1280 - w) / 2;
  pill(ctx, x, 658, w, 42, 'rgba(26,22,20,0.92)', '#D9A441');
  text(ctx, label, 640, 686, 17, '#FFE9A8', 'center', 800);
}
export function drawTimeline(ctx, f) {
  if (!f.move) return;
  const m = f.move, total = m.s + m.a + m.r + 80, x0 = 260, w = 760, y = 644;
  const segs = [[m.s, '#59D8E8'], [m.a, '#FF5A2A'], [m.r, '#D9A441'], [40, '#B46BD6'], [40, '#6B7280']];
  let x = x0;
  for (const [n, c] of segs) { ctx.fillStyle = c; ctx.fillRect(x, y, (w * n) / total, 10); x += (w * n) / total; }
  ctx.fillStyle = '#FFF';
  ctx.fillRect(x0 + (w * Math.min(f.moveT, m.s + m.a + m.r)) / total - 1, y - 2, 2, 14);
  text(ctx, 'STARTUP · ACTIVE · RECOVERY · STUN · DOWN', x0, 640, 10, '#E8DCC8', 'left', 700);
}
export function drawKoLine(ctx, label) {
  outlineText(ctx, label, 640, 168, 46, '#FF5A2A', 'center', 900);
}
