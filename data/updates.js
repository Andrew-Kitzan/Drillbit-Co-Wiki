// Changelogs shown on the wiki home page. Newest first.
// One entry per day: add new changes to that day's entry instead of making a second one.
// Kept as a .js file (not .json) so the site also works when index.html is
// opened straight from disk, where browsers block fetch().

window.GAME_UPDATES = [
  {
    version: 'v2.1.0',
    date: '2026-12-18',
    title: 'Winter Update',
    highlights: [
      'New snowy Winter Map for the next month',
      'Advent calendar: do a daily quest for a week to get presents (48 hours per quest). They open on January 1st, 2027',
      'Crystal Santa flies over the map every 3 hours for the next month, dropping Crystal Crates for everybody',
      'Item hunt: up to 6 unique collectible items are hidden around the map',
      'Rebirth prices lowered a lot',
      '3 new shop upgraders and 3 new Rebirth items',
      'New Limited furnace: Arctic Odyssey. Fall Manor can no longer be obtained, but it is still in the game and was buffed to 3x',
      'The Limited set is now winter themed, and Crystal Pack V also starts a Global Crate Storm',
      'New setting to pause your droppers, Ore Limit shown on the HUD, and you can sit in chairs again',
      'Coming in a few days: the Index and Challenges, with rewards like crystals, chat tags and unique items',
    ],
  },
  {
    version: 'v2.0.5',
    date: '2026-12-15',
    title: 'Balance changes and fixes',
    highlights: [
      'Colossal Stone Dropper nerfed: ore value $250B to $250M',
      'The box-exclusive Limited item is now much more common than the shop-exclusive Limited items',
      'New board in the center of the map showing all global events',
      'Box UI revamped: it now shows rates, price and name',
      'Crystals are now named the same way throughout the UI',
      'Fixed cloned ore still showing its effects after the Ore Sapper, X-Bow base colors, and an error with very old save files',
    ],
  },
  {
    version: 'v2.0.4',
    date: '2026-12-15',
    title: 'Crafting',
    highlights: [
      'Crafting added to the game',
      'Preparations for the Index',
    ],
  },
  {
    version: 'v2.0.3',
    date: '2026-12-13',
    title: 'Secret challenge',
    highlights: [
      'Added a secret challenge: try rebirthing in a life where you only use a Stone Dropper (a test for Index achievements and challenges, coming later this week)',
      'Your name in chat now matches your team/dropper colour',
    ],
  },
  {
    version: 'v2.0.2',
    date: '2026-12-13',
    title: 'Layouts and more bug fixes',
    highlights: [
      'Layouts and base sharing added',
      'Rebirth cooldown cut from 60 to 20 seconds',
      'Renewable Refiner nerfed from 10x to 5x (cloned ore: 5x to 2.5x)',
      'Magnificent Crate buffed from a 1% to a 5% chance per rebirth',
      'New setting to stay in placement when you run out of an item, and Build Mode scales up on bigger screens',
      '\'+1 Rebirth Item\' renamed \'+1 Rebirth Slot\' in the shop',
      'Map tweaked ahead of the Winter Update, and the Index is now shown on your plot',
      'Cupcake-inator is given to everyone who plays until the next big update',
      'Hoarded Treasure is now given to private server owners (join your private server to claim it)',
      'Chat [MVP] tag, name colours that match your plot, and auto-rejoin keeps you playing',
    ],
  },
  {
    version: 'v2.0.1',
    date: '2026-12-12',
    title: 'Release fixes and suggestions',
    highlights: [
      'Clockwork Upgrader nerfed from 4x to 2x, and it works now',
      'Autumn Twister nerfed from 4x to 2.75x',
      'Rebirths are now seeded: rejoining no longer gives a new rebirth item',
      'Rare rolls can\'t be skipped any more (the full animation plays)',
      'Ore Slump\'s conveyor works now, and console players no longer select the wrong item',
      'Build Mode on PC shows a label for advanced actions, and 3 more Tobu songs were added',
    ],
  },
  {
    version: 'v2.0.0',
    date: '2026-12-11',
    title: 'Drillbit 2.0 launch',
    highlights: [
      'Data reset, with Legacy Rewards for past players (Aether Gate, Godly Stone Dropper, Clockwork Upgrader, Legacy Trophy)',
      'New: Rebirth Rolls (two options each rebirth), Crafting and the Index',
      'New items: 2 Shop, 4 Rebirth, 8 Craftable, 2 Secret, the Fall Manor (Limited) and lots of decorations',
      'Global goal: reach 10K Global Rebirths to unlock Crafting. Everyone who plays this update gets the Cupcake-inator',
      'Fall-themed map, a rewritten game, a new UI and item icons, and remappable keybinds on PC and console',
      'Build Mode: box select (Ctrl on PC), undo/redo, upgraders can be placed over each other, and up to 3 saved layouts per base',
      'Boxes replaced by Regular, Unreal and Magnificent crates; plot size upgrades are now permanent',
      'Lower rebirth prices at early Lives, plus many dropper and upgrader balance changes',
      'Removed: XP, Research, Rebirth Rerolls, Cell Furnaces and Tole Tole mode',
      'Premium: new Fall Set, cheaper game passes, Crate Storms in the shop and Global Gifting',
    ],
  },
];

