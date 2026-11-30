// Combos: hit counting, damage scaling, combo timer, ledger stats.
export function makeComboState() { return { hits: 0, dmg: 0, best: 0, bestDmg: 0, t: 0 }; }
export function comboHit(c, dmg) {
  c.hits += 1; c.dmg += dmg; c.t = 90;
  if (c.hits > c.best) { c.best = c.hits; c.bestDmg = c.dmg; }
}
export function comboTick(c) {
  if (c.t > 0) { c.t -= 1; if (c.t === 0) { c.hits = 0; c.dmg = 0; } }
}
export function comboText(c) { return c.hits > 1 ? `${c.hits}-HIT! · ${c.dmg} DMG` : ''; }
export function scaledDamage(base, hits) {
  return Math.round(base * Math.max(0.45, 1 - hits * 0.08));
}
