// Where the working parts of each item are, for the Base Planner.
// Only add what has been measured from the game (owner's pictures). Never guess:
// an item that isn't listed here simply isn't known yet.
//
// Picture the item from straight above with its front facing down (south).
// The top-left corner is 0, 0. x goes right, y goes down, 1 = one tile (3 studs).
//
//   sell: [x, y, width, length]   a furnace's selling cell
//   drops: [[x, y], ...]          where a dropper's ore lands on the floor (the middle of the ore), one per ore.
//                                 y is past the item's front edge, so it is bigger than the item's length
//   raised: true                  can only be reached by something that is also raised
//   belt: [[x, y], [x, y]]        the conveyor on an upgrader: the line along its middle, from where ore
//                                 goes in to where it comes out (more points if it turns; 4 or more is a curve)
//   beltWidth: 2                  how wide that conveyor is
//   outline: [[x, y], ...]        the edge of that conveyor all the way round, only when it isn't the same width everywhere
//   drags: 'left' or 'right'      the side (going the way ore moves) where ore can drag on the wall, stop and get destroyed
//   lanes: [[[x, y], ...], ...]   the ways ore goes, when there is more than one (belt is then the middle of them all)
//   wide: '...'                   the conveyor's width in words, when beltWidth doesn't say it all
//   beams: [...]                  the parts that do the upgrade, in the order ore reaches them. Each one is either
//                                 1.5             across the whole belt, 1.5 tiles after the ore goes in
//                                 [x, y, w, l]    an area
//                                 [[x, y], [x, y]] a line (diagonal beams, and beams that point off the item)
//                                 [[x, y], [x, y], [x, y], ...] a slanted area: its corners, all the way round
//   sweep: { speed, reach, size } the beam moves from side to side along the area in beams:
//                                 studs from the middle of the belt = reach x sin(speed x seconds), and the beam is
//                                 size x size studs. The hit formula is in docs/base-planner-plan.md
//   round: true                   the area in beams is a circle, not a box
//   looks: [...]                  beams that are only for looks and don't upgrade (same format as beams)
//   fuel: [x, y, width, length]   where the ore that powers it goes (Coal or Firecrystal)
//   walls: [[[x, y], [x, y]], ...]  walls on the belt: slanted ones push ore along, side ones keep it out
//   fits: 1.2                     the biggest ore size that goes under those walls, or through the item if it has none
//   raisedIn: true                ore goes in raised and comes out on the ground
//   raisedOut: true               ore goes in on the ground and comes out raised
//   note: '...'                   something confirmed that players should know, shown in the planner
//   check: '...'                  the owner hasn't confirmed the beams yet; the text says what is unclear (may be empty)
//   size: '6x5'                   only when the space it takes facing south differs from its size in items.json
window.ITEM_POSITIONS = {
  // Shop droppers, measured 2027-01-01 from pictures, by counting floor tiles (about 0.2 either way).
  // In some pictures the ore was still falling (it looked too big), which is corrected for.
  'stone-dropper': { drops: [[1, 2.6]] },
  'silver-dropper': { drops: [[1.5, 4.7]] },
  'coal-dropper': { drops: [[1, 2.6]] },
  'iron-dropper': { drops: [[1, 4.1]] },
  'gold-dropper': { drops: [[2, 4.15]] },
  'sapphire-dropper': { drops: [[1.55, 4.6]] },
  'ruby-dropper': { drops: [[1.95, 3.85]] },
  'emerald-dropper': { drops: [[1.5, 5.15]] },
  'platinum-dropper': { drops: [[1.5, 4.7]] },
  'diamond-dropper': { drops: [[1, 4.85]] },
  'amethyst-dropper': { drops: [[1.15, 4.9], [2.85, 4.9]] },
  'unobtainium-dropper': { drops: [[2.05, 6.25]] },
  'uranium-dropper': { drops: [[1.2, 4.8]] },
  // Premium droppers, measured 2027-01-01 the same way.
  'hardhat-dropper': { drops: [[1, 3.8]] },
  'gunium-dropper': { drops: [[1.05, 3.75]] },
  'bling-dropper': { drops: [[1.5, 3.6]] },
  // Limited droppers, measured 2027-01-01 from pictures with the hitbox showing and the ore on the floor.
  'twitchium-dropper': { drops: [[1.3, 4.5]] },
  'freedom-dropper': { drops: [[2.6, 6.4]] },     // the ore had turned, so it may have rolled a little
  'ninja-dojo': { drops: [[1.05, 3.85]] },
  'globe-dropper': { drops: [[1.5, 4.7]] },
  // Collectible droppers, measured 2027-01-01 the same way.
  'emperor-dropper': { drops: [[1.5, 3.6]] },
  'mammoth-dropper': { drops: [[0.95, 7.6], [4.2, 7.6]] },     // one from each tusk
  'godly-stone-dropper': { drops: [[1.5, 3.9]] },
  // Secret droppers, measured 2027-01-01 the same way.
  'crystalline-dropper': { drops: [[2.5, 4.35]] },
  'tolenium-dropper': { drops: [[2, 3.65]] },
  'x-bow': { drops: [[2.45, 6.95]] },
  'brimstone-dropper': { drops: [[1.05, 3.65]] },
  // Rebirth droppers, measured 2027-01-01 the same way. Corium's (from a video) and Aerosol's ore lands turned a little.
  'firecrystal-dropper': { drops: [[2, 4.9]] },
  'kunzite-dropper': { drops: [[2.1, 6.35]] },
  'necrotite-dropper': { drops: [[1.5, 3.75]] },
  'painite-dropper': { drops: [[1.5, 5.8]] },
  'adurite-dropper': { drops: [[2, 6.25]] },
  'corium-dropper': { drops: [[2.75, 4.3]] },
  'meltdown-dropper': { drops: [[2, 5.6]] },
  'aerosol-dropper': { drops: [[1.1, 4.6], [2.9, 4.6]] },
  'colossal-stone-dropper': { drops: [[3, 7.3]] },
  // Craftable droppers, measured 2027-01-01 the same way.
  'plasmacrystal-dropper': { drops: [[2, 6.25]] },
  'painite-goliath': { drops: [[2.5, 6.8]] },
  'netrozite-dropper': { drops: [[2.05, 6.75]] },
  'necrocrystal-dropper': { drops: [[2, 4.6]] },
  // From a video: where Prismakunzite's ore first touches the floor. It falls tilted, so on the bare plot it then hops off sideways.
  'prismakunzite-dropper': { drops: [[2, 6.7]] },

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

  // Shop upgraders, measured 2026-12-31 from pictures facing north (turned around here, so ore moves down).
  'basic-upgrader': { belt: [[2, 0], [2, 2]], beltWidth: 2, beams: [0.95] },
  'selective-upgrader': { belt: [[1, 0], [1, 2]], beltWidth: 2, beams: [1.9], walls: [[[0, 0], [2, 2]]], fits: 1.2 },
  'ore-modernizer': { belt: [[2, 0], [2, 2]], beltWidth: 2, beams: [[1, 0.65, 2, 0.7]] },
  'advanced-ore-upgrader': { belt: [[2, 0], [2, 4]], beltWidth: 2, beams: [2] },
  'incremental-upgrader': { belt: [[2, 0], [2, 2]], beltWidth: 2, beams: [0.4], looks: [0.95, 1.5] },
  'quad-rays-upgrader': { belt: [[2, 0], [2, 3]], beltWidth: 2, beams: [[[1, 0.5], [2, 0.8]], [[3, 0.5], [2, 0.8]]], looks: [[[2, 0.8], [1, 1.15]], [[2, 0.8], [3, 1.15]], [[1, 1.15], [3, 1.8]], [[3, 1.15], [1, 1.8]], [[1, 1.8], [3, 2.45]], [[3, 1.8], [1, 2.45]]] },
  'ore-purifier': { belt: [[2, 0], [2, 4]], beltWidth: 2, beams: [1], looks: [3] },
  'portable-upgrader': { beams: [[[2, 0.5], [4, 0.5]]] },
  'ore-expander': { belt: [[2, 0], [2, 3]], beltWidth: 2, beams: [1.5] },
  'waste-refiner': { belt: [[3, 0], [3, 4]], beltWidth: 2, beams: [2] },
  'big-ore-upgrader': { belt: [[2, 0], [2, 3]], beltWidth: 2, beams: [0.9] },
  'solar-upgrader': { belt: [[2, 0], [2, 3]], beltWidth: 2, beams: [[1, 1.5, 2, 1.2]], note: 'The beam is a slope: it starts on the conveyor and rises toward the exit. All of it upgrades ore.' },
  'acid-plant': { belt: [[3, 0], [3, 2]], beltWidth: 2, beams: [0.95] },
  'ore-wash': { belt: [[3, 0], [3, 3]], beltWidth: 2, beams: [0.55] },
  'ore-shrinker': { belt: [[2, 0], [2, 2]], beltWidth: 2, beams: [1] },
  'raised-upgrader': { belt: [[0.5, 0], [0.5, 2]], beltWidth: 1, raised: true, beams: [1.1] },
  'accelerator-upgrader': { belt: [[1.5, 0], [1.5, 2]], beltWidth: 1, raised: true, beams: [1.2] },
  'rock-bottom': { belt: [[2, 0], [2, 2]], beltWidth: 2, raisedIn: true, beams: [[1, 0.3, 2, 1.4]], note: 'It brings ore from the raised level down to the ground.' },
  'nuclear-upgrader': { belt: [[2, 0], [2, 3]], beltWidth: 2, beams: [[1, 0.9, 2, 1.2]] },
  'ore-slump': { belt: [[2, 0], [2, 2]], beltWidth: 2, raisedIn: true, beams: [1.1], looks: [0.55], note: 'It brings ore from the raised level down to the ground.' },
  'precision-ore-scanner': { belt: [[3, 0], [3, 2]], beltWidth: 2, beams: [[2.08, 0.92, 1.84, 0.16]], sweep: { speed: 6.5, reach: 2.5, size: 0.5 }, note: 'The beam is small and swings from side to side about once every second, so it can miss ore. The pink strip is the path it takes.' },
  'lambda-upgrader': { belt: [[2, 0], [2, 3]], beltWidth: 2, beams: [[1, 0.7, 2, 1.45]], fits: 1.75, note: 'The green fills the tunnel. Ore is upgraded or destroyed as soon as it touches the green.' },
  'fine-point-upgrader': { belt: [[2, 0], [2, 3]], beltWidth: 2, beams: [[1.75, 0.75, 0.5, 1.3]], note: 'The beam is a slope: it comes down from the arch and touches the conveyor past the middle. All of it upgrades ore. It is thin, so it can miss ore near the sides.' },
  'x-ray-refiner': { belt: [[2, 0], [2, 2]], beltWidth: 2, beams: [[1.8, 0.75, 0.4, 0.3]], note: 'The beam is thin and in the middle, so it can miss ore near the sides.' },
  'enforced-upgrader': { belt: [[3, 0], [3, 3]], beltWidth: 2, beams: [0.85], looks: [1.45, 2.05] },
  'pinpoint-upgrader': { belt: [[2, 0], [2, 2]], beltWidth: 2, beams: [[1.7, 0.62, 0.6, 0.6]], round: true, note: 'The beam is a small ball in the middle, under the arch, so it can miss ore near the sides.' },
  'powered-upgrader': { belt: [[1, 0], [1, 2]], beltWidth: 2, fuel: [3, 0, 2, 2], beams: [1.45] },
  'raised-powered-upgrader': { belt: [[0.5, 0], [0.5, 2]], beltWidth: 1, raised: true, fuel: [1, 0, 2, 2], beams: [1.15] },
  'plasma-junction': { belt: [[3, 0], [3, 3], [6, 3]], beltWidth: 2, beams: [[[3.9, 2.1], [2.1, 3.9]]], note: 'The conveyor turns left. Ore is pushed into the middle of the conveyor, where the beam crosses the corner.' },
  'helio-device': { belt: [[2, 0], [2, 3]], beltWidth: 2, beams: [1.5] },
  'satellite-enhancer': { belt: [[2, 0], [2, 3]], beltWidth: 2, beams: [[1.3, 1.25, 1.4, 1.4]], round: true },

  // Rebirth upgraders, measured 2027-01-01 from pictures facing north.
  'prismatic-enhancer': { belt: [[3, 0], [3, 4]], beltWidth: 2, beams: [[2.85, 1.7, 0.3, 0.3]], note: 'The beam is the thin white bar in the middle, so it can miss ore near the sides.' },
  'plasma-upgrader': { belt: [[3, 0], [3, 5]], beltWidth: 2, beams: [0.75], looks: [2.3] },
  'hacksaw': { belt: [[3, 0], [3, 4]], beltWidth: 2, beams: [[2, 0.7, 2, 2.2]], note: 'It has no beam you can see: the whole space between the saws duplicates ore.' },
  'diamond-refiner': { belt: [[1.5, 0], [1.5, 3]], beltWidth: 1, raised: true, beams: [0.85] },
  'venomous-fang': { belt: [[2, 0], [2, 1.3], [3, 3.3], [3, 4]], beltWidth: 2, beams: [[[3.1, 1.57], [1.4, 2.26]]], drags: 'right' },
  'crimsonsteel-archway': { belt: [[1.5, 0], [1.5, 6]], beltWidth: 1, raised: true, beams: [4.95], looks: [1.05] },
  'ore-sapper': { belt: [[3, 0], [3, 3]], beltWidth: 2, beams: [1.4] },
  'enchanted-glade': { belt: [[3, 0], [3, 4]], beltWidth: 2, beams: [[2.3, 1.4, 1.4, 1.4]], round: true, note: 'The beam is the cone of light. It does not reach the sides of the conveyor, so it can miss ore there.' },
  'ethereal-island': { belt: [[2, 0], [2, 4]], beltWidth: 2, raised: true, beams: [2] },
  'golden-blessing': { belt: [[3, 0], [3, 4]], beltWidth: 2, beams: [[2, 1.6, 2, 0.85]], note: 'The beam is the thick golden light inside the tunnel.' },
  'renewable-refiner': { belt: [[3, 0], [3, 4]], beltWidth: 2, beams: [3.3] },
  'mystical-falls': { belt: [[4.5, 4], [4.5, 2.45], [4.3, 1.7], [3.75, 1.15], [3, 0.95], [2.25, 1.15], [1.7, 1.7], [1.5, 2.45], [1.5, 4]], beltWidth: 1, beams: [[2.75, 0.45, 0.5, 1]], note: 'The conveyor is a U: ore goes in and comes out on the same side. The beam is the waterfall, halfway around.' },
  'fossil-enhancer': { belt: [[2, 0], [2, 0.85], [1.5, 2.5], [1.5, 3]], beltWidth: 2, wide: '2 wide, 1 wide at the exit', lanes: [[[2, 0], [2, 0.85], [1.5, 2.5], [1.5, 3]]], outline: [[1, 0], [1, 3], [2, 3], [2, 2.5], [3, 0.85], [3, 0]], beams: [[[1.05, 1.1], [2.45, 1.77]]], drags: 'left', note: 'The conveyor is a funnel: the left wall pushes ore to an exit on the right. The beam is the yellow light going diagonally under the skull. The skull hides part of it, so its exact spot is an estimate.' },
  'high-throttle': { belt: [[2, 0], [2, 4]], beltWidth: 2, raisedOut: true, beams: [2], looks: [2.75, 3.5], note: 'It brings ore from the ground up to the raised level.' },
  'snow-cap': { belt: [[3, 0], [3, 4]], beltWidth: 2, raisedIn: true, beams: [[2, 1.8, 2, 0.8]], note: 'It brings ore from the raised level down to the ground.' },
  'alien-invasion': { belt: [[3, 0], [3, 4]], beltWidth: 2, beams: [[2.1, 1.3, 1.8, 1.8]], round: true, note: 'The beam is the green light under the ship.' },
  'dragons-breath': { beams: [[1, 3, 1, 2]], note: 'The beam comes out of the mouth. It is 1 tile wide and 2 tiles long.' },
  'electric-overdrive': { belt: [[3, 0], [3, 5]], beltWidth: 2, beams: [[2.3, 0.55, 1.4, 1.4]], round: true, note: 'The beam is the yellow column and the glow around it. It covers most of the conveyor, but not the very edges.' },
  'space-monolith': { belt: [[3, 0], [3, 5]], beltWidth: 2, beams: [[2.35, 1.85, 1.3, 1.3]], round: true, note: 'The beam is the glowing column in the middle, so it can miss ore near the sides.' },

  // Craftable upgraders, measured 2027-01-01 from pictures facing north. Beams shown by the owner.
  'fallout-enhancer': { belt: [[3, 0], [3, 5]], beltWidth: 2, beams: [[2.7, 2.2, 0.6, 0.6]], round: true, note: 'The beam is the green column in the middle, so it can miss ore near the sides. The green splash around it is just for looks.' },
  'hot-rod': { belt: [[3, 0], [3, 6]], beltWidth: 2, wide: '2 wide, 2.8 in the middle', outline: [[2, 0], [2, 1.35], [1.6, 2.2], [1.6, 4], [2, 4.7], [2, 6], [4, 6], [4, 4.7], [4.4, 4], [4.4, 2.2], [4, 1.35], [4, 0]], beams: [[1.6, 2.8, 0.9, 0.45], [3.5, 2.8, 0.9, 0.45]], walls: [[[2.5, 2.75], [3, 1.8], [3.5, 2.75]]], note: 'The red point in the middle splits the ore to the left and right. Each side has its own beam, and both upgrade. Ore that hits the point takes slightly longer to get through, so watch out with destruction timers.' },
  'plasma-reducer': { belt: [[3, 0], [3, 5]], beltWidth: 2, beams: [0.7], looks: [2.55] },
  'recyclable-refiner': { belt: [[3, 0], [3, 5]], beltWidth: 2, beams: [4] },
  'plas-diamond-refiner': { belt: [[1.5, 0], [1.5, 4]], beltWidth: 1, raised: true, beams: [0.5], looks: [1.8] },
  'vipers-pit': { belt: [[3, 0], [3, 5]], beltWidth: 4, wide: '2 lanes, 1 wide each', lanes: [[[1.5, 0], [1.5, 1.5], [2.4, 4], [2.5, 5]], [[4.5, 0], [4.5, 1.5], [3.6, 4], [3.5, 5]]], outline: [[1, 0], [1, 1.5], [2, 4.1], [2, 5], [4, 5], [4, 4.1], [5, 1.5], [5, 0], [4, 0], [4, 1.5], [3, 4], [2, 1.5], [2, 0]], beams: [[[2.1, 4.05], [2.55, 4.05]], [[3.45, 4.05], [3.9, 4.05]]], note: 'Ore goes in on either side of the snake. The two lanes join at the exit, and each lane has its own beam, coming from a fang.' },
  'enchanted-falls': { belt: [[1.5, 5], [1.5, 3.4], [1.7, 2.65], [2.25, 2.1], [3, 1.9], [3.75, 2.1], [4.3, 2.65], [4.5, 3.4], [4.5, 5]], beltWidth: 1, beams: [[2.72, 1.4, 0.56, 1]], note: 'The conveyor is a U: ore goes in and comes out on the same side. The falling water upgrades the ore. The spotlight is just for looks.' },
  'crimsonsteel-causeway': { belt: [[2, 0], [2, 6]], beltWidth: 1.4, wide: '2 wide at the ends, 1.4 in between', raised: true, outline: [[1, 0], [1.3, 0.35], [1.3, 5.65], [1, 6], [3, 6], [2.7, 5.65], [2.7, 0.35], [3, 0]], beams: [4.6], looks: [1.5], note: 'The conveyor narrows right after the entrance. Ore that hits the slanted corners there can stall, so it is safer to bring ore in along the middle.' },
  'necrotic-breath': { beams: [[4, 1, 2, 1]], note: 'The beam comes out of the mouth. It is 1 tile wide and 2 tiles long.' },
  'diamondgate-archway': { belt: [[1.5, 0], [1.5, 6]], beltWidth: 1, raised: true, beams: [4.35], looks: [1.65] },
  'plasma-turbine': { belt: [[3, 0], [3, 5]], beltWidth: 2, beams: [0.8], looks: [2.65] },
  'plasma-overdrive': { belt: [[3, 0], [3, 5]], beltWidth: 2, beams: [[2.3, 1.8, 1.4, 1.4]], looks: [0.75], round: true, note: 'The beam is the yellow column and the glow around it. It covers most of the conveyor, but not the very edges.' },
  'tri-prism-enhancer': { belt: [[3, 0], [3, 4]], beltWidth: 2, beams: [[2.83, 1.83, 0.35, 0.35]], note: 'The beam is the white bar in the middle, so it can miss ore near the sides.' },

  // Premium upgraders, measured 2027-01-01 from pictures facing north. Paint Spill and Ore Flamethrower: the owner's purple marks.
  'builders-club-upgrader': { belt: [[2, 0], [2, 3]], beltWidth: 2, beams: [0.9] },
  'hoarded-treasure': { belt: [[2, 0], [2, 3]], beltWidth: 2, beams: [1.5], fits: 1.6, note: 'The beam is the gold light inside the chest. The chest hides it from above, so its exact spot is an estimate.' },
  'bling-upgrader': { belt: [[2, 0], [2, 3]], beltWidth: 2, beams: [0.77] },
  'oil-well': { belt: [[1.5, 0], [1.5, 2]], beltWidth: 1, beams: [0.85] },
  'paint-spill': { belt: [[2, 0], [2, 2]], beltWidth: 2, beams: [[1, 0.95, 2, 0.3]], note: 'The beam goes straight across the conveyor, in the middle of the paint.' },
  'ore-flamethrower': { belt: [[2, 0], [2, 3]], beltWidth: 2, beams: [[1, 1.15, 2, 0.6]], note: 'The flames from both sides are one beam.' },

  // Secret upgraders, measured 2027-01-01 from pictures facing north. Derp Blaster: the owner's purple mark.
  'derp-blaster': { beams: [[2, 0.5, 2, 1]] },
  'castle-fortress': { belt: [[3, 0], [3, 3]], beltWidth: 2, beams: [0.7] },
  'mvp-upgrader': { belt: [[3, 0], [3, 4]], beltWidth: 2, beams: [3.3] },
  'blaze-bringer': { belt: [[3, 0], [3, 6]], beltWidth: 2, beams: [4.8], note: 'The beam is the yellow light near the exit. It was measured from tilted pictures, so its exact spot is an estimate.' },

  // Collectible upgraders, measured 2027-01-01 from pictures facing north. Sunset Paradise: the owner's purple mark.
  'sunset-paradise': { belt: [[2, 0], [2, 3]], beltWidth: 2, beams: [1.25] },
  'clockwork-upgrader': { belt: [[2, 0], [2, 4]], beltWidth: 2, wide: '2 wide at the ends, 1 in between', outline: [[1, 0], [1, 0.5], [1.5, 1], [1.5, 3], [1, 3.4], [1, 4], [3, 4], [3, 3.4], [2.5, 3], [2.5, 1], [3, 0.5], [3, 0]], beams: [[1.75, 1.75, 0.5, 0.3]], looks: [[[1.5, 1.5], [2.5, 1.5]]], note: 'The upgrade part is the gold pendulum hanging in the clock, not the see-through sheet in front of it. Its exact spot is an estimate.' },
  'cupcake-inator': { belt: [[2, 0], [2, 3]], beltWidth: 2, beams: [0.9], fits: 1.6, note: 'The beam is the pink light under the cupcake. The cupcake hides it from above, so its exact spot is an estimate.' },
  'aether-gate': { belt: [[3, 0], [3, 5]], beltWidth: 2, beams: [[[2.35, 1], [3.65, 1]]], note: 'The yellow light in the gate is narrower than the conveyor, about 1.3 tiles wide.' },
  'wrapped-present': { belt: [[0.5, 0], [0.5, 2]], beltWidth: 1, beams: [[0, 0.5, 1, 0.7]], fits: 1.2, note: 'The conveyor is not in the middle: facing north, it is on the right. The beam is the gold light inside the box. The box hides it from above, so its exact spot is an estimate.' },
  'snow-traveler': { belt: [[1.5, 0], [1.5, 3]], beltWidth: 1, beams: [[1, 0.3, 1, 1]] },

  // Limited upgraders, measured 2027-01-01 from pictures facing north. Dojo Training Ground: the owner's purple mark.
  'tiki-evaluator': { belt: [[2, 0], [2, 4]], beltWidth: 2, beams: [[[1, 0.6], [3, 1.1], [3, 2.9], [1, 2.4]]], fits: 1.6, note: 'The gold light fills the temple and is slanted like it. The temple hides it from above, so its exact spot is an estimate.' },
  'dog-upgrader': { belt: [[0.5, 0], [0.5, 2]], beltWidth: 1, beams: [[0, 0.95, 1, 1]], note: 'The upgrade part is the head.' },
  'cat-upgrader': { belt: [[0.5, 0], [0.5, 2]], beltWidth: 1, beams: [[0, 0.95, 1, 1]], note: 'The upgrade part is the head.' },
  'sword-heights': { belt: [[3, 0], [3, 3]], beltWidth: 2, beams: [1.5] },
  'autumn-purifier': { belt: [[3, 0], [3, 4]], beltWidth: 2, beams: [2] },
  'autumn-twister': { belt: [[3, 0], [3, 4]], beltWidth: 2, beams: [[2.3, 1.3, 1.4, 1.4]], round: true, note: 'The beam is the tornado. It covers most of the conveyor, but not the very edges.' },
  'dojo-training-ground': { belt: [[3, 0], [3, 1.1], [1, 2.9], [1, 4]], beltWidth: 2, lanes: [[[3, 0], [3, 1.1], [1, 2.9], [1, 4]]], outline: [[2, 0], [2, 0.7], [0, 2.5], [0, 4], [2, 4], [2, 3.3], [4, 1.5], [4, 0]], beams: [[[1.72, 0.95], [3.05, 2.35], [2.53, 2.82], [1.22, 1.4]]], drags: 'left', note: 'The upgrade part is the area where the swords are. It goes straight across the slanted part.' },
  'fall-manor': { belt: [[3, 0], [3, 3]], beltWidth: 2, beams: [[2, 0.7, 2, 1.2]], fits: 1.6, note: 'The beam is the gold light inside the house. The house hides it from above, so its exact spot is an estimate.' },
  'portable-spinner': { beams: [[-1, -1, 4, 4]], round: true, note: 'The blades reach 1 tile past every side, so it can upgrade ore on a ring of Quarter Conveyors all the way around it.' },   // owner's picture, 2027-01-01
  'roflcopter': { belt: [[2, 0], [2, 4]], beltWidth: 2, beams: [[1, 2.6, 2, 0.7]], note: 'The beam is the white light under the front window, near the exit. Its exact spot is an estimate.' },
  'santas-sleigh': { belt: [[2, 0], [2, 4]], beltWidth: 2, beams: [[1, 0.5, 2, 0.95]], fits: 1.75, note: 'The beam is the gold light under the seat. The seat hides it from above, so its exact spot is an estimate.' },

  // Conveyors, measured 2027-01-01 from one picture facing north. Plain ones (normal, Half, Quarter,
  // Supercharged) fill their whole size and have no walls, so they need no entry. Walls are from close-up pictures.
  // Teleport Senders have a low rim, but it doesn't block ore: it can go in from any side (owner).
  // VIP is a plain 2x2 like Noob and Zombie, and Patriotic is like Bling and Crystalline (owner).
  'ultracharged-conveyor': { belt: [[2, 0], [2, 2]], beltWidth: 2, walls: [[[1, 0], [1, 2]], [[3, 0], [3, 2]]], note: 'Small walls on both sides, so ore can only come in from the back.' },
  'crystalline-conveyor': { belt: [[2, 0], [2, 2]], beltWidth: 2, walls: [[[1, 0], [1, 2]], [[3, 0], [3, 2]]], note: 'Small walls on both sides, so ore can only come in from the back.' },
  'bling-conveyor': { belt: [[2, 0], [2, 2]], beltWidth: 2, walls: [[[1, 0], [1, 2]], [[3, 0], [3, 2]]], note: 'Small walls on both sides, so ore can only come in from the back.' },
  'patriotic-conveyor': { belt: [[2, 0], [2, 2]], beltWidth: 2, walls: [[[1, 0], [1, 2]], [[3, 0], [3, 2]]], note: 'Small walls on both sides, so ore can only come in from the back.' },
  'blue-teleport-receiver': { belt: [[2, 0], [2, 2]], beltWidth: 2, walls: [[[1, 2], [1, 0.1], [3, 0.1], [3, 2]]], note: 'Walls on both sides and the back. Ore only comes out at the front. Receivers of the same color take turns getting ore.' },
  'red-teleport-receiver': { belt: [[2, 0], [2, 2]], beltWidth: 2, walls: [[[1, 2], [1, 0.1], [3, 0.1], [3, 2]]], note: 'Walls on both sides and the back. Ore only comes out at the front. Receivers of the same color take turns getting ore.' },
  'green-teleport-receiver': { belt: [[2, 0], [2, 2]], beltWidth: 2, walls: [[[1, 2], [1, 0.1], [3, 0.1], [3, 2]]], note: 'Walls on both sides and the back. Ore only comes out at the front. Receivers of the same color take turns getting ore.' },
  'reversible-conveyor': { belt: [[2, 0], [2, 2]], beltWidth: 2, walls: [[[1, 0], [1, 2]]], note: 'The arrow panel is a wall on that side of the belt. In the game you can click it to switch direction.' },
  'noob-conveyor': { walls: [[[0.1, 0], [0.1, 2]], [[1.9, 0], [1.9, 2]]], note: 'Small walls on both sides, so ore can only come in from the back.' },
  'zombie-conveyor': { walls: [[[0.1, 0], [0.1, 2]], [[1.9, 0], [1.9, 2]]], note: 'Small walls on both sides, so ore can only come in from the back.' },
  'vip-conveyor': { walls: [[[0.1, 0], [0.1, 2]], [[1.9, 0], [1.9, 2]]], note: 'Small walls on both sides, so ore can only come in from the back.' },
  'centering-conveyor': { walls: [[[0.1, 0.9], [0.1, 1.35], [0.5, 2]], [[1.9, 0.9], [1.9, 1.35], [1.5, 2]]], note: 'The walls in the front half push ore to the middle.' },
  'raised-left-conveyor-converter': { raised: true, walls: [[[0.1, 0], [0.1, 0.95], [1.05, 2]], [[1.9, 0], [1.9, 2]]], note: 'Walls on both sides. The slanted one pushes ore to the left half, seen from the way ore moves.' },
  'raised-right-conveyor-converter': { raised: true, walls: [[[1.9, 0], [1.9, 0.95], [0.95, 2]], [[0.1, 0], [0.1, 2]]], note: 'Walls on both sides. The slanted one pushes ore to the right half, seen from the way ore moves.' },
  'raised-conveyor': { raised: true },
  'raised-half-conveyor': { raised: true },
  'raised-quarter-conveyor': { raised: true },
  'blue-teleport-sender': { note: 'Ore can go in from any side.' },
  'red-teleport-sender': { note: 'Ore can go in from any side.' },
  'green-teleport-sender': { note: 'Ore can go in from any side.' },
  'conveyor-wall': { walls: [[[0.2, 0], [0.2, 2]]] },
  'large-conveyor-wall': { walls: [[[0.2, 0], [0.2, 2]]] },
  'conveyor-ramp': { note: 'One end is on the ground and the other is raised. The yellow arrow points to the raised end. Ore only goes up it.' },
};
