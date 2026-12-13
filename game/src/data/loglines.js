// Battle-log voice: 13 openings x 24 closings = 312 distinct log lines,
// composed at runtime with the unit's name. The footer counts LOG_LINES.length,
// so the printed number is the real one.
const OPENINGS = [
  'The ash settles over', 'A bell tolls somewhere under', 'Embers drift across',
  'The ledger turns a page on', 'Smoke curls around', 'The canal mirrors',
  'A debt comes due at', 'The wind reads the names of', 'Cinders rain on',
  'The shrine candles gutter near', 'Old chains rattle beside', 'Fog closes over',
  'The city holds its breath at',
];
const CLOSINGS = [
  'the quay.', 'the rooftops.', 'the drowned street.', 'the mast forest.',
  'the vent works.', 'the bell canal.', 'the cathedral steps.', 'the salt roofs.',
  'the harbor wall.', 'the shrine door.', 'the chain yard.', 'the toll bridge.',
  'the ash market.', 'the lantern row.', 'the flooded vault.', 'the confessor court.',
  'the wreck field.', 'the gutter chapel.', 'the kiln row.', 'the net lofts.',
  'the oracle pool.', 'the storm perch.', 'the rat warrens.', 'the final page.',
];
export const LOG_LINES = [];
for (const o of OPENINGS) for (const c of CLOSINGS) LOG_LINES.push(`${o} ${c}`);
export function flavorLine(rng) { return LOG_LINES[Math.floor(rng() * LOG_LINES.length)]; }
export const HIT_VERBS = ['strikes', 'cuts', 'burns', 'pierces', 'shatters', 'marks', 'drives back', 'collects from'];
export const MISS_VERBS = ['whistles past', 'sparks off the ash near', 'is turned aside by', 'finds only smoke where'];
