// Winter Event page: the advent calendar from the v2.1.0 winter update (December 2026).
//   name:  what the present is called on the page
//   day:   calendar day, 1 to 7 (leave out for presents that don't come from a daily quest)
//   quest: the daily quest word for word from the game, or null while it isn't known yet
//   skip:  Robux price to skip that day's quest or buy its present later (leave out while it isn't known yet)
//   how:   how to get it, for presents without a daily quest
//   from, until: the day the quest starts and the day it ends (48 hours later)
//   item:  the present's name in data/items.json, once it's in there (gives it its picture and link)
window.PRESENTS = [
  { name: 'Day 1', day: 1, quest: 'Place an item on your plot.', skip: 19, from: 'Dec 18', until: 'Dec 20', item: 'Gift of Daily Placement' },
  { name: 'Day 2', day: 2, quest: 'Rebirth.', skip: 39, from: 'Dec 19', until: 'Dec 21', item: 'Gift of Mechanical Ascension' },
  { name: 'Day 3', day: 3, quest: "Visit ten different players' bases.", skip: 79, from: 'Dec 20', until: 'Dec 22', item: 'Gift of Slight Annoyance' },
  { name: 'Day 4', day: 4, quest: 'Upgrade a single ore 500 times with a Basic Upgrader.', skip: 199, from: 'Dec 21', until: 'Dec 23', item: 'Gift of Looping' },
  { name: 'Day 5', day: 5, quest: 'Use a Toxic Wasteland furnace to process an ore with 6+ different effects.', skip: 399, from: 'Dec 22', until: 'Dec 24', item: 'Gift of Abysmal Creation' },
  { name: 'Day 6', day: 6, quest: null, from: 'Dec 23', until: 'Dec 25' },
  { name: 'Day 7', day: 7, quest: null, from: 'Dec 24', until: 'Dec 26' },
  { name: 'Limited Present', how: 'A rare drop from crates. It also comes with the Gift of Limited Items pack.', page: 'p2w', item: 'Gift of Limited Items' },
];

// Winter item hunt (shown under the presents), most common first. Names from data/items.json;
// the spawn chance and limit come from each item's extraInfo there.
window.ITEM_HUNT = ['Emperor Dropper', 'Snow Traveler', 'Mammoth Dropper', 'ROFLCOPTER', 'Ice Fishing Lake', 'Wrapped Present'];
