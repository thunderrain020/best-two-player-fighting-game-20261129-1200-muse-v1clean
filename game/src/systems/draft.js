// Feat Draft flow: three cards offered, one picked per player, applied as buffs.
import { draftThree } from '../data/feats.js';
export function makeDraft(seed) { return { offered: draftThree(seed || 7), picked: [null, null], step: 0 }; }
export function pickFeat(draft, side, index) {
  draft.picked[side] = draft.offered[index] || null;
  draft.step += 1;
}
export function applyFeat(fighter, feat) {
  if (!feat) return;
  fighter.feats.push(feat.id);
  if (feat.id === 'ember-heart') fighter.heat = Math.min(300, fighter.heat + 100);
  if (feat.id === 'anvil-stance') fighter.guard = 140;
  if (feat.id === 'kiln-blood') fighter.comeback = true;
}
export function draftDone(draft) { return draft.picked[0] && draft.picked[1]; }
