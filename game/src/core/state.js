// Campaign + battle state. One plain object the renderer reads and the
// engine mutates; the playtest bot drives it without any DOM.
import { CHAPTERS } from '../data/chapters.js';
import { HEROES } from '../data/heroes.js';
import { CLASS_BY_ID } from '../data/classes.js';
import { ENEMY_BY_ID } from '../data/enemies.js';
import { makeRng } from './rng.js';

let nextUid = 1;
export function makeUnit(side, def, name, x, y) {
  return {
    uid: nextUid++, side, name, defId: def.id, role: def.role || def.ai,
    glyph: def.glyph, color: def.color, x, y,
    hp: def.hp, maxHp: def.hp, move: def.move, range: def.range,
    dmg: def.dmg, armor: def.armor, speed: def.speed, crit: def.crit,
    ap: def.ap || 2, maxAp: def.ap || 2,
    status: { burn: 0, poison: 0, stun: 0, slow: 0, mark: 0 },
    cd: {}, overwatch: false, morale: 100, bonusCover: 0, bonusArmor: 0,
    bonusHit: 0, moved: false, alive: true, level: 1,
    abilities: def.abilities || [], statusOnHit: def.statusOnHit || null, ai: def.ai || null,
  };
}
export function newCampaign(seed = 1) {
  return {
    seed, rng: makeRng(seed), chapterIdx: 0, screen: 'title',
    squad: HEROES.map((h) => ({ ...h, hp: null, level: 1, alive: true })),
    totals: { dealt: 0, taken: 0, kills: 0, casualties: 0, turns: 0, chaptersWon: 0 },
    battle: null, log: [], floaters: [], particles: [],
  };
}
export function startChapter(game, idx) {
  const ch = CHAPTERS[idx];
  game.chapterIdx = idx;
  const units = [];
  game.squad.forEach((h, i) => {
    if (!h.alive) return;
    const def = CLASS_BY_ID[h.classId];
    const [x, y] = ch.heroes[i];
    const u = makeUnit('hero', def, h.name, x, y);
    u.level = h.level;
    u.maxHp = def.hp + (h.level - 1) * 6;
    u.hp = h.hp == null ? u.maxHp : Math.min(h.hp, u.maxHp);
    u.dmg = [def.dmg[0] + (h.level - 1), def.dmg[1] + (h.level - 1)];
    units.push(u);
  });
  for (const [id, x, y] of ch.enemies) {
    const def = ENEMY_BY_ID[id];
    units.push(makeUnit('enemy', def, def.name, x, y));
  }
  game.battle = {
    chapter: ch, map: ch.map, units, turn: 1, phase: 'player',
    selectedUid: units.find((u) => u.side === 'hero')?.uid ?? null,
    previewUid: null, pendingAbility: null, bossSummoned: false,
    banner: ch.name, bannerSub: ch.intro,
  };
  game.screen = 'battle';
  pushLog(game, `${ch.name}: ${ch.objective}. Turn limit ${ch.turnLimit}.`);
  return game.battle;
}
export function pushLog(game, text) {
  game.log.push(text);
  if (game.log.length > 60) game.log.splice(0, game.log.length - 60);
}
export function heroes(game) { return game.battle.units.filter((u) => u.side === 'hero' && u.alive); }
export function enemies(game) { return game.battle.units.filter((u) => u.side === 'enemy' && u.alive); }
export function unitAt(game, x, y) {
  return game.battle.units.find((u) => u.alive && u.x === x && u.y === y) || null;
}
export function selected(game) {
  return game.battle.units.find((u) => u.uid === game.battle.selectedUid && u.alive) || null;
}
