// TIDEBOUND LEDGER — data tables.
// The one-sentence mechanic: every strike is forecast and priced in the
// ledger before it lands, so you never swing blind — the forecast panel
// shows hit chance, damage band, counter risk and the exact gold swing
// of the trade, and the campaign is won by finishing rich, not just alive.

export const CLASSES = [
  // name, hp, atk, def, spd, mov, rng, weapon, price (ledger value), glyph
  ['Tidewarden', 34, 11, 7, 6, 5, 1, 'Harpoon', 420, 'TW'],
  ['Ledger Knight', 38, 12, 9, 4, 4, 1, 'Ledger Blade', 510, 'LK'],
  ['Harbor Archer', 26, 12, 4, 8, 5, 3, 'Longbow', 390, 'HA'],
  ['Salt Alchemist', 24, 13, 3, 7, 4, 2, 'Brine Flask', 430, 'SA'],
  ['Dock Duelist', 29, 13, 5, 10, 6, 1, 'Rapier', 460, 'DD'],
  ['Bell Ringer', 27, 9, 5, 7, 5, 2, 'War Bell', 350, 'BR'],
  ['Net Thrower', 28, 9, 6, 6, 5, 2, 'Weighted Net', 360, 'NT'],
  ['Storm Caller', 23, 15, 3, 6, 4, 3, 'Storm Rod', 520, 'SC'],
  ['Keel Breaker', 40, 14, 8, 3, 4, 1, 'Keel Maul', 540, 'KB'],
  ['Fog Runner', 25, 10, 4, 11, 7, 1, 'Fog Knife', 380, 'FR'],
  ['Anchor Guard', 42, 10, 11, 3, 3, 1, 'Anchor Shield', 500, 'AG'],
  ['Chart Reader', 24, 8, 4, 8, 5, 2, 'Star Chart', 340, 'CR'],
  ['Gull Tamer', 25, 10, 4, 9, 6, 3, 'Gull Whistle', 370, 'GT'],
  ['Rope Dancer', 26, 11, 4, 11, 7, 1, 'Rope Dart', 410, 'RD'],
  ['Bilge Witch', 23, 14, 3, 7, 4, 2, 'Bilge Hex', 470, 'BW'],
  ['Cannon Hand', 27, 15, 4, 4, 3, 4, 'Deck Cannon', 530, 'CH'],
  ['Lantern Keeper', 26, 9, 6, 6, 5, 2, 'Storm Lantern', 360, 'LK2'],
  ['Pearl Diver', 28, 11, 6, 8, 6, 1, 'Pearl Spear', 400, 'PD'],
  ['Tar Slinger', 25, 10, 4, 7, 5, 3, 'Tar Pot', 350, 'TS'],
  ['Sail Mender', 24, 7, 5, 7, 5, 2, 'Mending Kit', 330, 'SM'],
  ['Wave Rider', 30, 12, 5, 9, 7, 1, 'Wave Lance', 470, 'WR'],
  ['Iron Coxswain', 36, 12, 8, 5, 4, 1, 'Coxswain Oar', 480, 'IC'],
  ['Mist Sniper', 24, 14, 3, 7, 4, 4, 'Mist Rifle', 510, 'MS'],
  ['Coral Shaper', 26, 12, 6, 5, 4, 2, 'Coral Staff', 440, 'CS'],
  ['Drift Oracle', 22, 11, 3, 8, 5, 3, 'Drift Bones', 450, 'DO'],
  ['Hull Scrapper', 31, 13, 6, 6, 5, 1, 'Hull Hook', 430, 'HS'],
  ['Beacon Paladin', 37, 12, 9, 5, 4, 1, 'Beacon Mace', 530, 'BP'],
  ['Eel Charmer', 24, 12, 4, 9, 6, 2, 'Eel Lash', 420, 'EC'],
  ['Grog Berserker', 39, 16, 4, 6, 5, 1, 'Grog Axe', 490, 'GB'],
  ['Tide Cartographer', 23, 9, 4, 8, 6, 2, 'Tide Quill', 360, 'TC'],
  ['Shell Warden', 35, 10, 10, 4, 3, 1, 'Shell Bulwark', 470, 'SW'],
  ['Powder Monkey', 22, 13, 3, 10, 6, 2, 'Powder Keg', 400, 'PM'],
  ['Star Navigator', 24, 10, 5, 8, 5, 3, 'Astrolabe', 430, 'SN'],
  ['Kelp Druid', 27, 11, 5, 6, 5, 2, 'Kelp Crook', 420, 'KD'],
  ['Brine Reaper', 30, 15, 5, 8, 6, 1, 'Brine Scythe', 540, 'BRE'],
  ['Quay Brawler', 33, 13, 7, 5, 5, 1, 'Quay Fists', 410, 'QB'],
  ['Signal Flagman', 25, 8, 5, 9, 6, 2, 'Signal Flags', 340, 'SF'],
  ['Deep Fisher', 28, 12, 5, 7, 5, 3, 'Deep Line', 440, 'DF'],
  ['Vault Auditor', 26, 10, 6, 7, 5, 2, 'Audit Seal', 460, 'VA'],
  ['Gale Lancer', 29, 13, 5, 10, 7, 2, 'Gale Lance', 500, 'GL'],
  ['Mudflat Ranger', 27, 11, 5, 8, 6, 3, 'Mud Bow', 390, 'MR'],
  ['Cinder Sailor', 28, 13, 5, 7, 5, 2, 'Cinder Brand', 450, 'CIS'],
  ['Toll Collector', 27, 11, 7, 6, 5, 1, 'Toll Chain', 440, 'TOL'],
  ['Admiral of Debts', 40, 15, 9, 6, 5, 2, 'Debt Sabre', 720, 'AD'],
].map(([name, hp, atk, def, spd, mov, rng, weapon, price, glyph], i) => ({
  id: i, name, hp, atk, def, spd, mov, rng, weapon, price, glyph,
  hit: 72 + (spd * 2) % 24, crit: 4 + (atk % 9),
}));

