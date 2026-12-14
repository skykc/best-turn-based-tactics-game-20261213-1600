// TIDEBOUND LEDGER — engine: grid, forecast pricing, initiative, enemy AI.
import { CLASSES, ENEMIES, TERRAINS, CHAPTERS, CREW_NAMES, ABILITIES } from './data.js';

export const W = 13, H = 9;
let seed = 7;
export function rng() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
export function setSeed(s) { seed = s || 7; }
const pick = a => a[Math.floor(rng() * a.length)];

export function makeMap(chapter) {
  const grid = [];
  for (let y = 0; y < H; y++) {
    const row = [];
    for (let x = 0; x < W; x++) {
      const r = rng();
      let t = 0;
      if (x > 4 && x < 8 && r < 0.55) t = rng() < 0.5 ? 1 : 2;       // channel
      else if (r < 0.10) t = 3 + Math.floor(rng() * 11);              // features
      else if (r < 0.16) t = 4;
      row.push(t);
    }
    grid.push(row);
  }
  grid[4][6] = 12; grid[3][6] = 12; grid[5][6] = 12; // toll bridge over channel
  return grid;
}

function unit(base, name, side, x, y, level) {
  const grow = level - 1;
  return {
    name, side, x, y, cls: base.name, glyph: base.glyph,
    hp: base.hp + grow * 2, maxHp: base.hp + grow * 2,
    atk: base.atk + grow, def: base.def + Math.floor(grow * 0.4),
    spd: base.spd, mov: base.mov, rng: base.rng, hit: base.hit, crit: base.crit,
    price: base.price ?? base.bounty, weapon: base.weapon ?? base.name,
    level, acted: false, alive: true,
    abilities: [0, 1, 2, 3].map(k => ABILITIES[(base.id * 5 + k * 37) % ABILITIES.length].name),
  };
}

export function newBattle(chapterIdx = 8) {
  const ch = CHAPTERS[chapterIdx];
  const grid = makeMap(chapterIdx);
  const crewIdx = [0, 1, 2, 7, 8, 4, 10, 15, 28, 43];
  const crew = crewIdx.map((ci, i) =>
    unit(CLASSES[ci], CREW_NAMES[i], 'crew', 1 + (i % 2), Math.floor(i * 0.9), 6 + (i % 4)));
  const foeIdx = [0, 1, 4, 8, 12, 16, 18, 21, 24, 29, 30, 31];
  const foes = foeIdx.map((ei, i) => {
    const u = unit(ENEMIES[ei], i === foeIdx.length - 1 ? ch.boss : ENEMIES[ei].name,
      'foe', 10 + (i % 3), Math.floor(i * 0.75), 6 + (i % 5));
    if (i === foeIdx.length - 1) { u.hp += 26; u.maxHp += 26; u.price = 1500; }
    return u;
  });
  return {
    chapter: ch, chapterIdx, grid, units: [...crew, ...foes],
    round: 3, gold: 1840, phase: 'crew', selected: null, forecast: null,
    log: [
      'Round 3 — the ledger opens. Every strike is priced before it lands.',
      'Mara Voss marked the Harbor Hydra: bounty +50% (1,050g).',
      'Forecast desk: 9 of 12 trades this round price in your favour.',
    ],
    kills: 4, losses: 0, over: null,
  };
}

export const at = (s, x, y) => s.units.find(u => u.alive && u.x === x && u.y === y);
export const dist = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
export const terrainAt = (s, x, y) => TERRAINS[s.grid[y][x]];

export function moveTiles(s, u) {
  const seen = new Map([[`${u.x},${u.y}`, 0]]);
  const q = [[u.x, u.y, 0]];
  while (q.length) {
    const [x, y, c] = q.shift();
    if (c >= u.mov) continue;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + dx, ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
      const occ = at(s, nx, ny);
      if (occ && occ.side !== u.side) continue;
      const cost = c + (s.grid[ny][nx] === 2 ? 2 : 1);
      const k = `${nx},${ny}`;
      if (cost <= u.mov && (!seen.has(k) || seen.get(k) > cost)) { seen.set(k, cost); q.push([nx, ny, cost]); }
    }
  }
  return [...seen.keys()].map(k => k.split(',').map(Number)).filter(([x, y]) => !at(s, x, y) || (x === u.x && y === u.y));
}

