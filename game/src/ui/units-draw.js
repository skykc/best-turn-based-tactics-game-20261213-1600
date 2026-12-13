// Unit tokens: class glyph, name, HP bar with numbers, AP pips, status
// stacks, overwatch eye, and the enemy intent pill floating above each foe.
import { PAL, font } from '../data/palette.js';
import { TILE, tileCenter, rr } from './layout.js';
import { selected } from '../core/state.js';
import { allIntents } from '../core/ai.js';
import { STATUS_INFO } from '../core/status.js';

export function drawUnits(ctx, game) {
  const sel = selected(game);
  const intents = new Map(allIntents(game).map(({ enemy, intent }) => [enemy.uid, intent]));
  const units = game.battle.units.filter((u) => u.alive).slice().sort((a, b) => a.y - b.y);
  for (const u of units) {
    const [cx, cy] = tileCenter(u.x, u.y);
    const isSel = sel && u.uid === sel.uid;
    const isPreview = game.battle.previewUid === u.uid;
    // Intent pill (enemies only): target + expected damage, before they act.
    if (u.side === 'enemy' && game.battle.phase === 'player') {
      const intent = intents.get(u.uid);
      if (intent) {
        ctx.font = font(13, 900);
        const w = ctx.measureText(intent.text).width + 14;
        ctx.fillStyle = 'rgba(20,10,10,0.88)';
        rr(ctx, cx - w / 2, cy - TILE / 2 - 20, w, 19, 6); ctx.fill();
        ctx.strokeStyle = PAL.enemy; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.fillStyle = '#ffd9d9'; ctx.textAlign = 'center';
        ctx.fillText(intent.text, cx, cy - TILE / 2 - 6);
      }
    }
    // Shadow + token disc.
    ctx.fillStyle = 'rgba(0,0,0,0.5)';
    ctx.beginPath(); ctx.ellipse(cx, cy + 20, 20, 7, 0, 0, 7); ctx.fill();
    const r = u.defId === 'vhal' || u.defId === 'golem' ? 24 : 20;
    ctx.fillStyle = u.side === 'hero' ? PAL.heroDark : PAL.enemyDark;
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fill();
    ctx.lineWidth = isSel ? 4 : 3;
    ctx.strokeStyle = isSel ? PAL.gold : isPreview ? '#ffffff' : u.side === 'hero' ? PAL.hero : PAL.enemy;
    ctx.stroke();
    ctx.fillStyle = u.color; ctx.font = font(r, 900); ctx.textAlign = 'center';
    ctx.fillText(u.glyph, cx, cy + r * 0.36);
    if (u.overwatch) {
      ctx.fillStyle = PAL.gold; ctx.font = font(14, 900);
      ctx.fillText('◎', cx + r - 2, cy - r + 6);
    }
    // Name (first name) above the HP bar.
    ctx.font = font(12, 900);
    const first = u.name.split(' ')[0];
    const nw = ctx.measureText(first).width + 8;
    ctx.fillStyle = 'rgba(10,8,6,0.75)';
    rr(ctx, cx - nw / 2, cy + r - 2, nw, 15, 4); ctx.fill();
    ctx.fillStyle = u.side === 'hero' ? '#c9fff6' : '#ffd9d9';
    ctx.fillText(first, cx, cy + r + 10);
    // HP bar with the numbers inside.
    const bw = 48, bx = cx - bw / 2, by = cy + TILE / 2 - 13;
    ctx.fillStyle = 'rgba(0,0,0,0.7)'; ctx.fillRect(bx, by, bw, 11);
    const frac = Math.max(0, u.hp / u.maxHp);
    ctx.fillStyle = frac > 0.5 ? PAL.good : frac > 0.25 ? PAL.warn : PAL.bad;
    ctx.fillRect(bx + 1, by + 1, (bw - 2) * frac, 9);
    ctx.fillStyle = '#fff'; ctx.font = font(10, 900);
    ctx.fillText(`${u.hp}/${u.maxHp}`, cx, by + 9);
    // AP pips for heroes.
    if (u.side === 'hero') {
      for (let i = 0; i < u.maxAp; i++) {
        ctx.fillStyle = i < u.ap ? PAL.gold : 'rgba(255,255,255,0.25)';
        ctx.beginPath(); ctx.arc(cx - (u.maxAp - 1) * 6 + i * 12, cy - r - 6, 4, 0, 7); ctx.fill();
      }
    }
    // Status stacks as colored letters with counts.
    const st = Object.entries(u.status).filter(([, n]) => n > 0);
    st.forEach(([k, n], i) => {
      const sx = cx - 22 + i * 17, sy = cy - r + 2;
      ctx.fillStyle = 'rgba(0,0,0,0.8)';
      rr(ctx, sx - 8, sy - 11, 16, 14, 3); ctx.fill();
      ctx.fillStyle = STATUS_INFO[k].color; ctx.font = font(11, 900);
      ctx.fillText(`${k[0].toUpperCase()}${n}`, sx, sy);
    });
  }
}
