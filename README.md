# Drillbit & Co. Wiki

A community wiki for Drillbit &amp; Co., hosted on GitHub Pages. Plain HTML/CSS/JS: no build step.

## Files

- `index.html`: the page (home view + single-page view + tool menu)
- `styles.css`: all styling
- `wiki.js`: wiki categories (`WIKI_PAGES` at the top), search, routing, tool menu
- `data/updates.js`: the "Game Updates" and "Wiki & Tools Updates" lists on the home page
- `icons/wiki/background.png`: full-page background image (add your own)

## Editing

- **Add/rename a category:** edit `WIKI_PAGES` in `wiki.js`. Add `image: 'icons/wiki/<name>.png'` for a tile picture.
- **Hero links:** the Play the Game, Roblox Group and Discord buttons are in `index.html`.
- **Post an update:** add an entry at the top of the right list in `data/updates.js`.

## Hosting

Repo **Settings → Pages → Deploy from a branch**, pick the branch and `/ (root)`.
To try it locally, just open `index.html` in a browser.