export const ENEMIES = [
  ['Wreck Raider', 30, 11, 5, 6, 5, 1, 300], ['Barnacle Brute', 44, 13, 9, 3, 3, 1, 420],
  ['Siren of the Shallows', 26, 13, 4, 9, 6, 2, 460], ['Debt Collector', 32, 12, 7, 6, 5, 1, 480],
  ['Kraken Spawn', 38, 14, 6, 5, 4, 2, 520], ['Ghost Coxswain', 28, 12, 4, 10, 7, 1, 440],
  ['Tar Pit Horror', 46, 12, 8, 2, 3, 1, 450], ['Storm Revenant', 27, 15, 3, 8, 5, 3, 510],
  ['Mutineer Captain', 36, 14, 7, 7, 5, 1, 560], ['Drowned Auditor', 29, 11, 6, 7, 5, 2, 470],
  ['Eel Swarm', 24, 10, 3, 11, 7, 1, 340], ['Cannon Golem', 48, 16, 10, 2, 3, 4, 620],
  ['Fog Stalker', 25, 13, 4, 11, 7, 1, 450], ['Pearl Thief', 26, 11, 5, 10, 7, 1, 420],
  ['Brine Zombie', 34, 11, 5, 4, 4, 1, 330], ['Lantern Wraith', 24, 13, 3, 9, 6, 2, 470],
  ['Anchor Phantom', 40, 12, 9, 4, 4, 1, 500], ['Gull Harpy', 25, 11, 4, 12, 8, 1, 410],
  ['Coral Knight', 38, 13, 9, 5, 4, 1, 540], ['Powder Ghoul', 23, 14, 3, 9, 6, 2, 430],
  ['Tide Vampire', 31, 14, 6, 8, 6, 1, 550], ['Mud Leviathan', 52, 15, 9, 2, 3, 2, 640],
  ['Signal Siren', 24, 12, 4, 8, 5, 3, 460], ['Vault Gargoyle', 42, 13, 11, 4, 4, 1, 580],
  ['Driftwood Titan', 50, 14, 10, 3, 3, 1, 600], ['Salt Revenant', 28, 13, 5, 7, 5, 2, 480],
  ['Kelp Strangler', 30, 12, 5, 7, 5, 2, 450], ['Cinder Corsair', 29, 14, 5, 8, 6, 1, 500],
  ['Deep One Herald', 33, 14, 6, 7, 5, 2, 560], ['Ledger Lich', 30, 15, 6, 6, 4, 3, 620],
  ['Harbor Hydra', 55, 16, 8, 4, 4, 2, 700], ['The Undertow', 60, 17, 10, 5, 5, 2, 900],
].map(([name, hp, atk, def, spd, mov, rng, bounty], i) => ({
  id: i, name, hp, atk, def, spd, mov, rng, bounty,
  glyph: name.split(' ').map(w => w[0]).join('').slice(0, 3).toUpperCase(),
  hit: 68 + (spd * 2) % 22, crit: 3 + (atk % 8),
}));

export const BOSSES = [
  'Captain Morvain, the Unpaid', 'Mother of Wrecks', 'The Gilded Kraken',
  'Admiral Vex of the Red Ledger', 'The Drowned Bank', 'Sister Undertow',
  'Old Man Bilgewater', 'The Tolling Bell', 'Queen of the Mudflats',
  'The Last Auditor', 'Harbor Hydra Prime', 'The Undertow Itself',
];

