// Movement: Dijkstra over terrain costs. Zone of control is priced in, not
// hidden: stepping beside an enemy costs +2, and the highlight shows it.
import { terrainAt } from '../data/terrain.js';
import { neighbours, key } from './grid.js';
import { unitAt } from './state.js';
import { zocTiles, ZOC_COST } from './zoc.js';
export { zocTiles };
export function movePoints(unit) {
  return Math.max(1, unit.move - unit.status.slow * 2);
}
export function reachable(game, unit, budget = movePoints(unit)) {
  const zoc = zocTiles(game, unit.side);
  const cost = new Map([[key(unit.x, unit.y), 0]]);
  const prev = new Map();
  const queue = [[0, unit.x, unit.y]];
  while (queue.length) {
    queue.sort((a, b) => a[0] - b[0]);
    const [c, x, y] = queue.shift();
    if (c > (cost.get(key(x, y)) ?? Infinity)) continue;
    for (const [nx, ny] of neighbours(x, y)) {
      const t = terrainAt(game.battle.map, nx, ny);
      if (t.blocks) continue;
      const occ = unitAt(game, nx, ny);
      if (occ && occ.uid !== unit.uid) continue;
      let step = t.cost;
      if (zoc.has(key(nx, ny)) && !(nx === unit.x && ny === unit.y)) step += ZOC_COST;
      const nc = c + step;
      if (nc <= budget && nc < (cost.get(key(nx, ny)) ?? Infinity)) {
        cost.set(key(nx, ny), nc);
        prev.set(key(nx, ny), key(x, y));
        queue.push([nc, nx, ny]);
      }
    }
  }
  cost.delete(key(unit.x, unit.y));
  return { cost, prev };
}
export function pathTo(reach, unit, x, y) {
  const path = [];
  let k = key(x, y);
  while (k && k !== key(unit.x, unit.y)) {
    const [px, py] = k.split(',').map(Number);
    path.unshift([px, py]);
    k = reach.prev.get(k);
  }
  return path;
}
