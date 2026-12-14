// TIDEBOUND LEDGER — render + input. Canvas 1280x800, no assets, no network.
import { FOOTER, CHAPTERS, SCALE } from './data.js';
import { W, H, newBattle, forecast, strike, moveTiles, initiative, threats, enemyPhase, checkOver, at, dist, terrainAt, setSeed } from './engine.js';

const cv = document.getElementById('cv'), ctx = cv.getContext('2d');
const params = new URLSearchParams(location.search);
setSeed(parseInt(params.get('seed') || '7', 10));
let s = newBattle(8);
const TILE = 56, OX = 16, OY = 92;
let hover = null, moveSet = [];

const INK = '#e9e2d0', GOLD = '#e8c766', TEAL = '#39c2a5', RED = '#e4572e', PANEL = '#16232e', BG = '#0d161f';
function rect(x, y, w, h, c) { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); }
function text(t, x, y, size = 15, c = INK, bold = false, align = 'left') {
  ctx.fillStyle = c; ctx.font = `${bold ? '700 ' : ''}${size}px Georgia, serif`;
  ctx.textAlign = align; ctx.fillText(t, x, y); ctx.textAlign = 'left';
}
function bar(x, y, w, frac, c) { rect(x, y, w, 7, '#2a3a47'); rect(x, y, Math.max(0, w * frac), 7, c); }

function drawUnit(u) {
  const x = OX + u.x * TILE, y = OY + u.y * TILE;
  const crew = u.side === 'crew';
  ctx.beginPath(); ctx.arc(x + 28, y + 26, 21, 0, 7);
  ctx.fillStyle = u.acted && crew ? '#4a5a66' : crew ? '#14655a' : '#7c2d1e'; ctx.fill();
  ctx.lineWidth = s.selected === u ? 4 : 2;
  ctx.strokeStyle = s.selected === u ? GOLD : crew ? TEAL : RED; ctx.stroke();
  text(u.glyph.slice(0, 2), x + 28, y + 31, 15, '#fff', true, 'center');
  bar(x + 6, y + 48, 44, u.hp / u.maxHp, crew ? TEAL : RED);
  text(`${u.hp}`, x + 50, y + 44, 11, '#fff', true, 'right');
  if (u.price >= 900) text('★', x + 8, y + 16, 14, GOLD, true);
}

function drawForecast(f) {
  const x = 764, y = 92, w = 500;
  rect(x, y, w, 252, PANEL); ctx.strokeStyle = GOLD; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, 252);
  text('⚖ FORECAST — PRICED BEFORE IT LANDS', x + 16, y + 30, 19, GOLD, true);
  text(`${f.a.name} · ${f.a.cls} Lv${f.a.level}`, x + 16, y + 58, 16, TEAL, true);
  text(`HP ${f.a.hp}/${f.a.maxHp} · ${f.a.weapon} · value ${f.a.price}g`, x + 16, y + 80, 13);
  text('— strikes —', x + w / 2, y + 104, 14, GOLD, true, 'center');
  text(`${f.d.name} · ${f.d.cls} Lv${f.d.level}`, x + 16, y + 128, 16, RED, true);
  text(`HP ${f.d.hp}/${f.d.maxHp} · on ${f.tD.name} (avoid ${f.tD.avoid >= 0 ? '+' : ''}${f.tD.avoid}, def +${f.tD.def}) · bounty ${f.d.price}g`, x + 16, y + 150, 13);
  text(`HIT ${f.hit}%    DAMAGE ${f.dmg}    CRIT ${f.crit}% ×3 = ${f.critDmg}    KILL ${f.kill}%`, x + 16, y + 182, 17, '#fff', true);
  text(f.canCounter ? `COUNTER ${f.cHit}% for ${f.cDmg}${f.deathRisk ? ` · DEATH RISK ${f.deathRisk}%` : ''}` : 'NO COUNTER — out of their range', x + 16, y + 208, 15, f.deathRisk ? RED : TEAL, true);
  rect(x + 16, y + 220, w - 32, 24, f.swing >= 0 ? '#14655a' : '#7c2d1e');
  text(`LEDGER SWING ${f.swing >= 0 ? '+' : ''}${f.swing}g expected — ${f.verdict}`, x + w / 2, y + 237, 15, '#fff', true, 'center');
}

