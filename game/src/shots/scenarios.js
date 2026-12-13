// Deterministic screenshot states (?shot=cover|play|preview|end&seed=1).
// Each is a real battle state built with the same engine the player uses:
// cover = chapter 6 boss fight mid-action, play = chapter 2 grid + intents,
// preview = the HIT% breakdown, end = victory score formula.
import { newCampaign, startChapter, heroes, enemies } from '../core/state.js';

function place(game, name, x, y, hp) {
  const u = game.battle.units.find((v) => v.name === name);
  if (u) { u.x = x; u.y = y; if (hp != null) u.hp = hp; }
  return u;
}
function select(game, name, previewName) {
  const u = game.battle.units.find((v) => v.name === name);
  if (u) game.battle.selectedUid = u.uid;
  const p = previewName && game.battle.units.find((v) => v.name === previewName);
  game.battle.previewUid = p ? p.uid : null;
}
export function shotCover(seed) {
  const game = newCampaign(seed);
  game.squad.forEach((h) => { h.level = 6; });
  game.totals = { dealt: 356, taken: 141, kills: 41, casualties: 0, turns: 38, chaptersWon: 5 };
  startChapter(game, 5);
  game.battle.turn = 4;
  place(game, 'Mara Vane', 6, 5, 38);
  place(game, 'Ilya Quill', 4, 3, 30);
  place(game, 'Bram Okonkwo', 7, 5, 44);
  place(game, 'Sef Aranda', 6, 7, 33);
  place(game, 'Tomas Rye', 7, 3, 31);
  place(game, 'Noor Haddad', 5, 5, 29);
  place(game, 'High Confessor Vhal', 11, 4, 41);
  const vhal = enemies(game).find((u) => u.defId === 'vhal');
  vhal.status.mark = 2; vhal.status.burn = 1;
  const golem = enemies(game).find((u) => u.defId === 'golem');
  golem.x = 6; golem.y = 8; // rubble: 20 cover in Mara's preview, Sef flanks
  golem.hp = 27; golem.status.slow = 1; golem.status.poison = 2;
  for (const id of ['hound', 'acolyte']) {
    const e = enemies(game).find((u) => u.defId === id);
    if (e) { e.alive = false; e.hp = 0; }
  }
  heroes(game).find((u) => u.name === 'Mara Vane').status.mark = 1;
  heroes(game).find((u) => u.name === 'Tomas Rye').overwatch = true;
  select(game, 'Mara Vane', 'Ash Golem');
  game.log = [
    'Chapter 6 — Cathedral of Ash: Defeat High Confessor Vhal and his court.',
    'Phase II — The Tolling: Vhal summons 2 Cinder Hounds, armor +2.',
    'Ilya Quill strikes High Confessor Vhal for 14 CRIT (HIT 84%, 9-14 dmg).',
    'Noor Haddad uses Salt Bomb: Ash Golem burn x2, poison x2.',
    'Tomas Rye on OVERWATCH (range 2, -15 hit).',
    '— Turn 4/15. Your move, Captain.',
  ];
  return game;
}
export function shotPlay(seed) {
  const game = newCampaign(seed);
  game.squad.forEach((h) => { h.level = 2; });
  game.totals = { dealt: 64, taken: 22, kills: 6, casualties: 0, turns: 9, chaptersWon: 1 };
  startChapter(game, 1);
  game.battle.turn = 2;
  place(game, 'Mara Vane', 5, 4, 36);
  place(game, 'Ilya Quill', 3, 3, 26);
  place(game, 'Bram Okonkwo', 6, 5, 42);
  place(game, 'Sef Aranda', 4, 6, 29);
  place(game, 'Tomas Rye', 6, 3, 30);
  place(game, 'Noor Haddad', 4, 4, 27);
  const pike = enemies(game).find((u) => u.defId === 'pike');
  pike.hp = 14; pike.status.mark = 1;
  select(game, 'Tomas Rye', 'Covenant Pike');
  game.log = [
    'Chapter 2 — Canal of Bells: Defeat all Ashen along the canal.',
    'Mara Vane uses Marking Shot: Covenant Pike mark x2 (+8 hit taken).',
    'Cinder Hound advances toward Bram Okonkwo.',
    '— Turn 2/12. Your move, Captain.',
  ];
  return game;
}
export function shotPreview(seed) {
  const game = newCampaign(seed);
  game.squad.forEach((h) => { h.level = 3; });
  game.totals = { dealt: 128, taken: 47, kills: 13, casualties: 0, turns: 17, chaptersWon: 2 };
  startChapter(game, 2);
  game.battle.turn = 3;
  place(game, 'Mara Vane', 7, 5, 40);
  place(game, 'Ilya Quill', 9, 3, 29);
  place(game, 'Bram Okonkwo', 8, 6, 45);
  place(game, 'Sef Aranda', 6, 5, 31);
  place(game, 'Tomas Rye', 11, 4, 33);
  place(game, 'Noor Haddad', 7, 4, 28);
  const soot = enemies(game).find((u) => u.defId === 'soot');
  soot.x = 11; soot.y = 3; // rooftop: 15 cover, high ground over Ilya
  soot.hp = 16; soot.status.mark = 1;
  select(game, 'Ilya Quill', 'Soot Archer');
  game.log = [
    'Chapter 3 — Forest of Masts: Defeat all Ashen among the masts.',
    'Tomas Rye flanks the Soot Archer: +10 hit, +2 dmg for Ilya.',
    'Soot Archer holds the rooftop: 15 cover, high ground.',
    '— Turn 3/13. Your move, Captain.',
  ];
  return game;
}
export function shotEnd(seed) {
  const game = shotCover(seed);
  for (const e of enemies(game)) { e.alive = false; e.hp = 0; }
  game.battle.turn = 9;
  game.totals = { dealt: 412, taken: 163, kills: 47, casualties: 0, turns: 44, chaptersWon: 6 };
  game.screen = 'victory';
  game.battle.phase = 'won';
  game.log = ['High Confessor Vhal falls. The ledger closes a line.', 'Chapter 6 taken in 9 turns.'];
  return game;
}
export const SHOTS = { cover: shotCover, play: shotPlay, preview: shotPreview, end: shotEnd };
