// Chapters 1-2 of 6. Maps are 14x10, one character per tile (see terrain.js).
// Every map ends: walls bound it, the objective counts the enemy force down.
export const CHAPTERS_A = [
  {
    id: 'ch1', name: 'Chapter 1 — The Ashen Quay', district: 'Quayside', turnLimit: 12,
    objective: 'Defeat all Ashen on the quay',
    intro: 'The Covenant holds the quay where the Ledger Company was born. Take it back.',
    map: [
      '##############',
      '#....rr......#',
      '#..f.....~~..#',
      '#.....r..~~..#',
      '#..s.....==..#',
      '#........~~..#',
      '#..rr....~~..#',
      '#.....f..~~..#',
      '#..^.....rr..#',
      '##############',
    ],
    heroes: [[1, 2], [1, 4], [2, 5], [1, 7], [2, 3], [1, 6]],
    enemies: [['thrall', 10, 2], ['thrall', 11, 5], ['hound', 9, 7], ['acolyte', 12, 3], ['pike', 10, 4], ['soot', 12, 7]],
  },
  {
    id: 'ch2', name: 'Chapter 2 — Canal of Bells', district: 'Bell Canal', turnLimit: 12,
    objective: 'Defeat all Ashen along the canal',
    intro: 'Drowned bells toll under the canal. The Cantor keeps them ringing for the Covenant.',
    map: [
      '##############',
      '#..~~....rr..#',
      '#..~~..f.....#',
      '#..==....^...#',
      '#..~~....r...#',
      '#..~~..s.....#',
      '#..==....f...#',
      '#..~~....rr..#',
      '#..~~........#',
      '##############',
    ],
    heroes: [[1, 2], [1, 4], [2, 5], [1, 7], [2, 3], [1, 6]],
    enemies: [['pike', 8, 2], ['cantor', 11, 4], ['thrall', 9, 6], ['hound', 10, 7], ['soot', 12, 2], ['acolyte', 11, 6], ['revenant', 9, 4]],
  },
];
