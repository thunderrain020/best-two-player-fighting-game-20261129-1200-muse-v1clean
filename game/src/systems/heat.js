// Heat / Super tiers: EMBER (100) / BLAZE (200) / INFERNO (300).
export const HEAT_NAMES = ['—', 'EMBER', 'BLAZE', 'INFERNO'];
export const HEAT_COLORS = ['#5A5248', '#E8722A', '#F2A93B', '#FF5A2A'];
export function heatFrac(f) { return Math.min(1, f.heat / 300); }
export function heatTierOf(heat) { return heat >= 300 ? 3 : heat >= 200 ? 2 : heat >= 100 ? 1 : 0; }
export function heatName(f) { return HEAT_NAMES[f.heatTier]; }
export function heatColor(f) { return HEAT_COLORS[f.heatTier]; }
export function canSuper(f) { return f.heat >= 100; }
export function superCost() { return 100; }
