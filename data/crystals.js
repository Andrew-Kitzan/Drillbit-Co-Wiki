// Crystals page (#/crystals): how to get crystals, and the rebirth calculator.
//   rebirthBase: crystals each rebirth gives with no Index tier and no gamepasses
//   indexTiers:  Index tiers that raise that base, lowest first, e.g. { name: 'Bronze', base: 120 }.
//                Empty until its numbers are known (the Index came out in v2.1.4). Each one shows up in the calculator's list.
//   crates:      crystals from each crate WITHOUT gamepasses, [lowest, highest].
//                The owner counted them with both gamepasses (2.5x); these are those numbers divided by 2.5.
//                Normal was 3-5 with both, which is 1.2-2, so 1-2 (crystals round up to a whole number).
//   Gamepass boosts add together: 1 (base) + 1 (2x Crystals) + 0.5 (MVP) = 2.5x with both.
window.CRYSTALS = {
  rebirthBase: 100,
  indexTiers: [],
  crates: [
    { name: 'Normal Crate', range: [1, 2] },
    { name: 'Golden Crate', range: [2, 4] },
    { name: 'Diamond Crate', range: [6, 10] },
    { name: 'Small Crystal Crate', range: [6, 10] },
    { name: 'Big Crystal Crate', range: [20, 30] },
  ],
};
