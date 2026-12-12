// Changelogs shown on the wiki home page. Newest first.
// One entry per day: add new changes to that day's entry instead of making a second one.
// Kept as a .js file (not .json) so the site also works when index.html is
// opened straight from disk, where browsers block fetch().

window.GAME_UPDATES = [
  // {
  //   version: 'v1.0',
  //   date: '2026-12-01',
  //   title: 'Release',
  //   highlights: ['First public release'],
  // },
];

window.WIKI_UPDATES = [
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
