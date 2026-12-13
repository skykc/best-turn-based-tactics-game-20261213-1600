// Headless playtest: a greedy bot must be able to WIN the campaign and a
// passive bot must LOSE, proving both ends of the game are reachable with
// the exact engine the browser runs. Usage: node tools/playtest.mjs
import { newCampaign, startChapter, heroes, enemies } from '../game/src/core/state.js';
import { doMove, doAttack, doAbility, endPlayerTurn, nextChapter } from '../game/src/core/actions.js';
import { reachable } from '../game/src/core/path.js';
import { dist, hasLos } from '../game/src/core/grid.js';
import { terrainAt } from '../game/src/data/terrain.js';
import { ABILITY_BY_ID } from '../game/src/data/abilities.js';
import { SCALE } from '../game/src/data/stats.js';

function greedyHero(game, u) {
  let guard = 0;
  while (u.alive && u.ap > 0 && game.screen === 'battle' && guard++ < 6) {
    const foes = enemies(game);
    if (!foes.length) return;
    // Medic duty first: heal anyone under 40%.
    const healId = u.abilities.find((id) => ABILITY_BY_ID[id]?.kind === 'heal');
    const hurt = heroes(game).filter((h) => h.hp < h.maxHp * 0.4)
      .sort((a, b) => a.hp / a.maxHp - b.hp / b.maxHp)[0];
    if (healId && hurt && dist(u, hurt) <= ABILITY_BY_ID[healId].range && u.ap >= ABILITY_BY_ID[healId].ap) {
      if (doAbility(game, u, healId, hurt)) continue;
    }
    const inRange = foes.filter((e) => dist(u, e) <= u.range && hasLos(game.battle.map, u, e))
      .sort((a, b) => a.hp - b.hp);
    if (inRange.length) {
      const target = inRange[0];
      const dmgId = u.abilities.find((id) => {
        const ab = ABILITY_BY_ID[id];
        return ab?.kind === 'dmg' && ab.power >= 10 && u.ap >= ab.ap && !(u.cd[id] > 0)
          && dist(u, target) <= ab.range;
      });
      if (dmgId && doAbility(game, u, dmgId, target)) continue;
      if (doAttack(game, u, target)) continue;
      return;
    }
    // Move toward the nearest foe, preferring cover and stopping in range.
    const target = foes.slice().sort((a, b) => dist(u, a) - dist(u, b))[0];
    const reach = reachable(game, u);
    let best = null, bestScore = Infinity;
    for (const [k, c] of reach.cost) {
      const [x, y] = k.split(',').map(Number);
      const d = Math.abs(x - target.x) + Math.abs(y - target.y);
      const cover = terrainAt(game.battle.map, x, y).cover;
      const score = Math.max(0, d - u.range) * 10 + d - cover / 10 + c * 0.1;
      if (score < bestScore) { bestScore = score; best = [x, y]; }
    }
    if (!best || !doMove(game, u, best[0], best[1])) return;
  }
}
function playCampaign(seed, bot) {
  const game = newCampaign(seed);
  startChapter(game, 0);
  let steps = 0;
  while (steps++ < 400) {
    if (game.screen === 'chapter-won') { nextChapter(game); continue; }
    if (game.screen !== 'battle') break;
    if (bot === 'greedy') for (const u of heroes(game)) greedyHero(game, u);
    if (game.screen === 'battle') endPlayerTurn(game);
  }
  return game;
}
console.log('SCALE', JSON.stringify(SCALE));
let wins = 0;
for (const seed of [1, 2, 3, 4, 5]) {
  const g = playCampaign(seed, 'greedy');
  const won = g.screen === 'victory';
  if (won) wins++;
  console.log(`greedy seed=${seed}: ${g.screen} chaptersWon=${g.totals.chaptersWon} kills=${g.totals.kills} casualties=${g.totals.casualties} dealt=${g.totals.dealt} taken=${g.totals.taken} turns=${g.totals.turns}`);
}
const passive = playCampaign(1, 'passive');
console.log(`passive seed=1: ${passive.screen} chaptersWon=${passive.totals.chaptersWon} casualties=${passive.totals.casualties} turns=${passive.totals.turns}`);
console.log(`RESULT greedy wins ${wins}/5, passive ${passive.screen === 'defeat' ? 'loses as required' : 'DID NOT LOSE'}`);
if (wins === 0 || passive.screen !== 'defeat') process.exitCode = 1;
