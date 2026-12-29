// The Effects page (#/effects). It has no Navigate button: it is only reached through the search bar.
// What each effect does comes from its description in data/search-terms.js.
//
// effects: one block per effect, in page order. Each list holds ['Exact item name', 'short note'].
//   gives:   items that put the effect on an ore
//   wants:   items that do something better (or different) when the ore has the effect
//   careful: items that go wrong with the effect, take it off, or make ore immune to it
// any: items that work with every effect, shown in their own block at the end.
//
// When a new item gives or uses an effect, add it here too.
window.EFFECTS_PAGE = {
  effects: [
    { effect: 'Fire',
      gives: [
        ['Brimstone Dropper', 'Ore starts with Fire and can\'t be destroyed by it, except by black Fire'],
        ['Necrocrystal Dropper', 'Ore starts with Fire and can\'t be destroyed by it, except by black Fire. It is destroyed after 45 seconds anyway'],
        ['Ore Flamethrower', 'Always'],
        ['Ore Slump', 'Only if it isn\'t the ore\'s first upgrade'],
        ['Dragon\'s Breath', 'Always, if the ore survives'],
        ['Necrotite Breath', 'Black Fire: it counts as Fire, but can\'t be put out. It destroys the ore after 2 seconds, even if it is immune to Fire, and replaces any Fire timer already on the ore'],
        ['Enchanted Glade', 'Random: it can give any effect'],
      ],
      wants: [
        ['Hot Rod', '15x with Fire, or 25x with Fire and Corroded (5x without)'],
        ['High Throttle', '4x with Fire (2x without)'],
        ['Tiki Evaluator', '2.5x with Fire (1.6x without)'],
        ['Sunset Paradise', '1.5x, only on ore with Fire'],
        ['Ice Fishing Lake', '100x with Fire (20x without)'],
        ['Krakatoa', '50x with Fire (25x without)'],
        ['Periastron\'s Throne', '35x with Fire'],
      ],
      careful: [
        ['Oil Well', 'Ore with Fire explodes'],
        ['Ore Wash', 'Washes Fire off'],
        ['Firecrystal Dropper', 'Its ore is immune to Fire, but not to black Fire'],
        ['Plasmacrystal Dropper', 'Its ore is immune to Fire, but not to black Fire'],
      ] },
    { effect: 'Frost',
      gives: [
        ['Globe Dropper', 'Ore starts with Frost'],
        ['Aerosol Dropper', 'Ore starts with Frost'],
        ['Snow Cap', 'Always'],
        ['Plasma Turbine', 'Always'],
        ['Enchanted Glade', 'Random: it can give any effect'],
      ],
      wants: [
        ['Ice Fishing Lake', '150x with Frost (20x without)'],
        ['Winterheart', '100x with Frost (65x without)'],
        ['Periastron\'s Throne', '10x with Frost'],
      ] },
    { effect: 'Corroded',
      gives: [
        ['Meltdown Dropper', 'Ore starts with Corroded and can\'t be destroyed by it'],
        ['Acid Plant', 'Always. Destroys the ore after 4 seconds'],
        ['Fallout Enhancer', 'Always. Destroys the ore after 5 seconds'],
        ['Venomous Fang', 'Always. Destroys the ore after 1 second'],
        ['Enchanted Glade', 'Random: it can give any effect'],
      ],
      wants: [
        ['Hot Rod', '15x with Corroded, or 25x with Fire and Corroded (5x without)'],
        ['Venomous Fang', '2.5x with Corroded (1.5x without)'],
        ['Viper\'s Pit', '6x when Corroded has less than 1 second left (3x otherwise). The bonus takes Corroded off'],
      ],
      careful: [
        ['Acid Plant', 'Can\'t upgrade ore that already has Corroded'],
        ['Periastron\'s Throne', 'Only 5x with Corroded, its lowest'],
        ['Ore Wash', 'Washes Corroded off'],
      ] },
    { effect: 'Nuclear',
      gives: [
        ['Meltdown Dropper', 'Ore starts with Nuclear and can\'t be destroyed by it'],
        ['Nuclear Upgrader', 'Always. The ore explodes after 3 seconds'],
        ['Fallout Enhancer', 'Always. Destroys the ore after 5 seconds'],
        ['Enchanted Glade', 'Random: it can give any effect'],
      ],
      wants: [
        ['Periastron\'s Throne', '40x with Nuclear'],
      ],
      careful: [
        ['Ore Wash', 'Washes Nuclear off'],
      ] },
    { effect: 'Golden',
      gives: [
        ['Bling Dropper', 'Ore starts with Golden'],
        ['Emperor Dropper', 'Ore starts with Golden'],
        ['Bling Upgrader', 'Always'],
        ['Hoarded Treasure', 'Always'],
        ['Enchanted Glade', 'Random: it can give any effect'],
      ],
      wants: [
        ['Golden Blessing', '10x with Golden, or 25x with Golden and Sparkles (5x without)'],
        ['Periastron\'s Throne', '50x with Golden'],
      ] },
    { effect: 'Sparkles',
      gives: [
        ['Enchanted Falls', 'Always'],
        ['Mystical Falls', '15% chance'],
        ['Lambda Upgrader', 'Sometimes: 1 of its 19 random outcomes'],
        ['Alien Invasion', 'Only the next ore after it abducts one (20% chance to abduct)'],
        ['Enchanted Glade', 'Random: it can give any effect'],
      ],
      wants: [
        ['Golden Blessing', '25x, but only with both Golden and Sparkles'],
        ['Nature\'s Touch', '14x with Sparkles (7x without)'],
        ['Periastron\'s Throne', '65x with Sparkles, its best'],
      ] },
    { effect: 'Rainbow',
      gives: [
        ['Prismakunzite Dropper', 'Ore starts with Rainbow'],
        ['Prismatic Enhancer', 'Always'],
        ['Tri-Prism Enhancer', 'Always'],
        ['Enchanted Glade', 'Random: it can give any effect'],
      ],
      wants: [
        ['Periastron\'s Throne', '45x with Rainbow'],
      ] },
    { effect: 'Derpy',
      gives: [
        ['Derp Blaster', 'Always'],
        ['Enchanted Glade', 'Random: it can give any effect'],
      ],
      wants: [
        ['Periastron\'s Throne', '10x with Derpy'],
      ] },
  ],
  any: [
    ['Toxic Throne', '35x for each effect on the ore, up to 200x'],
    ['Toxic Wasteland', '7x for each effect on the ore, up to 35x'],
    ['Ore Sapper', 'Takes every effect off the ore. Each one adds 0.8x to its upgrade'],
    ['Electric Overdrive', 'Repeats everything the previous upgrader did, so it gives the same effect again. That changes nothing, because the ore already has it'],
    ['Plasma Overdrive', 'The same as Electric Overdrive, but twice'],
    ['Hot Rod', 'Stops the ore\'s effects from being washed away'],
    ['Fossil Enhancer', 'The opposite: 4x if the ore has no effects (2x with any)'],
  ],
};
