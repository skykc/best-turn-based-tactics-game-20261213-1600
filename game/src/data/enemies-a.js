// Enemy kinds 1-7 of 14, the Ashen Covenant's rank and file.
export const ENEMIES_A = [
  { id: 'thrall',   name: 'Ashen Thrall',    hp: 16, move: 4, range: 1, dmg: [4, 7],  armor: 0, speed: 8,  crit: 5,  glyph: 't', color: '#c1666b', ai: 'melee',   desc: 'Debtors who stopped paying in coin.' },
  { id: 'hound',    name: 'Cinder Hound',    hp: 13, move: 6, range: 1, dmg: [5, 8],  armor: 0, speed: 16, crit: 10, glyph: 'h', color: '#e07a5f', ai: 'melee',   statusOnHit: 'burn', desc: 'Fast, and its bite ignites.' },
  { id: 'pike',     name: 'Covenant Pike',   hp: 22, move: 4, range: 2, dmg: [6, 9],  armor: 2, speed: 9,  crit: 5,  glyph: 'p', color: '#9d4edd', ai: 'melee',   desc: 'Reach 2. Zone of control with teeth.' },
  { id: 'acolyte',  name: 'Ember Acolyte',   hp: 15, move: 4, range: 4, dmg: [5, 8],  armor: 0, speed: 10, crit: 10, glyph: 'a', color: '#ff8a3d', ai: 'ranged',  statusOnHit: 'burn', desc: 'Throws burning scripture.' },
  { id: 'soot',     name: 'Soot Archer',     hp: 16, move: 5, range: 6, dmg: [5, 9],  armor: 0, speed: 12, crit: 15, glyph: 's', color: '#8d99ae', ai: 'ranged',  desc: 'Shoots from the rooftops.' },
  { id: 'revenant', name: 'Chain Revenant',  hp: 28, move: 4, range: 2, dmg: [7, 11], armor: 3, speed: 7,  crit: 5,  glyph: 'r', color: '#6c757d', ai: 'melee',   statusOnHit: 'slow', desc: 'Drags its chains; so will you.' },
  { id: 'stalker',  name: 'Vent Stalker',    hp: 18, move: 6, range: 2, dmg: [6, 10], armor: 1, speed: 15, crit: 20, glyph: 'v', color: '#ef476f', ai: 'melee',   statusOnHit: 'poison', desc: 'Lives in the vents. Poisons politely.' },
];
