# ASHFALL LEDGER — Every tile you hold is a debt the ash collects

[![make.fun · best-turn-based-tactics-game-20261213-1600](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)
[![rank](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/skykc/best-turn-based-tactics-game-20261213-1600/rank.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)
[![reward](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/skykc/best-turn-based-tactics-game-20261213-1600/reward.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)

A complete turn-based tactics campaign in the browser: six named heroes of
the Ledger Company retake six ash-drowned districts from the Ashen Covenant,
ending with High Confessor Vhal in the Cathedral of Ash.

## The counted chain

- **24 classes** with printed HP / move / range / damage / armor / speed /
  AP / crit, **14 enemy types**, **9 terrains** (cover %, elevation, move
  cost, hazards), **6 chapters**, **96 abilities**, **312 battle-log lines**.
- **HIT% before you roll it**: `HIT 78% = 85 base −20 Rubble cover +10 flank
  +3 high ground`, with damage range and crit shown in the preview panel.
- **Enemy intent arrows** above every foe: `→ Mara 7 dmg` is the exact
  target and expected damage, shown before the enemy phase executes.
- **Stacking status**: burn 3/stack, poison 2/stack, stun −1 AP, slow
  −2 move, mark +4 hit taken — all numbered on the tokens.
- AP, overwatch, flank bonuses, zone of control priced into move costs,
  morale with a panic threshold, a three-phase boss, promotions between
  chapters, and a run score printed as a formula term by term.

## Play

```sh
node serve.ts        # then open http://localhost:8080
```

Click a hero, click a teal tile to move (cost printed on the tile), click a
red-ringed enemy to preview HIT%, click again to fire. Keys: Tab cycles
heroes, 1–4 abilities, O overwatch, Space ends the turn, Enter confirms.
Offline, no network, keyboard + mouse.

## Verify

```sh
node tools/playtest.mjs   # greedy bot wins the campaign, passive bot loses
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Screenshots are real renders of the game's own code (`?shot=cover|play|preview|end&seed=1`, see `shots.json`).

MIT licensed. Built for the make.fun turn-based tactics bounty.

Entered on [make.fun](https://make.fun/?ref=6en97dxm).
