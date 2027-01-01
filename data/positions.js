// Where the working parts of each item are, for the Base Planner.
// Only add what has been measured from the game (owner's pictures). Never guess:
// an item that isn't listed here simply isn't known yet.
//
// Picture the item from straight above with its front facing down (south).
// The top-left corner is 0, 0. x goes right, y goes down, 1 = one tile (3 studs).
//
//   sell: [x, y, width, length]   a furnace's selling cell
//   raised: true                  can only be reached by something that is also raised
//   size: '6x5'                   only when the space it takes facing south differs from its size in items.json
window.ITEM_POSITIONS = {
  // Furnaces, measured 2026-12-31. The selling cell is always at the front edge.
  // Ore can come in from any direction: it sells if it touches the cell before it touches the plot's floor.
  'basic-furnace': { sell: [0, 0, 2, 2] },
  'efficient-furnace': { sell: [0, 1, 2, 2] },
  'fantastic-furnace': { sell: [2, 0, 2, 2] },
  'proficient-furnace': { sell: [0, 2, 2, 2] },
  'raised-furnace': { sell: [1, 3, 2, 2], raised: true },
  'futuristic-furnace': { sell: [1, 2, 2, 2] },
  'galactic-furnace': { sell: [2, 2, 2, 2] },
  'krakatoa': { sell: [2, 4, 2, 1] },            // the open strip in front; the rest is under the volcano (owner: show 1 long)
  'sakuras-promise': { sell: [2, 2, 2, 2] },
  'toxic-throne': { sell: [2, 3, 2, 2] },
  'ice-fishing-lake': { sell: [2, 2, 2, 2] },
  'arctic-odyssey': { sell: [3, 3, 2, 2] },
  'final-harvest': { sell: [2, 3, 2, 2] },
  'natures-touch': { sell: [2, 3, 2, 2] },
  'toxic-wasteland': { sell: [0, 3, 2, 2] },
  'periastrons-throne': { sell: [2, 3, 2, 2] },
  'winterheart': { sell: [2, 3, 2, 2] },
};
