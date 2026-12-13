// The scale strip printed on every frame. Every number is counted from the
// data itself, never typed by hand, so the footer cannot lie.
import { CLASSES } from './classes.js';
import { ENEMIES } from './enemies.js';
import { TERRAIN_LIST } from './terrain.js';
import { ABILITIES } from './abilities.js';
import { CHAPTERS } from './chapters.js';
import { LOG_LINES } from './loglines.js';
export const SCALE = {
  classes: CLASSES.length,
  enemies: ENEMIES.length,
  terrains: TERRAIN_LIST.length,
  chapters: CHAPTERS.length,
  abilities: ABILITIES.length,
  logLines: LOG_LINES.length,
};
export const SCALE_STRIP =
  `${SCALE.classes} classes – ${SCALE.enemies} enemy types – ${SCALE.terrains} terrains – ` +
  `${SCALE.chapters} chapters – ${SCALE.abilities} abilities – ${SCALE.logLines} log lines`;
