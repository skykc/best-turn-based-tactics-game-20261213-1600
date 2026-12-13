// Abilities 1-24 of 96 (four per class). kind drives the engine:
// dmg / heal / buff / debuff / dash / overwatch. power and status are numbers
// the preview panel prints before you commit.
export const ABILITIES_A = [
  { id: 'rally', name: 'Rally the Ledger', ap: 1, cd: 3, range: 0, kind: 'buff', power: 15, desc: '+15 morale to the whole squad' },
  { id: 'mark-shot', name: 'Marking Shot', ap: 1, cd: 2, range: 4, kind: 'dmg', power: 5, status: 'mark', desc: '5 dmg, mark x2 (+8 hit taken)' },
  { id: 'hold-line', name: 'Hold the Line', ap: 1, cd: 3, range: 0, kind: 'buff', power: 2, desc: '+2 armor until next turn' },
  { id: 'ledger-strike', name: 'Ledger Strike', ap: 1, cd: 3, range: 3, kind: 'dmg', power: 13, desc: '13 dmg, ignores armor' },
  { id: 'aimed-shot', name: 'Aimed Shot', ap: 2, cd: 2, range: 8, kind: 'dmg', power: 16, desc: '16 dmg, +20 hit, crit x2' },
  { id: 'flare', name: 'Lantern Flare', ap: 1, cd: 3, range: 6, kind: 'debuff', power: 2, status: 'mark', desc: 'Mark x2 on target, reveals intent' },
  { id: 'pin-down', name: 'Pin Down', ap: 1, cd: 2, range: 6, kind: 'dmg', power: 6, status: 'slow', desc: '6 dmg, slow x2 (-4 move)' },
  { id: 'overwatch-plus', name: 'Long Watch', ap: 1, cd: 2, range: 0, kind: 'overwatch', power: 0, desc: 'Overwatch at full hit chance' },
  { id: 'slipstream', name: 'Slipstream', ap: 1, cd: 2, range: 0, kind: 'dash', power: 4, desc: 'Move +4 tiles, canals cost 0' },
  { id: 'harpoon', name: 'Harpoon', ap: 1, cd: 2, range: 4, kind: 'dmg', power: 8, status: 'slow', desc: '8 dmg, slow x1' },
  { id: 'drown-mark', name: 'Drowning Mark', ap: 1, cd: 3, range: 3, kind: 'debuff', power: 2, status: 'poison', desc: 'Poison x2 (4 dmg/turn)' },
  { id: 'vanish', name: 'Vanish', ap: 1, cd: 3, range: 0, kind: 'buff', power: 30, desc: '+30 cover until next turn' },
  { id: 'vault', name: 'Vault', ap: 1, cd: 2, range: 0, kind: 'dash', power: 3, desc: 'Move +3, ignore zone of control' },
  { id: 'tile-throw', name: 'Tile Throw', ap: 1, cd: 1, range: 4, kind: 'dmg', power: 6, desc: '6 dmg from the rooftops' },
  { id: 'spot', name: 'Spot', ap: 1, cd: 2, range: 6, kind: 'debuff', power: 1, status: 'mark', desc: 'Mark x1 (+4 hit taken)' },
  { id: 'dash', name: 'Dash', ap: 1, cd: 2, range: 0, kind: 'dash', power: 4, desc: 'Move +4 tiles' },
  { id: 'toll', name: 'Toll the Bell', ap: 1, cd: 3, range: 4, kind: 'debuff', power: 1, status: 'stun', desc: 'Stun x1: target loses 1 AP' },
  { id: 'deafen', name: 'Deafen', ap: 1, cd: 2, range: 4, kind: 'dmg', power: 6, status: 'slow', desc: '6 dmg, slow x1' },
  { id: 'second-wind', name: 'Second Wind', ap: 1, cd: 3, range: 0, kind: 'buff', power: 1, desc: '+1 AP this turn' },
  { id: 'resonance', name: 'Resonance', ap: 1, cd: 3, range: 4, kind: 'dmg', power: 9, desc: '9 dmg, splashes marked foes' },
  { id: 'field-dress', name: 'Field Dressing', ap: 1, cd: 1, range: 3, kind: 'heal', power: 12, desc: 'Heal 12 HP' },
  { id: 'ember-tonic', name: 'Ember Tonic', ap: 1, cd: 3, range: 3, kind: 'heal', power: 8, desc: 'Heal 8, +20 morale' },
  { id: 'cleanse', name: 'Cleanse', ap: 1, cd: 2, range: 3, kind: 'heal', power: 4, desc: 'Heal 4, remove all status' },
  { id: 'triage', name: 'Triage', ap: 2, cd: 4, range: 4, kind: 'heal', power: 18, desc: 'Heal 18 HP, the big one' },
];
