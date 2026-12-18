// Presents page: the advent calendar from the v2.1.0 winter update (December 2026).
//   name:  what the present is called on the page
//   day:   calendar day, 1 to 7 (leave out for presents that don't come from a daily quest)
//   quest: the daily quest word for word from the game, or null while it isn't known yet
//   how:   how to get it, for presents without a daily quest
//   from, until: the day the quest starts and the day it ends (48 hours later)
//   icon:  picture in icons/wiki/presents/, or null while there isn't one yet
window.PRESENTS = [
  { name: 'Day 1', day: 1, quest: 'Place an item on your plot.', from: 'Dec 18', until: 'Dec 20', icon: 'icons/wiki/presents/day-1.png' },
  { name: 'Day 2', day: 2, quest: null, from: 'Dec 19', until: 'Dec 21', icon: null },
  { name: 'Day 3', day: 3, quest: null, from: 'Dec 20', until: 'Dec 22', icon: null },
  { name: 'Day 4', day: 4, quest: null, from: 'Dec 21', until: 'Dec 23', icon: null },
  { name: 'Day 5', day: 5, quest: null, from: 'Dec 22', until: 'Dec 24', icon: null },
  { name: 'Day 6', day: 6, quest: null, from: 'Dec 23', until: 'Dec 25', icon: null },
  { name: 'Day 7', day: 7, quest: null, from: 'Dec 24', until: 'Dec 26', icon: null },
  { name: 'Limited Pack', how: 'Comes with the Gift of Limited Items pack.', page: 'p2w', icon: null },
];