function draw() {
  rect(0, 0, 1280, 800, BG);
  // header
  text('TIDEBOUND LEDGER', 16, 40, 34, GOLD, true);
  text('Every forecast is priced before you strike.', 18, 66, 16, INK);
  text(`${s.chapter.title} — ${s.chapter.place}`, 760, 34, 17, INK, true);
  text(`Objective: ${s.chapter.objective} · Boss: ${s.chapter.boss}`, 760, 58, 13, '#b8c4cc');
  rect(760, 66, 500, 22, '#233140');
  text(`ROUND ${s.round}   💰 LEDGER ${s.gold}g   KILLS ${s.kills}   LOST ${s.losses}   CREW ${s.units.filter(u => u.alive && u.side === 'crew').length} vs FOES ${s.units.filter(u => u.alive && u.side === 'foe').length}`, 770, 82, 14, GOLD, true);
  // grid
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const t = terrainAt(s, x, y);
    rect(OX + x * TILE + 1, OY + y * TILE + 1, TILE - 2, TILE - 2, t.color);
    if (t.id === 1 || t.id === 2) text('≈', OX + x * TILE + 28, OY + y * TILE + 34, 20, '#bfe6f2', false, 'center');
    if (t.id === 12) text('═', OX + x * TILE + 28, OY + y * TILE + 34, 20, '#e9d8a6', true, 'center');
  }
  for (const [x, y] of moveSet) { ctx.strokeStyle = TEAL; ctx.lineWidth = 3; ctx.strokeRect(OX + x * TILE + 3, OY + y * TILE + 3, TILE - 6, TILE - 6); }
  if (s.selected) for (const u of s.units.filter(u => u.alive && u.side === 'foe' && dist(s.selected, u) <= s.selected.rng)) {
    ctx.strokeStyle = RED; ctx.lineWidth = 3; ctx.strokeRect(OX + u.x * TILE + 3, OY + u.y * TILE + 3, TILE - 6, TILE - 6);
    text('⚔', OX + u.x * TILE + 46, OY + u.y * TILE + 16, 15, RED, true, 'center');
  }
  s.units.filter(u => u.alive).forEach(drawUnit);
  // initiative queue
  const q = initiative(s);
  text('INITIATIVE  NEXT → THEN', OX, OY + H * TILE + 28, 14, GOLD, true);
  q.forEach((u, i) => {
    const x = OX + i * 92;
    rect(x, OY + H * TILE + 38, 86, 40, i === 0 ? '#14655a' : PANEL);
    text(`${i === 0 ? 'NEXT' : i + 1} ${u.glyph.slice(0, 2)}`, x + 43, OY + H * TILE + 56, 13, '#fff', true, 'center');
    text(`SPD ${u.spd}`, x + 43, OY + H * TILE + 72, 11, '#b8c4cc', false, 'center');
  });
  // right column
  if (s.forecast) drawForecast(s.forecast);
  else {
    rect(764, 92, 500, 252, PANEL);
    text('⚖ FORECAST DESK', 780, 126, 20, GOLD, true);
    text('Select a crew member, then a foe in range.', 780, 156, 15);
    text('You will see hit %, damage, counter risk', 780, 182, 15);
    text('and the exact gold swing — before you commit.', 780, 208, 15);
    text('Win rich: bounties in, crew values out.', 780, 244, 16, TEAL, true);
    if (s.selected) {
      const u = s.selected;
      text(`${u.name} · ${u.cls} Lv${u.level} · ${u.weapon}`, 780, 284, 16, TEAL, true);
      text(`HP ${u.hp}/${u.maxHp} ATK ${u.atk} DEF ${u.def} SPD ${u.spd} MOV ${u.mov} RNG ${u.rng} · value ${u.price}g`, 780, 308, 13);
      text(u.abilities.join(' · '), 780, 330, 12, GOLD);
    }
  }
  // threats
  const ty = 360;
  text('☠ THREATS NEXT ENEMY PHASE', 764, ty, 16, RED, true);
  threats(s).forEach((t, i) => {
    text(`${t.foe.name} → hunts ${t.target.name}: ${t.hit}% for ${t.dmg}${t.lethal ? '  ⚠ LETHAL' : ''}`,
      764, ty + 24 + i * 22, 14, t.lethal ? RED : INK, t.lethal);
  });
  // log
  const ly = 492;
  text('LEDGER LOG', 764, ly, 15, GOLD, true);
  s.log.slice(-6).forEach((l, i) => text(l.length > 68 ? l.slice(0, 67) + '…' : l, 764, ly + 22 + i * 20, 12.5, '#cfd8dc'));
  // controls + footer
  rect(764, 640, 240, 44, '#14655a'); text('END TURN ⏭', 884, 668, 18, '#fff', true, 'center');
  rect(1020, 640, 244, 44, PANEL); text('CHAPTERS 📖', 1142, 668, 18, GOLD, true, 'center');
  rect(0, 752, 1280, 48, '#0a1118');
  text(FOOTER, 640, 782, 19, GOLD, true, 'center');
  if (s.over) {
    rect(240, 250, 800, 260, 'rgba(10,17,24,0.94)'); ctx.strokeStyle = GOLD; ctx.strokeRect(240, 250, 800, 260);
    text(s.over === 'win' ? '⚖ LEDGER CLOSED — VICTORY' : 'THE LEDGER COLLECTS', 640, 320, 36, GOLD, true, 'center');
    text(`Final ledger: ${s.gold}g · kills ${s.kills} · crew lost ${s.losses} · rounds ${s.round}`, 640, 366, 19, INK, false, 'center');
    text(s.gold >= 3000 ? 'Rank: ADMIRAL OF DEBTS' : s.gold >= 2000 ? 'Rank: HARBOR MAGNATE' : 'Rank: SOLVENT, BARELY', 640, 404, 20, TEAL, true, 'center');
    text('Click to sail the next chapter.', 640, 452, 15, INK, false, 'center');
  }
  if (showChapters) {
    rect(190, 70, 900, 640, 'rgba(13,22,31,0.97)'); ctx.strokeStyle = GOLD; ctx.strokeRect(190, 70, 900, 640);
    text('THE CAMPAIGN — 12 CHAPTERS, 12 BOSSES', 640, 116, 26, GOLD, true, 'center');
    CHAPTERS.forEach((c, i) => {
      const y = 152 + i * 44;
      text(c.title, 230, y, 17, i === s.chapterIdx ? TEAL : INK, i === s.chapterIdx);
      text(`${c.objective} · boss: ${c.boss}`, 560, y, 14, '#b8c4cc');
    });
    text(FOOTER, 640, 692, 15, GOLD, true, 'center');
  }
}
let showChapters = false;

