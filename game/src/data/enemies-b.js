// Enemy kinds 8-14 of 14, including the boss.
export const ENEMIES_B = [
  { id: 'cantor',   name: 'Drowned Cantor',   hp: 19, move: 4, range: 4, dmg: [4, 7],  armor: 1, speed: 10, crit: 5,  glyph: 'c', color: '#4361ee', ai: 'support', desc: 'Heals the Covenant, stuns the squad.' },
  { id: 'golem',    name: 'Ash Golem',        hp: 44, move: 3, range: 1, dmg: [8, 12], armor: 4, speed: 5,  crit: 5,  glyph: 'G', color: '#7f5539', ai: 'melee',   desc: 'A statue that kept the receipts.' },
  { id: 'wraith',   name: 'Smoke Wraith',     hp: 17, move: 6, range: 3, dmg: [6, 9],  armor: 0, speed: 17, crit: 15, glyph: 'w', color: '#b8b8ff', ai: 'ranged',  statusOnHit: 'slow', desc: 'Hard to hit, harder to hold.' },
  { id: 'toll',     name: 'Toll Keeper',      hp: 26, move: 4, range: 3, dmg: [7, 10], armor: 2, speed: 9,  crit: 10, glyph: 'T', color: '#e9c46a', ai: 'ranged',  statusOnHit: 'mark', desc: 'Marks you for the collection.' },
  { id: 'leech',    name: 'Lava Leech',       hp: 14, move: 5, range: 1, dmg: [4, 6],  armor: 0, speed: 13, crit: 5,  glyph: 'l', color: '#d00000', ai: 'melee',   statusOnHit: 'poison', desc: 'Drains morale with every bite.' },
  { id: 'captain',  name: 'Covenant Captain', hp: 34, move: 5, range: 3, dmg: [7, 11], armor: 3, speed: 12, crit: 15, glyph: 'C', color: '#7209b7', ai: 'ranged',  statusOnHit: 'mark', desc: 'Buffs every Covenant unit near her.' },
  { id: 'vhal',     name: 'High Confessor Vhal', hp: 78, move: 4, range: 5, dmg: [9, 13], armor: 3, speed: 13, crit: 15, glyph: 'V', color: '#ff006e', ai: 'boss', statusOnHit: 'mark', desc: 'He reads the ledger aloud. Then burns it.' },
];
