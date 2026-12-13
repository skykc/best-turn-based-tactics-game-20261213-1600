// Player actions and the turn loop. Every action checks AP, range and line
// of sight with the same numbers the preview printed, then logs the result.
import { dist, hasLos } from './grid.js';
import { reachable } from './path.js';
import { resolveAttack, dealDamage, hitPreview } from './combat.js';
import { heroes, enemies, pushLog, startChapter } from './state.js';
import { ABILITY_BY_ID } from '../data/abilities.js';
import { addStatus, tickStatus } from './status.js';
import { changeMorale, panicApPenalty } from './morale.js';
import { runEnemyPhase } from './ai.js';
import { flavorLine } from '../data/loglines.js';
import { CHAPTERS } from '../data/chapters.js';
import { overwatchFire } from './overwatch.js';
import { promoteSquad } from './promote.js';

export function refreshAp(game, side) {
  for (const u of game.battle.units) {
    if (!u.alive || u.side !== side) continue;
    tickStatus(game, u, dealDamage);
    u.ap = Math.max(0, u.maxAp - u.status.stun - panicApPenalty(u));
    if (u.status.stun > 0) u.status.stun--;
    u.moved = false; u.overwatch = false;
    u.bonusCover = 0; u.bonusHit = 0;
    for (const k of Object.keys(u.cd)) if (u.cd[k] > 0) u.cd[k]--;
  }
}
export function doMove(game, unit, x, y) {
  if (unit.ap < 1) return false;
  const reach = reachable(game, unit, unit.dashBudget || undefined);
  if (!reach.cost.has(`${x},${y}`)) return false;
  unit.x = x; unit.y = y; unit.ap -= 1; unit.moved = true; unit.dashBudget = 0;
  pushLog(game, `${unit.name} moves to (${x},${y}). AP left ${unit.ap}.`);
  return true;
}
export function doAttack(game, unit, target) {
  if (unit.ap < 1 || dist(unit, target) > unit.range || !hasLos(game.battle.map, unit, target)) return false;
  unit.ap -= 1;
  resolveAttack(game, unit, target);
  checkBattleEnd(game);
  return true;
}
export function doOverwatch(game, unit) {
  if (unit.ap < 1) return false;
  unit.ap -= 1; unit.overwatch = true;
  pushLog(game, `${unit.name} on OVERWATCH (range ${unit.range}, -15 hit).`);
  return true;
}
export function doAbility(game, unit, abilityId, target) {
  const ab = ABILITY_BY_ID[abilityId];
  if (!ab || unit.ap < ab.ap || (unit.cd[abilityId] || 0) > 0) return false;
  if (ab.kind === 'dmg' || ab.kind === 'debuff') {
    if (!target || target.side === unit.side || dist(unit, target) > ab.range) return false;
    if (!hasLos(game.battle.map, unit, target)) return false;
  }
  if (ab.kind === 'heal' && target && dist(unit, target) > ab.range) return false;
  unit.ap -= ab.ap;
  unit.cd[abilityId] = ab.cd;
  if (ab.kind === 'dmg') {
    resolveAttack(game, unit, target, {
      power: ab.power, range: ab.range, status: ab.status,
      statusStacks: ab.status ? 2 : 1,
      ignoreArmor: abilityId === 'ledger-strike' || abilityId === 'rain',
      hitBonus: abilityId === 'aimed-shot' ? 20 : 0,
      critBonus: abilityId === 'aimed-shot' ? unit.crit : 0,
    });
  } else if (ab.kind === 'debuff') {
    addStatus(game, target, ab.status, ab.power);
    pushLog(game, `${unit.name} uses ${ab.name} on ${target.name}.`);
  } else if (ab.kind === 'heal') {
    const t = target && target.side === unit.side ? target : unit;
    if (abilityId === 'balance') {
      for (const h of heroes(game)) h.hp = Math.min(h.maxHp, h.hp + ab.power);
      pushLog(game, `${unit.name} balances the books: squad +${ab.power} HP.`);
    } else {
      t.hp = Math.min(t.maxHp, t.hp + ab.power);
      if (abilityId === 'cleanse') t.status = { burn: 0, poison: 0, stun: 0, slow: 0, mark: 0 };
      pushLog(game, `${unit.name} uses ${ab.name}: ${t.name} +${ab.power} HP (${t.hp}/${t.maxHp}).`);
    }
  } else if (ab.kind === 'dash') {
    unit.dashBudget = unit.move + ab.power;
    unit.ap += 1; // the dash itself is the move; refund so doMove can spend it
    pushLog(game, `${unit.name} uses ${ab.name}: move budget ${unit.dashBudget}.`);
  } else if (ab.kind === 'overwatch') {
    unit.overwatch = true;
    pushLog(game, `${unit.name} uses ${ab.name}: overwatch ready.`);
  } else if (ab.kind === 'buff') {
    if (abilityId === 'rally') for (const h of heroes(game)) changeMorale(game, h, 15, 'rally');
    else if (abilityId === 'second-wind' || abilityId === 'signal' || abilityId === 'echo') unit.ap += 1;
    else if (ab.power >= 15) unit.bonusCover = ab.power;
    else if (ab.power >= 2) unit.bonusArmor = (unit.bonusArmor || 0) + ab.power;
    else unit.bonusHit = 10;
    pushLog(game, `${unit.name} uses ${ab.name} (${ab.desc}).`);
  }
  checkBattleEnd(game);
  return true;
}
export function endPlayerTurn(game) {
  if (game.battle.phase !== 'player') return;
  game.battle.phase = 'enemy';
  pushLog(game, `— Enemy phase, turn ${game.battle.turn}. ${flavorLine(game.rng)}`);
  refreshAp(game, 'enemy');
  runEnemyPhase(game, { onEnemyMove: (enemy) => overwatchFire(game, enemy) });
  if (checkBattleEnd(game)) return;
  game.battle.turn++;
  game.totals.turns++;
  if (game.battle.turn > game.battle.chapter.turnLimit) {
    game.screen = 'defeat';
    game.battle.phase = 'lost';
    pushLog(game, `Turn limit ${game.battle.chapter.turnLimit} reached. The ash collects.`);
    return;
  }
  game.battle.phase = 'player';
  refreshAp(game, 'hero');
  const first = heroes(game).find((u) => u.ap > 0) || heroes(game)[0];
  if (first) game.battle.selectedUid = first.uid;
  game.battle.previewUid = null;
  pushLog(game, `— Turn ${game.battle.turn}/${game.battle.chapter.turnLimit}. Your move, Captain.`);
  checkBattleEnd(game);
}
export function checkBattleEnd(game) {
  if (game.screen !== 'battle') return true;
  if (!enemies(game).length) {
    game.totals.chaptersWon = Math.max(game.totals.chaptersWon, game.chapterIdx + 1);
    promoteSquad(game);
    game.screen = game.chapterIdx >= CHAPTERS.length - 1 ? 'victory' : 'chapter-won';
    game.battle.phase = 'won';
    pushLog(game, `${game.battle.chapter.name} taken in ${game.battle.turn} turns.`);
    return true;
  }
  if (!heroes(game).length) {
    game.screen = 'defeat';
    game.battle.phase = 'lost';
    pushLog(game, 'The Ledger Company is wiped out. The ash keeps the city.');
    return true;
  }
  return false;
}
export function nextChapter(game) {
  if (game.chapterIdx + 1 < CHAPTERS.length) startChapter(game, game.chapterIdx + 1);
}
export { hitPreview };
