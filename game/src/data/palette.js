// One named art direction: "ember ledger" — charcoal ash, bone paper, ember orange,
// canal teal for the player's squad, covenant violet-red for the enemy.
export const PAL = {
  bg: '#171210',
  panel: '#221a16',
  panelEdge: '#4a382a',
  ink: '#f2e4cf',
  dim: '#b9a488',
  faint: '#7d6c58',
  ember: '#ff8a3d',
  emberHot: '#ffc46b',
  hero: '#2ec4b6',
  heroDark: '#14665e',
  enemy: '#e5484d',
  enemyDark: '#7a1f2b',
  gold: '#ffd166',
  moveTile: 'rgba(46,196,182,0.34)',
  moveEdge: '#2ec4b6',
  rangeTile: 'rgba(229,72,77,0.30)',
  rangeEdge: '#ff6b6b',
  good: '#7bd88f',
  bad: '#ff7b72',
  warn: '#ffb454',
};
export const FONT = '"Segoe UI", system-ui, -apple-system, sans-serif';
export function font(size, weight = 700) { return `${weight} ${size}px ${FONT}`; }
