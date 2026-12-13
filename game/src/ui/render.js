// One frame: backdrop, HUD, board, units, panel, footer, overlays, fx.
import { PAL } from '../data/palette.js';
import { VW, VH } from './layout.js';
import { drawHud } from './hud.js';
import { drawBoard } from './board.js';
import { drawUnits } from './units-draw.js';
import { drawPanel } from './panel.js';
import { drawFooter } from './footer.js';
import { drawTitle, drawEnd } from './screens.js';
import { drawFx } from './fx.js';
import { drawLegend } from './legend.js';
import { drawBanner } from './banner.js';
import { drawHelp } from './help.js';

export function render(ctx, game, dt = 0) {
  const grad = ctx.createLinearGradient(0, 0, 0, VH);
  grad.addColorStop(0, '#241a14');
  grad.addColorStop(1, '#120d0a');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, VW, VH);
  if (game.battle) {
    drawBoard(ctx, game);
    drawUnits(ctx, game);
    drawPanel(ctx, game);
    drawLegend(ctx);
    drawBanner(ctx, game);
  }
  drawHud(ctx, game);
  if (game.screen === 'title') drawTitle(ctx, game);
  if (['victory', 'defeat', 'chapter-won'].includes(game.screen)) drawEnd(ctx, game);
  drawFx(ctx, game, dt);
  drawHelp(ctx, game);
  drawFooter(ctx, game);
  void PAL;
}
