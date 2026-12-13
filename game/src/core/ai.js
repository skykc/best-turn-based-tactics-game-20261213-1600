// Enemy intent is computed, printed above each enemy, then executed:
// "→ Mara 7 dmg" means exactly that target and that expected damage, so the
// player phase is a puzzle with the answer sheet face-up.
import { dist, hasLos } from './grid.js';
import { reachable, movePoints } from './path.js';
import { hitPreview, resolveAttack, dealDamage } from './combat.js';
import { heroes, enemies, pushLog, makeUnit } from './state.js';
import { ENEMY_BY_ID } from '../data/enemies.js';
import { bossPhase } from '../data/boss.js';
import { addStatus } from './status.js';

export function expectedDamage(game, attacker, target) {
  const pv = hitPreview(game, attacker, target);
  return Math.round(((pv.dmgLo + pv.dmgHi) / 2) * (pv.hit / 100) * (1 + pv.crit / 200));
}
export function enemyIntent(game, enemy) {
  const hs = heroes(game);
  if (!hs.length) return null;
  if (enemy.ai === 'support') {
    const hurt = enemies(game).filter((u) => u.hp < u.maxHp * 0.7 && u.uid !== enemy.uid)
      .sort((a, b) => a.hp / a.maxHp - b.hp / b.maxHp)[0];
    if (hurt) return { kind: 'heal', target: hurt, amount: 10, text: `✚ ${hurt.name.split(' ')[0]} +10` };
  }
  // Prefer a target already in range; else the closest reachable hero.
  const reach = reachable(game, enemy);
  let best = null;
  for (const h of hs) {
    const d = dist(enemy, h);
    const canHitNow = d <= enemy.range && hasLos(game.battle.map, enemy, h);
    const exp = expectedDamage(game, enemy, h);
    const score = (canHitNow ? 1000 : 0) + exp * 10 - d;
    if (!best || score > best.score) best = { target: h, exp, canHitNow, score };
  }
  if (!best) return null;
  return {
    kind: 'attack', target: best.target, amount: best.exp,
    text: `→ ${best.target.name.split(' ')[0]} ${best.exp} dmg`,
    reach,
  };
}
export function allIntents(game) {
  return enemies(game).map((e) => ({ enemy: e, intent: enemyIntent(game, e) }));
}
function moveToward(game, enemy, target) {
  const reach = reachable(game, enemy);
  let bestTile = null, bestScore = Infinity;
  for (const [k, c] of reach.cost) {
    const [x, y] = k.split(',').map(Number);
    const d = Math.abs(x - target.x) + Math.abs(y - target.y);
    const inRange = d <= enemy.range ? 0 : 100;
    const score = inRange + d * 4 + c;
    if (score < bestScore) { bestScore = score; bestTile = [x, y]; }
  }
  // Also consider staying put.
  const stayD = dist(enemy, target);
  if ((stayD <= enemy.range ? 0 : 100) + stayD * 4 <= bestScore) return false;
  if (bestTile) { enemy.x = bestTile[0]; enemy.y = bestTile[1]; return true; }
  return false;
}
export function runEnemyPhase(game, hooks = {}) {
  const order = enemies(game).slice().sort((a, b) => b.speed - a.speed);
  for (const enemy of order) {
    if (!enemy.alive) continue;
    if (enemy.status.stun > 0) {
      enemy.status.stun--;
      pushLog(game, `${enemy.name} is stunned and loses its action.`);
      continue;
    }
    const intent = enemyIntent(game, enemy);
    if (!intent) break;
    if (intent.kind === 'heal') {
      const t = intent.target;
      t.hp = Math.min(t.maxHp, t.hp + 10);
      pushLog(game, `${enemy.name} chants: ${t.name} +10 HP (${t.hp}/${t.maxHp}).`);
      continue;
    }
    const target = intent.target;
    moveToward(game, enemy, target);
    hooks.onEnemyMove?.(enemy);
    if (!enemy.alive) continue; // overwatch may have killed it
    if (target.alive && dist(enemy, target) <= enemy.range && hasLos(game.battle.map, enemy, target)) {
      const phase = enemy.ai === 'boss' ? bossPhase(enemy.hp, enemy.maxHp) : 1;
      resolveAttack(game, enemy, target, {
        status: phase === 3 ? 'burn' : undefined,
        statusStacks: phase === 3 ? 2 : 1,
      });
    } else {
      pushLog(game, `${enemy.name} advances toward ${target.name}.`);
    }
    if (enemy.ai === 'boss') bossUpkeep(game, enemy);
    if (!heroes(game).length) break;
  }
}
function bossUpkeep(game, vhal) {
  const phase = bossPhase(vhal.hp, vhal.maxHp);
  if (phase >= 2 && !game.battle.bossSummoned) {
    game.battle.bossSummoned = true;
    vhal.bonusArmor = 2;
    for (const [x, y] of [[8, 3], [8, 6]]) {
      if (!game.battle.units.some((u) => u.alive && u.x === x && u.y === y)) {
        game.battle.units.push(makeUnit('enemy', ENEMY_BY_ID.hound, 'Cinder Hound', x, y));
      }
    }
    pushLog(game, 'Phase II — The Tolling: Vhal summons 2 Cinder Hounds, armor +2.');
    game.battle.banner = 'Phase II — The Tolling';
  }
  if (phase === 3 && !game.battle.bossPhase3) {
    game.battle.bossPhase3 = true;
    vhal.crit += 20; vhal.speed += 4;
    pushLog(game, 'Phase III — The Burning: Vhal crit +20%, speed +4, attacks ignite x2.');
    game.battle.banner = 'Phase III — The Burning';
  }
  if (phase === 1) {
    for (const h of heroes(game)) if (h.status.mark < 1) addStatus(game, h, 'mark', 1);
  }
}
export { dealDamage, movePoints };
