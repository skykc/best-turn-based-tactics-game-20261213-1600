// The run score, as a formula the victory screen prints term by term:
// survivors x150 + turns left x40 + damage dealt x2 - casualties x200
// + chapters won x500.
import { CHAPTERS } from '../data/chapters.js';
export function scoreBreakdown(game) {
  const survivors = game.squad.filter((h) => h.alive).length;
  const turnsLeft = game.battle
    ? Math.max(0, game.battle.chapter.turnLimit - game.battle.turn + 1)
    : 0;
  const terms = [
    { label: `${survivors} heroes standing`, each: 150, value: survivors * 150 },
    { label: `${turnsLeft} turns to spare`, each: 40, value: turnsLeft * 40 },
    { label: `${game.totals.dealt} damage dealt`, each: 2, value: game.totals.dealt * 2 },
    { label: `${game.totals.chaptersWon} chapters taken`, each: 500, value: game.totals.chaptersWon * 500 },
    { label: `${game.totals.casualties} heroes lost`, each: -200, value: -game.totals.casualties * 200 },
  ];
  return { terms, total: terms.reduce((s, t) => s + t.value, 0), survivors, turnsLeft };
}
export function campaignProgress(game) {
  return Math.round(((game.chapterIdx + (game.screen === 'victory' ? 1 : 0.5)) / CHAPTERS.length) * 100);
}
