// Four atmospheric stages, each with its own sky, props and floor. No reused dark void.
export const STAGES = [
  {
    id: 'wharf', name: 'Lantern Wharf', sky: ['#2A4D69', '#C98A4E', '#E2A36B'],
    mist: 'rgba(226,196,150,0.22)', floor: '#7A5A3E', floorDark: '#5C4230',
    props: 'crane', glow: '#F2C14E', note: 'Golden dusk over the harbour pier.',
  },
  {
    id: 'kiln', name: 'Porcelain Kiln', sky: ['#22181A', '#4A2B26', '#7A4330'],
    mist: 'rgba(214,150,110,0.28)', floor: '#6B4A3C', floorDark: '#4E342A',
    props: 'furnace', glow: '#FF8A3C', note: 'The furnace core breathes behind the fighters.',
  },
  {
    id: 'pagoda', name: 'Rainy Pagoda Roof', sky: ['#1B263B', '#394D6B', '#5B708E'],
    mist: 'rgba(150,175,210,0.30)', floor: '#3A4A63', floorDark: '#2A3648',
    props: 'moon', glow: '#D8E6F2', note: 'Storm indigo, moonlit lattice, diagonal rain.',
  },
  {
    id: 'forge', name: 'Basalt Forge', sky: ['#1A1418', '#42221E', '#6E3324'],
    mist: 'rgba(220,140,90,0.26)', floor: '#4A342C', floorDark: '#33241E',
    props: 'anvil', glow: '#FF6A2A', note: 'Molten underfloor glow and hanging chains.',
  },
  {
    id: 'garden', name: 'Lantern Garden', sky: ['#1E3A2E', '#3E6B4A', '#C9D68A'],
    mist: 'rgba(200,220,170,0.28)', floor: '#5C6B4A', floorDark: '#42503A',
    props: 'lanterns', glow: '#F2D06B', note: 'Paper lanterns over a moss-stone court.',
  },
  {
    id: 'market', name: 'Ember Market', sky: ['#2E1E33', '#6B3A4A', '#E29A6B'],
    mist: 'rgba(230,180,140,0.28)', floor: '#6B4A3C', floorDark: '#4E342A',
    props: 'stalls', glow: '#F2A44E', note: 'Awning stalls and braziers at dusk.',
  },
];
export function stageById(id) { return STAGES.find((s) => s.id === id) || STAGES[0]; }
export function stageByIndex(i) { return STAGES[i % STAGES.length]; }
