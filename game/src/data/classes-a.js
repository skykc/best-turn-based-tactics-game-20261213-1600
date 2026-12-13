// Classes 1-6 of 24. Stats are the contract: HP / move / range / damage /
// armor / speed / AP / crit, all printed in the unit panel.
export const CLASSES_A = [
  { id: 'ashwarden', name: 'Ashwarden Captain', role: 'Leader',   hp: 34, move: 5, range: 3, dmg: [7, 11], armor: 2, speed: 12, ap: 2, crit: 10, glyph: 'A', color: '#ffd166', abilities: ['rally', 'mark-shot', 'hold-line', 'ledger-strike'], desc: 'Marks targets and holds the line.' },
  { id: 'sniper',    name: 'Lantern Sniper',    role: 'Marksman', hp: 22, move: 4, range: 7, dmg: [9, 14], armor: 0, speed: 10, ap: 2, crit: 25, glyph: 'L', color: '#7bd88f', abilities: ['aimed-shot', 'flare', 'pin-down', 'overwatch-plus'], desc: 'Long range, fragile, decisive.' },
  { id: 'diver',     name: 'Canal Diver',       role: 'Skirmisher', hp: 26, move: 6, range: 2, dmg: [6, 10], armor: 1, speed: 15, ap: 2, crit: 15, glyph: 'D', color: '#4cc9f0', abilities: ['slipstream', 'harpoon', 'drown-mark', 'vanish'], desc: 'Fast in water, strikes from below.' },
  { id: 'runner',    name: 'Roof Runner',       role: 'Scout',    hp: 23, move: 7, range: 3, dmg: [5, 9],  armor: 0, speed: 17, ap: 2, crit: 15, glyph: 'R', color: '#f4a261', abilities: ['vault', 'tile-throw', 'spot', 'dash'], desc: 'Owns the rooftops and the high ground.' },
  { id: 'ringer',    name: 'Bell Ringer',       role: 'Support',  hp: 27, move: 4, range: 4, dmg: [4, 8],  armor: 1, speed: 9,  ap: 2, crit: 5,  glyph: 'B', color: '#e9c46a', abilities: ['toll', 'deafen', 'second-wind', 'resonance'], desc: 'Stuns with the drowned bells.' },
  { id: 'medic',     name: 'Ember Medic',       role: 'Healer',   hp: 25, move: 5, range: 3, dmg: [4, 7],  armor: 1, speed: 11, ap: 2, crit: 5,  glyph: '+', color: '#90e0a8', abilities: ['field-dress', 'ember-tonic', 'cleanse', 'triage'], desc: 'Keeps names off the casualty page.' },
];