// THE mechanic: price a strike before it happens.
export function forecast(s, a, d) {
  const tD = terrainAt(s, d.x, d.y), tA = terrainAt(s, a.x, a.y);
  const hit = Math.max(5, Math.min(100, a.hit + (a.spd - d.spd) * 2 - tD.avoid));
  const dmg = Math.max(1, a.atk - d.def - tD.def);
  const critDmg = dmg * 3;
  const kill = dmg >= d.hp ? hit : (critDmg >= d.hp ? Math.round(hit * a.crit / 100) : 0);
  const canCounter = dist(a, d) <= d.rng && d.hp > dmg;
  const cHit = canCounter ? Math.max(5, Math.min(100, d.hit + (d.spd - a.spd) * 2 - tA.avoid)) : 0;
  const cDmg = canCounter ? Math.max(1, d.atk - a.def - tA.def) : 0;
  const deathRisk = cDmg >= a.hp ? cHit : 0;
  const expectedBounty = Math.round(d.price * kill / 100);
  const expectedLoss = Math.round(a.price * deathRisk / 100);
  const swing = expectedBounty - expectedLoss;
  const verdict = swing >= 150 ? 'PRICED IN YOUR FAVOUR' : swing >= 0 ? 'FAIR TRADE' : 'THE LEDGER SAYS NO';
  return { a, d, hit, dmg, crit: a.crit, critDmg, kill, canCounter, cHit, cDmg, deathRisk, swing, verdict, tD, tA };
}

export function strike(s, f) {
  const { a, d } = f;
  const lines = [];
  if (rng() * 100 < f.hit) {
    const crit = rng() * 100 < f.crit;
    const dmg = crit ? f.critDmg : f.dmg;
    d.hp -= dmg;
    lines.push(`${a.name} hits ${d.name} for ${dmg}${crit ? ' — CRITICAL' : ''} (forecast ${f.hit}% / ${f.dmg}).`);
    if (d.hp <= 0) {
      d.alive = false; s.gold += d.price;
      if (a.side === 'crew') s.kills++;
      lines.push(`${d.name} falls. Bounty collected: +${d.price}g. Ledger swing realised.`);
      return lines;
    }
  } else lines.push(`${a.name} misses ${d.name} (forecast said ${f.hit}%).`);
  if (f.canCounter && d.alive) {
    if (rng() * 100 < f.cHit) {
      a.hp -= f.cDmg;
      lines.push(`${d.name} counters for ${f.cDmg}.`);
      if (a.hp <= 0) {
        a.alive = false;
        if (a.side === 'crew') { s.losses++; s.gold -= a.price; lines.push(`${a.name} is lost. Ledger debits ${a.price}g.`); }
        else lines.push(`${a.name} falls to the counter.`);
      }
    } else lines.push(`${d.name}'s counter splashes wide.`);
  }
  return lines;
}

export function initiative(s) {
  return s.units.filter(u => u.alive).sort((a, b) => b.spd - a.spd).slice(0, 8);
}

export function threats(s) {
  // Which named crew member each foe will hunt next, with forecast damage.
  return s.units.filter(u => u.alive && u.side === 'foe').slice(0, 4).map(f => {
    const targets = s.units.filter(u => u.alive && u.side === 'crew')
      .sort((a, b) => dist(f, a) - dist(f, b));
    const t = targets[0];
    const fc = forecast(s, f, t);
    return { foe: f, target: t, dmg: fc.dmg, hit: fc.hit, lethal: fc.dmg >= t.hp };
  });
}

export function enemyPhase(s) {
  const lines = [];
  for (const f of s.units.filter(u => u.alive && u.side === 'foe')) {
    const targets = s.units.filter(u => u.alive && u.side === 'crew').sort((a, b) => dist(f, a) - dist(f, b));
    if (!targets.length) break;
    let t = targets[0];
    if (dist(f, t) > f.rng) {
      const tiles = moveTiles(s, f).sort((p, q) =>
        (Math.abs(p[0] - t.x) + Math.abs(p[1] - t.y)) - (Math.abs(q[0] - t.x) + Math.abs(q[1] - t.y)));
      if (tiles.length) { [f.x, f.y] = tiles[0]; }
      t = s.units.filter(u => u.alive && u.side === 'crew').sort((a, b) => dist(f, a) - dist(f, b))[0];
    }
    if (t && dist(f, t) <= f.rng) lines.push(...strike(s, forecast(s, f, t)));
  }
  s.round++;
  s.units.forEach(u => { u.acted = false; });
  if (!s.units.some(u => u.alive && u.side === 'foe')) s.over = 'win';
  if (!s.units.some(u => u.alive && u.side === 'crew')) s.over = 'lose';
  lines.push(`Round ${s.round} — forecast desk reprices every trade.`);
  return lines;
}

export function checkOver(s) {
  if (!s.units.some(u => u.alive && u.side === 'foe')) s.over = 'win';
  if (!s.units.some(u => u.alive && u.side === 'crew')) s.over = 'lose';
}
