// Changelogs shown on the wiki home page. Newest first.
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
    date: '2026-12-08',
    title: 'Conveyor, Decorations and Father Time pages',
    highlights: [
      'Conveyor and Decorations pages now list every item with its size, tier, price and notes',
      'Father Time shows each held item with its icon, linked to its page',
    ],
  },
  {
    date: '2026-12-08',
    title: 'Item Index',
    highlights: [
      'New Index page: every item with its icon, stats and price, in game order',
      'Filter by type and tier, hover a card for a quick look, click it for the full item page',
      'The top search box now finds items too',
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
