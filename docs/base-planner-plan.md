# Base Planner plan

Status: **WIP**. The builder (part 1 under Parts) works: `planner.js` and `planner.css`, opened from the Tool Menu (`#/base-planner`).
Measured so far (`data/positions.js`): the selling cell of all 17 furnaces, and the belts and beams of all 31 Shop upgraders (all confirmed by the owner 2027-01-01).
Next: collect real measurements (`base-planner-part-1.md`). **Do not start the simulator until the owner says there is enough data.**

## Decided by the owner (2026-12-31)

- It is a tool on this website, opened from the Tool Menu. It stays marked WIP until it is finished.
- Mainly for PC, but it must also be usable on a phone.
- Players can place **any** item, any number of times. Which items they own, and how many, only matters for generating and optimizing.
- The optimizer lets the player choose: fastest rebirth, or most cash/min. Fastest rebirth only asks which rebirth (Life) they are on. That gives the rebirth cost, using the same formula as the Rebirth page.
- Loops are fully supported, with an "Allow loops" switch for the optimizer.
- The optimizer has a "Use Shop items" switch. Shop items cost cash, so some players don't want to need another setup first just to pay for them. When it is on, show the total Shop cost of the base.
- No guessed data. Nothing is simulated or drawn from a guess: an item without confirmed measurements has none. Exception the owner asked for: beams of upgraders are read from pictures as well as possible and marked `check` until the owner confirms them. The simulator must not use an entry that still has `check`.
- The builder must show where the selling cell is on each furnace and where the conveyor is on each upgrader, once they are confirmed.
- The game gives a code for shared layouts. Whether it can be read is not known yet.

## Parts

1. **Builder**: grid sized from the plot levels, place / move / rotate / copy / delete, group select, undo and redo, autosave, named saves, share link, picture export. No account needed.
   - PC: drag from the item list, `R` rotate, `Delete` remove, `Ctrl+Z` undo.
   - Phone: tap an item, tap the grid, then use on-screen Rotate / Move / Delete buttons. Pinch to zoom. The item list slides up from the bottom.
2. **Simulator**: follows each ore along the belts. Shows cash/sec and cash/min, ore value after each item, time to the furnace, effect timers, ores on the base against the ore limit, survival chance, and the weakest item for its space. Problems are marked on the exact tile.
3. **Optimizer**: first improves an existing base (swap, reorder, remove), then generates whole bases. Asks for owned items and amounts here only.

Rules for the code:
- One simulator, used by the builder's stats and the optimizer. Never a second copy of the rules.
- Item stats come from `data/items.json`. Positions go in their own file, so an item's stats are only written once.
- The optimizer runs in the background so the page doesn't freeze.
- Only measurements confirmed in the game go in the positions file. If a base uses an item without them, the planner says so instead of showing a number.

## How positions are written

- Picture the item from straight above, with ore going from the top of the picture to the bottom.
- The top-left corner is (0, 0). x goes right, y goes down. 1 = one tile (3 studs). Halves are fine.
- The bottom edge of a 4x3 item is y = 3. A drop point at y = 3.5 is half a tile past the item.

