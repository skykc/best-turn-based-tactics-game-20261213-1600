// Mouse + keyboard. Click hero to select, teal tile to move, red enemy to
// preview then fire. Keys: Tab cycle, 1-4 abilities, O overwatch, Space end
// turn, Enter confirm preview, Esc cancel.
import { tileAt } from '../ui/layout.js';
import { BUTTONS } from '../ui/panel.js';
import { unitAt, selected, heroes, startChapter, newCampaign } from '../core/state.js';
import { doMove, doAttack, doAbility, doOverwatch, endPlayerTurn, nextChapter } from '../core/actions.js';
import { ABILITY_BY_ID } from '../data/abilities.js';
import { sfx } from '../audio/sfx.js';
import { toggleMusic } from '../audio/music.js';

export function handleClick(game, px, py) {
  for (const btn of BUTTONS) {
    if (btn.enabled && px >= btn.x && px <= btn.x + btn.w && py >= btn.y && py <= btn.y + btn.h) {
      return pressButton(game, btn.id);
    }
  }
  if (game.screen !== 'battle' || game.battle.phase !== 'player') return;
  const tile = tileAt(px, py);
  if (!tile) return;
  const sel = selected(game);
  const clicked = unitAt(game, tile.x, tile.y);
  if (clicked && clicked.side === 'hero') {
    game.battle.selectedUid = clicked.uid;
    game.battle.previewUid = null;
    sfx.select();
    return;
  }
  if (!sel) return;
  if (clicked && clicked.side === 'enemy') {
    if (game.battle.pendingAbility) {
      const ab = ABILITY_BY_ID[game.battle.pendingAbility];
      if (game.battle.previewUid === clicked.uid) {
        if (doAbility(game, sel, ab.id, clicked)) sfx.shoot();
        game.battle.pendingAbility = null; game.battle.previewUid = null;
      } else { game.battle.previewUid = clicked.uid; sfx.select(); }
      return;
    }
    if (game.battle.previewUid === clicked.uid) {
      if (doAttack(game, sel, clicked)) sfx.shoot();
      game.battle.previewUid = null;
    } else { game.battle.previewUid = clicked.uid; sfx.select(); }
    return;
  }
  if (doMove(game, sel, tile.x, tile.y)) { sfx.move(); game.battle.previewUid = null; }
}
export function pressButton(game, id) {
  const sel = selected(game);
  if (id === 'start') { startChapter(game, 0); sfx.turn(); return; }
  if (id === 'next') { nextChapter(game); sfx.turn(); return; }
  if (id === 'restart') {
    const fresh = newCampaign((Math.random() * 1e9) | 0);
    Object.assign(game, fresh);
    startChapter(game, 0); sfx.turn(); return;
  }
  if (game.screen !== 'battle') return;
  if (id === 'endturn') { endPlayerTurn(game); sfx.turn(); afterPhase(game); return; }
  if (!sel) return;
  if (id === 'overwatch') { if (doOverwatch(game, sel)) sfx.select(); return; }
  if (id.startsWith('ability:')) {
    const abId = id.slice(8);
    const ab = ABILITY_BY_ID[abId];
    if (ab.kind === 'dmg' || ab.kind === 'debuff') {
      game.battle.pendingAbility = game.battle.pendingAbility === abId ? null : abId;
      sfx.select();
    } else if (ab.kind === 'heal') {
      const hurt = heroes(game).slice().sort((a, b) => a.hp / a.maxHp - b.hp / b.maxHp)[0];
      if (doAbility(game, sel, abId, hurt)) sfx.heal();
    } else if (doAbility(game, sel, abId, null)) sfx.select();
  }
}
function afterPhase(game) {
  if (game.screen === 'victory' || game.screen === 'chapter-won') sfx.win();
  if (game.screen === 'defeat') sfx.lose();
}
export function handleKey(game, key) {
  if (key === 'h' || key === 'H') { game.help = !game.help; return; }
  if (key === 'm' || key === 'M') { toggleMusic(); return; }
  if (game.screen === 'title' && (key === 'Enter' || key === ' ')) return pressButton(game, 'start');
  if (game.screen === 'chapter-won' && key === 'Enter') return pressButton(game, 'next');
  if ((game.screen === 'victory' || game.screen === 'defeat') && key === 'Enter') return pressButton(game, 'restart');
  if (game.screen !== 'battle' || game.battle.phase !== 'player') return;
  const sel = selected(game);
  if (key === 'Tab') {
    const hs = heroes(game).filter((u) => u.ap > 0);
    const pool = hs.length ? hs : heroes(game);
    const i = pool.findIndex((u) => sel && u.uid === sel.uid);
    const nxt = pool[(i + 1) % pool.length];
    if (nxt) { game.battle.selectedUid = nxt.uid; game.battle.previewUid = null; sfx.select(); }
  } else if (key === ' ') { endPlayerTurn(game); sfx.turn(); afterPhase(game); }
  else if (key === 'Escape') { game.battle.previewUid = null; game.battle.pendingAbility = null; }
  else if (key === 'Enter' && sel && game.battle.previewUid) {
    const t = game.battle.units.find((u) => u.uid === game.battle.previewUid && u.alive);
    if (t) {
      if (game.battle.pendingAbility) doAbility(game, sel, game.battle.pendingAbility, t);
      else doAttack(game, sel, t);
      sfx.shoot();
      game.battle.previewUid = null; game.battle.pendingAbility = null;
    }
  } else if ((key === 'o' || key === 'O') && sel) { if (doOverwatch(game, sel)) sfx.select(); }
  else if (['1', '2', '3', '4'].includes(key) && sel) {
    const abId = sel.abilities[Number(key) - 1];
    if (abId) pressButton(game, `ability:${abId}`);
  }
}
