// Morale is a number with teeth: below 25 a unit panics (-1 AP, printed in
// the panel), kills and rallies restore it, casualties drain the whole squad.
import { pushLog, heroes } from './state.js';
export function changeMorale(game, unit, delta, why) {
  const before = unit.morale;
  unit.morale = Math.max(0, Math.min(100, unit.morale + delta));
  if (before >= 25 && unit.morale < 25) pushLog(game, `${unit.name} is PANICKING (morale ${unit.morale}/100, -1 AP).`);
  else if (why) pushLog(game, `${unit.name} morale ${before} -> ${unit.morale} (${why}).`);
}
export function squadMorale(game) {
  const hs = heroes(game);
  if (!hs.length) return 0;
  return Math.round(hs.reduce((s, u) => s + u.morale, 0) / hs.length);
}
export function panicApPenalty(unit) { return unit.morale < 25 ? 1 : 0; }
