// Key terms for the search box: game words, effects, anything players might look up.
// Each term gets its own page at #/term/<name>, which shows its description, a link to
// its wiki page, and every item whose text mentions it.
//
// To add a term, copy a line and change it:
//   term:        the word as it should appear (e.g. 'Fire')
//   type:        a short label shown in search results, e.g. 'Term' or 'Effect'
//   aliases:     other spellings that should also find it (optional)
//   description: a short explanation in plain words, or null to leave it out
//   page:        key of a wiki page to link to (e.g. 'rebirth', 'p2w', 'crates'), or null
//   flag:        (optional) also list every item with this label set in items.json, e.g. 'legacy'
window.SEARCH_TERMS = [
  { term: 'Life',        type: 'Term', aliases: ['Lives'],         description: 'Your rebirth level. Rebirthing moves you to the next Life.', page: 'rebirth' },
  { term: 'Crystals',    type: 'Term', aliases: ['Crystal'],       description: null, page: 'p2w' },
  { term: 'Crate Storm', type: 'Term', aliases: ['Crate Storms'],  description: null, page: 'p2w' },
  { term: 'Legacy',      type: 'Term', aliases: [], flag: 'legacy', description: 'Old P2W items that can no longer be obtained. They may come back during very limited-time events, at the dev’s discretion.', page: 'p2w' },
  { term: 'Robux',       type: 'Term', aliases: ['Game Pass', 'Game Passes'], description: null, page: 'p2w' },

  // Effects: add them here once they're in the game, e.g.
  // { term: 'Fire', type: 'Effect', aliases: [], description: null, page: null },
];
