// Crystals page (#/crystals): how to get crystals, and the rebirth calculator.
//   rebirthBase: crystals each rebirth gives at the lowest Index tier with no gamepasses
//   indexTiers:  the game's Index tiers, lowest first (also shown on the Index page). items: Index items needed,
//                base: crystals per rebirth, speed: walk speed, luck: box luck in %, double: chance of a double rebirth item in %
//   crates:      crystals from each crate WITHOUT gamepasses, [lowest, highest].
//                The owner counted them with both gamepasses (2.5x); these are those numbers divided by 2.5.
//                Normal was 3-5 with both, which is 1.2-2, so 1-2 (crystals round up to a whole number).
//   Gamepass boosts add together: 1 (base) + 1 (2x Crystals) + 0.5 (MVP) = 2.5x with both.
window.CRYSTALS = {
  rebirthBase: 100,
  indexTiers: [
    { name: 'Noob', items: 0, base: 100, speed: 21, luck: 0, double: 0 },
    { name: 'Rookie', items: 25, base: 110, speed: 22, luck: 1, double: 0 },
    { name: 'Novice', items: 40, base: 130, speed: 23, luck: 2, double: 1 },
    { name: 'Advanced', items: 60, base: 140, speed: 23, luck: 3, double: 2 },
    { name: 'Expert', items: 85, base: 150, speed: 23, luck: 4, double: 3 },
    { name: 'Pro', items: 113, base: 160, speed: 25, luck: 5, double: 4 },
  ],
  crates: [
    { name: 'Normal Crate', range: [1, 2] },
    { name: 'Golden Crate', range: [2, 4] },
    { name: 'Diamond Crate', range: [6, 10] },
    { name: 'Small Crystal Crate', range: [6, 10] },
    { name: 'Big Crystal Crate', range: [20, 30] },
  ],
};
