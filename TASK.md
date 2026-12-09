# Current task: collect every item's stats and icon from the game

You are running locally on the owner's Windows PC, with computer use (screen + mouse + keyboard) and this repo cloned. The goal is to fill `data/items.json` with **every item in Drillbit & Co.** (a Roblox game) and save a clean icon for each one, by reading the in-game inventory on the owner's screen.

Read `CLAUDE.md` first for how the repo works. Push finished work straight to `main`.

---

## 1. What "done" looks like

- `data/items.json` has one entry per item in the game, for every tier and every type, in inventory order.
- Every entry has its name, type, rarity, size, description (or `null`), icon, the stats for its type, any extra tooltip info and its cost.
- Every entry's `icon` points to a real 100x100 PNG in `icons/items/`.
- A short report to the owner: counts per tier/type, anything you could not read, anything that looked odd.

## 2. Where things stand

- `data/items.json` already has **57 Shop items** (17 conveyors, 12 droppers, 28 upgraders). Only name, type, rarity and icon are filled in. Their stats, size, description and cost are still `null`.
- Their icons are already in `icons/items/`. **Keep those icons** (the owner made them). Do not re-capture them. Only fill in the data.
  - If an existing item's in-game name differs from the one in the file, fix the name **and** rename its icon file to the new slug, and tell the owner.
- No other tier has any data or icons yet: Rebirth, Secret, Limited, Premium, Collectible and Craftable are all still to do, plus Shop furnaces, Shop decorations and anything Shop that is missing.
- The owner's own icon folder (outside the repo) uses folders like `Icons/Shop/Droppers/`. The repo uses one flat folder, `icons/items/`. The repo is the home for icons now. Ask the owner whether they also want a copy saved into their own folder.

## 3. Item data format

The `_readme` block at the top of `data/items.json` is the source of truth for the format. In short:

```json
{
  "name": "Basic Furnace",
  "type": "Furnace",
  "rarity": "Shop",
  "size": "2x2",
  "description": null,
  "icon": "icons/items/basic-furnace.png",
  "multi": 1,
  "extraInfo": {},
  "cost": { "currency": "cash", "amount": 0, "display": null }
}
```

- **All items:** `name`, `type`, `rarity`, `size`, `description`, `icon`, `extraInfo`, `cost`.
- **Fields by type**, placed after `icon`:
  - Dropper: `oreValue`, `dropSpeed`, `oreSize`
  - Upgrader: `multi`, `additive`, `maxUpgrades`, `minOreValue`, `maxOreValue`, `conveyorSpeed`
  - Furnace: `multi` (from "Process Multiplier")
  - Conveyor: `conveyorSpeed`
  - Decoration: none
- **type** is the inventory tab the item is under: Dropper, Upgrader, Furnace, Conveyor, Decoration.
- **rarity** is the tier shown in the tooltip: Shop, Rebirth, Secret, Limited, Premium, **Collectible** (spelled like that, as in the game), Craftable. If you see a tier not in this list (the owner has mentioned "Exotic"), record it as shown and mention it in your report.
- **size:** the tooltip shows `Item Size: (2, 2)`. Write it as `"2x2"`.
- **description:** some items have no description (Basic Furnace has none). Use `null`. **Never write one yourself.**
- **Stats:** record the tooltip's info section. Put each value in its matching field. Anything the tooltip shows that has no field goes in `extraInfo` as `"Label": "value as shown"`. If a type's field does not appear in the tooltip, leave it `null`.
- **Numbers:** store full numbers, not abbreviations. Suffixes: K=1e3, M=1e6, B=1e9, T=1e12, qd=1e15, Qn=1e18, sx=1e21, Sp=1e24, Oc=1e27, No=1e30. Multipliers like `x1.5` become `1.5`. Additives like `+5` become `5`.
- **Cost:**
  - Only **Shop** and **Premium** items can be bought. Every other tier gets `"cost": null`.
  - Shop items cost **cash**. The tile shows `$...` (e.g. `$1.5M`).
  - Premium items cost **gems**. The tile shows `uC` or `C` (e.g. `200uC`). `uC`/`C` is the gem currency, so use `"currency": "gems"`.
  - `amount` is the full number. `display` is the price exactly as printed on the tile.
  - Some Shop items show **no price on their tile**: in the owner's screenshots, the Shop conveyors and the Basic Furnace look like this. Set `"amount": 0, "display": null` for those, and list them in your report so the owner can confirm they are free.
- **icon:** `icons/items/<slug>.png`, where the slug is the name in lowercase with every run of other characters turned into `-` and apostrophes dropped. For example, `Builder's Club Upgrader` becomes `builders-club-upgrader`.
- **Order:** keep items grouped by type (Dropper, Upgrader, Furnace, Conveyor, Decoration). Within a type, follow the in-game order with **All Tiers** selected.

