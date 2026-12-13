// Fourteen enemy kinds, merged from the two covenant pages.
import { ENEMIES_A } from './enemies-a.js';
import { ENEMIES_B } from './enemies-b.js';
export const ENEMIES = [...ENEMIES_A, ...ENEMIES_B];
export const ENEMY_BY_ID = Object.fromEntries(ENEMIES.map((e) => [e.id, e]));
