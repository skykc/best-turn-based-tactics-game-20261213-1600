// Turn order: every living unit by speed, fastest first. The strip at the
// top of the screen is this list, so initiative is never a surprise.
export function turnOrder(game) {
  return game.battle.units
    .filter((u) => u.alive)
    .slice()
    .sort((a, b) => b.speed - a.speed || a.uid - b.uid);
}
