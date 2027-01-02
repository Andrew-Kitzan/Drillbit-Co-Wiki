// P2W page: real-money purchases (game passes and packs), shown in this order.
//   name:       what the purchase is called
//   robux:      price in Robux (a number), 'N/A' if it has none, or null while it isn't known yet
//   obtainable: true if it can still be bought, false if not
//   gives:      what it gives. Each entry is either an item name (a string that
//               matches data/items.json), { item, count } for several of one item,
//               e.g. { item: 'Crystalline Conveyor', count: 25 }, or { text, amount } for anything else,
//               e.g. { text: 'Crystals', amount: '+100', icon: 'icons/wiki/crystal-icon.png' } (icon optional)
//   notes:      extra text, or null
//   gamepass:   true for game passes (listed in the Game Passes section)
//   pack:       true for crystal packs (listed in the Crystal Packs section)
//   storm:      true for crate storms (listed in the Crate Storms section)
window.P2W_PRODUCTS = [
  { name: 'Ninja Dojo',           robux: 'N/A', obtainable: false, gives: ['Ninja Dojo'],           notes: null },
  { name: 'Dojo Training Ground', robux: 'N/A', obtainable: false, gives: ['Dojo Training Ground'], notes: null },
  { name: 'Sword Heights',        robux: 'N/A', obtainable: false, gives: ['Sword Heights'],        notes: null },
  { name: 'Shadow Ninja Infuser', robux: 'N/A', obtainable: false, gives: ['Shadow Ninja Infuser'], notes: null },
  { name: 'Light Ninja Infuser',  robux: 'N/A', obtainable: false, gives: ['Light Ninja Infuser'],  notes: null },
  { name: "Sakura's Promise",     robux: 'N/A', obtainable: false, gives: ["Sakura's Promise"],     notes: null },
  { name: 'Cat Upgrader',         robux: 'N/A', obtainable: false, gives: ['Cat Upgrader'],         notes: null },
  { name: 'Dog Upgrader',         robux: 'N/A', obtainable: false, gives: ['Dog Upgrader'],         notes: null },
  { name: 'Noob Conveyor',        robux: 'N/A', obtainable: false, gives: ['Noob Conveyor'],        notes: null },
  { name: 'Zombie Conveyor',      robux: 'N/A', obtainable: false, gives: ['Zombie Conveyor'],      notes: null },
  { name: 'VIP Conveyor',         robux: 'N/A', obtainable: false, gives: ['VIP Conveyor'],         notes: null },
  // Crate storms (shown in their own section)
  { storm: true, name: 'Server Crate Storm', robux: 199,  obtainable: true, notes: null, gives: [{ text: 'A crate storm in the server you are in' }] },
  { storm: true, name: 'Global Crate Storm', robux: 1999, obtainable: true, notes: null, gives: [{ text: 'A crate storm in every server' }] },
  // Current P2W items and bundles (shown in the P2W Items section)
  { name: 'Autumn Purifier', robux: 499, obtainable: false, gives: ['Autumn Purifier'], notes: 'Sold at this price until the v2.1.0 winter update.' },
  { name: 'Autumn Twister',  robux: 499, obtainable: false, gives: ['Autumn Twister'],  notes: 'Sold at this price until the v2.1.0 winter update.' },
  { name: 'Final Harvest',   robux: 999, obtainable: false, gives: ['Autumn Purifier', 'Autumn Twister', 'Final Harvest'], notes: 'Sold at this price until the v2.1.0 winter update.' },
  { name: 'Relic Furnace',  robux: 999, obtainable: true, gives: ['Relic Proficient Furnace', 'Relic Solar Upgrader', 'Relic Platinum Dropper'], notes: null },
  { name: 'Relic Upgrader', robux: 499, obtainable: true, gives: ['Relic Solar Upgrader'],   notes: null },
  { name: 'Relic Dropper',  robux: 499, obtainable: true, gives: ['Relic Platinum Dropper'], notes: null },
  { name: "Santa's Sleigh", robux: 499, obtainable: false, gives: ["Santa's Sleigh"], notes: 'Sold at this price until January 1st, 2027. Also a rare drop from crates.' },
  { name: 'Globe Dropper',  robux: 499, obtainable: false, gives: ['Globe Dropper'],  notes: 'Sold at this price until January 1st, 2027. Also a rare drop from crates.' },
  { name: 'Gift of Limited Items', robux: 999, obtainable: false, gives: ['Gift of Limited Items', "Santa's Sleigh", 'Globe Dropper'], notes: 'Sold at this price until January 1st, 2027. The gift opens into the Sparkletime Showtime. All three items are also rare drops from crates.' },
  // Game passes (shown in their own section above the items)
  { gamepass: true, name: 'MVP Game Pass',     robux: 999, obtainable: true, notes: null, gives: [
    'MVP Upgrader', { amount: '[MVP]', text: 'Chat tag' }, { amount: '1.5x', text: 'Crystal multi', icon: 'icons/wiki/crystal-icon.png' }, { amount: '+8', text: 'Walkspeed' }] },
  { gamepass: true, name: '+1 Rebirth Slot',   robux: 399, obtainable: true, notes: null, gives: [{ amount: '+1', text: 'Rebirth slot' }] },
  { gamepass: true, name: 'Customize Plot',    robux: 79,  obtainable: true, notes: null, gives: [{ text: 'Plot customization' }] },
  { gamepass: true, name: '+1 Daily Gift',     robux: 399, obtainable: true, notes: null, gives: [{ amount: '+1', text: 'Daily gift' }] },
  { gamepass: true, name: '2x Crystals',       robux: 279, obtainable: true, notes: null, gives: [{ amount: '2x', text: 'Crystal multi', icon: 'icons/wiki/crystal-icon.png' }] },
  { gamepass: true, name: 'Better Daily Gift', robux: 199, obtainable: true, notes: null, gives: [{ text: 'Better daily gifts' }] },
  // Crystal packs (shown in their own section)
  { pack: true, name: '100 Crystal Pack',   robux: 89,   obtainable: true, notes: null, gives: [{ amount: '+100', text: 'Crystals', icon: 'icons/wiki/crystal-icon.png' }] },
  { pack: true, name: '500 Crystal Pack',   robux: 399,  obtainable: true, notes: null, gives: [{ amount: '+500', text: 'Crystals', icon: 'icons/wiki/crystal-icon.png' }, { item: 'Crystalline Conveyor', count: 25 }] },
  { pack: true, name: '1250 Crystal Pack',  robux: 799,  obtainable: true, notes: null, gives: [{ amount: '+1,250', text: 'Crystals', icon: 'icons/wiki/crystal-icon.png' }, { item: 'Crystalline Conveyor', count: 25 }] },
  { pack: true, name: '3000 Crystal Pack',  robux: 1699, obtainable: true, notes: null, gives: [{ amount: '+3,000', text: 'Crystals', icon: 'icons/wiki/crystal-icon.png' }, 'Crystalline Infuser', { item: 'Crystalline Conveyor', count: 25 }] },
  { pack: true, name: '8000 Crystal Pack',  robux: 4499, obtainable: true, notes: null, gives: [{ amount: '+8,000', text: 'Crystals', icon: 'icons/wiki/crystal-icon.png' }, 'Crystalline Dropper', 'Crystalline Infuser', { item: 'Crystalline Conveyor', count: 25 }, { text: 'Causes a Global Crate Storm (in every server)' }] },
];