## 4. The in-game inventory (what you will see)

- **Top left:** a search box ("Search by name or tier..."), then tier filter buttons: **All Tiers, Shop, Rebirth, Secret, Limited, Premium, Collectible, Craftable**.
- **Right side:** type tabs: **All Items, Droppers, Upgraders, Furnaces, Conveyors, Decorations**.
- **Middle:** a scrolling grid of item tiles, 6 per row.
  - A tile's **price**, if it has one, is printed on the tile: `$…` for cash, `…uC` for gems. Green or red price text only means whether the owner can afford it right now. Ignore the colour.
  - A small **`x1`** badge (seen on furnaces) is how many the owner owns. It is **not** a price.
  - Tile background colours vary by tier: pink for Premium, green and orange for others.
- **Hovering** over a tile shows a tooltip with:
  - a clean square icon at the top;
  - the **name**, the **tier**, `Item Size: (w, h)` and the description, if there is one;
  - then a heading like "Furnace Information" with the stat lines, e.g. `Process Multiplier: x1`.

## 5. How to do it

1. **Check with the owner first:**
   - the game is open in a window that will not move, with the inventory open;
   - they are not going to use the PC while you work;
   - whether they also want icons saved into their own `Icons` folder.

   Ask for computer-use access to the Roblox window.
2. **Safety rules:**
   - **Only hover. Never click an item tile**, never press buy/place/equip, and never spend cash or gems.
   - Clicking is only for the tier buttons, the type tabs, the search box and the scroll bar.
   - If anything unexpected happens (a purchase prompt, a teleport, a menu closing), stop and tell the owner.
3. **Go one type tab at a time**, with **All Tiers** selected: Droppers → Upgraders → Furnaces → Conveyors → Decorations. For each tile, left to right and top to bottom, scrolling as needed:
   1. Read the price on the tile, if there is one.
   2. Hover over the tile and wait for the tooltip. Read the name, tier, size, description and info lines. Zoom into the screenshot if the text is small, and never guess at text you cannot read.
   3. **New item:** capture its icon from the tooltip (step 6) and add an entry. **Existing item** (one of the 57): fill in the missing fields only.
4. **After each type tab:** check the JSON is valid and every `icon` file exists, then commit and push to `main`, e.g. `Add Droppers item data`. Update the progress list at the bottom of this file in the same commit.
5. **Counts:** the tier filter buttons let you count the tiles per tier and type. Compare those counts with what you recorded before moving on.
6. **When everything is done:** run the checks in step 7, push, and give the owner the report.

## 6. Capturing icons

The tooltip icon must be saved as a **100x100 PNG** (the same size as the existing ones), cropped to just the icon square. Computer-use screenshots are not saved as files, so capture the screen region with a command on the PC. One way, in PowerShell:

```powershell
# Save the screen square at (X, Y) of size S pixels as a 100x100 PNG.
Add-Type -AssemblyName System.Drawing
$X = 0; $Y = 0; $S = 100; $Out = "icons\items\example-item.png"
$src = New-Object System.Drawing.Bitmap $S, $S
[System.Drawing.Graphics]::FromImage($src).CopyFromScreen($X, $Y, 0, 0, $src.Size)
$dst = New-Object System.Drawing.Bitmap 100, 100
$g = [System.Drawing.Graphics]::FromImage($dst)
$g.InterpolationMode = 'HighQualityBicubic'
$g.DrawImage($src, 0, 0, 100, 100)
$dst.Save((Resolve-Path .).Path + "\" + $Out, [System.Drawing.Imaging.ImageFormat]::Png)
```

- **This snippet has not been tested.** Before the real run, capture one icon, open the PNG and check it is exactly the icon square: no tooltip border, no text, nothing cut off.
- Screen scaling (DPI) can make computer-use screenshot coordinates differ from real screen pixels. Work out the offset and scale on that first test.
- The tooltip appears next to the mouse, so the icon's position moves as you hover different tiles. Find it from a screenshot each time.
- If a clean capture is not possible, record the data anyway and list the items without icons in your report. Do not save a bad crop.

## 7. Checks before finishing

- `data/items.json` is valid JSON. Every item has all the fields for its type, and there are no duplicate names.
- Every `icon` path exists, and every PNG in `icons/items/` belongs to an item.
- Every Shop and Premium item has a `cost`, and every other tier has `"cost": null`.
- Open `index.html` in a browser and check the wiki still loads. You only changed data, so it should.

## 8. Progress

Update this list as each part is pushed.

- [x] Droppers
- [x] Upgraders
- [x] Furnaces
- [x] Conveyors
- [x] Decorations
- [x] Final checks and report