window.WIKI_UPDATES = [
  {
    date: '2026-12-18',
    title: 'Winter Update',
    highlights: [
      'New Presents page: the daily quests, when each one is available, and when the presents open. The Day 1 present, Gift of Daily Placement, is on the Index too',
      'Game Updates now lists v2.1.0',
      'The rebirth cost calculator is off for now, because v2.1.0 changed the prices. It will be back with the new ones',
      'P2W page: the autumn items are now unobtainable, the Gift of Limited Items pack (999 Robux) is added, and the 8000 Crystal Pack now also causes a Global Crate Storm',
      'New Winter Item Hunt list on the Presents page: all 6 event items, with their spawn chances and how many you can have. They are on the Index too',
      'New Limited items from that pack: Santa\'s Sleigh, Globe Dropper and Gift of Limited Items. The first two are also sold on their own for 499 Robux, and all three are rare drops from crates',
      'New Shop upgraders: Plasma Junction ($1Oc), Helio-Device ($500Oc) and Satellite Enhancer ($1N)',
      'New Rebirth items: Electric Overdrive (Life 75+) and Alien Invasion (Life 100+). Dragon\'s Breath (Life 500+) is on the Rebirth page, with its stats coming later',
      'New Limited furnace: Arctic Odyssey (85x)',
      'Fall Manor is now 3x, and marked as no longer obtainable',
    ],
  },
  {
    date: '2026-12-16',
    title: 'MPA page fix',
    highlights: [
      'MPA page: Incremental Upgrader and Mystical Falls now count every copy you place. The 2nd use counts 2 of them, with their total multi and total space',
      'MPA page: those two also have "looped" rows, for sending the ore back through the same one',
    ],
  },
  {
    date: '2026-12-15',
    title: 'Crafting page, MPA page and Random Page button',
    highlights: [
      'New MPA page: MPU, MPA and MPS for every upgrader with a multiplier, to help you fit more into your base. The Powered Upgraders count the dropper that powers them',
      'New Crafting page (it replaces the ??? button): every recipe, with the items needed and the crystal cost',
      'All 15 Craftable items are now on the Index, and their pages show the recipe',
      'New Random Page button next to the search bar: it opens a random page, item or key term',
      'Father Time now lists Godly Stone Dropper, Clockwork Upgrader and Aether Gate',
      'Game Updates now lists v2.0.4 (Crafting) and v2.0.5 (now fully released)',
      'Crystal prices are now written with a "c" (like 200c), the same as in the game',
      'Colossal Stone Dropper is now $250M (v2.0.5 nerf)',
      'New picture on the Father Time button',
      'New Seasonal label for event items, and more items marked as Legacy. You can filter by both on the Index',
      'Release Trophy: corrected how it was obtained (from the game\'s first launch)',
      'Conveyor and Decorations no longer have buttons. Their pages are still in the search bar',
    ],
  },
  {
    date: '2026-12-13',
    title: 'Patch notes and v2.0.1 nerfs',
    highlights: [
      'Game Updates now lists the v2.0.0 launch and the v2.0.1, v2.0.2 and v2.0.3 patches',
      'Clockwork Upgrader is now 2x and Autumn Twister 2.75x (v2.0.1 nerfs)',
      'v2.0.2 changes: Renewable Refiner is now 5x (2.5x for cloned ore), Magnificent Crates are a 5% chance per rebirth, and Cupcake-inator and Hoarded Treasure have updated how-to-get notes',
      'New item: Colossal Stone Dropper, the reward for the secret Stone Dropper challenge',
    ],
  },
  {
    date: '2026-12-11',
    title: 'Aerosol Dropper, Winterheart and more',
    highlights: [
      'Winterheart replaces Frozen Legacy (Rebirth furnace, Life 50+)',
      'Godly Stone Dropper nerfed: ore value $5B to $3.5B',
      'First rebirth (Life 1 to 2) now costs $25K',
      'P2W: Crystal Packs now show how many Crystalline Conveyors they give (25)',
      'The site now remembers what you type into the Rebirth calculator and the Index filters, so they are still there when you come back',
      'Legacy Trophy now has its correct icon',
      'New Rebirth item: Aerosol Dropper (Life 75+, made by @crusanfrye), whose ore starts with the Frost effect',
    ],
  },
  {
    date: '2026-12-10',
    title: 'Rebirth item chances',
    highlights: [
      'Rebirth page: enter your Life and roll slots to see each Rebirth item\u2019s tier, its chance per roll and per rebirth, and about how many rebirths each copy takes',
      'Ore effects are searchable, and item pages explain the effects they mention',
    ],
  },
  {
    date: '2026-12-09',
    title: 'Crates page and better search',
    highlights: [
      'Crates page: what each crate costs, how to get crates, and the chance of each item tier from each crate',
      'Search now finds key terms (like Life, Crystals, Legacy) and items by what their descriptions say',
      'Ore effects (Fire, Frost, Corroded, Nuclear, Golden, Sparkles, Rainbow, Derpy): search one to see every item that mentions it, and item pages explain the effects they mention',
      'New pictures for the Crates and Abbreviations buttons',
    ],
  },
  {
    date: '2026-12-08',
    title: 'Item Index, P2W, Rebirth and more',
    highlights: [
      'New Index page: every item with its icon, stats and price, in game order, with filters and a quick-look on hover',
      'Every item has its own page, including how to get it, and the top search box now finds items too',
      'Items are labelled Can be bought or Legacy (old P2W items that are no longer obtainable)',
      'P2W page: game passes, crystal packs, crate storms and P2W items with their Robux prices',
      'Rebirth page: rebirth cost calculator and every Rebirth item by the Life it unlocks at',
      'Conveyor and Decorations pages list every item with its size, tier, price and notes',
      'Father Time shows each held item with its icon, linked to its page',
      'New Abbreviations page listing every number abbreviation in the game',
    ],
  },
  {
    date: '2026-12-04',
    title: 'Wiki launched',
    highlights: [
      'New home page with search and category navigation',
      'Category pages are placeholders for now and will be filled in soon',
    ],
  },
];
