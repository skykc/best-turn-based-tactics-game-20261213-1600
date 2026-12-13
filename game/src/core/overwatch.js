// Overwatch resolution during the enemy phase: the first watching hero in
// range and line of sight fires at -15 hit, exactly as the button promised.
import { dist, hasLos } from './grid.js';
import { heroes, pushLog } from './state.js';
import { resolveAttack } from './combat.js';
export function overwatchFire(game, enemy) {
  for (const h of heroes(game)) {
    if (h.overwatch && enemy.alive && dist(h, enemy) <= h.range && hasLos(game.battle.map, h, enemy)) {
      h.overwatch = false;
      pushLog(game, `${h.name} OVERWATCH fire on ${enemy.name}!`);
      resolveAttack(game, h, enemy, { overwatch: true });
      return true;
    }
  }
  return false;
}
