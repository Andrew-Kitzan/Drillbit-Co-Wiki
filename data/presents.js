// Winter Event page: the advent calendar from the v2.1.0 winter update (December 2026).
//   name:  what the present is called on the page
//   day:   calendar day, 1 to 7 (leave out for presents that don't come from a daily quest)
//   quest: the daily quest word for word from the game, or null while it isn't known yet
//   skip:  Robux price to skip that day's quest or buy its present later (leave out while it isn't known yet)
//   how:   how to get it, for presents without a daily quest
//   from, until: the day the quest starts and the day it ends (48 hours later)
//   item:  the present's name in data/items.json, once it's in there (gives it its picture and link)
//   image: picture to show while the present's name isn't known yet (not needed once item is set)
//   guide: optional "how to do it" section on the present's own item page (not on the Winter Event page): steps (numbered) and notes.
//          [[Item Name]] shows that item's icon and links to its page.
window.PRESENTS = [
  { name: 'Day 1', day: 1, quest: 'Place an item on your plot.', skip: 19, from: 'Dec 18', until: 'Dec 20', item: 'Gift of Daily Placement' },
  { name: 'Day 2', day: 2, quest: 'Rebirth.', skip: 39, from: 'Dec 19', until: 'Dec 21', item: 'Gift of Mechanical Ascension' },
  { name: 'Day 3', day: 3, quest: "Visit ten different players' bases.", skip: 79, from: 'Dec 20', until: 'Dec 22', item: 'Gift of Slight Annoyance' },
  { name: 'Day 4', day: 4, quest: 'Upgrade a single ore 500 times with a Basic Upgrader.', skip: 199, from: 'Dec 21', until: 'Dec 23', item: 'Gift of Looping' },
  { name: 'Day 5', day: 5, quest: 'Use a Toxic Wasteland furnace to process an ore with 6+ different effects.', skip: 399, from: 'Dec 22', until: 'Dec 24', item: 'Gift of Abysmal Creation',
    guide: {
      intro: 'You need 6 different effects on one ore. Build one line, in this order:',
      steps: [
        '[[Meltdown Dropper]]: its ore starts with Nuclear and Corroded, and neither one can destroy it. That is 2 effects.',
        '[[Bling Upgrader]] or [[Hoarded Treasure]]: adds Golden. That is 3.',
        '[[Prismatic Enhancer]]: adds Rainbow. That is 4.',
        '[[Enchanted Glade]]: adds a random effect. You want Sparkles or Derpy. That is 5. It works twice on each ore, so use 2 for a better chance.',
        '[[Ore Flamethrower]]: adds Fire. That is 6. Fire destroys the ore after 4 seconds, so put this last.',
        '[[Toxic Wasteland]]: put it right after the Flamethrower so the ore gets there in time.',
      ],
      notes: [
        'The Glade is luck, so keep sending ore until one works. If it gives Frost, that ore explodes when it reaches the Flamethrower. If it gives an effect the ore already has, you are still one short.',
        'If you have a [[Derp Blaster]], use it instead of the Glade. It gives Derpy, so there is no luck needed.',
        'No [[Meltdown Dropper]]? An [[Acid Plant]] gives Corroded and a [[Nuclear Upgrader]] gives Nuclear (only on ore under $1T). Those destroy the ore after 3 to 4 seconds, so put them at the end, next to the Flamethrower.',
      ],
    } },
  { name: 'Day 6', day: 6, quest: 'Rebirth with over $1DD and the 10 most expensive shop items placed on your plot.', skip: 799, from: 'Dec 23', until: 'Dec 25', item: 'Gift of Money Bags',
    guide: {
      intro: 'Have all 10 of these on your plot at the same time. They are the most expensive Shop items by the prices on this wiki:',
      steps: [
        '[[Satellite Enhancer]]: $1N',
        '[[Helio-Device]]: $500Oc',
        '[[Plasma Junction]]: $1Oc',
        '[[Raised Powered Upgrader]]: $500Sp',
        '[[Dance Floor]]: $150Sp (decoration)',
        '[[Powered Upgrader]]: $50Sp',
        '[[Pinpoint Upgrader]]: $40sx',
        '[[Tree]]: $20sx (decoration)',
        '[[Galactic Furnace]]: $100Qn',
        '[[Enforced Upgrader]]: $10Qn',
      ],
      notes: [
        'Decorations count for this quest, so do not skip the [[Dance Floor]] and the [[Tree]].',
        'One of each of these 10 items costs about $1.5N in total, which is tiny next to $1DD. Once they are all placed, check that you have over $1DD, then rebirth. Do not pick the items up first.',
      ],
    } },
  { name: 'Day 7', day: 7, quest: 'Rebirth 50 times.', skip: 1699, image: 'icons/items/gift-day-7.png', from: 'Dec 24', until: 'Dec 26' },
  { name: 'Limited Present', how: 'A rare drop from crates. It also comes with the Gift of Limited Items pack.', page: 'p2w', item: 'Gift of Limited Items' },
];

// Winter item hunt (shown under the presents), most common first. Names from data/items.json;
// the spawn chance and limit come from each item's extraInfo there.
window.ITEM_HUNT = ['Emperor Dropper', 'Snow Traveler', 'Mammoth Dropper', 'ROFLCOPTER', 'Ice Fishing Lake', 'Wrapped Present'];
