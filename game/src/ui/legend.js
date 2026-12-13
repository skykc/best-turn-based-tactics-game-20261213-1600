// Terrain legend strip under the board: every cover number, readable at a
// glance, so the grid's rules never need a manual.
import { PAL, font } from '../data/palette.js';
import { TERRAIN_LIST } from '../data/terrain.js';
import { BOARD_X } from './layout.js';
export function drawLegend(ctx) {
  let x = BOARD_X;
  const y = 678;
  ctx.textAlign = 'left';
  ctx.fillStyle = PAL.faint; ctx.font = font(12, 900);
  ctx.fillText('TERRAIN', x, y);
  x += 62;
  for (const t of TERRAIN_LIST) {
    ctx.fillStyle = t.color;
    ctx.fillRect(x, y - 11, 16, 14);
    ctx.strokeStyle = 'rgba(0,0,0,0.6)'; ctx.strokeRect(x, y - 11, 16, 14);
    ctx.fillStyle = PAL.dim; ctx.font = font(12, 800);
    const label = t.blocks ? `${t.name} ✕` : `${t.name} ⛨${t.cover}`;
    ctx.fillText(label, x + 20, y);
    x += 26 + ctx.measureText(label).width + 12;
  }
}
