// Combat arithmetic, shown before it is rolled. The preview breakdown is
// the same object the attack resolves with, so the printed HIT% is honest:
// 85 base - cover + flank + elevation + mark - range, clamped 5..98.
import { terrainAt } from '../data/terrain.js';
import { dist, hasLos, neighbours } from './grid.js';
import { rollInt, chance } from './rng.js';
import { pushLog } from './state.js';
import { addStatus } from './status.js';
import { changeMorale } from './morale.js';
import { HIT_VERBS, MISS_VERBS } from '../data/loglines.js';

export function isFlanked(game, attacker, target) {
  // Flank: an ally of the attacker stands beside the target on a different
  // side than the attacker approaches from.
  const sides = new Set();
  for (const [x, y] of neighbours(target.x, target.y)) {
    const u = game.battle.units.find((v) => v.alive && v.x === x && v.y === y);
    if (u && u.side === attacker.side && u.uid !== attacker.uid) sides.add(`${x - target.x},${y - target.y}`);
  }
  return sides.size > 0;
}
export function hitPreview(game, attacker, target, opts = {}) {
  const map = game.battle.map;
  const tTerr = terrainAt(map, target.x, target.y);
  const aTerr = terrainAt(map, attacker.x, attacker.y);
  const d = dist(attacker, target);
  const parts = [{ label: 'base', value: 85 }];
  const cover = Math.min(60, tTerr.cover + (target.bonusCover || 0));
  if (cover) parts.push({ label: `${tTerr.name} cover`, value: -cover });
  if (isFlanked(game, attacker, target)) parts.push({ label: 'flank', value: 10 });
  const elev = (aTerr.elev - tTerr.elev) * 5;
  if (elev) parts.push({ label: elev > 0 ? 'high ground' : 'low ground', value: elev });
  if (target.status.mark) parts.push({ label: `mark x${target.status.mark}`, value: target.status.mark * 4 });
  if (d > 4) parts.push({ label: `range ${d}`, value: -(d - 4) * 3 });
  if (attacker.bonusHit) parts.push({ label: 'aim bonus', value: attacker.bonusHit });
  if (opts.hitBonus) parts.push({ label: opts.hitLabel || 'ability', value: opts.hitBonus });
  if (opts.overwatch) parts.push({ label: 'overwatch', value: -15 });
  const raw = parts.reduce((s, p) => s + p.value, 0);
  const hit = Math.max(5, Math.min(98, raw));
  const armor = Math.max(0, target.armor + (target.bonusArmor || 0) - (opts.ignoreArmor ? 99 : 0));
  const flankDmg = isFlanked(game, attacker, target) ? 2 : 0;
  const base = opts.power != null ? [opts.power, opts.power] : attacker.dmg;
  const dmgLo = Math.max(1, base[0] + flankDmg - armor);
  const dmgHi = Math.max(1, base[1] + flankDmg - armor);
  return {
    hit, parts, dmgLo, dmgHi, crit: attacker.crit + (opts.critBonus || 0),
    cover, flank: flankDmg > 0, distance: d,
    inRange: d <= (opts.range ?? attacker.range) && hasLos(map, attacker, target),
    text: `HIT ${hit}% = ` + parts.map((p, i) => i === 0 ? `${p.value} ${p.label}` : `${p.value >= 0 ? '+' : '−'}${Math.abs(p.value)} ${p.label}`).join(' '),
  };
}
export function dealDamage(game, target, amount, source, attacker = null) {
  if (!target.alive || amount <= 0) return 0;
  const dealt = Math.min(target.hp, amount);
  target.hp -= dealt;
  if (attacker?.side === 'hero') game.totals.dealt += dealt;
  if (target.side === 'hero') game.totals.taken += dealt;
  game.floaters.push({ x: target.x, y: target.y, text: `-${dealt}`, color: target.side === 'hero' ? '#ff7b72' : '#ffd166', t: 0 });
  if (target.hp <= 0) killUnit(game, target, attacker);
  else if (source !== 'burn' && source !== 'poison') changeMorale(game, target, -4, `hit for ${dealt}`);
  return dealt;
}
export function killUnit(game, target, attacker) {
  target.alive = false; target.hp = 0;
  pushLog(game, `${target.name} falls. The ledger closes a line.`);
  game.floaters.push({ x: target.x, y: target.y, text: 'DOWN', color: '#ffffff', t: 0 });
  if (target.side === 'enemy') {
    game.totals.kills++;
    if (attacker) changeMorale(game, attacker, 8, 'a kill');
  } else {
    game.totals.casualties++;
    const h = game.squad.find((s) => s.name === target.name);
    if (h) h.alive = false;
    for (const u of game.battle.units) if (u.alive && u.side === 'hero') changeMorale(game, u, -12, `${target.name} is down`);
  }
}
export function resolveAttack(game, attacker, target, opts = {}) {
  const pv = hitPreview(game, attacker, target, opts);
  const verb = HIT_VERBS[Math.floor(game.rng() * HIT_VERBS.length)];
  if (!chance(game.rng, pv.hit)) {
    const mv = MISS_VERBS[Math.floor(game.rng() * MISS_VERBS.length)];
    pushLog(game, `${attacker.name} ${mv} ${target.name} (HIT ${pv.hit}% missed).`);
    game.floaters.push({ x: target.x, y: target.y, text: 'MISS', color: '#b9a488', t: 0 });
    return { hit: false, preview: pv, dealt: 0 };
  }
  let dmg = rollInt(game.rng, pv.dmgLo, pv.dmgHi);
  const crit = chance(game.rng, pv.crit);
  if (crit) dmg = Math.round(dmg * 1.5);
  pushLog(game, `${attacker.name} ${verb} ${target.name} for ${dmg}${crit ? ' CRIT' : ''} (HIT ${pv.hit}%, ${pv.dmgLo}-${pv.dmgHi} dmg).`);
  const dealt = dealDamage(game, target, dmg, 'attack', attacker);
  const st = opts.status || attacker.statusOnHit;
  if (st && target.alive) addStatus(game, target, st, opts.statusStacks || 1);
  return { hit: true, crit, preview: pv, dealt };
}
