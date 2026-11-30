// Particles: spark needles, smoke puffs, metallic/ember shards. Seeded bursts.
import { makeRng } from '../core/rng.js';
export function makeParticles() { return []; }
export function burst(list, x, y, seed, count) {
  const rng = makeRng(seed);
  const n = count || 16;
  for (let i = 0; i < n; i++) {
    const kind = i % 3 === 0 ? 'needle' : i % 3 === 1 ? 'smoke' : 'shard';
    const a = rng() * Math.PI * 2;
    const sp = 2 + rng() * 6;
    list.push({
      x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 2,
      t: 0, life: 14 + Math.floor(rng() * 18), kind,
      size: kind === 'needle' ? 10 + rng() * 10 : 4 + rng() * 8,
      color: kind === 'smoke' ? '#8A7A6A' : kind === 'shard' ? '#D9A441' : '#FFE9A8',
    });
  }
}
export function stepParticles(list) {
  for (let i = list.length - 1; i >= 0; i--) {
    const p = list[i];
    p.x += p.vx; p.y += p.vy; p.vy += 0.25; p.vx *= 0.96; p.t += 1;
    if (p.t > p.life) list.splice(i, 1);
  }
}
export function emberDrift(list, rng, w, y0, y1, n) {
  while (list.length < n) {
    list.push({ x: rng() * w, y: y0 + rng() * (y1 - y0), vy: -0.3 - rng() * 0.5, t: 0, life: 9999, kind: 'ember', size: 2 + rng() * 3, color: '#FFB35C', vx: 0 });
  }
  for (const p of list) { p.y += p.vy; if (p.y < y0 - 10) p.y = y1; }
}