| Type | Needed |
|---|---|
| Dropper | Drop point (every point if it drops more than one ore), ground or raised |
| Upgrader | Belt entry and exit (tiles, side, height), belt width, where the beam is |
| Side beam (Portable Upgrader, Derp Blaster, Dragon's Breath, Necrotic Breath) | Which way it points, reach and width |
| Furnace | Tiles that take ore, which sides ore can come in from, ground or raised |
| Conveyor | Entry and exit sides, walls, height. Ramps: height at both ends |

## Batches

Each batch is sent as straight-down screenshots with the game's "show other item hitboxes" setting on. Several items can share one picture.

1. **Starter base**: Stone, Coal and Iron Dropper; Basic, Selective, Incremental and Portable Upgrader; Ore Modernizer; Basic and Efficient Furnace; Conveyor, Half, Quarter and Centering Conveyor; Conveyor Wall. Enough to build, simulate and compare with a real base.
2. **Rest of the Shop**, including raised items, ramps and teleporters.
3. **Rebirth items.**
4. **Premium, Limited, Secret, Collectible.**
5. **Craftable and the odd shapes**: Plasma Junction, Mystical Falls, Enchanted Falls, Viper's Pit, Fossil Enhancer, Dojo Training Ground.

## Game rules confirmed by the owner

- Furnaces take ore from any direction. It sells if it touches the selling cell before it touches the plot's floor.
- The biggest ore size is 2.2.
- Only two Shop items can block ore because of its size (owner): Lambda lets through ore up to 1.75, and Selective's slanted wall lets ore up to 1.2 go under it. Every other Shop item lets any size through (Ore Expander, Ore Shrinker and Big Ore only use the size to decide if they upgrade). Ore between 1 and 1.7 still shrinks to 0.9 in Ore Shrinker and grows to 1.75 in Ore Expander, just without the 2x (owner, 2027-01-01).
- Ore that stops moving gets destroyed for inactivity (owner). On upgraders with a slanted or zigzag conveyor, ore can drag on a wall and stop: the left wall on Fossil Enhancer and Dojo Training Ground, the right wall on Venomous Fang (`drags` in positions.js). It only happens sometimes.
- Ore that hits the red point in the middle of Hot Rod slides to one side and takes slightly longer to get through, which matters for destruction timers (owner).
- Ore that hits the slanted corners at the entrance of Crimsonsteel Causeway (where it narrows from 2 to 1.4 wide) stalls there, and ore behind it piles up (owner).
- Raised items can only be reached by something that is also raised (or a ramp).

## Game rules to test

- The fastest belt speed ore can turn at without falling off, with and without a wall
- The biggest ore size each item lets through
- How long stuck ore lasts before it is destroyed
- Whether teleporting takes time
- Precision Ore Scanner hit chance
- ~~What droppers do at the ore limit (default 50, highest 150)~~ They stop until there is room (owner)
- Whether a looped ore keeps its use counts (Max Upgrades)

## Done when

- Builder: a base can be built, saved, reopened and shared on a PC and a phone.
- Simulator: cash/sec is within about 5% of several real bases, compared with the game's own 10-second average.
- Optimizer: never returns a base the simulator says is broken, and beats the player's starting base or says it couldn't.

## Open questions

- Layout codes: one example code is needed to see whether the layout is inside it or it is only an ID that the game looks up.

## Precision Ore Scanner: how its beam moves

Measured 2027-01-01 from the owner's video (3 seconds, frame by frame). The beam follows a sine wave: fitted 1.03 swings per second, the same as the 1.0345 in the owner's Tycoon Sim formula, which is exactly 6.5 radians per second. All distances are in studs, 0 = middle of the belt, and the belt is 6 wide.

    beam position = 2.5 x sin(6.5 x seconds)      one full swing = 0.967 seconds, top speed 16.25 studs per second
    beam size     = 0.5 x 0.5                     so it stays 0.25 away from each edge of the belt
    belt speed    = 4.2

Chance that a scanner hits an ore (lane = how far the ore is from the middle of the belt):

    reach  = (ore size + 0.5) / 2
    turn   = 6.5 x (ore size + 0.5) / 4.2         how far the swing gets while the ore passes the beam
    hi, lo = (lane + reach) / 2.5, (lane - reach) / 2.5, kept between -1 and 1
    miss   = max(0, pi - 2 asin(hi) - turn) + max(0, pi + 2 asin(lo) - turn)
    hit chance = 1 - miss / (2 pi)

This is exact for that movement (checked against a simulation). In the middle of the belt: size 0.6 = 68%, 0.8 = 81%, 0.9 = 87%, 1 = 93%, 1.2 and up = 100%.
Ore right at the edge of the belt: size 0.6 = 44%, 1 = 62%, 1.4 = 79%, 2.2 = 100%.

Tycoon Sim's numbers don't carry over: its formula is for a 12 studs per second belt. This one is 4.2, so the ore is under the beam for much longer.

Not confirmed: that ore size is in studs, the 2.5 and 0.5 (read from the video, about 0.1 off at most), and that all scanners swing together.
