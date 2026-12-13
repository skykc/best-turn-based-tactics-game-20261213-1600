// Title, chapter-won, victory and defeat overlays. Victory prints the score
// formula term by term; the board stays visible behind every overlay.
import { PAL, font } from '../data/palette.js';
import { VW, VH, rr } from './layout.js';
import { scoreBreakdown } from '../core/score.js';
import { HEROES } from '../data/heroes.js';
import { CLASS_BY_ID } from '../data/classes.js';
import { CHAPTERS } from '../data/chapters.js';
import { BUTTONS } from './panel.js';
import { DISTRICT_NOTES } from '../data/districts.js';

function veil(ctx) {
  ctx.fillStyle = 'rgba(10,7,5,0.72)';
  ctx.fillRect(0, 0, VW, VH - 30);
}
function bigButton(ctx, id, label, y) {
  const w = 420, x = VW / 2 - w / 2;
  BUTTONS.push({ id, x, y, w, h: 56, enabled: true });
  ctx.fillStyle = PAL.ember; rr(ctx, x, y, w, 56, 10); ctx.fill();
  ctx.fillStyle = '#221105'; ctx.font = font(24, 900); ctx.textAlign = 'center';
  ctx.fillText(label, VW / 2, y + 37);
}
export function drawTitle(ctx, game) {
  veil(ctx);
  ctx.textAlign = 'center';
  ctx.fillStyle = PAL.emberHot; ctx.font = font(72, 900);
  ctx.fillText('ASHFALL LEDGER', VW / 2, 150);
  ctx.fillStyle = PAL.ink; ctx.font = font(26, 800);
  ctx.fillText('Every tile you hold is a debt the ash collects.', VW / 2, 192);
  ctx.fillStyle = PAL.dim; ctx.font = font(18, 700);
  ctx.fillText('Lead the Ledger Company through 6 ash-drowned districts. Grid tactics:', VW / 2, 232);
  ctx.fillText('move on teal, fire on red, read every HIT% before you roll it,', VW / 2, 258);
  ctx.fillText('and watch the intent arrows — the Covenant shows its hand.', VW / 2, 284);
  HEROES.forEach((h, i) => {
    const cls = CLASS_BY_ID[h.classId];
    const x = 190 + i * 152, y = 330;
    ctx.fillStyle = cls.color;
    ctx.beginPath(); ctx.arc(x, y, 30, 0, 7); ctx.fill();
    ctx.fillStyle = '#171210'; ctx.font = font(30, 900);
    ctx.fillText(cls.glyph, x, y + 10);
    ctx.fillStyle = PAL.ink; ctx.font = font(16, 900);
    ctx.fillText(h.name, x, y + 56);
    ctx.fillStyle = PAL.dim; ctx.font = font(13, 700);
    ctx.fillText(cls.name, x, y + 76);
    ctx.fillText(`HP ${cls.hp} · MOV ${cls.move} · RNG ${cls.range}`, x, y + 94);
  });
  ctx.fillStyle = PAL.dim; ctx.font = font(16, 700);
  ctx.fillText(CHAPTERS.map((c) => c.district).join('  →  '), VW / 2, 478);
  bigButton(ctx, 'start', '▶  BEGIN THE COLLECTION', 512);
  void game;
}
export function drawEnd(ctx, game) {
  veil(ctx);
  const won = game.screen === 'victory' || game.screen === 'chapter-won';
  ctx.textAlign = 'center';
  ctx.fillStyle = won ? PAL.gold : PAL.bad; ctx.font = font(58, 900);
  ctx.fillText(
    game.screen === 'victory' ? 'THE CITY IS COLLECTED'
      : game.screen === 'chapter-won' ? 'DISTRICT TAKEN' : 'THE ASH COLLECTS',
    VW / 2, 140);
  ctx.fillStyle = PAL.ink; ctx.font = font(21, 800);
  ctx.fillText(
    game.screen === 'victory'
      ? 'Vhal is silent. Six districts breathe again, and every name is accounted for.'
      : game.screen === 'chapter-won'
        ? `${game.battle.chapter.district} is yours. ${DISTRICT_NOTES[game.battle.chapter.district] || ''}`
        : 'The Ledger Company falls, and the Covenant keeps the keys.',
    VW / 2, 178);
  const sc = scoreBreakdown(game);
  const x = VW / 2 - 300;
  let y = 224;
  ctx.fillStyle = PAL.panel; rr(ctx, x, y - 34, 600, 108 + sc.terms.length * 38, 12); ctx.fill();
  ctx.strokeStyle = PAL.panelEdge; ctx.lineWidth = 2; ctx.stroke();
  ctx.textAlign = 'left'; ctx.fillStyle = PAL.dim; ctx.font = font(16, 900);
  ctx.fillText('RUN SCORE — THE FORMULA, TERM BY TERM', x + 24, y);
  y += 16;
  for (const t of sc.terms) {
    y += 38;
    ctx.fillStyle = PAL.ink; ctx.font = font(20, 800);
    ctx.fillText(`${t.label}  × ${t.each}`, x + 24, y);
    ctx.textAlign = 'right';
    ctx.fillStyle = t.value < 0 ? PAL.bad : PAL.good; ctx.font = font(20, 900);
    ctx.fillText(`${t.value >= 0 ? '+' : ''}${t.value}`, x + 576, y);
    ctx.textAlign = 'left';
  }
  y += 48;
  ctx.fillStyle = PAL.gold; ctx.font = font(30, 900);
  ctx.fillText('TOTAL', x + 24, y);
  ctx.textAlign = 'right'; ctx.fillText(String(sc.total), x + 576, y);
  ctx.textAlign = 'center';
  const squadLine = game.squad.map((h) => `${h.alive ? '✓' : '✝'} ${h.name} Lv${h.level}`).join('   ');
  ctx.fillStyle = PAL.dim; ctx.font = font(16, 800);
  ctx.fillText(squadLine, VW / 2, y + 44);
  if (game.screen === 'chapter-won') bigButton(ctx, 'next', `▶  NEXT: ${CHAPTERS[game.chapterIdx + 1].name.split('—')[1].trim().toUpperCase()}`, y + 66);
  else bigButton(ctx, 'restart', '↻  NEW CAMPAIGN', y + 66);
}