function tileAt(mx, my) {
  const x = Math.floor((mx - OX) / TILE), y = Math.floor((my - OY) / TILE);
  return x >= 0 && x < W && y >= 0 && y < H ? [x, y] : null;
}
cv.addEventListener('click', e => {
  const r = cv.getBoundingClientRect();
  const mx = (e.clientX - r.left) * 1280 / r.width, my = (e.clientY - r.top) * 800 / r.height;
  if (showChapters) { showChapters = false; draw(); return; }
  if (s.over) { s = newBattle((s.chapterIdx + 1) % 12); moveSet = []; draw(); return; }
  if (mx > 764 && mx < 1004 && my > 640 && my < 684) {
    s.log.push(...enemyPhase(s)); s.selected = null; s.forecast = null; moveSet = []; draw(); return;
  }
  if (mx > 1020 && my > 640 && my < 684) { showChapters = true; draw(); return; }
  const t = tileAt(mx, my); if (!t) return;
  const [x, y] = t, u = at(s, x, y);
  if (s.forecast && u === s.forecast.d) {           // confirm the priced strike
    s.log.push(...strike(s, s.forecast));
    s.forecast.a.acted = true; s.forecast = null; s.selected = null; moveSet = [];
    checkOver(s); draw(); return;
  }
  if (u && u.side === 'crew' && !u.acted) { s.selected = u; s.forecast = null; moveSet = moveTiles(s, u); draw(); return; }
  if (u && u.side === 'foe' && s.selected && dist(s.selected, u) <= s.selected.rng) {
    s.forecast = forecast(s, s.selected, u); draw(); return;
  }
  if (s.selected && moveSet.some(([mx2, my2]) => mx2 === x && my2 === y)) {
    s.selected.x = x; s.selected.y = y; moveSet = moveTiles(s, s.selected); draw();
  }
});
addEventListener('keydown', e => {
  if (e.key === 'e' || e.key === 'Enter') { s.log.push(...enemyPhase(s)); s.selected = null; s.forecast = null; moveSet = []; draw(); }
  if (e.key === 'Escape') { s.selected = null; s.forecast = null; moveSet = []; showChapters = false; draw(); }
});

// Screenshot staging: real battle states, forecast open on the cover.
const shot = params.get('shot');
if (shot === 'cover' || shot === 'play') {
  const mara = s.units[0], foe = s.units.filter(u => u.side === 'foe').sort((a, b) => dist(mara, a) - dist(mara, b))[0];
  mara.x = foe.x - 1; mara.y = foe.y;
  s.selected = mara; moveSet = moveTiles(s, mara);
  s.forecast = forecast(s, mara, foe);
  if (shot === 'play') { s.forecast = null; }
}
if (shot === 'chapters') showChapters = true;
if (shot === 'end') { s.over = 'win'; s.gold = 3420; s.kills = 12; }
draw();
window.__shotReady = true;
window.__scale = SCALE;
