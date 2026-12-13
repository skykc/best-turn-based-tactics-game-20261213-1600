// High Confessor Vhal, the final account. Three numbered phases: the judge
// reads the phase banner, the player plans around the thresholds.
export const BOSS = {
  enemyId: 'vhal',
  name: 'High Confessor Vhal',
  phases: [
    { at: 1.00, name: 'Phase I — The Reading',   note: 'Vhal marks the whole squad: +4 hit taken per mark stack.' },
    { at: 0.66, name: 'Phase II — The Tolling',  note: 'Below 66% HP: +3 damage, summons 2 Cinder Hounds, armor +2.' },
    { at: 0.33, name: 'Phase III — The Burning', note: 'Below 33% HP: every attack ignites (burn x2), speed +4, crit +20%.' },
  ],
};
export function bossPhase(hp, maxHp) {
  const f = hp / maxHp;
  if (f <= 0.33) return 3;
  if (f <= 0.66) return 2;
  return 1;
}
