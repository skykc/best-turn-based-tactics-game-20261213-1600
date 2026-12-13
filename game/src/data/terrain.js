// Nine terrain kinds. Every number here is printed on the board or in the
// inspector: cover subtracts from hit chance, elevation adds, cost is what a
// move point buys. A tile you cannot read is a tile you cannot plan on.
export const TERRAIN = {
  '.': { id: 'ash',    name: 'Ash Plain',      cover: 0,  elev: 0, cost: 1, blocks: false, color: '#4d3d31', speck: '#6b5544', desc: 'Open ash. No cover, no mercy.' },
  'r': { id: 'rubble', name: 'Rubble',         cover: 20, elev: 0, cost: 2, blocks: false, color: '#66523e', speck: '#8a6f52', desc: 'Broken masonry. 20 cover, slow going.' },
  '~': { id: 'canal',  name: 'Canal',          cover: 10, elev: -1, cost: 2, blocks: false, color: '#1d565c', speck: '#2a7a80', desc: 'Black water. 10 cover, low ground.' },
  '^': { id: 'roof',   name: 'Rooftop',        cover: 15, elev: 1, cost: 2, blocks: false, color: '#7a4a33', speck: '#9c6547', desc: 'High ground. +5 hit per level above.' },
  'f': { id: 'masts',  name: 'Forest of Masts',cover: 30, elev: 0, cost: 2, blocks: false, color: '#3d5438', speck: '#56754e', desc: 'Sunken masts. 30 cover, blocks sight lines.' },
  'v': { id: 'vent',   name: 'Lava Vent',      cover: 0,  elev: 0, cost: 1, blocks: false, hazard: 3, color: '#57230f', speck: '#ff8a3d', desc: 'Standing here burns: 3 damage a turn.' },
  '=': { id: 'bridge', name: 'Bridge',         cover: 0,  elev: 1, cost: 1, blocks: false, color: '#6b5136', speck: '#8a6b48', desc: 'Raised planks over the canal.' },
  's': { id: 'shrine', name: 'Shrine',         cover: 25, elev: 1, cost: 1, blocks: false, heal: 4, color: '#54432a', speck: '#ffd166', desc: 'Old shrine. 25 cover, heals 4 a turn.' },
  '#': { id: 'wall',   name: 'Standing Wall',  cover: 0,  elev: 2, cost: 99, blocks: true, color: '#241c17', speck: '#3d2f24', desc: 'Impassable. Blocks movement and sight.' },
};
export const TERRAIN_LIST = Object.values(TERRAIN);
export function terrainAt(map, x, y) {
  if (y < 0 || y >= map.length || x < 0 || x >= map[0].length) return TERRAIN['#'];
  return TERRAIN[map[y][x]] || TERRAIN['.'];
}