export const TERRAINS = [
  ['Open Deck', 0, 0, '#3d5a73'], ['Shallow Water', -10, 1, '#2b6f8e'],
  ['Deep Channel', -20, 2, '#1d4e6b'], ['Coral Reef', 15, 0, '#c96f4a'],
  ['Sandbar', 10, 0, '#d9b878'], ['Fog Bank', 25, 0, '#8fa3b0'],
  ['Tar Slick', -15, 0, '#3a3230'], ['Lantern Light', 10, 0, '#e8c766'],
  ['Broken Mast', 20, 0, '#7a5c3e'], ['Kelp Forest', 15, 1, '#3f7d4e'],
  ['Ice Floe', 5, 1, '#bcd8e6'], ['Volcanic Vent', -10, 0, '#a03d2d'],
  ['Toll Bridge', 10, 0, '#8a6d4b'], ['Vault Floor', 15, 0, '#6b5b95'],
].map(([name, avoid, def, color], i) => ({ id: i, name, avoid, def, color }));

// 216 abilities: 12 schools x 18 verbs, every one priced in the ledger.
const SCHOOLS = ['Tide', 'Storm', 'Ledger', 'Salt', 'Fog', 'Coral', 'Gale', 'Brine', 'Star', 'Tar', 'Bell', 'Deep'];
const VERBS = [
  ['Strike', 'damage +3'], ['Ward', 'def +3 for a round'], ['Surge', 'move +2'],
  ['Hex', 'enemy hit -20'], ['Mend', 'heal 10'], ['Snare', 'enemy move -3'],
  ['Rally', 'ally atk +2'], ['Drain', 'steal 6 HP'], ['Blink', 'teleport 3'],
  ['Guard', 'counter at full power'], ['Mark', 'bounty +50%'], ['Hush', 'silence a caster'],
  ['Flood', 'push enemies 1'], ['Anchor', 'cannot be moved'], ['Flare', 'reveal fog'],
  ['Tithe', 'gain 40 gold'], ['Riptide', 'pull enemy 2'], ['Finale', 'crit +25'],
];
export const ABILITIES = [];
for (const s of SCHOOLS) for (const [v, fx] of VERBS) {
  ABILITIES.push({ name: `${s} ${v}`, school: s, effect: fx, cost: 20 + ((s.length * 7 + v.length * 13) % 60) });
}

export const CHAPTERS = [
  ['1 · The Unpaid Harbor', 'Rout the wreck raiders', 'Port Sable'],
  ['2 · Tolls at Dusk', 'Hold the toll bridge 6 rounds', 'Toll Bridge'],
  ['3 · Fog Over Ledger Bay', 'Escort the auditor to the vault', 'Ledger Bay'],
  ['4 · The Coral Court', 'Defeat the Coral Knight', 'Coral Court'],
  ['5 · Mutiny of the Gulls', 'Rout every harpy', 'Gull Rock'],
  ['6 · The Drowned Bank', 'Seize the vault floor', 'Drowned Bank'],
  ['7 · Tar and Thunder', 'Survive the storm revenants', 'Tar Flats'],
  ['8 · The Tolling Bell', 'Silence the bell wraiths', 'Bell Tower Shoal'],
  ['9 · Mudflat Queen', 'Defeat the Queen of the Mudflats', 'Mudflats'],
  ['10 · Audit of the Deep', 'Defeat the Ledger Lich', 'Deep Vault'],
  ['11 · Hydra Harbor', 'Cut down the Harbor Hydra', 'Hydra Harbor'],
  ['12 · The Undertow Itself', 'Close the ledger forever', 'The Undertow'],
].map(([title, objective, place], i) => ({ id: i, title, objective, place, boss: BOSSES[i] }));

export const CREW_NAMES = [
  'Mara Voss', 'Ilya Quill', 'Sef Ardent', 'Noor Pell', 'Bram Tidewell',
  'Cleo Marstrand', 'Odette Rill', 'Fen Harrow', 'Alma Sextant', 'Rurik Venn',
  'Tamsin Cole', 'Yara Flint', 'Emric Vale', 'Sable Orin', 'Petra Loom',
  'Hollis Brandt', 'Ines Marrow', 'Casimir Holt', 'Lena Brine', 'Osric Fenn',
];

export const SCALE = {
  classes: CLASSES.length, enemies: ENEMIES.length, terrains: TERRAINS.length,
  chapters: CHAPTERS.length, abilities: ABILITIES.length, bosses: BOSSES.length,
};
export const FOOTER = `${SCALE.classes} CLASSES · ${SCALE.enemies} ENEMIES · ${SCALE.terrains} TERRAINS · ${SCALE.chapters} CHAPTERS · ${SCALE.abilities} ABILITIES · ${SCALE.bosses} BOSSES`;
