// H toggles the field manual: controls and the numbered rules in one card.
import { PAL, font } from '../data/palette.js';
import { VW, rr } from './layout.js';
const LINES = [
  'Click hero → teal tiles are moves (cost printed, +2 beside an enemy: zone of control).',
  'Red-ringed enemies are in range. Click one to preview HIT%, click again to fire.',
  'HIT% = 85 base − cover +10 flank +5/level elevation +4/mark stack −3/range past 4.',
  'Intent pills (→ Mara 7 dmg) are exact: that target, that expected damage.',
  'Status: BURN 3/stack · POISON 2/stack · STUN −1 AP · SLOW −2 move · MARK +4 hit taken.',
  'Morale under 25 = panic (−1 AP). Kills +8, a hero down −12 to the squad.',
  'Overwatch (O) fires at −15 hit on the first enemy moving in range.',
  'Keys: Tab cycle · 1–4 abilities · O overwatch · Space end turn · Enter fire · H help · M music.',
  'Win a district: squad rests to full, +1 level (+6 HP, +1 dmg). Lose the squad or the clock: defeat.',
];
export function drawHelp(ctx, game) {
  if (!game.help) return;
  ctx.fillStyle = 'rgba(10,7,5,0.82)';
  ctx.fillRect(0, 0, VW, 690);
  ctx.fillStyle = PAL.panel; rr(ctx, 240, 150, 800, 400, 14); ctx.fill();
  ctx.strokeStyle = PAL.ember; ctx.lineWidth = 2; ctx.stroke();
  ctx.textAlign = 'center';
  ctx.fillStyle = PAL.emberHot; ctx.font = font(32, 900);
  ctx.fillText('FIELD MANUAL — THE LEDGER RULES', VW / 2, 200);
  ctx.textAlign = 'left';
  LINES.forEach((line, i) => {
    ctx.fillStyle = PAL.ink; ctx.font = font(17, 700);
    ctx.fillText(line, 280, 248 + i * 34);
  });
}
