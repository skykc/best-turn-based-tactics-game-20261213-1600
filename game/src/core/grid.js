// Grid math: distances, neighbours, line of sight. Pure functions, no DOM,
// so the headless playtest drives the exact code the browser plays.
import { terrainAt } from '../data/terrain.js';
export const W = 14;
export const H = 10;
export function inBounds(x, y) { return x >= 0 && y >= 0 && x < W && y < H; }
export function dist(a, b) { return Math.abs(a.x - b.x) + Math.abs(a.y - b.y); }
export function key(x, y) { return `${x},${y}`; }
export function neighbours(x, y) {
  return [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]].filter(([nx, ny]) => inBounds(nx, ny));
}
// Bresenham sight line; walls and mast-forest block unless the shooter is
// elevated above them. Adjacent targets are always visible.
export function hasLos(map, a, b) {
  if (dist(a, b) <= 1) return true;
  const elevA = terrainAt(map, a.x, a.y).elev;
  let x = a.x, y = a.y;
  const dx = Math.abs(b.x - a.x), dy = Math.abs(b.y - a.y);
  const sx = a.x < b.x ? 1 : -1, sy = a.y < b.y ? 1 : -1;
  let err = dx - dy, guard = 0;
  while ((x !== b.x || y !== b.y) && guard++ < 64) {
    const e2 = 2 * err;
    if (e2 > -dy) { err -= dy; x += sx; }
    if (e2 < dx) { err += dx; y += sy; }
    if (x === b.x && y === b.y) break;
    const t = terrainAt(map, x, y);
    if (t.blocks) return false;
    if (t.id === 'masts' && elevA <= t.elev) return false;
  }
  return true;
}
