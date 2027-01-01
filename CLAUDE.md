# Drillbit & Co. Wiki

A community wiki for the Roblox game **Drillbit & Co.** It's a plain static site (HTML/CSS/JS, no build step), hosted on GitHub Pages from the `main` branch at https://andrew-kitzan.github.io/Drillbit-Co-Wiki/. Its layout is modelled on the owner's other wiki, https://andrew-kitzan.github.io/Tycoon-Sim-Tools/.

**Current task: see `TASK.md`.**

## How the owner wants work done

- Commit and push **straight to `main`**. Do not create branches or pull requests.
- The owner is not a developer. Explain things in plain words, send screenshots of visual changes, and say what to click.
- After a change, check it in a browser (open `index.html`) before pushing.

## Files

- `index.html`: the page. It has a home view (hero, Navigate grid, update panels), a single-page view and the Tool Menu.
- `wiki.js`:
  - `WIKI_PAGES` at the top defines every Navigate button and its page: `key`, `title`, `accent`/`accentHover` colours, an optional `image` (tile background), `keywords` (for search) and an optional `body` (page HTML; empty means "coming soon").
  - `FATHER_TIME_ITEMS` is the list shown on the Father Time page.
  - The Index page (`#/index`) and item pages (`#/item/<slug>`) are built from `data/items.json`. `HIDDEN_TIERS` lists tiers to leave out (none right now); `TIER_COLORS` sets each tier's colour. The "In-game Index" switch shows only what the game's Index counts (`inGameIndex`, `INGAME_INDEX_EXTRA`).
  - Routing is `#/<key>`. Moving between pages replaces the history entry, so Back always returns home. The "← Back" button: anything opened from the search bar goes back to Navigate; an item opened from a page (Index, Father Time, ...) goes back to that page.
  - The Crafting page (`#/crafting`) is built from each Craftable item's `recipe` in `data/items.json`.
  - The MPA page (`#/mpa`) works out MPU, MPA and MPS from each upgrader's `size` (width x length), `multi` or `multiCases`, and `conveyorSpeed`. One tile is 3 studs. Furnaces have their own table there, with MPA only. Droppers have one too: Cash / Sec (`oreValue` x ore per drop / `dropSpeed`, ore per drop read from extraInfo "Drop Rate") and the same per tile. One filter bar (`mpaState`, `mpaFilterRows`) works on all three tables and is remembered. The tick-box lists there and on the Index page share `filterMenus` / `wireFilterMenus` / `filterMatches` (state keeps what is NOT ticked).
- `planner.js`, `planner.css`: the Base Planner tool (Tool Menu, `#/base-planner`, WIP). Full screen; wiki.js opens it with `BasePlanner.open` and hands it the item helpers. Bases are saved in the visitor's browser (`base-planner:v1`). Test changes with a mouse and with touch.
- `data/positions.js`: where the working parts of each item are (furnace selling cells, upgrader belts and beams, conveyor belts and walls, and where droppers' ore lands, except Painite Goliath, Netrozite, Necrocrystal and Prismakunzite so far), for the Base Planner. Only values measured from the game, never guesses. `check` marks beams the owner hasn't confirmed yet: remove it once they do. `sweep` (a moving beam) also adds the hit chance breakdown to that item's page (`renderSweepGuide` in wiki.js). The comment at the top explains the format.
- `docs/base-planner-plan.md`: its plan. Read it before working on that tool. `docs/base-planner-part-1.md`: what the owner is sending for the simulator. Tools are `WIKI_PAGES` entries with `tool: true` plus a button in `index.html`'s Tool Menu.
- `styles.css`: all styling. The gold `--accent` colour is set at the top. The phone and tablet rules are at the end. Add `stack-table` to an `item-table` to turn its rows into cards on phones (`labelStackTables` in wiki.js). Check every change at phone width too (360px): no sideways page scrolling, and text boxes at least 16px.
- `data/updates.js`: the Game Updates and Wiki & Tools Updates lists on the home page, newest first. The page shows the newest 3 (`UPDATES_SHOWN` in wiki.js) with a Show all button. Only one entry per day: add to that day's entry rather than adding a second.
- `data/items.json`: item data. Its `_readme` block explains the format.
- `data/search-terms.js`: key terms for the search box (game words, and effects once they're in the game). Each gets a page at `#/term/<name>` listing the items that mention it. The comment at the top explains the format.
- `data/effects.js`: the Effects page's (`#/effects`) lists of which items give, want, clash with, remove or are immune to each effect. Add new items here when they give or use an effect. The comment at the top explains the format.
- "Portable Feedbacking" section (animated loop, `renderFeedbackGuide` in wiki.js): shown on items with `feedback` in `data/items.json`.
- `data/p2w.js`: the P2W page's list of Robux purchases (price, obtainable, what each gives). The comment at the top explains the format.
- `data/presents.js`: the Winter Event page's (`#/presents`) advent calendar (quest, dates and item for each day) and the list of winter item hunt items. The comment at the top explains the format.
- `data/crystals.js`: the Crystals page's (`#/crystals`) numbers: crystals per rebirth, Index tiers (also shown on the Index page) and crystals per crate without gamepasses. The comment at the top explains the format.
- `data/colossal-guide.js`: the Colossal Stone Dropper tutorial on that item's page (stages, items to buy, ore value reached, best furnace). The page picks how many stages to show from the visitor's Life and rebirth cost. The "Tick the ones you own" boxes (`toggles`) change which stages are shown (`when`). The comment at the top explains the format.
- `icons/wiki/`: the site background (`background.webp`) and Navigate tile pictures.
- `icons/items/`: 320x320 item icons with a see-through background (styles.css puts the tier colour behind them), cut from the full-size ones in the owner's Documents Icons folder, named `<slug>.png` to match `data/items.json`.

## Conventions

- Navigate buttons: Index, P2W, Rebirth, Crates, Crystals, Abbreviations, Father Time, Crafting (it replaced the ??? button), MPA, Plot Sizes (levels are in `PLOT_LEVELS` in wiki.js), Ore Sizes (size rules are in `ORE_SIZE_RULES` in wiki.js, dropper sizes and "Max Ore Size" come from `data/items.json`), Effects, Winter Event (it was called Presents; its key is still `presents`).
- Decorations and Conveyor have no button (`searchOnly: true` in `WIKI_PAGES`); their pages are reached through the search bar.
- To give a button a picture, put it in `icons/wiki/` and set `image` on its `WIKI_PAGES` entry.
- Item tiers: Shop, Rebirth, Secret, Limited, Premium, **Collectible** (spelled this way, as in the game), Craftable.
- Currencies: cash (`$`) for Shop items, crystals (`c`, e.g. `200c`) for Premium items.
- Number abbreviations are the game's own list (`SUFFIXES` in wiki.js, shown on the Abbreviations page). Capitals matter.
