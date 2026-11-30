// Training Lab: hitbox overlay, frame meter, read caller, dummy controls.
export function makeTraining() {
  return { showHitboxes: true, dummy: 'stand', record: [], read: 'AWAITING INPUT…', frame: 0 };
}
export function trainingRead(t, att, def) {
  if (att.move && att.moveT >= att.move.s + att.move.a) {
    const left = att.move.s + att.move.a + att.move.r - att.moveT;
    t.read = `WHIFF PUNISHED · ${left}f INTO ${att.move.r}f RECOVERY`;
  } else if (def.blocking && def.justGuardT > 0) {
    t.read = 'JUST GUARD! +4f · PARRY WINDOW OPEN';
  } else if (att.move && att.moveT < att.move.s) {
    t.read = `CAUGHT IN STARTUP · ${att.move.name} ${att.move.s}f`;
  } else if (def.pose === 'guard') {
    t.read = 'OPP GUARDING · THROW TO BREAK';
  } else {
    t.read = 'AWAITING INPUT…';
  }
  return t.read;
}
export function trainingPanelLines(t, f) {
  const meter = t.frameText || (f.move ? `S${f.move.s} / A${f.move.a} / R${f.move.r}` : 'S— / A— / R—');
  return [
    'TRAINING LAB',
    `FRAME METER  ${meter}`,
    `READ CALLER: ${t.read}`,
  ];
}
