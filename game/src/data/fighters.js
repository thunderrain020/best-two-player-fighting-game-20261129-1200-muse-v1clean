// The six fighters: palette, build, gear, stance. Silhouettes never clone each other.
export const FIGHTERS = [
  {
    id: 'sora', name: 'Sora Vance', title: 'Tinsmith Brawler', color: '#C93B32', dark: '#7E211B',
    accent: '#D9A441', skin: '#E8B98D', cloth: '#8C2F28', build: 'stocky', height: 408,
    gear: 'goggles', weapon: 'wrench', stance: 'forward', speed: 3.4, face: [8, 5, 0, 0, 0],
    blurb: 'A lantern-smith who fights with the tools of her trade.',
  },
  {
    id: 'kaelen', name: 'Kaelen Oakhart', title: 'Gale Assassin', color: '#3462B8', dark: '#1D3A72',
    accent: '#59D8E8', skin: '#EFD3B0', cloth: '#22386B', build: 'lean', height: 404,
    gear: 'cowl', weapon: 'claws', stance: 'low', speed: 4.1, face: [9, 3, -0.3, 1, 1],
    blurb: 'Wind at his back, twin claws, never where you last saw him.',
  },
  {
    id: 'bram', name: 'Bram Thorne', title: 'Kiln Grappler', color: '#6B4C35', dark: '#41291B',
    accent: '#C8C2B4', skin: '#D9A986', cloth: '#4A3222', build: 'broad', height: 412,
    gear: 'jawguard', weapon: 'buckler', stance: 'wide', speed: 2.9, face: [6, 4, 0, 0, 0],
    blurb: 'Broad as a kiln door; his anvil-buckler ends arguments.',
  },
  {
    id: 'yanmei', name: 'Yan-Mei Shen', title: 'Porcelain Alchemist', color: '#267A5B', dark: '#14452F',
    accent: '#D9B84A', skin: '#F2D6BC', cloth: '#1B5C44', build: 'slim', height: 406,
    gear: 'talisman', weapon: 'censer', stance: 'upright', speed: 3.5, face: [8, 7, 0, -1, 2],
    blurb: 'Her censer gourd breathes jade smoke; her robe never wrinkles.',
  },
  {
    id: 'vespera', name: 'Vespera Ash', title: 'Bell-Tower Zoner', color: '#5B2C6F', dark: '#33173F',
    accent: '#C9A227', skin: '#E9C6A8', cloth: '#3E2050', build: 'tall', height: 414,
    gear: 'horns', weapon: 'halberd', stance: 'tall', speed: 3.2, face: [8, 4, 0, 0, 4],
    blurb: 'She rings the tower bell once. The fight is usually over.',
  },
  {
    id: 'taro', name: 'Taro Flint', title: 'Rooftop Trickster', color: '#D94E28', dark: '#8C2A12',
    accent: '#F2C14E', skin: '#EFC39A', cloth: '#9C3A1C', build: 'crouched', height: 402,
    gear: 'hat', weapon: 'tonfa', stance: 'crouch', speed: 3.9, face: [8, 6, 0, 0, 3],
    blurb: 'Two ember lanterns, one wide hat, zero honest intentions.',
  },
];
export function fighterById(id) { return FIGHTERS.find((f) => f.id === id) || FIGHTERS[0]; }
export function fighterIndex(id) { return Math.max(0, FIGHTERS.findIndex((f) => f.id === id)); }
