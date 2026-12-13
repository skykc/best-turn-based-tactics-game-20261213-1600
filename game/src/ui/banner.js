// Chapter intro banner: name, district, objective and turn limit, shown on
// turn 1 so every map announces how it ends.
import { PAL, font } from '../data/palette.js';
import { rr } from './layout.js';
export function drawBanner(ctx, game) {
  const b = game.battle;
  if (!b || b.turn !== 1 || game.screen !== 'battle') return;
  ctx.fillStyle = 'rgba(16,11,8,0.88)';
  rr(ctx, 150, 300, 500, 110, 12); ctx.fill();
  ctx.strokeStyle = PAL.ember; ctx.lineWidth = 2; ctx.stroke();
  ctx.textAlign = 'center';
  ctx.fillStyle = PAL.emberHot; ctx.font = font(28, 900);
  ctx.fillText(b.chapter.name, 400, 340);
  ctx.fillStyle = PAL.ink; ctx.font = font(16, 700);
  ctx.fillText(b.chapter.intro, 400, 368);
  ctx.fillStyle = PAL.dim; ctx.font = font(15, 800);
  ctx.fillText(`🎯 ${b.chapter.objective} · ${b.chapter.enemies.length} Ashen · ${b.chapter.turnLimit} turns`, 400, 394);
}
