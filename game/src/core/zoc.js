// Zone of control: tiles beside a living enemy. Entering one costs +2 move,
// priced into the highlight numbers instead of surprising the player.
import { neighbours, key } from './grid.js';
export function zocTiles(game, side) {
  const set = new Set();
  for (const u of game.battle.units) {
    if (!u.alive || u.side === side) continue;
    for (const [x, y] of neighbours(u.x, u.y)) set.add(key(x, y));
  }
  return set;
}
export const ZOC_COST = 2;
