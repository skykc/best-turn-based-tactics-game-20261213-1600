// All 96 abilities, merged from the four ability pages.
import { ABILITIES_A } from './abilities-a.js';
import { ABILITIES_B } from './abilities-b.js';
import { ABILITIES_C } from './abilities-c.js';
import { ABILITIES_D } from './abilities-d.js';
export const ABILITIES = [...ABILITIES_A, ...ABILITIES_B, ...ABILITIES_C, ...ABILITIES_D];
export const ABILITY_BY_ID = Object.fromEntries(ABILITIES.map((a) => [a.id, a]));
