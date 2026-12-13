// Stacking status effects, all numbered: burn 3/stack, poison 2/stack,
// stun -1 AP/stack, slow -2 move/stack, mark +4 hit taken/stack.
import { pushLog } from './state.js';
import { terrainAt } from '../data/terrain.js';

export const STATUS_INFO = {
  burn:   { label: 'BURN',   per: '3 dmg/turn', color: '#ff8a3d' },
  poison: { label: 'POISON', per: '2 dmg/turn', color: '#7bd88f' },
  stun:   { label: 'STUN',   per: '-1 AP',      color: '#ffd166' },
  slow:   { label: 'SLOW',   per: '-2 move',    color: '#4cc9f0' },
  mark:   { label: 'MARK',   per: '+4 hit taken', color: '#ff6b6b' },
};
export function addStatus(game, unit, kind, stacks) {
  unit.status[kind] = Math.min(5, unit.status[kind] + stacks);
  pushLog(game, `${unit.name}: ${STATUS_INFO[kind].label} x${unit.status[kind]} (${STATUS_INFO[kind].per}).`);
}
export function statusText(unit) {
  return Object.entries(unit.status)
    .filter(([, n]) => n > 0)
    .map(([k, n]) => `${STATUS_INFO[k].label} x${n}`)
    .join('  ');
}
// Ticks at the start of the unit's side phase. Returns damage dealt.
export function tickStatus(game, unit, dealDamage) {
  let total = 0;
  const t = terrainAt(game.battle.map, unit.x, unit.y);
  if (unit.status.burn > 0) { total += dealDamage(game, unit, unit.status.burn * 3, 'burn'); unit.status.burn--; }
  if (unit.status.poison > 0) { total += dealDamage(game, unit, unit.status.poison * 2, 'poison'); unit.status.poison--; }
  if (t.hazard && unit.alive) total += dealDamage(game, unit, t.hazard, 'lava vent');
  if (t.heal && unit.alive && unit.hp < unit.maxHp) {
    unit.hp = Math.min(unit.maxHp, unit.hp + t.heal);
    pushLog(game, `${unit.name} rests at the shrine: +${t.heal} HP (${unit.hp}/${unit.maxHp}).`);
  }
  if (unit.status.mark > 0 && game.battle.phase === 'player' && unit.side === 'enemy') unit.status.mark--;
  return total;
}
