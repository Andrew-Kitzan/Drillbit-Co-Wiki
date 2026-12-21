# Drillbit & Co. Wiki

A community wiki for Drillbit &amp; Co., hosted on GitHub Pages. Plain HTML/CSS/JS: no build step.

## Files

- `index.html`: the page (home view + single-page view + tool menu)
- `styles.css`: all styling
- `wiki.js`: wiki categories (`WIKI_PAGES` at the top), search, routing, tool menu
- `data/updates.js`: the "Game Updates" and "Wiki & Tools Updates" lists on the home page
- `data/search-terms.js`, `data/p2w.js`, `data/presents.js`: search terms, the P2W page and the Winter Event page
- `data/colossal-guide.js`: the Colossal Stone Dropper tutorial
- `data/items.json`: item data (name, type, rarity, size, description, cost and per-type stats). The `_readme` block at the top explains the fields.
- `icons/wiki/background.webp`: full-page background image
- `icons/items/`: 100x100 item icons, named to match `data/items.json`

## Editing

- **Add/rename a category:** edit `WIKI_PAGES` in `wiki.js`. Add `image: 'icons/wiki/<name>.png'` for a tile picture.
- **Hero links:** the Play the Game, Roblox Group and Discord buttons are in `index.html`.
- **Post an update:** add an entry at the top of the right list in `data/updates.js`.

## Hosting

Repo **Settings → Pages → Deploy from a branch**, pick the branch and `/ (root)`.
To try it locally, just open `index.html` in a browser.
