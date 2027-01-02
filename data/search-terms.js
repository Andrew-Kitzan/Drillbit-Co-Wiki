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
//   itemNotes:   (optional) a different description on specific items' pages, e.g.
//                { 'Venomous Fang': 'Has a 1-second timer.' }
//   flag:        (optional) also list every item with this label set in items.json, e.g. 'legacy'
window.SEARCH_TERMS = [
  { term: 'Life',        type: 'Term', aliases: ['Lives'],         description: 'Your rebirth level. Rebirthing moves you to the next Life.', page: 'rebirth' },
  { term: 'Crystals',    type: 'Term', aliases: ['Crystal'],       description: null, page: 'crystals' },
  { term: 'Crate Storm', type: 'Term', aliases: ['Crate Storms'],  description: null, page: 'p2w' },
  { term: 'Legacy',      type: 'Term', aliases: [], flag: 'legacy', description: 'Old items from before the big revamp that can no longer be obtained. Old P2W items may come back during very limited-time events, at the dev’s discretion.', page: 'p2w' },
  { term: 'Seasonal',    type: 'Term', aliases: ['Season', 'Event items'], flag: 'seasonal', description: 'Items from seasonal events, like Summer, 4th of July and Halloween. Out of season you can\'t get them, but they may come back when their season does.', page: null },
  { term: 'Robux',       type: 'Term', aliases: ['Game Pass', 'Game Passes'], description: null, page: 'p2w' },

  // Ore effects. Item pages that mention an effect show what it does.
  { term: 'Fire',     type: 'Effect', aliases: [],          page: null, description: 'Has a 4-second timer. If an ore has both Fire and Frost, it explodes.',
    itemNotes: { 'Relic Factory Upgrader': 'Has a 3-second timer. If an ore has both Fire and Frost, it explodes.',
      'Necrotic Breath': 'Black Fire: it counts as the Fire effect, but it can\'t be put out. It destroys the ore after 2 seconds, even if the ore is immune to Fire. If the ore already has a Fire timer, that timer is replaced with the 2-second one.',
      'Brimstone Dropper': 'Ore from this dropper can\'t be destroyed by normal Fire, but black Fire from Necrotic Breath still destroys it after 2 seconds. If an ore has both Fire and Frost, it explodes.',
      'Necrocrystal Dropper': 'Ore from this dropper can\'t be destroyed by normal Fire, but black Fire from Necrotic Breath still destroys it after 2 seconds. If an ore has both Fire and Frost, it explodes.',
      'Firecrystal Dropper': 'Ore from this dropper starts with Fire. Normal Fire can\'t destroy it, but black Fire from Necrotic Breath still destroys it after 2 seconds. If an ore has both Fire and Frost, it explodes.',
      'Plasmacrystal Dropper': 'Ore from this dropper starts with Fire. Normal Fire can\'t destroy it, but black Fire from Necrotic Breath still destroys it after 2 seconds. If an ore has both Fire and Frost, it explodes.' } },
  { term: 'Frost',    type: 'Effect', aliases: [],          page: null, description: 'If an ore has both Frost and Fire, it explodes.' },
  { term: 'Corroded', type: 'Effect', aliases: [],          page: null, description: 'Has a 4-second timer.',
    itemNotes: { 'Fallout Enhancer': 'Has a 5-second timer.', 'Venomous Fang': 'Has a 1-second timer.' } },
  { term: 'Nuclear',  type: 'Effect', aliases: [],          page: null, description: 'Has a 3-second timer.',
    itemNotes: { 'Fallout Enhancer': 'Has a 5-second timer.' } },
  { term: 'Golden',   type: 'Effect', aliases: ['Gold'],    page: null, description: 'A cosmetic effect: it only changes how the ore looks. Some items treat ores with it differently.' },
  { term: 'Sparkles', type: 'Effect', aliases: ['Sparkle'], page: null, description: 'A cosmetic effect: it only changes how the ore looks. Some items treat ores with it differently.' },
  { term: 'Rainbow',  type: 'Effect', aliases: [],          page: null, description: 'A cosmetic effect: it only changes how the ore looks. Some items treat ores with it differently.' },
  { term: 'Derpy',    type: 'Effect', aliases: [],          page: null, description: 'A cosmetic effect: it only changes how the ore looks. Some items treat ores with it differently.' },
];
