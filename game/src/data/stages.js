// Four atmospheric stages, each with its own sky, props and floor. No reused dark void.
export const STAGES = [
  {
    id: 'wharf', name: 'Lantern Wharf', sky: ['#14101C', '#C98A4E', '#E2A36B'],
    mist: 'rgba(226,196,150,0.45)', floor: '#6B4A32', floorDark: '#4E3524',
    props: 'crane', glow: '#F2C14E', note: 'Golden dusk over the harbour pier.',
  },
  {
    id: 'kiln', name: 'Porcelain Kiln', sky: ['#14101C', '#4A2B26', '#7A4330'],
    mist: 'rgba(214,150,110,0.45)', floor: '#5C3E30', floorDark: '#422A20',
    props: 'furnace', glow: '#FF8A3C', note: 'The furnace core breathes behind the fighters.',
  },
  {
    id: 'pagoda', name: 'Rainy Pagoda Roof', sky: ['#1B263B', '#394D6B', '#5B708E'],
    mist: 'rgba(150,175,210,0.45)', floor: '#31405A', floorDark: '#232E3E',
    props: 'moon', glow: '#D8E6F2', note: 'Storm indigo, moonlit lattice, diagonal rain.',
  },
  {
    id: 'forge', name: 'Basalt Forge', sky: ['#14101C', '#42221E', '#6E3324'],
    mist: 'rgba(220,140,90,0.45)', floor: '#3E2B24', floorDark: '#2A1D17',
    props: 'anvil', glow: '#FF6A2A', note: 'Molten underfloor glow and hanging chains.',
  },
  {
    id: 'garden', name: 'Lantern Garden', sky: ['#16241C', '#3E6B4A', '#C9D68A'],
    mist: 'rgba(200,220,170,0.45)', floor: '#4E5C3E', floorDark: '#37432E',
    props: 'lanterns', glow: '#F2D06B', note: 'Paper lanterns over a moss-stone court.',
  },
  {
    id: 'market', name: 'Ember Market', sky: ['#1B1626', '#6B3A4A', '#E29A6B'],
    mist: 'rgba(230,180,140,0.45)', floor: '#5C3E30', floorDark: '#422A20',
    props: 'stalls', glow: '#F2A44E', note: 'Awning stalls and braziers at dusk.',
  },
];
export function stageById(id) { return STAGES.find((s) => s.id === id) || STAGES[0]; }
export function stageByIndex(i) { return STAGES[i % STAGES.length]; }
