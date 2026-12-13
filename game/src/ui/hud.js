// Title bar + objective + turn order strip. The objective counts the enemy
// force down ("Defeat all 9 Ashen — 6 left, Turn 4/15") so the map's end is
// always in sight.
import { PAL, font } from '../data/palette.js';
import { VW, rr } from './layout.js';
import { enemies, heroes, selected } from '../core/state.js';
import { turnOrder } from '../core/turnorder.js';
import { squadMorale } from '../core/morale.js';
import { scoreBreakdown } from '../core/score.js';

export function drawHud(ctx, game) {
  const b = game.battle;
  ctx.fillStyle = PAL.panel; ctx.fillRect(0, 0, VW, 52);
  ctx.fillStyle = PAL.ember; ctx.fillRect(0, 52, VW, 3);
  ctx.textAlign = 'left';
  ctx.fillStyle = PAL.ink; ctx.font = font(26, 900);
  ctx.fillText('ASHFALL LEDGER', 16, 34);
  ctx.fillStyle = PAL.dim; ctx.font = font(15, 700);
  ctx.fillText('Every tile you hold is a debt the ash collects.', 300, 34);
  ctx.textAlign = 'right';
  ctx.fillStyle = PAL.gold; ctx.font = font(19, 900);
  ctx.fillText(`SCORE ${scoreBreakdown(game).total}`, VW - 16, 24);
  ctx.fillStyle = PAL.dim; ctx.font = font(14, 800);
  ctx.fillText(`squad morale ${squadMorale(game)}/100 · kills ${game.totals.kills} · damage ${game.totals.dealt}`, VW - 16, 44);
  if (!b) return;
  // Objective bar.
  ctx.textAlign = 'left';
  ctx.fillStyle = 'rgba(20,14,10,0.92)';
  rr(ctx, 16, 58, 784, 36, 7); ctx.fill();
  ctx.strokeStyle = PAL.panelEdge; ctx.stroke();
  ctx.fillStyle = PAL.emberHot; ctx.font = font(17, 900);
  ctx.fillText(b.chapter.name, 28, 82);
  ctx.fillStyle = PAL.ink; ctx.font = font(16, 800);
  const left = enemies(game).length;
  ctx.fillText(`🎯 Defeat all ${b.chapter.enemies.length} Ashen — ${left} left`, 330, 82);
  ctx.fillStyle = b.phase === 'player' ? PAL.hero : PAL.enemy; ctx.font = font(17, 900);
  ctx.textAlign = 'right';
  ctx.fillText(`TURN ${b.turn}/${b.chapter.turnLimit} · ${b.phase === 'player' ? 'YOUR MOVE' : b.phase.toUpperCase()}`, 788, 82);
  drawTurnStrip(ctx, game);
}
function drawTurnStrip(ctx, game) {
  const b = game.battle;
  const order = turnOrder(game);
  const sel = selected(game);
  ctx.fillStyle = 'rgba(20,14,10,0.92)';
  rr(ctx, 816, 58, 448, 36, 7); ctx.fill();
  ctx.strokeStyle = PAL.panelEdge; ctx.stroke();
  ctx.fillStyle = PAL.dim; ctx.font = font(12, 900); ctx.textAlign = 'left';
  ctx.fillText('TURN ORDER', 826, 72);
  ctx.font = font(11, 700);
  ctx.fillText('by speed →', 826, 88);
  const maxShow = Math.min(order.length, 15);
  const slot = 24;
  const x0 = 1264 - maxShow * slot - 6;
  order.slice(0, maxShow).forEach((u, i) => {
    const cx = x0 + i * slot + 11, cy = 76;
    ctx.fillStyle = u.side === 'hero' ? PAL.heroDark : PAL.enemyDark;
    ctx.beginPath(); ctx.arc(cx, cy, 10, 0, 7); ctx.fill();
    ctx.lineWidth = sel && u.uid === sel.uid ? 3 : 1.5;
    ctx.strokeStyle = sel && u.uid === sel.uid ? PAL.gold : u.side === 'hero' ? PAL.hero : PAL.enemy;
    ctx.stroke();
    ctx.fillStyle = u.color; ctx.font = font(11, 900); ctx.textAlign = 'center';
    ctx.fillText(u.glyph, cx, cy + 4);
    ctx.fillStyle = PAL.faint; ctx.font = font(9, 800);
    ctx.fillText(String(u.speed), cx, cy + 19);
  });
  void heroes;
}
