// Frame-data helpers: advantage, punish windows, whiff detection for the read caller.
export function frameAdvantage(move) { return move.block; }
export function isPunishable(move) { return move.block <= -10; }
export function punishWindow(move) { return Math.max(0, -move.block - 6); }
export function whiffNote(att, def) {
  if (!att.move) return '';
  const ph = att.moveT < att.move.s ? 'startup' : att.moveT < att.move.s + att.move.a ? 'active' : 'recovery';
  if (ph !== 'recovery') return '';
  const left = att.move.s + att.move.a + att.move.r - att.moveT;
  return `WHIFF PUNISHED · ${left}f INTO ${att.move.r}f RECOVERY`;
}
export function frameMeterText(f) {
  if (!f.move) return 'S— / A— / R—';
  return `S${f.move.s} / A${f.move.a} / R${f.move.r}`;
}
export function moveSummary(move) {
  return `${move.name} · ${move.s}F / ${move.a}F / ${move.r}F · ${move.block >= 0 ? '+' : ''}${move.block} ON BLOCK · ${move.reach.toFixed(1)}m`;
}
