# Base Planner part 1: what the owner needs to send

Goal: know exactly how the 15 starter items work, so the simulator can be built and checked against a real base.

**[Open the test setup in the Base Planner](https://andrew-kitzan.github.io/Drillbit-Co-Wiki/#/base-planner?b=1VVDRbsMgDPyViudEKkmApV-x96kPNCUdUgoZSTpt0_59BmyWKlLubN8d4B_m2Im96rAe-GE1y3pYzLrNrGILOzXHill2emPL6p2pr8HPswkwG7x7mC8f6ccGXhPqXWvwetqJbfBuV77raXxSGwd-627PEZnWn3qaoL7oxQ71Nt-CvqaUxUxmWO3D7Js-mPrugTv7nY92QzB3OAAutNPNPqz6Mj158wnjFpweDNRmHO1gwVp6ZzDCMo4Vhy__W0QB2EDFERvEFrFDJJ0EjFXOEZgjcK4wR2GOwhyFOaroYk5X9ZjTp3lEmeacYxCQhkhLpCMiiBSXys_qkl1EguKONJKSJSVLSpYklpQskwss-WEqkqh5SXeNElGQH4H0oMmNvmAawI-Th4t_kofxubyloELSUtJW85oVtiKRlN4S6YgIIkWT1tKmc_Ct7Z6l0C5dB5tqz7rCIPn8-wc)**

It needs a 20 x 20 plot (Level 6). On a smaller plot, place the groups one at a time.
The columns of Quarter Conveyors are rulers: each one is 1 tile.

## Most important

- **Furnaces:** the picture must show the selling cell (the part that sells the ore) and the furnace's outer edge.
- **Upgraders:** the picture must show the whole conveyor, where it starts and ends, and the upgrader's outer edge.
- Keep a ruler (Quarter Conveyors) touching the item in the same picture, so the position can be counted in tiles.
- If a part is hidden from above, add a second picture from the side.

## Progress

- Done 2026-12-31: selling cells of all 17 furnaces (`data/positions.js`).
- Furnace rules from the owner: ore can come in from any direction, as long as it touches the selling cell before it touches the plot's floor. Krakatoa's cell counts as 1 tile long: the rest is under the volcano, and even the biggest ore (size 2.2) fits in the open strip.
- Done 2026-12-31: belts and beams of all 31 Shop upgraders, read from 7 pictures (facing north) and the item icons. All 31 confirmed by the owner 2027-01-01.
- Lambda: the green fills its tunnel, about 0.7 to 2.15. Ore is upgraded or destroyed as soon as it touches the green (owner), so at about 0.7. Ore up to size 1.75 fits. Precision Ore Scanner's beam swings from side to side: the formula is in base-planner-plan.md.
- Confirmed by close-up pictures 2027-01-01: Basic, Selective, Ore Modernizer, Advanced, Incremental, Quad Rays, Ore Purifier, Portable (2 tiles long, from its front) Waste Refiner, Big Ore, Solar (a slope from 1.5, on the belt, rising to about 2.7 near the exit; the whole slope upgrades), Acid Plant, Ore Wash, Ore Shrinker, Raised (raised, belt on one column), Accelerator (raised, belt on the middle column), Rock Bottom (ore goes in raised and comes out on the ground) and Ore Expander (one thick beam in the middle). Quad Rays: only the front half of the first X counts. How to read a test (owner): ore that hits the real beam flashes if it is OUT of the upgrade range; in range there is no flash and its value changes. No flash and no change = it missed the beam. Incremental and Ore Purifier: only the FIRST beam upgrades, the rest are for looks (`looks`). Ore Slump: only the bigger, second beam upgrades, and it brings ore from raised to ground. Nuclear: one wide beam. Fine Point: a 0.5 wide slope in the middle, about 1.3 tiles high under the arch (0.75 from the entry) down to the belt at 2.05; the whole beam upgrades. X-Ray Refiner: an upright beam, 0.4 wide and 0.3 long, in the middle (0.75 to 1.05 from the entry). Enforced: only the FIRST of its 3 beams upgrades. Pinpoint: a ball about 0.6 wide, 0.92 from the entry, resting on the belt. Powered: across the belt at 1.45. Raised Powered: across the belt at 1.15. Satellite Enhancer: a cone, 1.4 wide where it hits the belt, 1.95 from the entry. Plasma Junction: the beam rests on the belt from the inside corner to just past the middle of the turn, then rises toward the outside. Ore is pushed into the middle (owner), so it always crosses the part on the belt. Helio-Device: across the belt at 1.5. Selective's slanted wall: ore up to size 1.2 fits under it, bigger ore slides along it to the right side of the conveyor when it faces south. Still open: does that bigger ore get the upgrade?
- Powered and Raised Powered: Coal ore powers them, Firecrystal ore overcharges them.
- Done 2027-01-01: shapes of all 27 conveyors (one picture from above, facing north) and their walls (close-ups). No walls: normal, Half, Quarter, Supercharged, the plain raised ones and the Ramp. Senders have a rim all around. Answered by the owner: ore only goes UP ramps; Reversible switches direction with a pop-up you click; several Receivers of one color get ore round robin; ore leaves a Receiver only at its front. ore can enter a Sender from any side. Still to learn: whether teleporting takes time, corners.
- Portable feedbacking (owner's picture, 2027-01-01): a beam 2 tiles long covers two rows of Quarter Conveyors, so ore that turns around crosses it twice. In game, the white placement arrow points to where ore comes IN: its wide end is where ore leaves (read from that picture).
- Every portable's beam is 2 tiles long (owner): Portable Upgrader, Derp Blaster, Dragon's Breath, Necrotic Breath. Dragon's Breath and Necrotic Breath are 3 wide on the side the beam comes out of, Portable Upgrader is 1. All four beams are in `data/positions.js`: nothing left to ask about portables.
- Rebirth upgraders (4 pictures from above, facing north, 2027-01-01): conveyors of 18 measured, beams of 12 plus Dragon's Breath's beam. ALL 19 confirmed by the owner 2027-01-01. Ethereal Island is raised (owner). Fossil Enhancer: a funnel, 2 wide where ore goes in and 1 wide at the exit, which is on the right side when it faces north (owner); the left wall slants. The yellow light goes diagonally across it, from about 1.1 on the right to 1.8 on the left: worked out from low pictures, so it can be off by about 0.3. Confirmed by close-ups: Electric Overdrive's yellow column AND the glow around it, a circle about 1.4 wide, 1.25 from the entry (owner: same size as Plasma Overdrive's); Enchanted Glade's cone of light, a circle about 1.4 wide, 2.1 from the entry; Golden Blessing's thick golden light in the tunnel, about 1.6 to 2.45 (worked out from low pictures, so the ends can be off by about 0.3); Plasma Upgrader's first beam (the big round one where ore goes in, at about 0.75) upgrades, the one at about 2.3 is for looks (owner); Hacksaw upgrades in the whole space between the saws, about 0.7 to 2.9 (owner's red mark, read from a slightly tilted picture); Mystical Falls' beam is the waterfall, 0.5 wide, across the middle of the U (owner's red mark); Dragon's Breath's beam is 1 wide and 2 long, from the middle of its front (owner's red mark); High Throttle goes from ground to raised and only the first of its 3 beams upgrades (owner's red mark); Prismatic Enhancer's beam is the thin white bar; Snow Cap goes from raised to ground (owner), its beam is the blue block, about 1.8 to 2.6; Diamond Refiner and Crimsonsteel Archway are raised; on Crimsonsteel only the second beam (near the exit) upgrades.
- Craftable upgraders (6 pictures, 2027-01-01): conveyors of 10 measured. The owner sends each beam one by one. Done: Fallout Enhancer (green column in the middle, 0.6 wide, 2.5 from the entry), Hot Rod (a red point at 1.8 splits the ore left and right; a beam on each side at 2.8 to 3.25, both upgrade; the conveyor is 2.8 wide in the middle), Plasma Reducer (only the FRONT beam upgrades, at 0.7; the back one at about 2.55 is for looks), Recyclable Refiner (one blue beam at about 4, close to the exit), Plas-Diamond Refiner (raised; only the first beam upgrades, at 0.5; the one at about 1.8 is for looks), Viper's Pit (2 lanes, 1 wide each, on both sides of the snake; they join into a 2 wide exit at about 4; a green beam from each fang lands at about 4.05, one per lane), Crimsonsteel Causeway (only the beam near the exit upgrades, at about 4.6, like the Archway; the one at 1.5 is for looks; the conveyor is 2 wide at the very ends and 1.4 in between), Enchanted Falls (the falling water at the top of the U, 0.56 wide; the spotlight does nothing), Diamondgate Archway (only the beam near the exit upgrades, at about 4.35; the one at about 1.65 is for looks), Plasma Turbine (only the first beam, the blue one, upgrades, at 0.8; the purple one at 2.65 is for looks), Plasma Overdrive (the yellow column AND the glow around it upgrade, a circle about 1.4 wide, 2.5 from the entry (owner's red mark); the purple beam at about 0.75 is for looks). Tri-Prism Enhancer's beam is the white bar in the exact middle, about 0.35 wide. Necrotic Breath's beam is 1 wide and 2 long, from the middle of its mouth (owner's red mark). The owner confirmed Plas-Diamond Refiner, Crimsonsteel Causeway and Diamondgate Archway are raised. When the owner says "back beam" they mean the side where ore goes IN: on Plasma Upgrader, Turbine, Reducer and Plas-Diamond Refiner the first beam upgrades.
- ALL 13 Craftable upgraders are in.
- Portable Spinner (owner's picture of its range, 2027-01-01): 2x2, in the middle of a 4x4 ring of conveyors 1 tile wide. The blades reach the outer edge of the ring, so its range is a circle 4 tiles across.
- Dojo Training Ground needs `drags: 'left'` once it is measured.
- ALL 6 Premium upgraders are in (10 pictures, 2027-01-01). Hoarded Treasure's gold light is an estimate (about the middle): the chest hides it from above, worked out from low pictures of both ends. Ore Flamethrower's and Paint Spill's beams are the owner's purple marks.
- ALL 4 Secret upgraders are in (8 pictures, 2027-01-01). Derp Blaster has no conveyor: it fires out of its side like the portables, 2 tiles long and 1 wide (the owner's purple mark). MVP Upgrader's and Blaze Bringer's beams are near the EXIT. Blaze Bringer's (4.8) is an estimate from tilted pictures, about 0.3 either way.
- ALL 6 Collectible upgraders are in (13 pictures, 2027-01-01). Clockwork Upgrader's upgrade part is the gold pendulum (the owner confirmed); the faint see-through sheet at 1.5 is only for looks. The pendulum's spot (about 1.9) and width (about 0.5) are estimates from one tilted picture, and whether it swings is not known. Cupcake-inator's and Wrapped Present's beams are estimates (hidden from above). Wrapped Present's conveyor is off-center: 1 wide, on the right facing north.
- The Limited upgraders are in (15 pictures, 2027-01-01). Santa's Sleigh: the gold light under the seat, seen from both ends, about 0.5 to 1.45 (estimate). Dog and Cat Upgrader: the head is the upgrade part, as wide as the conveyor (the owner confirmed it). Autumn Twister: same size as the Overdrives (1.4 wide). Estimates: Tiki Evaluator, Fall Manor, ROFLCOPTER (hidden from above). The owner's picture shows Tiki's hitbox is 5x4, as in items.json, and that its gold light fills about 1.8 tiles of the temple. Tiki's and Fall Manor's light can be seen from both ends, so it is taken as one light that fills the middle, not two beams.
- Biggest ore that fits (from the owner): 1.6 for Cupcake-inator, Tiki Evaluator, Hoarded Treasure and Fall Manor, 1.75 for Santa's Sleigh, 1.8 for Gift Factory, 1.2 for Wrapped Present.
- ALL upgraders are in.
- ALL 13 Shop and 3 Premium droppers: landing spots are in (17 pictures, 2027-01-01). Flattened with the floor tiles, about 0.2 either way. Ruby, Diamond, Uranium and Unobtainium were caught while still falling, so their spots were corrected with the camera's height (ore that is closer to the camera looks too big). Unobtainium was checked with a second picture that shows its hitbox. Emerald and Platinum have the same model but their ore was about 0.45 apart, so ore probably bounces or slides a little after it lands. Amethyst drops 2 ores at once, side by side.
- ALL 4 Limited droppers are in (4 pictures, 2027-01-01, hitbox showing, ore on the floor). Freedom's ore had turned, so it may have rolled a little.
- ALL 3 Collectible droppers are in (3 pictures, 2027-01-01, hitbox showing). Mammoth drops 2 ores at once, one from each tusk; they may have been just above the floor, so up to 0.2 off.
- ALL 4 Secret droppers are in (4 pictures, 2027-01-01, hitbox showing, ore on the floor).
- ALL 9 Rebirth droppers and Plasmacrystal are in (10 pictures, 2027-01-01).
- Painite Goliath, Netrozite, Necrocrystal and Prismakunzite are in too (4 pictures, 2027-01-01), so ALL 41 droppers are done. Corium and Prismakunzite were measured again from the owner's videos: ore falls straight down. Prismakunzite's falls tilted and hops off sideways after touching the bare plot; not seen yet on a conveyor.

## Turns (measured from the owner's video, 2027-01-01)

Setup: a 2 wide conveyor going into the side of a 1 wide row of Quarter Conveyors (speed 12), all on the ground, no walls. Ore came in on the middle of the 2 wide conveyor. Distances are from the FAR edge of the row to the middle of the ore (0.5 = middle of the row, below 0 = past the edge).

| Ore | Speed before the turn | Ends up at | Result |
|---|---|---|---|
| Size 1 (Iron) | 12 | 0.40 | stays on, every ore |
| Size 1 (Iron) | 18 | 0.29 | stays on, every ore |
| Size 1 (Iron) | 24 | 0.52 | stays on, every ore |
| Size 1 (Iron) | 36, 5 tiles of it (Space Monolith, straight into the turn) | past the far edge | FALLS OFF (owner, with a picture, 2027-01-01) |
| Size 1 (Iron) | 48, 2 tiles of it (Nuclear Upgrader, straight into the turn) | past the far edge | FALLS OFF (owner, with a picture, 2027-01-01) |
| Size 2.2 (Colossal Stone) | 18 | 0.25 to 0.37 | stays on, 3 of 3, with part of it hanging over the edge |
| Size 2.2 (Colossal Stone) | 24 | -0.11, then slides on to about -0.25 to -0.35 | FALLS OFF the far side, 3 of 3 |
| Size 2.2 (Colossal Stone) | 24, but started in the middle of the fast conveyor | 0.12 | stays on, 1 of 1 |

- Ore starts to slow down and turn when its FRONT touches the row, not when its middle does.
- It keeps sliding forward while it starts to move sideways. It falls when its middle goes past the far edge.
- On the row, ore moved 4 tiles per second = 12 studs per second, so conveyor speed is studs per second.
- After the turn ore stays in its new lane. Quarter Conveyors don't bring it back to the middle. That matters for thin beams.
- Ore turns (spins) a little in the corner, so the same ore can end up in a slightly different lane each time (about 0.1).
- The Iron Dropper's ore landed only about 1 tile before the row, so at 24 (and maybe 18) it had not reached full speed: about 16 studs per second at 24. The owner then tested it again with a longer run (picture, 2027-01-01): a 2 tile conveyor, then a 2 tile speed 24 conveyor, the same run Colossal Stone had. Size 1 still STAYS ON and ends up at about 0.5, the middle of the row.

- Making a fast turn safe (owner, 2027-01-01, with a picture): put a Conveyor Wall on the far side of the turn, or a Large Conveyor Wall (the tall one) if the turn is raised. In the picture size 1 ore from Nuclear Upgrader (48) stays on with one Conveyor Wall. After the turn it stays close to the wall's side (roughly 0.2 from the far edge, read from one picture), not in the middle.
- So the planner should warn about a fast turn with no wall, and suggest the wall.

All of the owner's results together (2027-01-01, same turn, no wall). The speed is the last item before the turn: 24 = Noob Conveyor, 36 = Space Monolith, 48 = Nuclear Upgrader.

| Ore size | 12 | 18 | 24 | 36 | 48 |
|---|---|---|---|---|---|
| 1 | stays | stays | stays | falls | falls |
| 1.5 | stays | stays, close to the edge | falls | falls (unless it bumps into Space Monolith's model on the way, which slows it) | not tested |
| 1.8 | not tested | stays, close to the edge | stays | stays | falls |
| 2 | not tested | not tested | stays, on the edge | stays, just barely (if it gets through Space Monolith: only when it isn't turned) | stays most of the time, sometimes falls |
| 2.2 | stays | stays | MIXED: fell 3 of 3 in the video, fine in the owner's later test | doesn't fit in Space Monolith | falls |

- There is no clean rule by size: 1.5 falls at 24 but 1.8 stays. Many results are right on the edge, and the same setup can go both ways. The owner thinks bigger ore may stay on because it is heavier (not proven).
- So the planner should not promise an exact result. Plan: three answers, "safe", "risky" and "falls off", and suggest a wall for the last two. Safe is only what was clearly safe: speed 12 for every size, size 1 up to 24.
- Space Monolith: ore up to size 1.8 always fits. Size 2 fits only if it isn't turned (owner, 2027-01-01). 2.2 doesn't fit.

Still to test: raised to ground turns, 2 wide turns, Colossal Stone at 24 or more with a wall. Don't guess these.

## Before taking pictures

- Settings: turn on "show other item hitboxes".
- Every item faces the same way: ore moves toward the bottom of the picture.
- Camera straight above. Zoom in until one group fills the screen.
- Item names don't need to be visible, but keep the same order as the setup.

## Pictures

| # | Picture | How | What it shows |
|---|---|---|---|
| 1 | Stone, Coal, Iron Dropper | Straight down, droppers running, just as an ore lands. One each is best | Drop point |
| 2 | Basic, Selective, Ore Modernizer | Straight down, while holding a conveyor so hitboxes and belt beams show | Belt position |
| 3 | Incremental, Portable | Same as 2 | Belt position, Portable's direction |
| 4 | The same 5 upgraders | From the side, low camera | Where the upgrade part is along the belt |
| 5 | Basic and Efficient Furnace | Straight down | Which tiles take ore |
| 6 | Conveyor, Half, Quarter, Centering, Wall | Straight down, while holding a conveyor | Direction, walls |

## Small tests (answer in words)

1. ~~Furnaces: which sides can ore go in from?~~ Answered: any side (see Progress).
2. ~~Portable Upgrader: how far does it reach?~~ Answered: the beams in the planner (2 tiles long).
3. (Conveyors: answered, see Progress.) When placing a furnace, does the game's arrow point to where the ore comes in, or away from it?
4. Conveyor turn: partly answered, see "Turns" below. Raised to ground turns and a few others are still to be tested.
5. Centering Conveyor: can ore enter from the side?
6. ~~Can items overlap or go above others?~~ Answered 2027-01-01: no, once an item takes up a tile nothing else can be placed there, raised items included.
7. ~~Max uses~~ Answered 2027-01-01: the ore just passes through with no change. The upgrade part flashes black to show there was a problem.
8. ~~Ore Limit~~ Answered 2027-01-01: droppers stop until there is room again. Old ores stay.

## One real base, to check the simulator

A small working base made only from the 15 items: 1 dropper, 2 or 3 upgraders, 1 furnace.

- A straight-down picture of the whole base (or its Base Planner share link)
- Cash/sec after running for 30 seconds, and again after a minute
- Seconds for one ore to go from the dropper to the furnace
- Ore Limit setting
- Anything that boosts cash (gamepasses, MVP, potions)
- The game's layout code for the same base
