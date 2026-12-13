// Bottom scale strip, on every frame, counted from the data (see stats.js),
// plus the campaign progress so depth is visible at a glance.
import { PAL, font } from '../data/palette.js';
import { SCALE_STRIP } from '../data/stats.js';
import { campaignProgress } from '../core/score.js';
import { VW, VH } from './layout.js';
export function drawFooter(ctx, game) {
  ctx.fillStyle = '#100c0a'; ctx.fillRect(0, VH - 30, VW, 30);
  ctx.fillStyle = PAL.ember; ctx.fillRect(0, VH - 30, VW, 2);
  ctx.fillStyle = PAL.ink; ctx.font = font(17, 900); ctx.textAlign = 'center';
  ctx.fillText(SCALE_STRIP, VW / 2 - 90, VH - 9);
  ctx.fillStyle = PAL.gold; ctx.font = font(16, 900); ctx.textAlign = 'right';
  ctx.fillText(`CAMPAIGN ${campaignProgress(game)}% · CH ${game.chapterIdx + 1}/6`, VW - 16, VH - 9);
}
