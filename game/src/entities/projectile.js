// Projectiles: mist waves, bell rings, lantern embers — slow zoner tools.
export function makeProjectiles() { return []; }
export function spawnProjectile(list, x, y, vx, owner, dmg, color, kind) {
  list.push({ x, y, vx, owner, dmg, color, kind: kind || 'wave', t: 0, life: 180, r: 16 });
}
export function stepProjectiles(list) {
  for (let i = list.length - 1; i >= 0; i--) {
    const p = list[i];
    p.x += p.vx; p.t += 1;
    if (p.t > p.life || p.x < -40 || p.x > 1320) list.splice(i, 1);
  }
}
export function projectileBox(p) { return { x: p.x - p.r, y: p.y - p.r, w: p.r * 2, h: p.r * 2, kind: 'proj' }; }
