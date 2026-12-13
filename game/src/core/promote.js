// Between districts the squad rests a night in the taken streets: full HP,
// +1 level (+6 max HP, +1 damage) carried into the next chapter.
import { heroes } from './state.js';
export function promoteSquad(game) {
  for (const u of heroes(game)) {
    const h = game.squad.find((s) => s.name === u.name);
    if (h) { h.level = u.level + 1; h.hp = u.maxHp + 6; }
  }
}
