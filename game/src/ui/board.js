// The board: terrain with printed cover, move tiles in teal, attack-range
// tiles in red, the selected unit ringed in gold, walls bounding a map that
// visibly ends.
import { PAL, font } from '../data/palette.js';
import { terrainAt } from '../data/terrain.js';
import { TILE, BOARD_X, BOARD_Y, rr } from './layout.js';
import { reachable, movePoints } from '../core/path.js';
import { dist, hasLos } from '../core/grid.js';
import { selected, enemies } from '../core/state.js';

function speck(ctx, x, y, color, seed) {
  ctx.fillStyle = color;
  for (let i = 0; i < 5; i++) {
    const px = x + ((seed * 37 + i * 23) % 48) + 4;
    const py = y + ((seed * 53 + i * 17) % 48) + 4;
    ctx.fillRect(px, py, 3, 3);
  }
}
export function drawBoard(ctx, game) {
  const b = game.battle;
  ctx.fillStyle = '#100c0a';
  rr(ctx, BOARD_X - 6, BOARD_Y - 6, 14 * TILE + 12, 10 * TILE + 12, 10); ctx.fill();
  ctx.strokeStyle = PAL.panelEdge; ctx.lineWidth = 2; ctx.stroke();
  const sel = selected(game);
  const reach = sel && sel.side === 'hero' && sel.ap > 0 && b.phase === 'player'
    ? reachable(game, sel, sel.dashBudget || movePoints(sel)) : null;
  for (let y = 0; y < 10; y++) for (let x = 0; x < 14; x++) {
    const t = terrainAt(b.map, x, y);
    const px = BOARD_X + x * TILE, py = BOARD_Y + y * TILE;
    ctx.fillStyle = t.color;
    ctx.fillRect(px, py, TILE, TILE);
    speck(ctx, px, py, t.speck, x * 10 + y);
    if (t.id === 'canal' || t.id === 'bridge') {
      ctx.strokeStyle = 'rgba(120,220,230,0.35)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(px + 6, py + 20); ctx.lineTo(px + TILE - 6, py + 20);
      ctx.moveTo(px + 6, py + 36); ctx.lineTo(px + TILE - 6, py + 36); ctx.stroke();
    }
    if (t.id === 'vent') {
      ctx.fillStyle = PAL.ember;
      ctx.beginPath(); ctx.arc(px + 28, py + 28, 9, 0, 7); ctx.fill();
      ctx.fillStyle = PAL.emberHot;
      ctx.beginPath(); ctx.arc(px + 28, py + 28, 4, 0, 7); ctx.fill();
    }
    if (t.id === 'shrine') {
      ctx.fillStyle = PAL.gold; ctx.font = font(20, 900); ctx.textAlign = 'center';
      ctx.fillText('✦', px + 28, py + 36);
    }
    if (t.id === 'masts') {
      ctx.strokeStyle = '#5a4632'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(px + 28, py + 50); ctx.lineTo(px + 28, py + 6); ctx.stroke();
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(px + 14, py + 16); ctx.lineTo(px + 42, py + 16); ctx.stroke();
    }
    if (t.id === 'wall') {
      ctx.fillStyle = '#17110d'; ctx.fillRect(px + 3, py + 3, TILE - 6, TILE - 6);
      ctx.strokeStyle = '#4a382a'; ctx.lineWidth = 2;
      ctx.strokeRect(px + 8, py + 8, TILE - 16, TILE - 16);
    }
    ctx.strokeStyle = 'rgba(0,0,0,0.45)'; ctx.lineWidth = 1;
    ctx.strokeRect(px + 0.5, py + 0.5, TILE - 1, TILE - 1);
    if (t.cover > 0) {
      ctx.fillStyle = 'rgba(242,228,207,0.85)'; ctx.font = font(11, 800); ctx.textAlign = 'left';
      ctx.fillText(`⛨${t.cover}`, px + 4, py + 14);
    }
    if (t.elev > 0 && !t.blocks) {
      ctx.fillStyle = 'rgba(255,209,102,0.9)'; ctx.font = font(11, 800); ctx.textAlign = 'right';
      ctx.fillText(`▲${t.elev}`, px + TILE - 4, py + 14);
    }
  }
  // Move highlight (teal) with the cost printed on each tile.
  if (reach) {
    for (const [k, c] of reach.cost) {
      const [x, y] = k.split(',').map(Number);
      const px = BOARD_X + x * TILE, py = BOARD_Y + y * TILE;
      ctx.fillStyle = PAL.moveTile; ctx.fillRect(px + 2, py + 2, TILE - 4, TILE - 4);
      ctx.strokeStyle = PAL.moveEdge; ctx.lineWidth = 2;
      ctx.strokeRect(px + 3, py + 3, TILE - 6, TILE - 6);
      ctx.fillStyle = '#d9fff8'; ctx.font = font(13, 900); ctx.textAlign = 'center';
      ctx.fillText(String(c), px + 28, py + 50);
    }
  }
  // Attack range (red) on every enemy the selected hero can hit right now.
  if (sel && sel.ap > 0 && b.phase === 'player') {
    for (const e of enemies(game)) {
      if (dist(sel, e) <= sel.range && hasLos(b.map, sel, e)) {
        const px = BOARD_X + e.x * TILE, py = BOARD_Y + e.y * TILE;
        ctx.fillStyle = PAL.rangeTile; ctx.fillRect(px + 2, py + 2, TILE - 4, TILE - 4);
        ctx.strokeStyle = PAL.rangeEdge; ctx.lineWidth = 3;
        ctx.strokeRect(px + 3, py + 3, TILE - 6, TILE - 6);
        ctx.fillStyle = '#ffe3e3'; ctx.font = font(12, 900); ctx.textAlign = 'center';
        ctx.fillText('IN RANGE', px + 28, py + 52);
      }
    }
  }
}
