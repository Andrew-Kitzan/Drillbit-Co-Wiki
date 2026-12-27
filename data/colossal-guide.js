// Colossal Stone Dropper tutorial, shown on that item's page (#/item/colossal-stone-dropper).
// The visitor types in their Life. The page works out their rebirth cost and shows the
// stages below, one by one, stopping at the first stage where they can afford to rebirth.
//
// Anywhere in the text, [[Item Name]] shows that item's icon and links to its page.
// The name must match data/items.json exactly.
//
// maxOres:    the game's default Ore Limit (how many ores can exist at once). A stage counts as
//             "enough to rebirth" when that many ores, at the stage's top value, pay for it.
//             Visitors can change it on the page, up to maxOresCap.
// maxOresCap: the highest the Ore Limit can go.
//
// Each stage:
//   title:    short name for the stage
//   buy:      the items to buy in this stage, in order (names from data/items.json)
//   text:     what to do, one string per paragraph
//   oreValue: the value one looped Stone Dropper ore can reach by the end of the stage
//   furnace:  the best furnace you have by then (its multiplier comes from data/items.json)
//   Optional:
//   when:     (own) => true/false. Only show the stage when this is true. "own" says which
//             toggles are ticked: own.oil, own.refiner, own.plas, own.gate. No "when" = always.
//   oreTimes: use instead of oreValue: the last stage's ore value times this number.
//   extra:    { own: 'oil', item, text }: added to the stage only when that toggle is ticked.
//   lastText: a paragraph shown only when this is the last stage of the plan.
// An item that an earlier stage already bought is left out of a later stage's list.
//
// toggles: the "Tick the ones you own" boxes, in the order they are used. "key" is the name used
//          in "when"; the boost and range come from data/items.json.
//
// effectFurnaces: furnaces with no fixed multiplier, for the "Use what you own" list.
window.COLOSSAL_GUIDE = {
  maxOres: 50,
  maxOresCap: 150,
  effectFurnaces: [
    { item: 'Toxic Throne', boost: '35x per effect, up to 200x' },
    { item: 'Periastron\'s Throne', boost: 'Up to 65x, depending on the ore\'s effect' },
    { item: 'Toxic Wasteland', boost: '7x per effect, up to 35x' },
  ],
  toggles: [
    { key: 'oil', item: 'Oil Well' },
    { key: 'refiner', item: 'Diamond Refiner' },
    { key: 'plas', item: 'Plas-Diamond Refiner' },
    { key: 'gate', item: 'Diamondgate Archway' },
  ],
  stages: [
    {
      title: 'Your first loop',
      buy: ['Stone Dropper', 'Basic Upgrader', 'Blue Teleport Sender', 'Blue Teleport Receiver', 'Reversible Conveyor', 'Selective Upgrader'],
      text: [
        'You start with $500. Buy a few [[Stone Dropper]]s ($50 each) and a [[Basic Upgrader]] ($100), and build your first blue loop (see "How to build a loop" above). The [[Basic Upgrader]] adds +$10 every time ore goes through it, with no limit.',
        'Sell a few ores to buy a [[Selective Upgrader]] (+$100 each pass, up to $1K). Put it in the loop too.',
      ],
      oreValue: 1e3,
      furnace: 'Basic Furnace',
    },
    {
      title: 'Bigger additives',
      buy: ['Ore Modernizer', 'Efficient Furnace'],
      text: [
        'Add an [[Ore Modernizer]] (+$1K each pass, up to $25K). Swap your [[Basic Furnace]] for an [[Efficient Furnace]] (1.5x) as soon as you can.',
      ],
      oreValue: 25e3,
      furnace: 'Efficient Furnace',
    },
    {
      title: 'Your first capgraders',
      buy: ['Advanced Ore Upgrader', 'Quad Rays Upgrader', 'Fantastic Furnace'],
      text: [
        'Now switch from additives to multipliers. Build the red loop with an [[Advanced Ore Upgrader]] (1.4x, up to $35K) and a [[Quad Rays Upgrader]] (1.5x, $10K to $100K). Once your ore is looping red, rebuild blue for the next stage.',
        'Get a [[Fantastic Furnace]] (3x) when you can.',
      ],
      oreValue: 100e3,
      furnace: 'Fantastic Furnace',
    },
    {
      title: 'Make the ore big',
      buy: ['Ore Purifier', 'Ore Expander', 'Big Ore Upgrader'],
      text: [
        'Add an [[Ore Purifier]] (1.2x, $90K to $500K).',
        'Add an [[Ore Expander]] to the loop. It only works once on each ore: a 2x boost, and it makes the ore big. Put the [[Big Ore Upgrader]] (1.6x, $10K to $1M) after it, because Big Ore Upgrader only works on big ore.',
      ],
      extra: { own: 'oil', item: 'Oil Well', text: 'Add your [[Oil Well]] (3x, $500K to $1M) to the loop. Once ore is at $500K, one pass takes it to $1M. Keep Fire away from it: ore that is on Fire explodes in the Oil Well.' },
      oreValue: 1e6,
      furnace: 'Fantastic Furnace',
    },
    {
      title: 'Into the millions',
      buy: ['Waste Refiner', 'Proficient Furnace'],
      text: [
        'Add a [[Waste Refiner]] (1.8x, $1M to $100M). It is slow (conveyor speed 6), so be patient.',
        'A [[Raised Upgrader]] (1.4x, $1.5M to $45M, needs a [[Conveyor Ramp]]) is optional: it only makes this part faster.',
        'Save up for a [[Proficient Furnace]] (4.5x).',
      ],
      oreValue: 100e6,
      furnace: 'Proficient Furnace',
    },
    {
      title: 'Into the billions',
      buy: ['Conveyor Ramp', 'Accelerator Upgrader', 'Raised Furnace'],
      text: [
        'Add an [[Accelerator Upgrader]] (1.5x, $40M to $5B). It is raised, so it needs a [[Conveyor Ramp]].',
        'Get a [[Raised Furnace]] (6x). This is the top of the Shop capgraders for a while: no Shop capgrader works between $5B and $1T.',
      ],
      oreValue: 5e9,
      furnace: 'Raised Furnace',
    },
    {
      title: 'Past the $5B wall with your Diamond Refiner',
      when: (own) => own.refiner,
      buy: ['Diamond Refiner'],
      text: [
        'Put your [[Diamond Refiner]] (1.3x on stone ore, $1B to $15qd) in the next loop. It covers the gap where no Shop capgrader works, so you don\'t need the normal upgraders yet. Save them for the end.',
        'It is only 1.3x, so it takes about 57 passes to go from $5B to $15qd. Use more than one in the loop if you have them. A [[Fine Point Upgrader]] (1.8x, $1T to $5qd, costs $50qd) is optional: it only makes this part faster.',
      ],
      oreValue: 15e15,
      furnace: 'Raised Furnace',
    },
    {
      title: 'The finishing line (normal upgraders)',
      when: (own) => !own.refiner,
      buy: ['Incremental Upgrader', 'Portable Upgrader', 'Ore Shrinker', 'Acid Plant', 'Ore Wash', 'Rock Bottom'],
      text: [
        'Capgraders can\'t take you past $5B, so now normal upgraders take over. These only work a set number of times on each ore, so they don\'t go in a loop. Build them as one straight line that ore goes through once it is capped out at $5B, on its way to the furnace.',
        'Use: [[Incremental Upgrader]] (1.1x, then 1.25x, then 1.75x), [[Portable Upgrader]] (1.1x, up to 20 times), [[Ore Shrinker]] (2x for big ore), [[Rock Bottom]] (2x, needs a [[Conveyor Ramp]]) and two [[Acid Plant]]s (1.5x each).',
        'Acid Plant makes ore Corroded, which destroys it 4 seconds later, and it can\'t upgrade ore that is already Corroded. So put an [[Ore Wash]] right after the first one, then the second [[Acid Plant]], then another [[Ore Wash]] (or the furnace).',
      ],
      oreValue: 5e9 * 1.1 * 1.25 * 1.75 * Math.pow(1.1, 20) * 2 * 1.5 * 1.5 * 2,
      furnace: 'Raised Furnace',
    },
    {
      title: 'Go nuclear',
      when: (own) => !own.refiner,
      buy: ['Nuclear Upgrader'],
      text: [
        'Put four [[Nuclear Upgrader]]s at the very start of the finishing line (2.5x each, only on ore under $1T). Nuclear ore explodes 3 seconds after it is upgraded, so put an [[Ore Wash]] right after them.',
      ],
      oreValue: 5e9 * Math.pow(2.5, 4) * 1.1 * 1.25 * 1.75 * Math.pow(1.1, 20) * 2 * 1.5 * 1.5 * 2,
      furnace: 'Raised Furnace',
    },
    {
      title: 'Big one-time boosts',
      when: (own) => !own.refiner,
      buy: ['Ore Slump', 'Precision Ore Scanner', 'Futuristic Furnace'],
      text: [
        'Add an [[Ore Slump]] (1.5x, because the ore has been upgraded before) and [[Precision Ore Scanner]]s (2x, twice per ore) to the finishing line.',
        'Ore Slump sets the ore on Fire, which destroys it a few seconds later. Put it near the end, before an [[Ore Wash]] or right before the furnace.',
        'Get a [[Futuristic Furnace]] (10x).',
      ],
      oreValue: 5e9 * Math.pow(2.5, 4) * 1.1 * 1.25 * 1.75 * Math.pow(1.1, 20) * 2 * 1.5 * 1.5 * 2 * 1.5 * 4,
      furnace: 'Futuristic Furnace',
    },
    {
      title: 'Back to capgraders',
      when: (own) => !own.refiner,
      buy: ['Fine Point Upgrader'],
      text: [
        'Your ore is now past $1T, so capgraders work again. Instead of selling the finished ore, send it into a new loop with a [[Fine Point Upgrader]] (1.8x, $1T to $5qd). Make sure it goes through an [[Ore Wash]] first, or Fire, Corroded or Nuclear will destroy it while it loops.',
      ],
      oreValue: 5e15,
      furnace: 'Futuristic Furnace',
    },
    {
      title: 'Into the quintillions',
      when: (own) => !(own.refiner && own.plas),
      buy: ['X-Ray Refiner', 'Futuristic Furnace'],
      text: [
        'Do the blue/red swap again with an [[X-Ray Refiner]] (1.4x, $1qd to $5Qn).',
      ],
      oreValue: 5e18,
      furnace: 'Futuristic Furnace',
    },
    {
      title: 'The top of the Shop',
      when: (own) => !own.plas,
      buy: ['Enforced Upgrader', 'Galactic Furnace'],
      text: [
        'Add an [[Enforced Upgrader]] (1.5x, $5Qn to $25Qn) and get a [[Galactic Furnace]] (14x).',
      ],
      lastText: 'This is about as far as Shop items alone can take a Stone Dropper ore. Past this, you\'ll need the items you own: tick yours at the top, and see "More items that help" below.',
      oreValue: 25e18,
      furnace: 'Galactic Furnace',
    },
    {
      title: 'Your Plas-Diamond Refiner',
      when: (own) => own.plas,
      buy: ['Plas-Diamond Refiner', 'Futuristic Furnace'],
      text: [
        'Do the blue/red swap again with your [[Plas-Diamond Refiner]] (1.8x on stone ore, $10qd to $15sx). It goes far past the top of the Shop, so you can skip the Enforced Upgrader.',
      ],
      oreValue: 15e21,
      furnace: 'Futuristic Furnace',
    },
    {
      title: 'The finishing line (normal upgraders)',
      when: (own) => own.refiner && !(own.plas && own.gate),
      buy: ['Incremental Upgrader', 'Portable Upgrader', 'Ore Shrinker', 'Rock Bottom', 'Precision Ore Scanner', 'Acid Plant', 'Ore Wash', 'Ore Slump', 'Galactic Furnace'],
      text: [
        'Now use the normal upgraders you saved. They only work a set number of times on each ore, so they don\'t go in a loop. Build them as one straight line that ore goes through after its last loop.',
        'Use: [[Incremental Upgrader]] (1.1x, then 1.25x, then 1.75x), [[Portable Upgrader]] (1.1x, up to 20 times), [[Ore Shrinker]] (2x for big ore), [[Rock Bottom]] (2x, needs a [[Conveyor Ramp]]), [[Precision Ore Scanner]]s (2x, twice per ore), two [[Acid Plant]]s (1.5x each) and an [[Ore Slump]] (1.5x). Skip the Nuclear Upgrader: it only works on ore under $1T.',
        'Put an [[Ore Wash]] after each [[Acid Plant]] and after the [[Ore Slump]]. Corroded and Fire destroy the ore after a few seconds.',
      ],
      oreTimes: 1.1 * 1.25 * 1.75 * Math.pow(1.1, 20) * 2 * 2 * 4 * 1.5 * 1.5 * 1.5,
      furnace: 'Galactic Furnace',
    },
    {
      title: 'Your Diamondgate Archway',
      when: (own) => own.gate && (own.plas || own.refiner),
      buy: ['Diamondgate Archway', 'Galactic Furnace'],
      text: [
        'Your ore is past $10sx, so your [[Diamondgate Archway]] (2x on stone ore, $10sx to $50Oc) works now. Loop the ore through it. If the ore has Fire or Corroded on it, send it through an [[Ore Wash]] first.',
      ],
      oreValue: 50e27,
      furnace: 'Galactic Furnace',
    },
    {
      title: 'The finishing line (normal upgraders)',
      when: (own) => own.refiner && own.plas && own.gate,
      buy: ['Incremental Upgrader', 'Portable Upgrader', 'Ore Shrinker', 'Rock Bottom', 'Precision Ore Scanner', 'Acid Plant', 'Ore Wash', 'Ore Slump', 'Galactic Furnace'],
      text: [
        'Now use the normal upgraders you saved. They only work a set number of times on each ore, so they don\'t go in a loop. Build them as one straight line that ore goes through after its last loop.',
        'Use: [[Incremental Upgrader]] (1.1x, then 1.25x, then 1.75x), [[Portable Upgrader]] (1.1x, up to 20 times), [[Ore Shrinker]] (2x for big ore), [[Rock Bottom]] (2x, needs a [[Conveyor Ramp]]), [[Precision Ore Scanner]]s (2x, twice per ore), two [[Acid Plant]]s (1.5x each) and an [[Ore Slump]] (1.5x). Skip the Nuclear Upgrader: it only works on ore under $1T.',
        'Put an [[Ore Wash]] after each [[Acid Plant]] and after the [[Ore Slump]]. Corroded and Fire destroy the ore after a few seconds.',
      ],
      oreTimes: 1.1 * 1.25 * 1.75 * Math.pow(1.1, 20) * 2 * 2 * 4 * 1.5 * 1.5 * 1.5,
      furnace: 'Galactic Furnace',
    },
    {
      title: 'Add a Plasma Junction',
      // $1Oc: only plans whose ore already sells for enough can afford it.
      when: (own) => (own.refiner && own.plas) || (own.gate && (own.plas || own.refiner)),
      buy: ['Plasma Junction'],
      text: [
        'Add a [[Plasma Junction]] (3x, up to 4 times on each ore, so 81x in total) after everything else. It has no value range, so it works on ore of any value. Loop the ore through it 4 times, then sell.',
      ],
      oreTimes: 81,
      furnace: 'Galactic Furnace',
    },
    {
      title: 'Speed up your next batches',
      when: (own) => own.gate && (own.plas || own.refiner),
      buy: ['Satellite Enhancer', 'Helio-Device'],
      text: [
        'These two don\'t make your ore worth more. They make each new batch much faster, which matters when you have to sell a lot of ore.',
        'Put a [[Satellite Enhancer]] (+$1qd, once per ore) right after your [[Stone Dropper]]s. New ore jumps straight to $1qd, so you can skip every loop before that. Still send it through an [[Ore Expander]] once, so your [[Ore Shrinker]] works later.',
        'Loop it with the upgraders you already use at that value until it passes $20qd, then use a [[Helio-Device]] (3x, $20qd to $1sx). That takes about 10 passes. After that, carry on with your usual loops.',
      ],
      oreTimes: 1,
      furnace: 'Galactic Furnace',
    },
  ],
};
