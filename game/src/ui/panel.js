// Right command panel: selected hero card with every stat, ability buttons
// with AP/cooldown, the hit-preview breakdown, and the battle log.
import { PAL, font } from '../data/palette.js';
import { PANEL_X, PANEL_W, rr } from './layout.js';
import { selected, heroes } from '../core/state.js';
import { CLASS_BY_ID } from '../data/classes.js';
import { ABILITY_BY_ID } from '../data/abilities.js';
import { terrainAt } from '../data/terrain.js';
import { hitPreview } from '../core/combat.js';
import { statusText } from '../core/status.js';
import { movePoints } from '../core/path.js';

export const BUTTONS = []; // {id,x,y,w,h,label} rebuilt each frame for input
function button(ctx, id, x, y, w, h, label, sub, enabled, accent) {
  BUTTONS.push({ id, x, y, w, h, enabled });
  ctx.fillStyle = enabled ? '#33251b' : '#1d1611';
  rr(ctx, x, y, w, h, 7); ctx.fill();
  ctx.strokeStyle = enabled ? accent || PAL.panelEdge : '#33291f';
  ctx.lineWidth = enabled ? 2 : 1; ctx.stroke();
  ctx.fillStyle = enabled ? PAL.ink : PAL.faint;
  ctx.font = font(15, 900); ctx.textAlign = 'left';
  ctx.fillText(label, x + 10, y + 20);
  if (sub) {
    ctx.fillStyle = PAL.dim; ctx.font = font(11.5, 700);
    const maxChars = Math.floor((w - 16) / 6.2);
    ctx.fillText(sub.length > maxChars ? sub.slice(0, maxChars - 1) + '…' : sub, x + 10, y + h - 7);
  }
}
export function drawPanel(ctx, game) {
  BUTTONS.length = 0;
  const b = game.battle;
  const x = PANEL_X, w = PANEL_W;
  ctx.fillStyle = PAL.panel;
  rr(ctx, x, 100, w, 560, 10); ctx.fill();
  ctx.strokeStyle = PAL.panelEdge; ctx.lineWidth = 2; ctx.stroke();
  const sel = selected(game);
  let y = 100;
  if (sel) {
    const cls = CLASS_BY_ID[sel.defId];
    const terr = terrainAt(b.map, sel.x, sel.y);
    ctx.fillStyle = sel.color;
    ctx.beginPath(); ctx.arc(x + 34, y + 34, 22, 0, 7); ctx.fill();
    ctx.fillStyle = '#171210'; ctx.font = font(24, 900); ctx.textAlign = 'center';
    ctx.fillText(sel.glyph, x + 34, y + 42);
    ctx.textAlign = 'left'; ctx.fillStyle = PAL.ink; ctx.font = font(23, 900);
    ctx.fillText(sel.name, x + 66, y + 30);
    ctx.fillStyle = PAL.dim; ctx.font = font(15, 800);
    ctx.fillText(`${cls ? cls.name : sel.role} · Lv ${sel.level} · on ${terr.name} (cover ${terr.cover})`, x + 66, y + 52);
    y += 66;
    const stats = [
      ['HP', `${sel.hp}/${sel.maxHp}`], ['AP', `${sel.ap}/${sel.maxAp}`],
      ['MOVE', String(movePoints(sel))], ['RANGE', String(sel.range)],
      ['DMG', `${sel.dmg[0]}-${sel.dmg[1]}`], ['ARMOR', String(sel.armor + (sel.bonusArmor || 0))],
      ['SPEED', String(sel.speed)], ['CRIT', `${sel.crit}%`],
      ['MORALE', `${sel.morale}/100`], ['TILE', `(${sel.x},${sel.y})`],
    ];
    stats.forEach(([k, v], i) => {
      const sx = x + 14 + (i % 5) * 86, sy = y + Math.floor(i / 5) * 40;
      ctx.fillStyle = '#1d1611'; rr(ctx, sx, sy, 80, 34, 6); ctx.fill();
      ctx.strokeStyle = '#3d2f24'; ctx.stroke();
      ctx.fillStyle = PAL.faint; ctx.font = font(11, 900); ctx.textAlign = 'center';
      ctx.fillText(k, sx + 40, sy + 14);
      ctx.fillStyle = PAL.ink; ctx.font = font(16, 900);
      ctx.fillText(v, sx + 40, sy + 30);
    });
    y += 88;
    const st = statusText(sel);
    ctx.textAlign = 'left'; ctx.font = font(14, 900);
    ctx.fillStyle = st ? PAL.warn : PAL.faint;
    ctx.fillText(st ? `STATUS: ${st}` : 'STATUS: clear · teal = move · red = in range', x + 14, y);
    y += 12;
    // Abilities, two per row, keys 1-4.
    sel.abilities.forEach((id, i) => {
      const ab = ABILITY_BY_ID[id];
      if (!ab) return;
      const bx = x + 14 + (i % 2) * 214, by = y + Math.floor(i / 2) * 56;
      const cd = sel.cd[id] || 0;
      const pending = b.pendingAbility === id;
      button(ctx, `ability:${id}`, bx, by, 206, 50,
        `${i + 1} ${ab.name}`, `${ab.ap} AP · cd ${ab.cd}${cd ? ` · ready in ${cd}` : ''} · ${ab.desc}`,
        sel.ap >= ab.ap && cd === 0 && b.phase === 'player', pending ? PAL.gold : PAL.hero);
    });
    y += 118;
    button(ctx, 'overwatch', x + 14, y, 206, 44, '◎ Overwatch (O)', `range ${sel.range}, -15 hit`, sel.ap >= 1 && b.phase === 'player');
    button(ctx, 'endturn', x + 228, y, 206, 44, 'END TURN ▸ (Space)', 'enemy intents then execute', b.phase === 'player', PAL.ember);
    y += 56;
  }
  // Hit preview / pending target.
  const target = b.units.find((u) => u.uid === b.previewUid && u.alive);
  if (sel && target && target.side === 'enemy') {
    const ab = b.pendingAbility ? ABILITY_BY_ID[b.pendingAbility] : null;
    const pv = hitPreview(game, sel, target, ab && ab.kind === 'dmg'
      ? { power: ab.power, range: ab.range } : {});
    ctx.fillStyle = '#2b1408'; rr(ctx, x + 14, y, w - 28, 104, 8); ctx.fill();
    ctx.strokeStyle = PAL.ember; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = PAL.emberHot; ctx.font = font(19, 900); ctx.textAlign = 'left';
    ctx.fillText(`${sel.name.split(' ')[0]} → ${target.name}  (${target.hp}/${target.maxHp} HP)`, x + 26, y + 26);
    ctx.fillStyle = PAL.ink; ctx.font = font(17, 900);
    ctx.fillText(pv.text, x + 26, y + 52);
    ctx.fillStyle = PAL.dim; ctx.font = font(15, 800);
    ctx.fillText(`DMG ${pv.dmgLo}-${pv.dmgHi} · CRIT ${pv.crit}% (x1.5)${pv.flank ? ' · FLANK +10 hit +2 dmg' : ''}`, x + 26, y + 76);
    ctx.fillStyle = PAL.emberHot; ctx.font = font(14, 900);
    ctx.fillText('Click the enemy again / Enter to fire · Esc cancels', x + 26, y + 96);
    y += 114;
  } else {
    ctx.fillStyle = PAL.dim; ctx.font = font(15, 700); ctx.textAlign = 'left';
    ctx.fillText('Click a hero, then a teal tile to move.', x + 14, y + 20);
    ctx.fillText('Click a red-ringed enemy to preview HIT%, click again to fire.', x + 14, y + 42);
    ctx.fillText('Tab cycles heroes · 1-4 abilities · O overwatch · Space ends turn.', x + 14, y + 64);
    y += 78;
  }
  // Battle log, newest last.
  ctx.fillStyle = PAL.faint; ctx.font = font(12, 900);
  ctx.fillText('BATTLE LOG', x + 14, y + 6);
  ctx.font = font(13.5, 600);
  const lines = game.log.slice(-5);
  lines.forEach((line, i) => {
    ctx.fillStyle = i === lines.length - 1 ? PAL.ink : PAL.dim;
    const text = line.length > 62 ? line.slice(0, 61) + '…' : line;
    ctx.fillText(text, x + 14, y + 26 + i * 19);
  });
  void heroes;
}
