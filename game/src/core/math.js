// Small vector / angle helpers for poses, arcs and particles.
export function rad(deg) { return (deg * Math.PI) / 180; }
export function deg(r) { return (r * 180) / Math.PI; }
export function dist(ax, ay, bx, by) { return Math.hypot(bx - ax, by - ay); }
export function angleTo(ax, ay, bx, by) { return Math.atan2(by - ay, bx - ax); }
export function rot(px, py, cx, cy, a) {
  const c = Math.cos(a), s = Math.sin(a), dx = px - cx, dy = py - cy;
  return [cx + dx * c - dy * s, cy + dx * s + dy * c];
}
export function easeOut(t) { return 1 - (1 - t) * (1 - t); }
export function easeIn(t) { return t * t; }
export function smooth(t) { return t * t * (3 - 2 * t); }
