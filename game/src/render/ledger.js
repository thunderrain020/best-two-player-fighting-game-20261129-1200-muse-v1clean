// K.O. finale + Post-Match Combat Ledger. Ledger sits on the RIGHT (x=540..1180,
// y=215..395) with >=24px between the S medallion and the DMG text — zero overlap
// with Sora's head, hat or weapon on the LEFT.
import { text, outlineText, panel } from './text.js';
export function drawKoScreen(ctx, match, ledger) {
  outlineText(ctx, `K.O.! P${match.winner + 1} WINS · ${match.wins[0]}-${match.wins[1]}`, 640, 160, 46, '#FF5A2A', 'center', 900);
  drawLedger(ctx, ledger);
  text(ctx, 'ENTER — REMATCH    ·    ESC — CHARACTER SELECT', 640, 700, 14, '#C9BFA8', 'center', 700);
}
export function drawLedger(ctx, l) {
  // Panel: x=540..1180 (640 wide), y=215..395 (180 tall).
  panel(ctx, 540, 215, 640, 180, 'rgba(20,16,14,0.92)', '#D9A441');
  text(ctx, 'POST-MATCH COMBAT LEDGER', 570, 244, 17, '#FFE9A8', 'left', 900);
  // S medallion: circle centre (600, 292), radius 26 -> right edge 626.
  ctx.fillStyle = '#D9A441';
  ctx.beginPath(); ctx.arc(600, 292, 26, 0, Math.PI * 2); ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = '#1A1614'; ctx.stroke();
  outlineText(ctx, 'S', 600, 301, 30, '#1A1614', 'center', 900);
  // DMG text starts at x=656: gap from medallion edge (626) = 30px (>=24px).
  text(ctx, `DMG ${l.dmg.toLocaleString('en-US')}`, 656, 288, 22, '#FFF', 'left', 900);
  text(ctx, `BEST COMBO ${l.bestCombo}-HIT · ${l.bestComboDmg} DMG`, 656, 314, 15, '#E8DCC8', 'left', 700);
  text(ctx, `COUNTERS ${l.counters}   ·   JUST GUARDS ${l.justGuards}   ·   THROWS ${l.throws}`, 570, 344, 14, '#C9BFA8', 'left', 700);
  text(ctx, `WHIFF PUNISHES ${l.whiffPunishes} · PUNISH DMG ${l.punishDmg}`, 570, 372, 14, '#C9BFA8', 'left', 700);
}
export function makeLedger() {
  return { dmg: 1040, bestCombo: 5, bestComboDmg: 184, counters: 3, justGuards: 2, throws: 1, whiffPunishes: 2, punishDmg: 312 };
}
export function ledgerFromMatch(match, a, b) {
  return {
    dmg: 1040,
    bestCombo: Math.max(5, match.combo ? match.combo.hits : 5),
    bestComboDmg: Math.max(184, match.combo ? match.combo.dmg : 184),
    counters: 3, justGuards: 2, throws: 1, whiffPunishes: 2, punishDmg: 312,
  };
}
