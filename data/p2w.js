// P2W page: real-money purchases (game passes and packs), shown in this order.
//   name:       what the purchase is called
//   robux:      price in Robux (a number), or null while it isn't known yet
//   obtainable: true if it can still be bought, false if not
//   gives:      what it gives. Each entry is either an item name (a string that
//               matches data/items.json) or { text, amount } for anything else,
//               e.g. { text: 'Gems', amount: '+50K' }
//   notes:      extra text, or null
window.P2W_PRODUCTS = [
  { name: 'Ninja Dojo',           robux: null, obtainable: false, gives: ['Ninja Dojo'],           notes: null },
  { name: 'Dojo Training Ground', robux: null, obtainable: false, gives: ['Dojo Training Ground'], notes: null },
  { name: 'Sword Heights',        robux: null, obtainable: false, gives: ['Sword Heights'],        notes: null },
  { name: 'Shadow Ninja Infuser', robux: null, obtainable: false, gives: ['Shadow Ninja Infuser'], notes: null },
  { name: 'Light Ninja Infuser',  robux: null, obtainable: false, gives: ['Light Ninja Infuser'],  notes: null },
  { name: "Sakura's Promise",     robux: null, obtainable: false, gives: ["Sakura's Promise"],     notes: null },
  { name: 'Cat Upgrader',         robux: null, obtainable: false, gives: ['Cat Upgrader'],         notes: null },
  { name: 'Dog Upgrader',         robux: null, obtainable: false, gives: ['Dog Upgrader'],         notes: null },
  { name: 'Noob Conveyor',        robux: null, obtainable: false, gives: ['Noob Conveyor'],        notes: null },
  { name: 'Zombie Conveyor',      robux: null, obtainable: false, gives: ['Zombie Conveyor'],      notes: null },
  { name: 'VIP Conveyor',         robux: null, obtainable: false, gives: ['VIP Conveyor'],         notes: null },
  { name: 'Crystalline Dropper',  robux: null, obtainable: true,  gives: ['Crystalline Dropper'],  notes: null },
  { name: 'Crystalline Conveyor', robux: null, obtainable: true,  gives: ['Crystalline Conveyor'], notes: null },
  { name: 'Crystalline Infuser',  robux: null, obtainable: true,  gives: ['Crystalline Infuser'],  notes: null },
  { name: 'MVP Upgrader',         robux: null, obtainable: true,  gives: ['MVP Upgrader'],         notes: null },
  { name: 'Autumn Purifier',      robux: null, obtainable: true,  gives: ['Autumn Purifier'],      notes: 'Can also rarely be obtained from crates.' },
  { name: 'Autumn Twister',       robux: null, obtainable: true,  gives: ['Autumn Twister'],       notes: 'Can also rarely be obtained from crates.' },
  { name: 'Final Harvest',        robux: null, obtainable: true,  gives: ['Final Harvest'],        notes: 'Can also rarely be obtained from crates.' },
];
