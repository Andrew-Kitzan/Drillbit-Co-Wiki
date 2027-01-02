// The Effects page (#/effects).
// What each effect does comes from its description in data/search-terms.js.
//
// effects: one block per effect, in page order. Each list holds ['Exact item name', 'short note'].
//   gives:   items that put the effect on an ore
//   wants:   items that do something better (or different) when the ore has the effect
//   avoid:   items that go wrong with the effect ("Don't use with"). Fire and Frost make ore explode,
//            so items that give one are listed here under the other
//   removes: items that take the effect off
//   immune:  droppers whose ore can't be destroyed by the effect
// any: items that work with every effect, shown in their own block at the end.
//
// When a new item gives or uses an effect, add it here too.
window.EFFECTS_PAGE = {
  effects: [
    { effect: 'Fire',
      gives: [
        ['Brimstone Dropper', 'Ore starts with Fire and can\'t be destroyed by it, except by black Fire'],
        ['Firecrystal Dropper', 'Ore starts with Fire and can\'t be destroyed by it, except by black Fire'],
        ['Plasmacrystal Dropper', 'Ore starts with Fire and can\'t be destroyed by it, except by black Fire'],
        ['Necrocrystal Dropper', 'Ore starts with Fire and can\'t be destroyed by it, except by black Fire. It is destroyed after 45 seconds anyway'],
        ['Ore Flamethrower', 'Always'],
        ['Ore Slump', 'Only if it isn\'t the ore\'s first upgrade'],
        ['Dragon\'s Breath', 'Always, if the ore survives'],
        ['Relic Factory Upgrader', 'Only when it does more than 5x. Destroys the ore after 3 seconds'],
        ['Necrotic Breath', 'Black Fire: it counts as Fire, but can\'t be put out. It destroys the ore after 2 seconds, even if it is immune to Fire, and replaces any Fire timer already on the ore'],
        ['Enchanted Glade', 'Random: it can give any effect'],
      ],
      wants: [
        ['Hot Rod', '15x with Fire, or 25x with Fire and Corroded (5x without)'],
        ['High Throttle', '4x with Fire (2x without)'],
        ['Tiki Evaluator', '2.5x with Fire (does nothing without it)'],
        ['Sunset Paradise', '1.5x, only on ore with Fire'],
        ['Ice Fishing Lake', '100x with Fire (20x without)'],
        ['Krakatoa', '50x with Fire (25x without)'],
        ['Periastron\'s Throne', '35x with Fire'],
      ],
      avoid: [
        ['Oil Well', 'Ore with Fire explodes'],
        ['Globe Dropper', 'Its ore starts with Frost, so adding Fire makes it explode'],
        ['Aerosol Dropper', 'Its ore starts with Frost, so adding Fire makes it explode'],
        ['Snow Cap', 'Gives Frost: Fire and Frost together make the ore explode'],
        ['Plasma Turbine', 'Gives Frost: Fire and Frost together make the ore explode'],
        ['Abominable Upgrader', 'Gives Frost: Fire and Frost together make the ore explode'],
        ['Enchanted Glade', 'Its random effect can be Frost, which makes the ore explode'],
      ],
      removes: [
        ['Ore Wash', 'Washes Fire off, but not black Fire'],
        ['Ore Sapper', 'Takes every effect off, and upgrades the ore for each one'],
      ],
      immune: [
        ['Firecrystal Dropper', 'Its ore is immune to Fire, but not to black Fire'],
        ['Plasmacrystal Dropper', 'Its ore is immune to Fire, but not to black Fire'],
        ['Brimstone Dropper', 'Its ore is immune to Fire, but not to black Fire'],
        ['Necrocrystal Dropper', 'Its ore is immune to Fire, but not to black Fire'],
      ] },
    { effect: 'Frost',
      gives: [
        ['Globe Dropper', 'Ore starts with Frost'],
        ['Aerosol Dropper', 'Ore starts with Frost'],
        ['Snow Cap', 'Always'],
        ['Plasma Turbine', 'Always'],
        ['Abominable Upgrader', 'Always'],
        ['Enchanted Glade', 'Random: it can give any effect'],
      ],
      wants: [
        ['Ice Fishing Lake', '150x with Frost (20x without)'],
        ['Winterheart', '100x with Frost (65x without)'],
        ['Periastron\'s Throne', '10x with Frost'],
      ],
      avoid: [
        ['Brimstone Dropper', 'Its ore starts with Fire, so adding Frost makes it explode'],
        ['Firecrystal Dropper', 'Its ore starts with Fire, so adding Frost makes it explode'],
        ['Plasmacrystal Dropper', 'Its ore starts with Fire, so adding Frost makes it explode'],
        ['Necrocrystal Dropper', 'Its ore starts with Fire, so adding Frost makes it explode'],
        ['Ore Flamethrower', 'Gives Fire: Fire and Frost together make the ore explode'],
        ['Ore Slump', 'Gives Fire if it isn\'t the ore\'s first upgrade, which makes the ore explode'],
        ['Dragon\'s Breath', 'Gives Fire: Fire and Frost together make the ore explode'],
        ['Relic Factory Upgrader', 'Gives Fire when it does more than 5x, which makes the ore explode'],
        ['Necrotic Breath', 'Gives black Fire, which counts as Fire, so the ore explodes'],
        ['Enchanted Glade', 'Its random effect can be Fire, which makes the ore explode'],
      ],
      removes: [
        ['Ore Sapper', 'Takes every effect off, and upgrades the ore for each one'],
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
      avoid: [
        ['Acid Plant', 'Can\'t upgrade ore that already has Corroded'],
        ['Periastron\'s Throne', 'Only 5x with Corroded, its lowest'],
      ],
      removes: [
        ['Ore Wash', 'Washes Corroded off'],
        ['Viper\'s Pit', 'Takes Corroded off when it gives its 6x bonus'],
        ['Ore Sapper', 'Takes every effect off, and upgrades the ore for each one'],
      ],
      immune: [
        ['Meltdown Dropper', 'Its ore can\'t be destroyed by Corroded'],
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
      removes: [
        ['Ore Wash', 'Washes Nuclear off'],
        ['Ore Sapper', 'Takes every effect off, and upgrades the ore for each one'],
      ],
      immune: [
        ['Meltdown Dropper', 'Its ore can\'t be destroyed by Nuclear'],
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
      ],
      removes: [
        ['Ore Sapper', 'Takes every effect off, and upgrades the ore for each one'],
      ] },
    { effect: 'Sparkles',
      gives: [
        ['Enchanted Falls', 'Always'],
        ['Sparkletime Showtime', 'Always'],
        ['Mystical Falls', '15% chance'],
        ['Lambda Upgrader', 'Sometimes: 1 of its 19 random outcomes'],
        ['Alien Invasion', 'Only the next ore after it abducts one (20% chance to abduct)'],
        ['Enchanted Glade', 'Random: it can give any effect'],
      ],
      wants: [
        ['Golden Blessing', '25x, but only with both Golden and Sparkles'],
        ['Nature\'s Touch', '14x with Sparkles (7x without)'],
        ['Periastron\'s Throne', '65x with Sparkles, its best'],
      ],
      removes: [
        ['Ore Sapper', 'Takes every effect off, and upgrades the ore for each one'],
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
      ],
      removes: [
        ['Ore Sapper', 'Takes every effect off, and upgrades the ore for each one'],
      ] },
    { effect: 'Derpy',
      gives: [
        ['Derp Blaster', 'Always'],
        ['Enchanted Glade', 'Random: it can give any effect'],
      ],
      wants: [
        ['Periastron\'s Throne', '10x with Derpy'],
      ],
      removes: [
        ['Ore Sapper', 'Takes every effect off, and upgrades the ore for each one'],
      ] },
  ],
  any: [
    ['Toxic Throne', '35x for each effect on the ore, up to 200x'],
    ['Toxic Wasteland', '7x for each effect on the ore, up to 35x'],
    ['Ore Sapper', 'Takes every effect off the ore. Each one adds 0.8x to its upgrade'],
    ['Electric Overdrive', 'Repeats everything the previous upgrader did, so it gives the same effect again. That changes nothing, because the ore already has it'],
    ['Plasma Overdrive', 'The same as Electric Overdrive, but twice'],
    ['Hot Rod', 'Stops the ore\'s effects from being washed away'],
    ['Overseer Growth', 'After it, the ore needs 3 new, different effects within 3 seconds, or it explodes'],
    ['EPIKTRON-9001', 'The opposite: 165x if the ore has no effects (50x with any)'],
    ['Fossil Enhancer', 'The opposite: 4x if the ore has no effects (2x with any)'],
  ],
};
