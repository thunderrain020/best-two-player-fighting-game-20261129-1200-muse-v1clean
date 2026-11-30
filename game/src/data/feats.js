// Feat Draft: after picking duelists each player drafts one feat card per round.
export const FEATS = [
  { id: 'iron-grip', name: 'IRON GRIP', text: 'Throws deal +30 DMG and break guard 4f sooner.', tag: 'GRAPPLE' },
  { id: 'silk-step', name: 'SILK STEP', text: 'Dashes recover 6f faster; walk speed +12%.', tag: 'MOBILITY' },
  { id: 'ember-heart', name: 'EMBER HEART', text: 'Heat builds 25% faster; Super Arts +10% DMG.', tag: 'HEAT' },
  { id: 'porcelain-skin', name: 'PORCELAIN SKIN', text: 'Chip damage halved; Just Guard window +2f.', tag: 'DEFENSE' },
  { id: 'gale-eye', name: 'GALE EYE', text: 'Counter-hits deal +10% more and add +2f hitstun.', tag: 'READS' },
  { id: 'anvil-stance', name: 'ANVIL STANCE', text: 'Guard-Break gauge +40 max; blocking builds Heat.', tag: 'DEFENSE' },
  { id: 'lantern-luck', name: 'LANTERN LUCK', text: 'First hit of each round deals +50 DMG.', tag: 'OPENING' },
  { id: 'storm-call', name: 'STORM CALL', text: 'Anti-air moves gain +0.3m reach and +15 DMG.', tag: 'ANTI-AIR' },
  { id: 'kiln-blood', name: 'KILN BLOOD', text: 'Below 30% HP, all damage +15% (comeback).', tag: 'COMEBACK' },
];
export function featById(id) { return FEATS.find((f) => f.id === id) || FEATS[0]; }
export function draftThree(seed) {
  const out = [];
  const pool = [...FEATS];
  let s = seed;
  while (out.length < 3 && pool.length) {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    out.push(pool.splice(s % pool.length, 1)[0]);
  }
  return out;
}
