(() => {
  'use strict';

  // ---------------------------------------------------------------------
  // Wiki pages. Each entry becomes a tile in the Navigate grid and a page.
  //   key       - used in the URL (#/key)
  //   title     - tile + page heading
  //   accent    - tile border colour; accentHover - hover outline colour
  //   image     - optional tile background, e.g. 'icons/wiki/drills-bg.png'
  //   imageFit  - 'label-bottom' puts the title at the bottom so it doesn't cover text in the picture
  //   imageSize, imagePosition - zoom in on part of the picture (CSS background-size / background-position)
  //   keywords  - extra words the search box should match
  //   searchOnly - true: no Navigate button, but the page still works and shows up in search
  //   tool      - true: a Tool Menu tool, not a wiki page (add its button in index.html); shows as "Tool" in search
  //   body      - page HTML (leave empty for a "coming soon" placeholder)
  // These categories are placeholders: rename, add or remove freely.
  // ---------------------------------------------------------------------
  // Items Father Time holds from before the revamp, one group per item type.
  // Names must match data/items.json to show the item's icon and link to its
  // page; a name that isn't there is shown as plain text.
  const FATHER_TIME_ITEMS = [
    ['Droppers', ['Crystalline Dropper', 'Tolenium Dropper', 'Ninja Dojo', 'Twitchium Dropper', 'Freedom Dropper',
      'Hardhat Dropper', 'Gunium Dropper', 'Bling Dropper', 'Godly Stone Dropper']],
    ['Upgraders', ['Derp Blaster', 'Castle Fortress', 'Dog Upgrader', 'Cat Upgrader', 'Sword Heights',
      'Dojo Training Ground', 'Tiki Evaluator', 'Sunset Paradise', "Builder's Club Upgrader",
      'Bling Upgrader', 'Oil Well', 'Paint Spill', 'Ore Flamethrower', 'Hoarded Treasure',
      'Clockwork Upgrader', 'Aether Gate']],
    ['Furnaces', ["Sakura's Promise", 'Krakatoa']],
    ['Conveyors', ['Noob Conveyor', 'Zombie Conveyor', 'Crystalline Conveyor', 'VIP Conveyor', 'Patriotic Conveyor', 'Bling Conveyor']],
    ['Decorations', ['Shadow Ninja Infuser', 'Light Ninja Infuser', 'Fireworks', 'Beach Chair', 'Tiki Infuser']],
  ];
  const FATHER_TIME_NAMES = FATHER_TIME_ITEMS.flatMap(([, names]) => names);

  // Touch screens can't hover, so they get shorter text (see .hover-only / .touch-only in styles.css).
  function quickLook(what) {
    return `<span class="hover-only">Hover ${what} for a quick look, or click it to open its page.</span><span class="touch-only">Tap ${what} to open its page.</span>`;
  }

  const WIKI_PAGES = [
    { key: 'index',        title: 'Index',        accent: '#c9541f', accentHover: '#ffb066', keywords: 'all items list database index tiers noob rookie novice advanced expert pro walk speed box luck double rebirth item in-game completion',
      image: 'icons/wiki/index-bg.webp' },
    { key: 'p2w',          title: 'P2W',          accent: '#2f8fd6', accentHover: '#8fd6ff', keywords: 'pay to win robux gamepasses packs',
      image: 'icons/wiki/p2w-bg.webp' },
    { key: 'rebirth',      title: 'Rebirth',      accent: '#b8802f', accentHover: '#ffcf7e', keywords: 'prestige reset life cost calculator',
      image: 'icons/wiki/rebirth-bg.webp' },
    { key: 'crates',       title: 'Crates',       accent: '#a03fd6', accentHover: '#e0a6ff', keywords: 'boxes unbox loot luck crate storm',
      image: 'icons/wiki/crates-bg.webp' },
    { key: 'crystals',     title: 'Crystals',     accent: '#e0409a', accentHover: '#ffa3dc', keywords: 'crystal gems gem currency earn get farm how many rebirths calculator golden diamond mvp 2x',
      image: 'icons/wiki/crystals-bg.webp', imageFit: 'label-bottom', imagePosition: 'center 16%' },
    { key: 'decorations',  title: 'Decorations',  accent: '#c9a227', accentHover: '#ffe066', keywords: 'decoration decor cosmetics furniture',
      image: 'icons/wiki/decorations-bg.png', searchOnly: true },
    { key: 'conveyor',     title: 'Conveyor',     accent: '#b83fa0', accentHover: '#ff8fe0', keywords: 'conveyors belts skins',
      image: 'icons/wiki/conveyor-bg.png', searchOnly: true },
    { key: 'abbreviations', title: 'Abbreviations', accent: '#3f9e8a', accentHover: '#8ff0d6',
      keywords: 'abbreviation abbreviations numbers suffix suffixes notation k m b t qd qn sx sp oc de derp',
      image: 'icons/wiki/abbreviations-bg.svg', imageFit: 'label-bottom' },
    { key: 'father-time',  title: 'Father Time',  accent: '#a08a6a', accentHover: '#f3e6cf',
      keywords: 'escrow revamp old items unlock life 10 secret collectible limited premium exotic ' + FATHER_TIME_NAMES.join(' '),
      image: 'icons/wiki/father-time-bg.webp', imageFit: 'label-bottom', imageSize: '162%', imagePosition: '54% 46%',
      body: `
        <p><strong>Father Time</strong> is an escrow system that holds onto your items from before the revamp.</p>
        <p>He holds any prior <strong>Secret</strong>, <strong>Collectible</strong>, <strong>Limited</strong>, <strong>Premium</strong> and <strong>Exotic</strong> tier items.</p>
        <p>These items will be unlocked once you are past <strong>Life 10</strong>, or one week after launch.</p>
        <h3 class="wiki-section-heading">Items held by Father Time</h3>
        <p class="muted">${FATHER_TIME_NAMES.length} items. ${quickLook('an item')}</p>
        <div id="father-time-items">
          ${FATHER_TIME_ITEMS.map(([title, names]) => `<h4 class="ft-group-title">${title}</h4><ul>${names.map((n) => `<li>${n}</li>`).join('')}</ul>`).join('')}
        </div>` },
    { key: 'crafting',     title: 'Crafting',     accent: '#2fa8a5', accentHover: '#8ffaf7', keywords: 'craft craftable recipe recipes ingredients requirements crystals gems',
      image: 'icons/wiki/mystery-bg.png' },
    { key: 'mpa',          title: 'MPA',          accent: '#8a5cd6', accentHover: '#d3b5ff', keywords: 'dropper droppers cash per second cps mpu mps multi per unit area second compounding upgrader upgraders furnace furnaces base building efficiency best',
      image: 'icons/wiki/mpa-bg.webp', imageFit: 'label-bottom', imagePosition: 'center 30%' },
    { key: 'plot-sizes',   title: 'Plot Sizes',   accent: '#5a9e3f', accentHover: '#b6f08f', keywords: 'plot size upgrade upgrades level levels base land space tiles bigger expand cost', image: 'icons/wiki/plot-sizes-bg.jpg', imageFit: 'label-bottom', imagePosition: 'center 88%' },
    { key: 'ore-sizes',    title: 'Ore Sizes',    accent: '#4a86b8', accentHover: '#a9dcff', keywords: 'ore size sizes big small bigger smaller fit fits dropper droppers upgrader shrinker expander shrink expand max limit require',
      image: 'icons/wiki/ore-sizes-bg.svg', imageFit: 'label-bottom', imagePosition: 'center top' },
    { key: 'effects',      title: 'Effects',      accent: '#d65a2f', accentHover: '#ffb08f',
      keywords: 'effect ore effects status fire frost corroded nuclear golden sparkles rainbow derpy',
      image: 'icons/wiki/effects-bg.webp', imageFit: 'label-bottom', imagePosition: 'center 45%' },
    { key: 'presents',     title: 'Winter Event', accent: '#c93a3a', accentHover: '#8ff0a4', keywords: 'presents present gift gifts advent calendar daily quest quests christmas winter event item hunt map spawn',
      image: 'icons/wiki/winter-event-bg.webp', imageFit: 'label-bottom', imagePosition: 'center 30%', searchOnly: true },
    // Plan: docs/base-planner-plan.md
    { key: 'base-planner', title: 'Base Planner', keywords: 'tool tools builder build layout layouts design designs simulator simulate optimizer optimize generate grid wip',
      searchOnly: true, tool: true },
  ];

  const $ = (sel) => document.querySelector(sel);
  const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pageByKey = new Map(WIKI_PAGES.map((p) => [p.key, p]));

  // ---------------------------------------------------------------------
  // Item data (data/items.json) for the Index page and the item pages.
  // ---------------------------------------------------------------------
  // Tiers left out of the wiki, e.g. new Set(['Craftable']). None right now.
  const HIDDEN_TIERS = new Set();
  const ITEM_TYPES = ['Dropper', 'Upgrader', 'Furnace', 'Conveyor', 'Decoration'];
  // Tier colours, taken from the item icon backgrounds in the game.
  const TIER_COLORS = {
    Shop: '#dcdcdc', Rebirth: '#f0a045', Secret: '#ef4b4b', Limited: '#5fe86a',
    Premium: '#ee82dc', Collectible: '#eee27c', Craftable: '#44eeea',
  };
  const TIERS = Object.keys(TIER_COLORS).filter((t) => !HIDDEN_TIERS.has(t));
  // The game's number abbreviations (capitals matter). Each is 1000x the one before: K = 1e3, M = 1e6 ...
  const SUFFIXES = ['', 'K', 'M', 'B', 'T', 'qd', 'Qn', 'sx', 'Sp', 'Oc', 'N', 'de', 'Ud', 'DD', 'tdD', 'qdD', 'QnD', 'sxD', 'spD', 'OcD', 'NvD', 'Vgn', 'UVg', 'DVg', 'TVg', 'qtV', 'QnV', 'SeV', 'SPG', 'OVG', 'NVG', 'TGN', 'UTG', 'DTG', 'tsTG', 'qtTG', 'QnTG', 'ssTG', 'SpTG', 'OcTG', 'NoTG', 'QdDR', 'uQDR', 'dQDR', 'tQDR', 'qdQDR', 'QnQDR', 'sxQDR', 'SpQDR', 'OQDDr', 'NQDDr', 'qQGNT', 'uQGNT', 'dQGNT', 'tQGNT', 'qdQGNT', 'QnQGNT', 'sxQGNT', 'SpQGNT', 'OQQGNT', 'NQQGNT', 'SXGNTL', 'DERP'];

  let itemsPromise = null;
  let ITEMS = [];               // shown items, in game order
  const itemBySlug = new Map();
  const RENAMED_ITEMS = { 'necrotite-breath': 'necrotic-breath' };   // old page names, so old links still work

  function loadItems() {
    if (!itemsPromise) {
      itemsPromise = fetch('data/items.json')
        .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
        .then((data) => {
          ITEMS = data.items.filter((it) => !HIDDEN_TIERS.has(it.rarity));
          ITEMS.forEach((it, i) => {
            it.slug = it.icon.replace(/^.*\//, '').replace(/\.png$/, '');
            it.order = i;
            itemBySlug.set(it.slug, it);
          });
          return ITEMS;
        })
        .catch((err) => { itemsPromise = null; throw err; });
    }
    return itemsPromise;
  }

  // 1500000 -> "1.5M", using the game's number suffixes.
  function shortNumber(n) {
    if (n === null || n === undefined || n === '') return '';
    if (typeof n !== 'number') return String(n);
    let i = 0;
    let v = Math.abs(n);
    while (v >= 1000 && i < SUFFIXES.length - 1) { v /= 1000; i++; }
    const text = (Math.round(v * 100) / 100).toString();
    return (n < 0 ? '-' : '') + text + SUFFIXES[i];
  }
  const money = (n) => '$' + shortNumber(n);

  // The game's cash and crystal icons, shown next to prices.
  const CURRENCY_ICON = { cash: 'icons/wiki/cash-icon.png', crystals: 'icons/wiki/crystal-icon.png' };
  const currencyIcon = (kind) => `<img class="currency-icon" src="${CURRENCY_ICON[kind]}" alt="" width="22" height="22" />`;

  // The stats shown for an item, as [label, value] pairs.
  function itemStats(it) {
    const extra = it.extraInfo || {};
    const stats = [];
    const add = (label, value) => { if (value !== null && value !== undefined && value !== '') stats.push([label, value]); };
    if (it.type === 'Dropper') {
      add('Ore Value', it.oreValue != null ? money(it.oreValue) : null);
      // The game shows "2ore/3sec": ores per drop / seconds between drops ("2ore/sec" = 2 ores every second).
      add('Drop Rate', extra['Drop Rate'] ? extra['Drop Rate'].replace(/(\d+)\s*ore\s*\/\s*([\d.]*)\s*sec/i, (m, n, t) => `${n} ore / ${t || 1} sec`)
        : (it.dropSpeed != null ? `1 ore / ${it.dropSpeed} sec` : null));
      add('Ore Size', it.oreSize);
    } else if (it.type === 'Upgrader') {
      add('Multiplier', it.multi != null ? `x${it.multi}` : null);
      add('Additive', it.additive != null ? `+${money(it.additive)}` : null);
      add('Max Upgrades', it.maxUpgrades);
      add('Upgrade Range', extra['Upgrade Range'] ||
        (it.minOreValue != null || it.maxOreValue != null
          ? `${money(it.minOreValue ?? 0)} - ${it.maxOreValue != null ? money(it.maxOreValue) : '$inf'}` : null));
      add('Conveyor Speed', it.conveyorSpeed);
    } else if (it.type === 'Furnace') {
      add('Multiplier', it.multi != null ? `x${it.multi}` : null);
    } else if (it.type === 'Conveyor') {
      add('Conveyor Speed', it.conveyorSpeed);
    }
    add('Size', it.size ? it.size.replace('x', ' x ') : null);
    return stats;
  }

  function itemPrice(it) {
    if (it.cost) return it.cost.display || null;
    // Free Shop items have no cost section.
    if (it.buyable && it.rarity === 'Shop') return 'Free';
    return null;
  }

  // extraInfo lines that are not already shown as a stat.
  const SHOWN_EXTRA = new Set(['Drop Rate', 'Upgrade Range', 'Created by']);
  function extraLines(it) {
    return Object.entries(it.extraInfo || {}).filter(([k]) => !SHOWN_EXTRA.has(k));
  }

  // Long info text: "intro: 1. a, 2. b" becomes a numbered list, "a; b" becomes lines.
  function formatInfo(text) {
    const listMatch = text.match(/^(.*?):\s*(1\. .*)$/);
    if (listMatch) {
      const parts = listMatch[2].split(/,\s*(?=\d+\.\s)/).map((p) => p.replace(/^\d+\.\s*/, ''));
      return `<p>${escapeHtml(listMatch[1])}:</p><ol>${parts.map((p) => `<li>${escapeHtml(p)}</li>`).join('')}</ol>`;
    }
    // New line at each "; " and before labels such as "Good:" / "Bad:".
    return text.split(/;\s*|(?<=\.)\s+(?=[A-Z][a-z]+:)/)
      .map((line) => line.charAt(0).toUpperCase() + line.slice(1))
      .map((line) => {
        const label = line.match(/^([A-Z][a-z]+):\s*(.*)$/);
        return label ? `<p><strong>${escapeHtml(label[1])}:</strong> ${escapeHtml(label[2])}</p>` : `<p>${escapeHtml(line)}</p>`;
      }).join('');
  }

  const tierStyle = (tier) => `--tier: ${TIER_COLORS[tier] || '#93a8b1'}`;
  const tierChip = (tier) => `<span class="item-chip item-chip-tier" style="${tierStyle(tier)}">${escapeHtml(tier)}</span>`;
  const LEGACY_NOTE = 'Legacy item: an old item from before the big revamp that can no longer be obtained. Old P2W items may come back during very limited-time events, at the dev&#39;s discretion.';
  const SEASONAL_NOTE = 'Seasonal item: it comes from a seasonal event, like Summer or Halloween. You can only get it during its season, but it may come back when the season does.';
  const legacyChip = (it) => it.legacy ? '<span class="item-chip item-chip-legacy">Legacy</span>' : '';
  const seasonalChip = (it) => it.seasonal ? '<span class="item-chip item-chip-seasonal">Seasonal</span>' : '';
  // seasonal + unobtainable = its season is over, but it may come back.
  const goneText = (it) => it.seasonal ? 'Out of season' : 'No longer obtainable';
  const buyChip = (it) => it.unobtainable
    ? `<span class="item-chip item-chip-gone">${goneText(it)}</span>`
    : it.buyable
    ? '<span class="item-chip item-chip-buy">Can be bought</span>'
    : '<span class="item-chip item-chip-nobuy">Can&#39;t be bought</span>';

  // One item card (used on the Index and the Father Time page).
  const itemCard = (it) => `
    <a class="idx-card" href="#/item/${it.slug}" data-slug="${it.slug}" style="${tierStyle(it.rarity)}">
      ${it.legacy ? '<span class="idx-card-badge">Legacy</span>' : it.seasonal ? '<span class="idx-card-badge is-seasonal">Seasonal</span>' : ''}
      <img src="${escapeHtml(it.icon)}" alt="" loading="lazy" width="100" height="100" />
      <span class="idx-card-name">${escapeHtml(it.name)}</span>
    </a>`;

  // Card grids: hover shows the preview, click opens the item page.
  let itemReturnKey = 'index';   // page the item page's Back button returns to ('' = home / Navigate)
  function wireCardGrid(grid, returnKey, beforeOpen) {
    grid.addEventListener('click', (e) => {
      const card = e.target.closest('[data-slug]');
      if (!card || e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      hidePopover();
      if (beforeOpen) beforeOpen();
      itemReturnKey = returnKey;
      navigate(`item/${card.dataset.slug}`);
    });
    grid.addEventListener('mouseover', (e) => {
      const card = e.target.closest('[data-slug]');
      if (card) showPopover(card);
    });
    grid.addEventListener('mouseleave', hidePopover);
  }

  // An item's price with its currency icon in front (free items have no icon).
  function priceHtml(it) {
    const price = itemPrice(it);
    if (!price) return '';
    const icon = it.cost ? currencyIcon(it.cost.currency === 'cash' ? 'cash' : 'crystals') : '';
    return `<span class="currency">${icon}${escapeHtml(price)}</span>`;
  }

  // ---- Item tables (Conveyor and Decorations pages) ----
  // columns: list of [heading, (item) => cell HTML]
  function renderItemTable(body, type, intro, columns) {
    body.innerHTML = `<p>${intro}</p><div class="item-table-wrap"><p class="muted">Loading items...</p></div>`;
    const wrap = body.querySelector('.item-table-wrap');
    loadItems().then(() => {
      const list = ITEMS.filter((it) => it.type === type);
      wrap.innerHTML = `
        <p class="muted">${list.length} items, in the order the game lists them. ${quickLook('a name')}</p>
        <table class="item-table stack-table">
          <thead><tr><th>${escapeHtml(type)}</th>${columns.map(([h]) => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead>
          <tbody>
            ${list.map((it) => `
              <tr>
                <td><a class="item-link" href="#/item/${it.slug}" data-slug="${it.slug}">
                  <img src="${escapeHtml(it.icon)}" alt="" loading="lazy" width="40" height="40" style="${tierStyle(it.rarity)}" />
                  <span>${escapeHtml(it.name)}</span></a></td>
                ${columns.map(([, cell]) => `<td>${cell(it)}</td>`).join('')}
              </tr>`).join('')}
          </tbody>
        </table>`;
      wireCardGrid(wrap, currentKey());
    }).catch(() => {
      wrap.innerHTML = '<p class="muted">The item list could not be loaded. If you opened index.html straight from your computer, open the wiki website instead.</p>';
    });
  }

  const DASH = '<span class="muted">—</span>';
  const cellText = (v) => (v === null || v === undefined || v === '') ? DASH : escapeHtml(v);
  const priceCell = (it) => {
    const from = (it.extraInfo || {})['Obtained from'];
    if (from) return `From ${escapeHtml(from.toLowerCase())}`;
    if (it.legacy || it.unobtainable) return `<span class="muted">${goneText(it)}</span>`;
    if (!it.buyable && (it.rarity === 'Shop' || it.rarity === 'Premium')) return '<span class="muted">Not sold</span>';
    return priceHtml(it) || DASH;
  };
  const notesCell = (it) => {
    const notes = [];
    if (it.legacy) notes.push(legacyChip(it));
    if (it.seasonal) notes.push(seasonalChip(it));
    if (it.description) notes.push(escapeHtml(it.description));
    const limit = (it.extraInfo || {})['Placement Limit'];
    if (limit) notes.push(`Placement limit: ${escapeHtml(limit)}`);
    return notes.length ? notes.join('<br>') : DASH;
  };
  const sizeCell = (it) => cellText(it.size);
  const obtainCell = (it) => cellText(it.obtain);
  const tierCell = (it) => tierChip(it.rarity);

  // ---- Rebirth page ----
  // Same formula as the game's Rebirth.GetPriceToRebirth(life): the cash needed to
  // rebirth while on this Life (taking you to the next one).
  // These are the v2.1.0 prices.
  const REBIRTH_EARLY = { 1: 25e3, 2: 25e6, 3: 50e9, 4: 100e12, 5: 25e15, 6: 25e18, 7: 250e18 };
  function rebirthPrice(life) {
    if (REBIRTH_EARLY[life] !== undefined) return REBIRTH_EARLY[life];
    let price;
    if (life <= 25) {
      const startValue = 250e18;
      const endValue = 2e21;
      price = startValue + (endValue - startValue) * ((life - 6) / 22);
    } else if (life <= 700) {
      const progress = (life - 26) / (700 - 26);
      const startGrowth = 1 / (1 + Math.exp(4.5));
      let growth = 1 / (1 + Math.exp(-9 * (progress - 0.5)));
      growth = (growth - startGrowth) / (1 - 2 * startGrowth);
      price = 5.1e22 * Math.pow(1e48 / 5.1e22, growth);
    } else {
      const progress = Math.min((life - 700) / (1001 - 700), 1);   // stops going up at Life 1001
      price = 1e48 * Math.pow(1e51 / 1e48, progress);
    }
    const digits = Math.floor(Math.log10(price));
    const factor = Math.pow(10, digits - 2);
    return Math.floor(price / factor + 0.5) * factor;
  }
  // Rebirth roll pool, from the game's lists. Each item has the Life it unlocks at and a
  // tier; the tier's rate is the item's weight. Chance per roll = weight / total weight
  // of every item unlocked at your Life. Each roll slot is one roll.
  const REBIRTH_TIERS = {
    1: { name: 'I', rate: 1, color: 'rgb(255,255,255)' },
    2: { name: 'II', rate: 0.875, color: 'rgb(255,245,165)' },
    3: { name: 'III', rate: 0.75, color: 'rgb(255,177,114)' },
    4: { name: 'IV', rate: 0.625, color: 'rgb(255,175,62)' },
    5: { name: 'X', rate: 0.5, color: 'rgb(255,87,87)' },
  };
  const REBIRTH_POOL = [
    ["Nature's Touch", 1, 1], ['Firecrystal Dropper', 1, 1], ['Plasma Upgrader', 1, 1],
    ['Prismatic Enhancer', 4, 2], ['Fossil Enhancer', 4, 1], ['High Throttle', 4, 1],
    ['Kunzite Dropper', 7, 2], ['Toxic Wasteland', 7, 3], ['Diamond Refiner', 7, 2],
    ['Hacksaw', 10, 2], ['Enchanted Glade', 10, 2], ['Snow Cap', 10, 2], ['Corium Dropper', 10, 3],
    ['Adurite Dropper', 15, 3], ['Ore Sapper', 15, 4], ['Ethereal Island', 15, 2],
    ['Venomous Fang', 20, 3], ["Periastron's Throne", 20, 4], ['Meltdown Dropper', 20, 3],
    ['Crimsonsteel Archway', 30, 5], ['Necrotite Dropper', 30, 4],
    ['Renewable Refiner', 40, 2], ['Mystical Falls', 40, 4],
    ['Winterheart', 50, 2], ['Golden Blessing', 50, 5], ['Painite Dropper', 50, 3],
    ['Aerosol Dropper', 75, 3], ['Electric Overdrive', 75, 3],
    ['Alien Invasion', 100, 4],
    ['Relic Factory Upgrader', 250, 4],
    ['Space Monolith', 400, 4],
    ["Dragon's Breath", 500, 5],
  ].map(([name, life, tier]) => ({ name, life, tier }));
  // Remember what visitors type into the tools (kept in their browser, so it's there when they come back).
  const STORE_PREFIX = 'drillbit-wiki:';
  function loadSaved(key, fallback) {
    try { const v = localStorage.getItem(STORE_PREFIX + key); return v == null ? fallback : JSON.parse(v); }
    catch (e) { return fallback; }
  }
  function saveValue(key, value) {
    try { localStorage.setItem(STORE_PREFIX + key, JSON.stringify(value)); } catch (e) { /* storage blocked: just don't remember */ }
  }

  const pct = (p) => p >= 0.9995 ? '100%' : p < 0.0005 ? '<0.1%' : `${(p * 100).toFixed(p < 0.1 ? 2 : 1)}%`;

  const sciNumber = (n) => n < 1e6 ? n.toLocaleString('en-US') : n.toExponential(2).replace('e+', 'e');

  function renderRebirthPage(body) {
    body.innerHTML = `
      <p>Rebirthing resets your progress and moves you to the next Life. Rebirthing costs more cash as you go (the price stops going up at Life 1001), and reaching higher Lives unlocks more Rebirth items. There is a 15-second cooldown between rebirths.</p>
      <p><strong>Rerolls:</strong> don't like what you rolled? You can reroll one slot for <strong>750 crystals</strong> or <strong>9 Robux</strong>.</p>
      <h3 class="wiki-section-heading">Rebirth Cost Calculator</h3>
      <div class="rb-calc">
        <label class="rb-label" for="rb-life">Your current Life</label>
        <input id="rb-life" class="rb-input" type="number" min="1" max="100000" step="1" value="1" inputmode="numeric" />
        <div class="rb-result" aria-live="polite"></div>
      </div>
      <div class="item-table-wrap rb-next"></div>
      <h3 class="wiki-section-heading">Rebirth Item Chances</h3>
      <div class="rb-calc">
        <label class="rb-label" for="rb-slots">Your roll slots</label>
        <input id="rb-slots" class="rb-input" type="number" min="1" max="20" step="1" value="1" inputmode="numeric" />
        <span class="muted">Uses the Life entered above. Each roll slot is one roll for an item.</span>
      </div>
      <div class="item-table-wrap rb-odds"></div>
      <h3 class="wiki-section-heading">Rebirth Items</h3>
      <p class="muted">Items you can get from rebirthing, by the Life you must be on. Items you can already get at the Life entered above are highlighted.</p>
      <div class="item-table-wrap rb-items"><p class="muted">Loading items...</p></div>`;
    const input = body.querySelector('#rb-life');
    const result = body.querySelector('.rb-result');
    const next = body.querySelector('.rb-next');
    const itemsWrap = body.querySelector('.rb-items');
    const slotsInput = body.querySelector('#rb-slots');
    const oddsWrap = body.querySelector('.rb-odds');
    function drawOdds(life) {
      const slots = Math.floor(Number(slotsInput.value));
      if (!life) { oddsWrap.innerHTML = ''; return; }
      if (!Number.isFinite(slots) || slots < 1 || slots > 20) {
        oddsWrap.innerHTML = '<p class="muted">Enter roll slots from 1 to 20.</p>'; return;
      }
      const pool = REBIRTH_POOL.filter((r) => r.tier && life >= r.life);
      const total = pool.reduce((sum, r) => sum + REBIRTH_TIERS[r.tier].rate, 0);
      const byName = new Map((ITEMS || []).map((it) => [it.name, it]));
      const rows = REBIRTH_POOL.map((r) => {
        const t = REBIRTH_TIERS[r.tier];
        const it = byName.get(r.name);
        const icon = it ? `<img src="${escapeHtml(it.icon)}" alt="" width="32" height="32" style="${tierStyle(it.rarity)}" />` : '';
        const name = it ? `<a class="p2w-give" href="#/item/${it.slug}" data-slug="${it.slug}">${icon}${escapeHtml(r.name)}</a>`
          : `<span class="p2w-give">${escapeHtml(r.name)}</span>`;
        if (!t) return `<tr class="is-locked"><td>${name}</td><td>${DASH}</td><td colspan="3" class="muted">Unlocks at Life ${r.life}. Tier and chances not known yet</td></tr>`;
        const tier = `<span class="rb-tier" style="color:${t.color};border-color:${t.color}">${t.name}</span>`;
        if (life < r.life) return `<tr class="is-locked"><td>${name}</td><td>${tier}</td><td colspan="3" class="muted">Unlocks at Life ${r.life}</td></tr>`;
        const p = t.rate / total;
        const atLeastOne = 1 - Math.pow(1 - p, slots);
        const perCopy = 1 / (p * slots);
        return `<tr><td>${name}</td><td>${tier}</td><td>${pct(p)}</td><td>${pct(atLeastOne)}</td><td>${perCopy < 10 ? perCopy.toFixed(1) : Math.round(perCopy)}</td></tr>`;
      }).join('');
      oddsWrap.innerHTML = `
        <table class="item-table rb-table rb-odds-table stack-table">
          <thead><tr><th>Item</th><th>Tier</th><th>Chance per roll</th><th>Chance per rebirth</th><th>Avg. rebirths per copy</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
        <p class="muted rb-odds-note">Chance per rebirth = the chance of getting the item at least once from your ${slots} roll slot${slots === 1 ? '' : 's'}. Avg. rebirths per copy: multiply by how many you want (for 3 copies, times 3).</p>`;
    }
    input.value = loadSaved('rebirth-life', '1');
    slotsInput.value = loadSaved('rebirth-slots', '1');
    slotsInput.addEventListener('input', () => { saveValue('rebirth-slots', slotsInput.value); update(); });
    let groups = null;

    const lifeOf = (it) => parseInt((it.extraInfo || {})['Rebirth Life'], 10);
    function drawItems(life) {
      if (!groups) return;
      itemsWrap.innerHTML = `
        <table class="item-table rb-table">
          <thead><tr><th>Life</th><th>Items</th></tr></thead>
          <tbody>${groups.map(([need, list]) => `
            <tr class="${life >= need ? 'is-unlocked' : ''}">
              <td class="rb-life-cell">${need}+</td>
              <td><div class="rb-item-list">${list.map((it) => !it.slug ? `<span class="p2w-give">${escapeHtml(it.name)}</span>` : `
                <a class="p2w-give" href="#/item/${it.slug}" data-slug="${it.slug}"><img src="${escapeHtml(it.icon)}" alt="" width="36" height="36" style="${tierStyle(it.rarity)}" />${escapeHtml(it.name)}</a>`).join('')}
              </div></td>
            </tr>`).join('')}
          </tbody>
        </table>`;
    }
    function update() {
      const life = Math.floor(Number(input.value));
      if (!Number.isFinite(life) || life < 1 || life > 100000) {
        result.innerHTML = '<span class="muted">Enter a Life from 1 to 100,000.</span>';
        next.innerHTML = '';
        drawItems(0);
        drawOdds(0);
        return;
      }
      drawCost(life);
      drawItems(life);
      drawOdds(life);
    }
    function drawCost(life) {
      const price = rebirthPrice(life);
      result.innerHTML = `Rebirthing from Life <strong>${life}</strong> to Life <strong>${life + 1}</strong> costs
        <span class="rb-price currency">${currencyIcon('cash')}$${shortNumber(price)}</span> <span class="muted">(${sciNumber(price)})</span>`;
      const rows = [];
      for (let l = life; l < life + 10; l++) rows.push(l);
      next.innerHTML = `
        <table class="item-table rb-table">
          <thead><tr><th>From Life</th><th>To Life</th><th>Cost</th></tr></thead>
          <tbody>${rows.map((l) => `<tr><td>${l}</td><td>${l + 1}</td><td><span class="currency">${currencyIcon('cash')}$${shortNumber(rebirthPrice(l))}</span> <span class="muted">(${sciNumber(rebirthPrice(l))})</span></td></tr>`).join('')}</tbody>
        </table>`;
    }
    input.addEventListener('input', () => { saveValue('rebirth-life', input.value); update(); });
    update();

    loadItems().then(() => {
      const map = new Map();
      ITEMS.filter((it) => it.rarity === 'Rebirth' && lifeOf(it)).forEach((it) => {
        const need = lifeOf(it);
        if (!map.has(need)) map.set(need, []);
        map.get(need).push(it);
      });
      // Pool items with no data in items.json yet: shown by name only.
      const known = new Set(ITEMS.map((it) => it.name));
      REBIRTH_POOL.filter((r) => !known.has(r.name)).forEach((r) => {
        if (!map.has(r.life)) map.set(r.life, []);
        map.get(r.life).push({ name: r.name });
      });
      groups = [...map.entries()].sort((a, b) => a[0] - b[0]);
      update();
      wireCardGrid(itemsWrap, currentKey());
      wireCardGrid(oddsWrap, currentKey());
    }).catch(() => {
      itemsWrap.innerHTML = '<p class="muted">The item list could not be loaded. If you opened index.html straight from your computer, open the wiki website instead.</p>';
    });
  }

  // ---- Abbreviations page ----
  function renderAbbreviationsPage(body) {
    const rows = SUFFIXES.slice(1).map((abbr, i) => {
      const power = (i + 1) * 3;
      const full = power <= 12 ? '1' + ',000'.repeat(power / 3) : `1 followed by ${power} zeros`;
      return `<tr><td class="abbr-cell">${escapeHtml(abbr)}</td><td>10<sup>${power}</sup></td><td>1e${power}</td><td>${full}</td></tr>`;
    }).join('');
    body.innerHTML = `
      <p>The game shortens big numbers with these abbreviations. <strong>Capital letters matter</strong>: <strong>qd</strong> and <strong>Qn</strong> are different numbers, and so are <strong>sx</strong> and <strong>Sp</strong>.</p>
      <p>Each abbreviation is <strong>1,000 times</strong> the one before it. For example, 1 Qn = 1,000 qd.</p>
      <p><strong>DERP</strong> is the biggest abbreviation in the game. Past it there are no more, so the number in front just keeps growing: 1,000 DERP shows as <strong>1000DERP</strong>, then 10000DERP, and so on.</p>
      <div class="item-table-wrap">
        <table class="item-table abbr-table">
          <thead><tr><th>Abbreviation</th><th>Number</th><th>Short form</th><th>Written out</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>`;
  }

  // ---- Plot Sizes page ----
  // One entry per level: [tiles along each side, cash to upgrade to the next level (null = last level)].
  const PLOT_LEVELS = [
    [10, 5e3], [12, 10e3], [14, 500e3], [16, 5e6], [18, 50e6], [20, 500e6],
    [22, 5e9], [24, 50e9], [26, 500e9], [28, 10e27], [30, null],
  ];
  function renderPlotSizesPage(body) {
    const last = PLOT_LEVELS.length;
    const [firstSide] = PLOT_LEVELS[0];
    const [lastSide] = PLOT_LEVELS[last - 1];
    body.innerHTML = `
      <p>Upgrade your plot with cash to get more space for your base. It starts at <strong>${firstSide} x ${firstSide}</strong> and goes up to <strong>${lastSide} x ${lastSide}</strong> at Level ${last}.</p>
      <p>Plot size upgrades are <strong>permanent</strong>.</p>
      <div class="item-table-wrap">
        <table class="item-table">
          <thead><tr><th>Level</th><th>Plot size</th><th>Total tiles</th><th>Cost to next level</th></tr></thead>
          <tbody>${PLOT_LEVELS.map(([side, cost], i) => `
            <tr><td><strong>${i + 1}</strong></td><td>${side} x ${side}</td><td>${side * side}</td>
              <td>${cost == null ? '<span class="muted">Max level</span>' : `<span class="craft-cost">${currencyIcon('cash')}${money(cost)}</span>`}</td></tr>`).join('')}
          </tbody>
        </table>
      </div>`;
  }

  // ---- Ore Sizes page ----
  // Upgraders that care about ore size. min / max: the ore sizes they upgrade. sets: the size the ore is afterwards.
  // Upgraders that big ore can't fit through aren't listed here: they come from "Max Ore Size" in data/items.json.
  // Dropper sizes come from "oreSize" there.
  const ORE_SIZE_RULES = [
    { name: 'Ore Expander', max: 1, sets: 1.75, note: 'Gives 2x and makes the ore bigger. Ore between 1 and 1.7 grows too, but gets no boost.' },
    { name: 'Ore Shrinker', min: 1.7, sets: 0.9, note: 'Gives 2x and makes the ore smaller. Ore between 1 and 1.7 shrinks too, but gets no boost.' },
    { name: 'Big Ore Upgrader', min: 1.75, note: 'Gives 1.6x. The ore also has to be worth $10K to $1M.' },
    { name: 'Selective Upgrader', note: 'Ore up to size 1.2 fits under its slanted wall. Bigger ore slides along the wall to the side.' },
    { name: 'Precision Ore Scanner', note: 'Its beam moves, so small ore is easier to miss. Its page has the hit chance for each size.' },
  ];
  const sizeRange = (r) => r.max ? `${r.max} or smaller` : r.min ? `${r.min} or bigger` : 'Any size';
  const sizeWorks = (r, size) => (r.min || r.max) && (!r.min || size >= r.min) && (!r.max || size <= r.max);

  function renderOreSizesPage(body) {
    body.innerHTML = '<p class="muted">Loading items...</p>';
    loadItems().then(() => {
      const byName = new Map(ITEMS.map((it) => [it.name, it]));
      const fits = ITEMS.filter((it) => it.type === 'Upgrader' && it.extraInfo && it.extraInfo['Max Ore Size'])
        .map((it) => ({ name: it.name, fits: Number(it.extraInfo['Max Ore Size']), straight: it.maxSizeStraight }))
        .sort((a, b) => a.fits - b.fits || a.name.localeCompare(b.name));
      const droppers = ITEMS.filter((it) => it.type === 'Dropper' && it.oreSize);
      const changers = ORE_SIZE_RULES.filter((r) => r.sets);
      const sizes = [...new Set([...droppers.map((it) => Number(it.oreSize)), ...changers.map((r) => r.sets)])].sort((a, b) => a - b);
      const chip = (name, turned) => {
        const it = byName.get(name);
        return `<a class="p2w-give" href="#/item/${it.slug}" data-slug="${it.slug}"><img src="${escapeHtml(it.icon)}" alt="" loading="lazy" width="36" height="36" style="${tierStyle(it.rarity)}" /><span>${escapeHtml(name)}${turned ? ' <span class="muted">(if turned)</span>' : ''}</span></a>`;
      };
      const chips = (names, none, turned = []) => names.length ? `<div class="p2w-gives">${names.map((n) => chip(n, turned.includes(n))).join('')}</div>` : `<span class="muted">${none}</span>`;
      const row = (r, range, sets, note) => {
        const it = byName.get(r.name);
        return `<tr><td><a class="item-link" href="#/item/${it.slug}" data-slug="${it.slug}">
            <img src="${escapeHtml(it.icon)}" alt="" loading="lazy" width="40" height="40" style="${tierStyle(it.rarity)}" />
            <span>${escapeHtml(it.name)}</span></a></td>
          <td><strong>${range}</strong></td><td>${sets ? `<strong>${sets}</strong>` : '<span class="muted">Same</span>'}</td><td>${note}</td></tr>`;
      };
      body.innerHTML = `
        <p>Every dropper makes ore of a certain size, from <strong>${sizes[0]}</strong> to <strong>${sizes[sizes.length - 1]}</strong>. Some upgraders only work on small or big ore, and some are too small for big ore to fit through.</p>
        <p class="muted">${quickLook('an item')}</p>
        <h3 class="wiki-section-heading">Upgraders and ore size</h3>
        <table class="item-table stack-table">
          <thead><tr><th>Upgrader</th><th>Ore size needed</th><th>Size after</th><th>Notes</th></tr></thead>
          <tbody>${ORE_SIZE_RULES.map((r) => row(r, sizeRange(r), r.sets, r.note)).join('')}
          ${fits.map((r) => row(r, `${r.fits} or smaller`, null, r.straight ? `Ore up to size ${r.straight} only fits if it isn't turned. Bigger ore doesn't fit through.` : 'Bigger ore doesn\'t fit through.')).join('')}</tbody>
        </table>
        <p class="muted">The other upgraders have no size limit that we know of.</p>
        <h3 class="wiki-section-heading">Using the Expander and the Shrinker together</h3>
        <ul>
          <li><strong>Ore of size 1 or smaller:</strong> Ore Expander first. The ore becomes 1.75, which is big enough for the Ore Shrinker.</li>
          <li><strong>Ore of size 1.7 or bigger:</strong> Ore Shrinker first. The ore becomes 0.9, which is small enough for the Ore Expander.</li>
          <li><strong>Ore in between:</strong> the first one gives no boost, but it still changes the size, so the second one gives its 2x. This works in either order.</li>
        </ul>
        <h3 class="wiki-section-heading">Ore size of every dropper</h3>
        <table class="item-table stack-table size-table">
          <thead><tr><th>Ore size</th><th>Droppers</th><th>Gets a size boost from</th><th>Doesn't fit through</th></tr></thead>
          <tbody>${sizes.map((s) => {
            const from = changers.filter((r) => r.sets === s).map((r) => `<p class="muted">Also any ore after the ${r.name}.</p>`).join('');
            const made = droppers.filter((it) => Number(it.oreSize) === s).map((it) => it.name);
            return `<tr><td><strong class="size-num">${s}</strong></td>
              <td><div>${made.length ? chips(made) : ''}${made.length ? from : from.replace('Also any', 'No dropper. Any')}</div></td>
              <td>${chips(ORE_SIZE_RULES.filter((r) => sizeWorks(r, s)).map((r) => r.name), 'None')}</td>
              <td>${chips(fits.filter((r) => s > r.fits).map((r) => r.name), 'Fits everywhere', fits.filter((r) => s <= r.straight).map((r) => r.name))}</td></tr>`;
          }).join('')}</tbody>
        </table>`;
      body.querySelectorAll('table').forEach((t) => wireCardGrid(t, 'ore-sizes'));
    }).catch(() => {
      body.innerHTML = '<p class="muted">The item list could not be loaded. If you opened index.html straight from your computer, open the wiki website instead.</p>';
    });
  }

  // ---- Crates page ----
  // Tier odds (percent) for each crate. crystals: price in crystals, or null if it can't be bought.
  // rebirthOnly: true if the crate only comes from rebirthing.
  const CRATES = [
    { name: 'Basic Crate',       crystals: 30,   odds: { Shop: 48.7, Premium: 24.6, Collectible: 24.6, Secret: 1.5, Limited: 0.5 } },
    { name: 'Unreal Crate',      crystals: 60,   odds: { Shop: 40.7, Premium: 27.6, Collectible: 27.6, Secret: 3, Limited: 1.1 } },
    { name: 'Magnificent Crate', crystals: null, rebirthOnly: true, odds: { Premium: 46.4, Collectible: 46.4, Secret: 5.9, Limited: 1.3 } },
  ];
  const CRATE_TIERS = ['Shop', 'Premium', 'Collectible', 'Secret', 'Limited'];

  function renderCratesPage(body) {
    const crystal = currencyIcon('crystals');
    const costCell = (c) => c.crystals == null
      ? `<span class="muted">${c.rebirthOnly ? 'Rebirth only' : 'Can&#39;t be bought'}</span>`
      : `<span class="crate-cost">${crystal}${c.crystals} Crystals</span>`;
    const oddsCell = (pct, tier) => pct == null
      ? '<span class="muted">Can&#39;t drop</span>'
      : `<div class="crate-odds" style="${tierStyle(tier)}"><span class="crate-bar" style="width:${Math.max(pct, 1.5)}%"></span><strong>${pct}%</strong></div>`;
    body.innerHTML = `
      <p>Crates give a random item. Each crate has its own chance of landing on each item tier.</p>
      <h3 class="wiki-section-heading">How to get crates</h3>
      <ul class="crate-list">
        <li><strong>Buy them with crystals:</strong> Basic Crates cost 30 crystals and Unreal Crates cost 60 crystals.</li>
        <li><strong>Rebirthing</strong> also gives crates. Basic Crates are the most common, Unreal Crates are next, and Magnificent Crates are the rarest (a 5% chance each rebirth). Magnificent Crates <strong>only</strong> come from rebirthing.</li>
        <li><strong>Crate storms</strong> can be bought with Robux. Buying the 8000 Crystal Pack also causes a Global Crate Storm. See the <a href="#/p2w">P2W page</a>.</li>
      </ul>
      <h3 class="wiki-section-heading">Crate odds</h3>
      <p class="muted">The chance of each crate giving an item of each tier. The items each crate can drop are not documented yet.</p>
      <div class="item-table-wrap">
        <table class="item-table crate-table">
          <thead><tr><th></th>${CRATES.map((c) => `<th>${escapeHtml(c.name)}</th>`).join('')}</tr></thead>
          <tbody>
            <tr><td><strong>Cost</strong></td>${CRATES.map((c) => `<td>${costCell(c)}</td>`).join('')}</tr>
            ${CRATE_TIERS.map((t) => `<tr><td>${tierChip(t)}</td>${CRATES.map((c) => `<td>${oddsCell(c.odds[t], t)}</td>`).join('')}</tr>`).join('')}
          </tbody>
        </table>
      </div>`;
  }

  // ---- Crystals page (data/crystals.js) ----
  // "25K", "1.5 M", "81,400" or "200c" -> a number, using the game's suffixes. null if it can't be read.
  // Capitals can be wrong as long as only one suffix fits.
  function parseShortNumber(text) {
    const m = String(text).replace(/[\s,$]/g, '').match(/^(\d+\.?\d*|\.\d+)([a-z]*)$/i);
    if (!m) return null;
    const find = (s) => {
      const exact = SUFFIXES.indexOf(s);
      if (exact >= 0) return exact;
      const loose = SUFFIXES.filter((x) => x.toLowerCase() === s.toLowerCase());
      return loose.length === 1 ? SUFFIXES.indexOf(loose[0]) : -1;
    };
    let i = find(m[2]);
    if (i < 0 && /c$/i.test(m[2])) i = find(m[2].slice(0, -1));   // the crystal "c", as in 200c
    return i < 0 ? null : Number(m[1]) * Math.pow(1000, i);
  }
  const crystalMulti = (mvp, double) => 1 + (double ? 1 : 0) + (mvp ? 0.5 : 0);

  function renderCrystalsPage(body) {
    const data = window.CRYSTALS;
    const icon = currencyIcon('crystals');
    const passes = [['No gamepasses', false, false], ['MVP', true, false], ['2x Crystals', false, true], ['MVP + 2x Crystals', true, true]];
    const cell = (inner) => `<td><span class="crate-cost">${icon}${inner}</span></td>`;
    const whole = (n) => n.toLocaleString('en-US');
    const tiers = data.indexTiers;
    const topTier = tiers[tiers.length - 1];
    body.innerHTML = `
      <p>Crystals are used to buy Premium items and crates, to craft items, and to reroll your rebirth items.</p>
      <h3 class="wiki-section-heading">How to get crystals</h3>
      <ul class="crate-list">
        <li><strong>Rebirthing:</strong> every rebirth gives <strong>${tiers[0].base} to ${topTier.base} crystals</strong> before gamepasses, depending on your <a href="#/index">Index tier</a>.</li>
        <li><strong>Crates:</strong> some crates give crystals. See the table below.</li>
        <li><strong>Robux:</strong> crystal packs are listed on the <a href="#/p2w">P2W page</a>.</li>
      </ul>
      <h3 class="wiki-section-heading">Gamepass boosts</h3>
      <p>The gamepasses <strong>add together</strong>. You start at 1x, <strong>2x Crystals</strong> adds 1 and <strong>MVP</strong> adds 0.5, so having both gives <strong>2.5x</strong>.</p>
      <div class="item-table-wrap">
        <table class="item-table crate-table">
          <thead><tr><th></th>${passes.map(([n]) => `<th>${n}</th>`).join('')}</tr></thead>
          <tbody>
            <tr><td><strong>Boost</strong></td>${passes.map(([, m, d]) => `<td><strong>${crystalMulti(m, d)}x</strong></td>`).join('')}</tr>
            ${tiers.map((t) => `<tr><td><strong>Each rebirth</strong> (${escapeHtml(t.name)})</td>${passes.map(([, m, d]) => cell(whole(t.base * crystalMulti(m, d)))).join('')}</tr>`).join('')}
            ${data.crates.map((c) => `<tr><td><strong>${escapeHtml(c.name)}</strong></td>${passes.map(([, m, d]) => cell(c.range.map((n) => Math.ceil(n * crystalMulti(m, d))).join(' to '))).join('')}</tr>`).join('')}
          </tbody>
        </table>
      </div>
      <p class="muted">Crate amounts were counted in the game with both gamepasses. The other columns are worked out from those, so they could be off by a crystal.</p>
      <h3 class="wiki-section-heading">How many rebirths do you need?</h3>
      <div class="rb-calc">
        <label class="rb-label" for="cr-need">Crystals you need</label>
        <input id="cr-need" class="rb-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" />
        <span class="muted">Type a number or use the game's <a class="term-page-link" href="#/abbreviations">abbreviations</a>, like 25K or 1.5M.</span>
      </div>
      <div class="rb-calc">
        <label class="rb-label" for="cr-tier">Index tier</label>
        <select id="cr-tier" class="rb-input cr-select">
          ${tiers.map((t, i) => `<option value="${i}">${escapeHtml(t.name)} (${whole(t.base)} per rebirth)</option>`).join('')}
          <option value="own">Type my own base</option>
        </select>
        <input id="cr-base" class="rb-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Your base crystals per rebirth" hidden />
      </div>
      <div class="rb-calc">
        <span class="rb-label">Gamepasses you own</span>
        <label class="cr-check"><input id="cr-mvp" type="checkbox" /> MVP</label>
        <label class="cr-check"><input id="cr-double" type="checkbox" /> 2x Crystals</label>
        <div class="rb-result" aria-live="polite"></div>
      </div>`;
    const el = (id) => body.querySelector(`#cr-${id}`);
    const need = el('need'), tier = el('tier'), base = el('base'), mvp = el('mvp'), double = el('double');
    const result = body.querySelector('.rb-result');
    const saved = loadSaved('crystals', {}) || {};
    need.value = saved.need ?? '25K';
    base.value = saved.base ?? String(data.rebirthBase);
    // The tier is remembered by name, so adding tiers later doesn't change what a visitor picked.
    const savedTier = tiers.findIndex((t) => t.name === saved.tier);
    tier.value = saved.tier === 'own' ? 'own' : String(Math.max(savedTier, 0));
    mvp.checked = !!saved.mvp;
    double.checked = !!saved.double;
    const count = (n) => (n < 1e9 ? whole(n) : shortNumber(n));
    function update() {
      const own = tier.value === 'own';
      base.hidden = !own;
      const wanted = parseShortNumber(need.value);
      const perBase = own ? parseShortNumber(base.value) : tiers[tier.value].base;
      if (!wanted) { result.innerHTML = '<span class="muted">Enter how many crystals you need, like 500, 25K or 1.5M.</span>'; return; }
      if (!perBase) { result.innerHTML = '<span class="muted">Enter your base crystals per rebirth, like 100.</span>'; return; }
      const crystals = Math.ceil(Number(wanted.toPrecision(12)));
      const multi = crystalMulti(mvp.checked, double.checked);
      const each = perBase * multi;
      const rebirths = Math.ceil(Number((crystals / each).toPrecision(12)));
      result.innerHTML = `You need <span class="rb-price">${count(rebirths)} rebirth${rebirths === 1 ? '' : 's'}</span> to get ${count(crystals)} crystals.
        <br><span class="muted">${count(perBase)} base x ${multi} = ${count(each)} crystals per rebirth. This doesn't count crystals from crates.</span>`;
    }
    const changed = () => {
      saveValue('crystals', { need: need.value, base: base.value, tier: tier.value === 'own' ? 'own' : tiers[tier.value].name, mvp: mvp.checked, double: double.checked });
      update();
    };
    [need, base].forEach((i) => i.addEventListener('input', changed));
    [tier, mvp, double].forEach((i) => i.addEventListener('change', changed));
    update();
  }

  // ---- Key terms (data/search-terms.js) ----
  const termSlug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const TERMS = (window.SEARCH_TERMS || []).filter((t) => t && t.term).map((t) => ({
    ...t, slug: termSlug(t.term), words: [t.term, ...(t.aliases || [])],
  }));
  const termBySlug = new Map(TERMS.map((t) => [t.slug, t]));
  // The text of an item that search looks through (not its name or creator).
  const itemText = (it) => [it.description, it.obtain,
    ...Object.entries(it.extraInfo || {}).filter(([k]) => k !== 'Created by').map(([, v]) => v),
    ...(it.tables || []).flatMap((t) => (t.table ? t.table.rows.flat() : []))]
    .filter(Boolean).join(' ').toLowerCase();
  const wordRegex = (w) => new RegExp(`(^|[^a-z0-9])${w.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[^a-z0-9])`);
  // Effects (type 'Effect') that an item's text mentions, in the order of data/search-terms.js.
  // Items with allEffects (e.g. Enchanted Glade, which gives a random effect) get every effect.
  const itemEffects = (it) => TERMS.filter((t) => t.type === 'Effect' &&
    (it.allEffects || (it.effects || []).includes(t.term) || t.words.some((w) => wordRegex(w).test(itemText(it)))));
  function termItems(t) {
    const res = t.words.map(wordRegex);
    return ITEMS.filter((it) => (t.flag && it[t.flag]) || (t.type === 'Effect' && it.allEffects) ||
      (it.effects || []).includes(t.term) ||
      res.some((re) => re.test(itemText(it))));
  }

  function renderTermPage(body, slug) {
    const t = termBySlug.get(slug);
    if (!t) {
      $('#wiki-page-title').textContent = 'Not found';
      document.title = 'Not found | Drillbit & Co. Wiki';
      body.innerHTML = '<p>This term is not in the wiki yet.</p>';
      return;
    }
    $('#wiki-page-title').textContent = t.term;
    document.title = `${t.term} | Drillbit & Co. Wiki`;
    const page = t.page && pageByKey.get(t.page);
    body.innerHTML = `
      <div class="item-chips"><span class="item-chip">${escapeHtml(t.type || 'Term')}</span></div>
      ${t.description ? `<p class="item-desc">${escapeHtml(t.description)}</p>` : ''}
      ${page ? `<p>See the <a class="term-page-link" href="#/${page.key}">${escapeHtml(page.title)} page</a>.</p>` : ''}
      <h3 class="wiki-section-heading">Related items</h3>
      <div class="term-items"><p class="muted">Loading items...</p></div>`;
    const wrap = body.querySelector('.term-items');
    loadItems().then(() => {
      const list = termItems(t);
      wrap.innerHTML = list.length
        ? `<div class="idx-grid">${list.map(itemCard).join('')}</div>`
        : '<p class="muted">No items mention this yet.</p>';
      wireCardGrid(wrap, `term/${t.slug}`);
    }).catch(() => {
      wrap.innerHTML = '<p class="muted">The item list could not be loaded. If you opened index.html straight from your computer, open the wiki website instead.</p>';
    });
  }

  // ---- Effects page (data/effects.js) ----
  function renderEffectsPage(body) {
    const data = window.EFFECTS_PAGE || { effects: [], any: [] };
    body.innerHTML = '<p class="muted">Loading items...</p>';
    loadItems().then(() => {
      const row = ([name, note]) => {
        const it = ITEMS.find((i) => i.name === name);
        if (!it) return '';
        return `<li><a class="p2w-give" href="#/item/${it.slug}" data-slug="${it.slug}">
            <img src="${escapeHtml(it.icon)}" alt="" loading="lazy" width="40" height="40" style="${tierStyle(it.rarity)}" /></a>
          <div><a class="fx-name" href="#/item/${it.slug}" data-slug="${it.slug}">${escapeHtml(name)}</a> <span class="fx-type">${escapeHtml(it.type)}</span>
            <span class="fx-note">${escapeHtml(note)}</span></div></li>`;
      };
      const list = (title, cls, rows) => `<div class="fx-col ${cls}"><h4>${title}</h4>${rows && rows.length
        ? `<ul>${rows.map(row).join('')}</ul>` : '<p class="muted">None yet.</p>'}</div>`;
      body.innerHTML = `
        <p>Effects are put on ore by some items, and other items work better (or worse) when the ore has them. Click an item to open its page.</p>
        <div class="fx-jump">${data.effects.map((e) => `<button type="button" data-fx="${termSlug(e.effect)}">${escapeHtml(e.effect)}</button>`).join('')}<button type="button" data-fx="any">Any effect</button></div>
        ${data.effects.map((e) => {
          const t = termBySlug.get(termSlug(e.effect));
          return `<section class="fx-block" id="fx-${termSlug(e.effect)}">
            <h3 class="wiki-section-heading">${escapeHtml(e.effect)}</h3>
            ${t && t.description ? `<p>${escapeHtml(t.description)}</p>` : ''}
            <div class="fx-cols">
              ${list(`Gives ${escapeHtml(e.effect)}`, 'is-gives', e.gives)}
              ${list(`Wants ${escapeHtml(e.effect)}`, 'is-wants', e.wants)}
              ${e.avoid ? list(`Don't use with ${escapeHtml(e.effect)}`, 'is-avoid', e.avoid) : ''}
              ${e.removes ? list(`Removes ${escapeHtml(e.effect)}`, 'is-removes', e.removes) : ''}
              ${e.immune ? list(`Immune to ${escapeHtml(e.effect)}`, 'is-immune', e.immune) : ''}
            </div>
          </section>`;
        }).join('')}
        <section class="fx-block" id="fx-any">
          <h3 class="wiki-section-heading">Any effect</h3>
          <p>These items don't look for one effect: they react to all of them.</p>
          <div class="fx-cols">${list('Works with every effect', 'is-any', data.any)}</div>
        </section>`;
      body.querySelector('.fx-jump').addEventListener('click', (ev) => {
        const b = ev.target.closest('[data-fx]');
        if (b) body.querySelector(`#fx-${b.dataset.fx}`).scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      body.querySelectorAll('.fx-cols').forEach((c) => wireCardGrid(c, 'effects'));
    }).catch(() => {
      body.innerHTML = '<p class="muted">The item list could not be loaded. If you opened index.html straight from your computer, open the wiki website instead.</p>';
    });
  }

  // ---- Crafting page ----
  // Recipes come from each Craftable item's "recipe" in data/items.json.
  // crystals: null = the cost isn't known yet.
  const craftCost = (r) => r.crystals == null ? '<span class="muted">Not known yet</span>' : `<span class="craft-cost">${currencyIcon('crystals')}${r.crystals.toLocaleString('en-US')}</span>`;
  const craftNeeds = (r) => `<div class="p2w-gives">${r.needs.map((n) => {
    const it = ITEMS.find((i) => i.name === n.item);
    const label = `<span><strong>${n.count}x</strong> ${escapeHtml(n.item)}</span>`;
    return it
      ? `<a class="p2w-give" href="#/item/${it.slug}" data-slug="${it.slug}"><img src="${escapeHtml(it.icon)}" alt="" width="36" height="36" style="${tierStyle(it.rarity)}" />${label}</a>`
      : `<span class="p2w-give">${label}</span>`;
  }).join('')}</div>`;

  // Crystals to craft an item from scratch: its own cost plus the cost of crafting every
  // Craftable item it needs (and whatever those need).
  const craftTotal = (r) => r.crystals + r.needs.reduce((sum, n) => {
    const it = ITEMS.find((i) => i.name === n.item);
    return sum + (it && it.recipe ? n.count * craftTotal(it.recipe) : 0);
  }, 0);
  // Extra line on the item's page when the from-scratch total is more than the crafting cost.
  const craftScratch = (r) => {
    if (r.crystals == null) return '';
    const total = craftTotal(r);
    return total === r.crystals ? '' : `<p>Cost from scratch: ${craftCost({ crystals: total })} <span class="muted">(also crafting every crafted item it needs)</span></p>`;
  };
  // Crystal cost cell. Recipes that need other Craftable items get a cell split diagonally:
  // this craft's cost in the top left, the from-scratch total in the bottom right.
  const craftCostCell = (r) => {
    if (r.crystals == null) return `<td>${craftCost(r)}</td>`;
    const total = craftTotal(r);
    return total === r.crystals ? `<td>${craftCost(r)}</td>` : `<td class="craft-split"><div>
      <span class="craft-half"><small>This craft</small>${craftCost(r)}</span>
      <span class="craft-half is-total"><small>From scratch</small>${craftCost({ crystals: total })}</span>
    </div></td>`;
  };

  function renderCraftingPage(body) {
    body.innerHTML = `
      <p>Craft stronger items at the <strong>Crafting</strong> station on your plot. Each recipe needs other items and costs crystals.</p>
      <div class="item-table-wrap"><p class="muted">Loading recipes...</p></div>`;
    const wrap = body.querySelector('.item-table-wrap');
    loadItems().then(() => {
      const list = ITEMS.filter((it) => it.recipe).sort((a, b) => (a.recipe.crystals ?? Infinity) - (b.recipe.crystals ?? Infinity) || 0);
      wrap.innerHTML = `
        <p class="muted">${list.length} recipes, cheapest first. ${quickLook('an item')}</p>
        <p class="muted">If a recipe needs other crafted items, its cost box is split. <strong>This craft</strong> is the cost once you have those items. <strong>From scratch</strong> also adds the crystals to craft all of them.</p>
        <table class="item-table stack-table">
          <thead><tr><th>Item</th><th>Items needed</th><th>Crystal cost</th></tr></thead>
          <tbody>${list.map((it) => `
            <tr>
              <td><a class="item-link" href="#/item/${it.slug}" data-slug="${it.slug}">
                <img src="${escapeHtml(it.icon)}" alt="" loading="lazy" width="40" height="40" style="${tierStyle(it.rarity)}" />
                <span>${escapeHtml(it.name)}</span></a></td>
              <td>${craftNeeds(it.recipe)}</td>
              ${craftCostCell(it.recipe)}
            </tr>`).join('')}
          </tbody>
        </table>`;
      wireCardGrid(wrap, currentKey());
    }).catch(() => {
      wrap.innerHTML = '<p class="muted">The recipes could not be loaded. If you opened index.html straight from your computer, open the wiki website instead.</p>';
    });
  }

  // ---- Tick-box filter lists (Index and MPA pages) ----
  // Each list is [key, text when everything is ticked, [value, label] choices]. Ticked = shown.
  // The page's state keeps a list of the choices that are NOT ticked under that key, so everything shows by default.
  // P2W items: every item a purchase in data/p2w.js gives.
  const P2W_ITEMS = new Set((window.P2W_PRODUCTS || []).flatMap((p) => p.gives.map((g) => (typeof g === 'string' ? g : g.item))).filter(Boolean));
  const TIER_FILTER = ['offTier', 'All tiers', TIERS.map((t) => [t, t])];
  const GET_FILTER = ['offGet', 'Any way to get', [['seasonal', 'Seasonal'], ['p2w', 'P2W'], ['buy', 'Bought with cash or crystals'], ['other', 'Everything else (rebirth, crafting...)'], ['gone', 'No longer obtainable']]];
  // Every item is in exactly one of the GET_FILTER groups. Anything you can't get any more is in 'gone',
  // even if it was P2W. Seasonal items stay in 'seasonal' when they're out of season: they may come back.
  const itemGroup = (it) => it.seasonal ? 'seasonal' : it.legacy || it.unobtainable ? 'gone' : P2W_ITEMS.has(it.name) ? 'p2w' : it.buyable ? 'buy' : 'other';
  const filterMatches = (state, it) => !state.offTier.includes(it.rarity) && !state.offGet.includes(itemGroup(it));

  const filterBox = (value, label, cls = '') => `<label class="cr-check${cls}"><input type="checkbox" value="${value}" /> ${label}</label>`;
  const filterMenus = (lists) => lists.map(([key, , options]) => `
        <details class="filter-list" data-list="${key}">
          <summary></summary>
          <div class="filter-menu">${filterBox('all', 'Show all', ' filter-all')}${options.map(([v, label]) => filterBox(v, label)).join('')}</div>
        </details>`).join('');

  // Makes the lists inside root work. Returns a function that redraws the ticks (after a Reset).
  function wireFilterMenus(root, lists, state, onChange) {
    const fill = () => lists.forEach(([key, none, options]) => {
      const box = root.querySelector(`[data-list="${key}"]`);
      const off = state[key];
      const on = options.filter(([v]) => !off.includes(v)).map(([, label]) => label);
      box.querySelector('summary').textContent = on.length === options.length ? none : !on.length ? 'None ticked' : on.length < 3 ? on.join(' + ') : `${on.length} of ${options.length}`;
      box.classList.toggle('is-on', off.length > 0);
      box.querySelectorAll('input').forEach((i) => { i.checked = i.value === 'all' ? !off.length : !off.includes(i.value); });
    });
    lists.forEach(([key, , options]) => root.querySelector(`[data-list="${key}"]`).addEventListener('change', (e) => {
      const v = e.target.value;
      const rest = state[key].filter((x) => x !== v);
      // Show all: ticks everything, or (when everything is ticked) unticks everything.
      if (v === 'all') state[key] = e.target.checked ? [] : options.map(([x]) => x);
      else state[key] = e.target.checked ? rest : [...rest, v];
      fill();
      onChange();
    }));
    fill();
    return fill;
  }
  // Close an open list when you click anywhere else or press Escape.
  const closeFilterMenus = (except) => document.querySelectorAll('.filter-list[open]').forEach((d) => { if (d !== except) d.open = false; });
  document.addEventListener('click', (e) => closeFilterMenus(e.target.closest('.filter-list')));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeFilterMenus(); });

  // ---- MPA page ----
  // Formulas from the owner. Sizes are in tiles ("6x5" = 6 wide, 5 long) and conveyor
  // speed is in studs per second; one tile is 3 studs.
  //   MPU = multi ^ (1 / length)   MPA = multi ^ (1 / area)   MPS = multi ^ (1 / seconds)
  const STUDS_PER_TILE = 3;
  function mpaRows() {
    return ITEMS.filter((it) => it.type === 'Upgrader' && it.size).flatMap((it) => {
      const [width, length] = it.size.split('x').map(Number);
      const tiles = (size) => size.split('x').reduce((a, b) => a * b, 1);
      const cases = it.multiCases || (it.multi ? [{ multi: it.multi }] : []);
      // "use: 2" means the ore's 2nd time through one. That gets two rows: 2 of them placed in a
      // row (total multi, length, area and time), and 1 of them looped (total multi and time,
      // but the space of one).
      return cases.flatMap((c) => c.use > 1 ? [c, { ...c, looped: true }] : [c]).map((c) => {
        const passes = c.use || 1;
        const placed = c.looped ? 1 : passes;
        const steps = c.use ? cases.filter((o) => o.use && o.use <= c.use).map((o) => o.multi) : [c.multi];
        const multi = steps.reduce((a, b) => a * b, 1);
        const totalLength = length * placed;
        const area = width * length * placed + (c.needsSize ? c.needsSize.split('+').reduce((sum, s) => sum + tiles(s), 0) : 0);
        const seconds = it.conveyorSpeed && !c.outside ? (length * passes * STUDS_PER_TILE) / it.conveyorSpeed : null;
        return {
          it, when: c.looped ? `1 placed, looped (ore goes through ${passes} times)` : c.use ? `${placed} placed` : c.when || '', needsSize: c.needsSize, name: it.name, multi, steps, placed, lucky: c.lucky, after: c.after || it.destroysAfter,
          length: totalLength, area, speed: (!c.outside && it.conveyorSpeed) || null, seconds,
          mpu: c.outside ? null : multi ** (1 / totalLength),
          mpa: multi ** (1 / area),
          mps: seconds ? multi ** (1 / seconds) : null,
        };
      });
    });
  }

  // Furnaces: ore doesn't travel through them, so they only get an MPA.
  function furnaceMpaRows() {
    return ITEMS.filter((it) => it.type === 'Furnace' && it.size).flatMap((it) => {
      const area = it.size.split('x').reduce((a, b) => a * b, 1);
      const cases = it.multiCases || (it.multi ? [{ multi: it.multi }] : []);
      return cases.map((c) => ({ it, name: it.name, when: c.when || '', multi: c.multi, steps: [c.multi], placed: 1, area, mpa: c.multi ** (1 / area) }));
    });
  }

  // Droppers: base cash per second, before any upgrader or furnace.
  //   Cash / Sec = ore value x ore per drop / seconds between drops
  function dropperRows() {
    return ITEMS.filter((it) => it.type === 'Dropper' && it.size && it.oreValue && it.dropSpeed).map((it) => {
      const area = it.size.split('x').reduce((a, b) => a * b, 1);
      // "2ore/3sec" = 2 ore in every drop. Droppers without a Drop Rate line drop 1.
      const perDrop = Number(((it.extraInfo || {})['Drop Rate'] || '').match(/^\s*(\d+)\s*ore/i)?.[1] || 1);
      const cps = (it.oreValue * perDrop) / it.dropSpeed;
      return { it, name: it.name, when: '', oreValue: it.oreValue, perDrop, rate: perDrop / it.dropSpeed, area, cps, cpsTile: cps / area };
    });
  }

  // The three tables on the MPA page. Each one keeps its own sorting.
  const MPA_TABLES = {
    upgraders: {
      type: 'Upgrader', noun: 'upgrader', rows: mpaRows, sort: { key: 'mpa', dir: -1 },
      cols: [
        ['name', 'Upgrader'], ['multi', 'Multi'], ['length', 'Size (W x L)'], ['speed', 'Conveyor Speed'], ['seconds', 'Seconds'],
        ['mpu', 'MPU'], ['mpa', 'MPA'], ['mps', 'MPS'],
      ],
    },
    furnaces: {
      type: 'Furnace', noun: 'furnace', rows: furnaceMpaRows, sort: { key: 'mpa', dir: -1 },
      cols: [['name', 'Furnace'], ['multi', 'Multi'], ['size', 'Size (W x L)'], ['area', 'Area (tiles)'], ['mpa', 'MPA']],
    },
    droppers: {
      type: 'Dropper', noun: 'dropper', rows: dropperRows, sort: { key: 'cps', dir: -1 }, missing: 'their stats are not known yet',
      cols: [
        ['name', 'Dropper'], ['oreValue', 'Ore Value'], ['rate', 'Drop Rate'], ['size', 'Size (W x L)'], ['area', 'Area (tiles)'],
        ['cps', 'Cash / Sec'], ['cpsTile', 'Cash / Sec per Tile'],
      ],
    },
  };
  // Filters above the tables. They work on all three at once and are remembered.
  // offType, offTier and offGet list the choices that are NOT ticked, so everything shows by default.
  const MPA_DEFAULTS = { q: '', offType: [], offTier: [], offGet: [], tiles: '', best: false };
  // The tick-box lists: key, text when everything is ticked, [value, label] choices. Ticked = shown.
  const MPA_MULTI = [
    ['offType', 'All types', [['upgraders', 'Upgraders'], ['furnaces', 'Furnaces'], ['droppers', 'Droppers']]],
    TIER_FILTER,
    GET_FILTER,
  ];
  const mpaState = Object.assign({}, MPA_DEFAULTS, loadSaved('mpa-filters', {}));
  const mpaItemMatches = (it) => filterMatches(mpaState, it);
  function mpaFilterRows(rows) {
    const q = mpaState.q.trim().toLowerCase();
    const maxTiles = parseInt(mpaState.tiles, 10);
    const list = rows.filter((r) => mpaItemMatches(r.it) &&
      (!(maxTiles > 0) || r.area <= maxTiles) &&
      (!q || `${r.name} ${r.when}`.toLowerCase().includes(q)));
    if (!mpaState.best) return list;
    const best = new Map();
    // "lucky" rows leave out the ore an item destroys, so they never count as its best row.
    for (const r of list) if (!r.lucky && (!best.has(r.it) || r.mpa > best.get(r.it).mpa)) best.set(r.it, r);
    return [...best.values()];
  }

  // Draws one table and returns the function that redraws it (after a filter change).
  function renderMpaTable(wrap, table) {
    const { noun } = table;
    const rows = table.rows();
    const included = new Set(rows.map((r) => r.it));
    const allLeft = ITEMS.filter((it) => it.type === table.type && !included.has(it));
    const num = (n) => String(Math.round(n * 100) / 100);
    const cash = (r, key) => `<td class="mpa-score${table.sort.key === key ? ' is-sorted' : ''}">${money(r[key])}</td>`;
    const cell = {
      name: (r) => `<td><a class="item-link" href="#/item/${r.it.slug}" data-slug="${r.it.slug}">
                  <img src="${escapeHtml(r.it.icon)}" alt="" loading="lazy" width="40" height="40" style="${tierStyle(r.it.rarity)}" />
                  <span>${escapeHtml(r.name)}</span></a>${r.when ? `<div class="mpa-when">${escapeHtml(r.when)}</div>` : ''}${r.after ? `<div class="mpa-when is-danger">Destroys the ore ${r.after} second${r.after === 1 ? '' : 's'} later</div>` : ''}</td>`,
      multi: (r) => `<td>x${Number(r.multi.toFixed(3))}${r.steps.length > 1 ? `<div class="mpa-extra">${r.steps.join(' x ')}</div>` : ''}</td>`,
      length: (r) => `<td>${r.it.size.replace('x', ' x ')}${r.placed > 1 ? `<div class="mpa-extra">${r.placed} of them</div>` : ''}${r.needsSize ? `<div class="mpa-extra">+ ${r.needsSize.replace(/x/g, ' x ')}</div>` : ''}</td>`,
      size: (r) => `<td>${r.it.size.replace('x', ' x ')}</td>`,
      area: (r) => `<td>${r.area}</td>`,
      oreValue: (r) => `<td>${money(r.oreValue)}</td>`,
      rate: (r) => `<td>${r.perDrop} ore / ${r.it.dropSpeed} sec</td>`,
      cps: (r) => cash(r, 'cps'),
      cpsTile: (r) => cash(r, 'cpsTile'),
      speed: (r) => `<td>${r.speed === null ? DASH : r.speed}</td>`,
      seconds: (r) => `<td>${r.seconds === null ? DASH : num(r.seconds)}</td>`,
    };
    const score = (r, key) => `<td class="mpa-score${table.sort.key === key ? ' is-sorted' : ''}">${r[key] === null ? '<span class="muted">NULL</span>' : r[key].toFixed(3)}</td>`;
    function draw() {
      const { key, dir } = table.sort;
      // Phones only fit about 3 columns: put the one it's sorted by right after the name.
      const cols = window.matchMedia('(max-width: 640px)').matches && key !== 'name'
        ? [table.cols[0], ...table.cols.filter(([k]) => k === key), ...table.cols.slice(1).filter(([k]) => k !== key)]
        : table.cols;
      const by = key === 'size' ? 'area' : key;
      const shown = mpaFilterRows(rows);
      const q = mpaState.q.trim().toLowerCase();
      const left = allLeft.filter((it) => mpaItemMatches(it) && it.name.toLowerCase().includes(q));
      const items = new Set(shown.map((r) => r.it)).size;
      const sorted = [...shown].sort((a, b) => {
        if (by === 'name') return dir * a.name.localeCompare(b.name);
        if (a[by] === null || b[by] === null) return (a[by] === null) - (b[by] === null);   // NULL always last
        return dir * (a[by] - b[by]) || a.name.localeCompare(b.name);
      });
      wrap.innerHTML = `
          <p class="muted">Click a column heading to sort by it. Click ${/^[aeiou]/.test(noun) ? 'an' : 'a'} ${noun} to open its page. <strong>Showing ${items} of ${included.size} ${noun}s.</strong></p>
          ${shown.length ? `<div class="item-table-wrap"><table class="item-table mpa-table">
            <thead><tr>${cols.map(([k, label]) => `<th aria-sort="${k === key ? (dir < 0 ? 'descending' : 'ascending') : 'none'}"><button type="button" data-sort="${k}">${label}${k === key ? (dir < 0 ? ' &#9660;' : ' &#9650;') : ''}</button></th>`).join('')}</tr></thead>
            <tbody>${sorted.map((r) => `<tr>${cols.map(([k]) => (cell[k] ? cell[k](r) : score(r, k))).join('')}</tr>`).join('')}</tbody>
          </table></div>` : `<p>No ${noun}s match these filters.</p>`}
          ${left.length ? `<p class="muted mpa-left">Not listed, because ${table.missing || 'they have no set multiplier'}: ${left.map((it) => escapeHtml(it.name)).join(', ')}.</p>` : ''}`;
    }
    draw();
    wrap.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-sort]');
      if (!btn) return;
      const key = btn.dataset.sort;
      table.sort = { key, dir: table.sort.key === key ? -table.sort.dir : (key === 'name' ? 1 : -1) };
      draw();
      wrap.querySelector(`[data-sort="${key}"]`).focus();
    });
    wireCardGrid(wrap, currentKey());
    return draw;
  }

  function renderMpaPage(body) {
    body.innerHTML = `
      <p>For late-game base building, when you are trying to fit in as much as you can. These numbers show how much multiplier each upgrader or furnace gives for the space or time it takes up, and how much cash each dropper makes. <strong>Higher is better.</strong></p>
      <div class="item-table-wrap">
        <table class="item-table mpa-formulas stack-table">
          <thead><tr><th></th><th>What it is</th><th>Formula</th></tr></thead>
          <tbody>
            <tr><td><strong>MPU</strong></td><td>The compounding multi for one tile along the <strong>length</strong> of an upgrader.</td><td>Multi ^ (1 / Length)</td></tr>
            <tr><td><strong>MPA</strong></td><td>The compounding multi for one tile of the <strong>entire area</strong> of an upgrader or furnace.</td><td>Multi ^ (1 / Area)</td></tr>
            <tr><td><strong>MPS</strong></td><td>The compounding multi based on <strong>how long it takes</strong> an ore to get through the upgrader.</td><td>Multi ^ (1 / Seconds)</td></tr>
            <tr><td><strong>Cash / Sec</strong></td><td>The cash a dropper's ore is worth <strong>every second</strong>, before any upgraders or furnaces.</td><td>Ore Value x Ore per Drop / Drop Speed</td></tr>
            <tr><td><strong>Cash / Sec per Tile</strong></td><td>The same, for one tile of the <strong>entire area</strong> of the dropper.</td><td>(Cash / Sec) / Area</td></tr>
          </tbody>
        </table>
      </div>
      <div class="mpa-jump">
        <button type="button" data-jump="upgraders">Upgraders</button>
        <button type="button" data-jump="furnaces">Furnaces</button>
        <button type="button" data-jump="droppers">Droppers</button>
      </div>
      <div class="idx-toolbar mpa-filters">
        <input type="search" data-f="q" placeholder="Search, like Hacksaw or Fire..." aria-label="Search the tables" />
        ${filterMenus(MPA_MULTI)}
        <label class="mpa-tiles">Max tiles <input type="number" data-f="tiles" min="1" step="1" inputmode="numeric" placeholder="Any" /></label>
        <label class="cr-check idx-ingame"><input type="checkbox" data-f="best" /> Best row only</label>
        <button type="button" class="idx-reset">Reset</button>
      </div>
      <p class="muted"><strong>Max tiles</strong> is the most area an item can take up, like 30 for a 6 x 5. <strong>Best row only</strong> shows each item once, with its highest MPA (after counting ore it destroys by chance). In the lists, ticked means shown. To see just a few, untick <strong>Show all</strong> and tick the ones you want.</p>
      <p class="mpa-none" hidden>No types are ticked, so there is nothing to show.</p>
      <section data-part="upgraders">
      <h3 class="wiki-section-heading" data-section="upgraders">Upgraders</h3>
      <p class="muted">Seconds = Length x ${STUDS_PER_TILE} / Conveyor Speed (one tile is ${STUDS_PER_TILE} studs). Upgraders with no conveyor have a NULL MPS. Multi is for one pass through the upgrader. Upgraders with more than one multi get a row for each. If the multi changes with each use (Incremental Upgrader), the "placed" rows count that many in a row, with their total multi, length, area and time. The "looped" rows send the ore through the same one again, so they only use the space of one. The conveyors you need to loop the ore back are not counted. The Powered Upgraders need a dropper to power them, so one dropper's tiles are added to their area for MPA. Gift Factory counts its own dropper and a teleport sender the same way.</p>
      <p class="muted"><strong>Upgraders that destroy ore:</strong> if it happens by chance (Dragon's Breath, Lambda, Abominable, Alien Invasion), the "average" row counts every lost ore as 0, so that is the fair one to compare. If it happens on a timer, the multi is for ore that gets sold or has the effect washed off in time. Those rows show the timer in red.</p>
      <div class="mpa-list" data-table="upgraders"><p class="muted">Loading upgraders...</p></div>
      </section>
      <section data-part="furnaces">
      <h3 class="wiki-section-heading" data-section="furnaces">Furnaces</h3>
      <p class="muted">Furnaces only have an MPA, because ore doesn't travel through them. Furnaces with more than one multi get a row for each. An ore only goes into one furnace, so if you have the space, the biggest multi still earns the most. MPA helps when space is tight.</p>
      <div class="mpa-list" data-table="furnaces"><p class="muted">Loading furnaces...</p></div>
      </section>
      <section data-part="droppers">
      <h3 class="wiki-section-heading" data-section="droppers">Droppers</h3>
      <p class="muted">Cash / Sec counts the ore value, the drop speed and how many ore come out in each drop. Drop speed is the seconds between drops, so lower is faster. If you have plenty of space, go by Cash / Sec. If space is tight, go by Cash / Sec per Tile. Boosts from effects an ore starts with (like Golden) are not counted.</p>
      <div class="mpa-list" data-table="droppers"><p class="muted">Loading droppers...</p></div>
      </section>`;
    body.querySelector('.mpa-jump').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-jump]');
      if (btn) body.querySelector(`[data-section="${btn.dataset.jump}"]`).scrollIntoView();
    });
    const wraps = [...body.querySelectorAll('.mpa-list')];
    const controls = [...body.querySelectorAll('.mpa-filters [data-f]')];
    let redraws = [];
    const fillControls = () => controls.forEach((el) => {
      if (el.type === 'checkbox') el.checked = !!mpaState[el.dataset.f];
      else el.value = mpaState[el.dataset.f];
    });
    // Unticking a type hides its table and jump button.
    const showParts = () => {
      body.querySelectorAll('[data-part]').forEach((s) => { s.hidden = mpaState.offType.includes(s.dataset.part); });
      body.querySelectorAll('.mpa-jump [data-jump]').forEach((b) => { b.hidden = mpaState.offType.includes(b.dataset.jump); });
      body.querySelector('.mpa-jump').hidden = mpaState.offType.length > 1;
      body.querySelector('.mpa-none').hidden = mpaState.offType.length < 3;
    };
    const filtersChanged = () => {
      saveValue('mpa-filters', mpaState);
      showParts();
      redraws.forEach((draw) => draw());
    };
    controls.forEach((el) => el.addEventListener(el.matches('[type=search], [type=number]') ? 'input' : 'change', () => {
      mpaState[el.dataset.f] = el.type === 'checkbox' ? el.checked : el.value;
      filtersChanged();
    }));
    const fillMulti = wireFilterMenus(body.querySelector('.mpa-filters'), MPA_MULTI, mpaState, filtersChanged);
    body.querySelector('.mpa-filters .idx-reset').addEventListener('click', () => {
      Object.assign(mpaState, MPA_DEFAULTS);
      fillControls();
      fillMulti();
      filtersChanged();
    });
    fillControls();
    showParts();
    loadItems().then(() => {
      redraws = wraps.map((wrap) => renderMpaTable(wrap, MPA_TABLES[wrap.dataset.table]));
    }).catch(() => {
      wraps.forEach((wrap) => {
        wrap.innerHTML = '<p class="muted">The items could not be loaded. If you opened index.html straight from your computer, open the wiki website instead.</p>';
      });
    });
  }

  // ---- Winter Event page (data/presents.js; its address is still #/presents so old links work) ----
  // Spawn map: markers are in the picture's own pixels (1029 x 735).
  const SPAWN_MAP = `
    <figure class="spawn-map">
      <svg viewBox="0 0 1029 735" role="img" aria-label="Map of where the winter items spawn">
        <image href="icons/wiki/winter-spawn-map.webp" width="1029" height="735" />
        <g class="spawn-air"><polygon points="317,96 418,103 409,185 307,176" /><polygon points="583,321 687,329 687,441 580,431" /></g>
        <circle class="spawn-center" cx="463" cy="345" r="36" />
        ${[[1, 475, 215], [1, 372, 318], [1, 546, 335], [1, 446, 436],
          [2, 362, 140], [2, 634, 381], [3, 463, 345],
          [4, 458, 82], [4, 514, 82], [4, 551, 101], [4, 605, 79], [4, 223, 280], [4, 201, 468], [4, 252, 495], [4, 737, 521], [4, 418, 654], [4, 520, 649]]
          .map(([n, x, y]) => `<g class="spawn-pin spawn-${n}" transform="translate(${x} ${y})"><circle r="16" /><text y="7">${n}</text></g>`).join('')}
      </svg>
      <figcaption>
        <span><b class="spawn-key spawn-1">1</b> Emperor Dropper, Snow Traveler and Mammoth Dropper (on the ground)</span>
        <span><b class="spawn-key spawn-2">2</b> ROFLCOPTER (up in the air)</span>
        <span><b class="spawn-key spawn-3">3</b> Wrapped Present (center, by the live event board)</span>
        <span><b class="spawn-key spawn-4">4</b> Ice Fishing Lake (pink areas around the edge)</span>
      </figcaption>
    </figure>`;
  // Item hunt timing: the game tries to spawn each item every HUNT_TRY seconds, and an item
  // stays for HUNT_STAY seconds. Average wait = HUNT_TRY / chance. One is on the map right now if
  // any try in the last HUNT_STAY seconds worked: 1 - (1 - chance) ^ (HUNT_STAY / HUNT_TRY).
  const HUNT_TRY = 3, HUNT_STAY = 150;
  function huntTimes(it) {
    const chance = parseFloat(it.extraInfo['Spawn Chance']) / 100;
    if (!chance) return null;
    const s = HUNT_TRY / chance;
    const mins = Math.round(s / 60);
    const wait = s < 60 ? `${Number(s.toFixed(1))} seconds`
      : mins < 60 ? `${mins} minutes`
      : `${Math.floor(mins / 60)} hour${mins >= 120 ? 's' : ''}${mins % 60 ? ` ${mins % 60} minutes` : ''}`;
    return { wait, outNow: pct(1 - (1 - chance) ** (HUNT_STAY / HUNT_TRY)) };
  }

  function renderPresentsPage(body) {
    const nameCell = (p) => {
      const it = p.item && (ITEMS || []).find((i) => i.name === p.item);
      return it
        ? `<a class="present-name" href="#/item/${it.slug}" data-slug="${it.slug}"><img class="present-icon" style="${tierStyle(it.rarity)}" src="${escapeHtml(it.icon)}" alt="" width="64" height="64" /><span><strong>${escapeHtml(p.name)}</strong><br>${escapeHtml(it.name)}</span></a>`
        : `<div class="present-name">${p.image ? `<img class="present-icon" style="${tierStyle('Collectible')}" src="${escapeHtml(p.image)}" alt="" width="64" height="64" />` : '<span class="present-icon is-unknown" aria-hidden="true">?</span>'}<span><strong>${escapeHtml(p.name)}</strong>${p.item ? `<br>${escapeHtml(p.item)}` : ''}</span></div>`;
    };
    const opensCell = (p) => {
      const it = p.opens && (ITEMS || []).find((i) => i.name === p.opens);
      return it
        ? `<a class="present-name" href="#/item/${it.slug}" data-slug="${it.slug}"><img class="present-icon" style="${tierStyle(it.rarity)}" src="${escapeHtml(it.icon)}" alt="" width="64" height="64" /><span><strong>${escapeHtml(it.name)}</strong></span></a>`
        : p.opens ? escapeHtml(p.opens) : '<span class="muted">Not known yet</span>';
    };
    const quest = (p) => p.how
      ? `${escapeHtml(p.how)}${p.page ? ` See the <a class="term-page-link" href="#/${p.page}">${escapeHtml(pageByKey.get(p.page).title)} page</a>.` : ''}`
      : (p.quest ? `<strong>${escapeHtml(p.quest)}</strong>` : '<span class="muted">Quest not known yet</span>')
        + (p.skip ? `<br>Or skip it / buy it later for ${Number(p.skip)} Robux.` : '');
    body.innerHTML = `
      <h3 class="wiki-section-heading">Presents</h3>
      <p>For one week, the winter update has an <strong>advent calendar</strong>. Finish each day's quest to get that day's present.</p>
      <ul class="crate-list">
        <li>Each quest is available for <strong>48 hours</strong>, except Day 6 and Day 7, which stayed open until presents opened on January 1st.</li>
        <li>You can also <strong>pay Robux to skip a quest</strong>, or to <strong>buy its present later</strong> if you missed it.</li>
        <li>Since <strong>January 1st, 2027</strong>, each present opens into an item you can use.</li>
      </ul>
      <div class="item-table-wrap">
        <table class="item-table present-table stack-table">
          <thead><tr><th>Present</th><th>Opens into</th><th>How to get it</th><th>Available</th></tr></thead>
          <tbody></tbody>
        </table>
      </div>
      <p class="muted">Dates can be a day off depending on your time zone. The timer in the game is the one to trust.</p>
      <h3 class="wiki-section-heading">Winter Item Hunt</h3>
      <p>These 6 items spawn around the map during the winter event. The game tries to spawn them <strong>every 3 seconds</strong>, except the Wrapped Present. An item <strong>despawns after 2.5 minutes</strong> if nobody picks it up. There is a limit to how many of each you can have.</p>
      <div class="item-table-wrap hunt-items"><p class="muted">Loading items...</p></div>
      <h3 class="wiki-section-heading">Spawn Locations</h3>
      <p>The map from above. Match the number to the item in the list under it.</p>
      ${SPAWN_MAP}`;
    const hunt = body.querySelector('.hunt-items');
    const tbody = body.querySelector('.present-table tbody');
    const draw = () => {
      tbody.innerHTML = (window.PRESENTS || []).map((p) => `
        <tr>
          <td>${nameCell(p)}</td>
          <td>${opensCell(p)}</td>
          <td>${quest(p)}</td>
          <td>${p.from ? `${escapeHtml(p.from)} to ${escapeHtml(p.until)}` : DASH}</td>
        </tr>`).join('');
    };
    draw();
    loadItems().then(() => {
      draw();
      wireCardGrid(tbody, 'presents');
      const items = (window.ITEM_HUNT || []).map((n) => ITEMS.find((i) => i.name === n)).filter(Boolean);
      hunt.innerHTML = `
        <table class="item-table stack-table">
          <thead><tr><th>Item</th><th>Tier</th><th>Chance to spawn</th><th>Average wait</th><th>On the map right now</th><th>Where it spawns</th><th>Most you can have</th></tr></thead>
          <tbody>${items.map((it) => ({ it, t: huntTimes(it) })).map(({ it, t }) => `
            <tr>
              <td><a class="item-link" href="#/item/${it.slug}" data-slug="${it.slug}">
                <img src="${escapeHtml(it.icon)}" alt="" loading="lazy" width="40" height="40" style="${tierStyle(it.rarity)}" />
                <span>${escapeHtml(it.name)}</span></a></td>
              <td>${tierChip(it.rarity)}</td>
              <td>${it.extraInfo['Spawn Chance'] ? `<strong>${escapeHtml(it.extraInfo['Spawn Chance'])}</strong>` : escapeHtml(it.obtain)}</td>
              <td>${t ? `<strong>${t.wait}</strong>` : DASH}</td>
              <td>${t ? t.outNow : DASH}</td>
              <td>${cellText(it.extraInfo['Where It Spawns'])}</td>
              <td>${cellText(it.extraInfo['Most You Can Have'])}</td>
            </tr>`).join('')}
          </tbody>
        </table>
        <p class="muted"><strong>Average wait</strong> = how long it takes on average for one to spawn. It's luck, so it can be much shorter or longer. <strong>On the map right now</strong> = the chance that at least one is out at any moment, if nobody has picked it up.</p>`;
      wireCardGrid(hunt, 'presents');
    }).catch(() => {   // keep the plain present names if the items can't load
      hunt.innerHTML = '<p class="muted">The items could not be loaded. If you opened index.html straight from your computer, open the wiki website instead.</p>';
    });
  }

  // ---- P2W page ----
  function renderP2WPage(body) {
    body.innerHTML = `
      <p>Real-money purchases: game passes and packs bought with Robux.</p>
      <p><strong>Robux prices shown are the base price.</strong> Roblox uses regional pricing, so what you pay can be lower depending on where you live, and <strong>Roblox Premium members pay less on top of that</strong>. Don't be surprised if your price is different from the one listed here.</p>
      <p><strong>Unobtainable</strong> products are no longer sold. <strong>Legacy</strong> ones are from before the big revamp. They may come back during very limited-time events, at the dev's discretion.</p>
      <div class="item-table-wrap"><p class="muted">Loading...</p></div>`;
    const wrap = body.querySelector('.item-table-wrap');
    loadItems().then(() => {
      const byName = new Map(ITEMS.map((it) => [it.name, it]));
      const products = window.P2W_PRODUCTS || [];
      const productCell = (p) => {
        const it = p.gives.includes(p.name) && byName.get(p.name);   // bundles are named after their special item
        return it
          ? `<a class="p2w-name" href="#/item/${it.slug}" data-slug="${it.slug}">${escapeHtml(p.name)}</a>`
          : escapeHtml(p.name);
      };
      const costCell = (p) => p.robux == null
        ? '<span class="muted">Coming soon</span>'
        : typeof p.robux === 'string' ? `<span class="muted">${escapeHtml(p.robux)}</span>`
        : `<span class="p2w-robux"><img src="icons/wiki/robux-icon.png" alt="" width="34" height="34" /><span>R$${Number(p.robux).toLocaleString('en-US')}</span></span>`;
      const statusCell = (p) => p.obtainable
        ? '<span class="p2w-status is-yes">Obtainable</span>'
        : '<span class="p2w-status is-no">Unobtainable</span>';
      const givesCell = (p) => `<div class="p2w-gives">${p.gives.map((g) => {
        if (typeof g === 'string' || g.item) {
          const name = typeof g === 'string' ? g : g.item;
          const count = g.count ? `<strong>${escapeHtml(g.count)}x</strong> ` : '';
          const it = byName.get(name);
          if (!it) return `<span class="p2w-give">${count}${escapeHtml(name)}</span>`;
          return `<a class="p2w-give" href="#/item/${it.slug}" data-slug="${it.slug}"><img src="${escapeHtml(it.icon)}" alt="" width="36" height="36" style="${tierStyle(it.rarity)}" /><span>${count}${escapeHtml(it.name)}</span></a>`;
        }
        return `<span class="p2w-give">${g.icon ? `<img class="p2w-give-icon" src="${escapeHtml(g.icon)}" alt="" width="36" height="36" />` : ''}<span>${g.amount ? `<strong>${escapeHtml(g.amount)}</strong> ` : ''}${escapeHtml(g.text)}</span></span>`;
      }).join('')}</div>`;
      const table = (list) => `
        <table class="item-table p2w-table stack-table">
          <thead><tr><th>Product</th><th>Cost</th><th>Obtainable?</th><th>Gives</th><th>Notes</th></tr></thead>
          <tbody>${list.map((p) => `
            <tr><td>${productCell(p)}</td><td>${costCell(p)}</td><td>${statusCell(p)}</td><td>${givesCell(p)}</td><td>${cellText(p.notes)}</td></tr>`).join('')}
          </tbody>
        </table>`;
      const items = products.filter((p) => !p.gamepass && !p.pack && !p.storm);
      const isLegacy = (p) => p.gives.some((g) => (byName.get(typeof g === 'string' ? g : g.item) || {}).legacy);
      const past = items.filter((p) => !p.obtainable && !isLegacy(p));   // sold after the revamp, but not any more
      wrap.innerHTML = `
        <h3 class="wiki-section-heading">Game Passes</h3>
        ${table(products.filter((p) => p.gamepass))}
        <h3 class="wiki-section-heading">Crystal Packs</h3>
        ${table(products.filter((p) => p.pack))}
        <h3 class="wiki-section-heading">Crate Storms</h3>
        ${table(products.filter((p) => p.storm))}
        <h3 class="wiki-section-heading">P2W Items</h3>
        ${table(items.filter((p) => p.obtainable))}
        ${past.length ? `<h3 class="wiki-section-heading">Past P2W Items</h3>${table(past)}` : ''}
        <h3 class="wiki-section-heading">Legacy P2W Items</h3>
        ${table(items.filter((p) => !p.obtainable && isLegacy(p)))}`;
      wireCardGrid(wrap, currentKey());
    }).catch(() => {
      wrap.innerHTML = '<p class="muted">The P2W list could not be loaded. If you opened index.html straight from your computer, open the wiki website instead.</p>';
    });
  }

  const PAGE_RENDERERS = {
    p2w: renderP2WPage,
    effects: renderEffectsPage,
    crafting: renderCraftingPage,
    mpa: renderMpaPage,
    crystals: renderCrystalsPage,
    presents: renderPresentsPage,
    crates: renderCratesPage,
    abbreviations: renderAbbreviationsPage,
    'plot-sizes': renderPlotSizesPage,
    'ore-sizes': renderOreSizesPage,
    rebirth: renderRebirthPage,
    'base-planner': (body) => window.BasePlanner.open(body, {
      loadItems, itemStats, itemPrice, money, escapeHtml, tiers: TIERS, tierColors: TIER_COLORS, plotLevels: PLOT_LEVELS,
    }),
    conveyor: (body) => renderItemTable(body, 'Conveyor',
      'Every conveyor in the game, with its size, tier, conveyor speed and price.',
      [['Size', sizeCell], ['Tier', tierCell], ['Speed', (it) => cellText(it.conveyorSpeed)], ['Price', priceCell], ['How to get', obtainCell], ['Notes', notesCell]]),
    decorations: (body) => renderItemTable(body, 'Decoration',
      'Every decoration in the game, with its size, tier, price and what it does.',
      [['Size', sizeCell], ['Tier', tierCell], ['Price', priceCell], ['How to get', obtainCell], ['Notes', notesCell]]),
  };

  // ---- Father Time page: swap the plain name lists for item cards ----
  function fillFatherTime(body) {
    const box = body.querySelector('#father-time-items');
    if (!box) return;
    loadItems().then(() => {
      const byName = new Map(ITEMS.map((it) => [it.name, it]));
      box.innerHTML = FATHER_TIME_ITEMS.map(([title, names]) => `
        <h4 class="ft-group-title">${escapeHtml(title)}</h4>
        <div class="idx-grid">
          ${names.map((n) => byName.has(n) ? itemCard(byName.get(n))
            : `<div class="idx-card idx-card-unknown"><span class="idx-card-name">${escapeHtml(n)}</span><span class="idx-card-note">Not in the game's item list</span></div>`).join('')}
        </div>`).join('');
      wireCardGrid(box, 'father-time');
    }).catch(() => {});   // keep the plain lists if the items can't load
  }

  // ---- Index page ----
  // ingame: true = only the items the game's own Index counts, laid out like it (off by default).
  const INDEX_DEFAULTS = { q: '', offType: [], offTier: [], offGet: [], sort: 'game', ingame: false };
  const INDEX_LISTS = [['offType', 'All types', ITEM_TYPES.map((t) => [t, `${t}s`])], TIER_FILTER, GET_FILTER];
  // The game's Index counts every Shop, Rebirth and Craftable dropper, upgrader and furnace, plus
  // these Secret and Premium items (from the owner, v2.1.7: 113 items in total).
  const INGAME_INDEX_TIERS = ['Shop', 'Rebirth', 'Craftable'];
  const INGAME_INDEX_EXTRA = new Set(['Tolenium Dropper', 'X-Bow', 'Brimstone Dropper', 'Castle Fortress', 'Blaze Bringer',
    'Gunium Dropper', 'Bling Dropper', 'Bling Upgrader', 'Ore Flamethrower', 'Oil Well', 'Paint Spill']);
  const inGameIndex = (it) => INGAME_INDEX_EXTRA.has(it.name) ||
    (INGAME_INDEX_TIERS.includes(it.rarity) && ['Dropper', 'Upgrader', 'Furnace'].includes(it.type));
  const indexState = Object.assign({}, INDEX_DEFAULTS, loadSaved('index-filters', {}));
  let indexScrollY = 0;   // where the Index was scrolled to before opening an item

  function renderIndexPage(body) {
    body.innerHTML = `
      <p>Every Dropper, Upgrader, Furnace, Conveyor and Decoration in the game, one card per item, in the order the game lists them.
         ${quickLook('a card')}</p>
      <details class="idx-tiers" open>
        <summary>Index tiers and rewards</summary>
        <p>The game has its own Index. Collect more of its items to reach a higher tier with better boosts.<span class="idx-total"></span></p>
        <div class="item-table-wrap">
          <table class="item-table">
            <thead><tr><th>Tier</th><th>Items needed</th><th>Walk speed</th><th>Box luck</th><th>Crystals per rebirth</th><th>Double rebirth item chance</th></tr></thead>
            <tbody>${window.CRYSTALS.indexTiers.map((t) => `
              <tr><td><strong>${escapeHtml(t.name)}</strong></td><td>${t.items}</td><td>${t.speed}</td><td>${t.luck}%</td>
                <td><span class="crate-cost">${currencyIcon('crystals')}${t.base}</span></td><td>${t.double}%</td></tr>`).join('')}
            </tbody>
          </table>
        </div>
        <p class="muted">What counts: every Shop, Rebirth and Craftable dropper, upgrader and furnace, plus 5 Secret and 6 Premium items. Turn on <strong>In-game Index</strong> below to see them all.</p>
      </details>
      <div class="idx-toolbar">
        <input type="search" class="idx-search" placeholder="Search items..." aria-label="Search items" value="${escapeHtml(indexState.q)}" />
        ${filterMenus(INDEX_LISTS)}
        <select class="idx-sort" aria-label="Sort">
          <option value="game"${indexState.sort === 'game' ? ' selected' : ''}>Game order</option>
          <option value="az"${indexState.sort === 'az' ? ' selected' : ''}>A-Z</option>
          <option value="za"${indexState.sort === 'za' ? ' selected' : ''}>Z-A</option>
        </select>
        <label class="cr-check idx-ingame"><input type="checkbox"${indexState.ingame ? ' checked' : ''} /> In-game Index</label>
        <button type="button" class="idx-reset">Reset</button>
        <span class="idx-count"></span>
      </div>
      <p class="muted">In the lists, ticked means shown. To see just a few, untick <strong>Show all</strong> and tick the ones you want.</p>
      <div class="idx-grid"><p class="muted">Loading items...</p></div>`;

    const grid = body.querySelector('.idx-grid');
    const count = body.querySelector('.idx-count');
    const ingame = body.querySelector('.idx-ingame input');
    const controls = {
      q: body.querySelector('.idx-search'), sort: body.querySelector('.idx-sort'),
    };

    function drawGrid() {
      const q = indexState.q.trim().toLowerCase();
      const all = indexState.ingame ? ITEMS.filter(inGameIndex) : ITEMS;
      let list = all.filter((it) =>
        !indexState.offType.includes(it.type) && filterMatches(indexState, it) &&
        (!q || `${it.name} ${it.type} ${it.rarity}`.toLowerCase().includes(q)));
      if (indexState.sort === 'az') list = [...list].sort((a, b) => a.name.localeCompare(b.name));
      if (indexState.sort === 'za') list = [...list].sort((a, b) => b.name.localeCompare(a.name));
      count.textContent = `${list.length} of ${all.length} items`;
      grid.classList.toggle('is-ingame', indexState.ingame);
      if (indexState.ingame && list.length) {
        // Like the game: a dark panel per tier, with picture-only tiles. Secret and Premium items
        // follow the order of INGAME_INDEX_EXTRA.
        const extra = [...INGAME_INDEX_EXTRA];
        if (indexState.sort === 'game') list.sort((a, b) => extra.indexOf(a.name) - extra.indexOf(b.name));
        grid.innerHTML = TIERS.map((t) => [t, list.filter((it) => it.rarity === t)]).filter(([, items]) => items.length).map(([t, items]) => `
          <section class="idx-panel" style="${tierStyle(t)}">
            <h3>${escapeHtml(t)}<span>${items.length} item${items.length === 1 ? '' : 's'}</span></h3>
            <div class="idx-tiles">${items.map((it) => `
              <a class="idx-tile" href="#/item/${it.slug}" data-slug="${it.slug}" aria-label="${escapeHtml(it.name)}"><img src="${escapeHtml(it.icon)}" alt="" loading="lazy" width="84" height="84" /></a>`).join('')}
            </div>
          </section>`).join('');
        return;
      }
      grid.innerHTML = list.length
        ? list.map(itemCard).join('')
        : '<p class="muted">No items match these filters.</p>';
    }

    for (const [key, el] of Object.entries(controls)) {
      el.addEventListener(key === 'q' ? 'input' : 'change', () => {
        indexState[key] = el.value;
        saveValue('index-filters', indexState);
        drawGrid();
      });
    }
    const fillLists = wireFilterMenus(body.querySelector('.idx-toolbar'), INDEX_LISTS, indexState, () => {
      saveValue('index-filters', indexState);
      drawGrid();
    });
    ingame.addEventListener('change', () => {
      indexState.ingame = ingame.checked;
      saveValue('index-filters', indexState);
      drawGrid();
    });
    body.querySelector('.idx-reset').addEventListener('click', () => {
      Object.assign(indexState, INDEX_DEFAULTS);
      saveValue('index-filters', indexState);
      controls.q.value = ''; controls.sort.value = 'game'; ingame.checked = false;
      fillLists();
      drawGrid();
    });
    wireCardGrid(grid, 'index', () => { indexScrollY = window.scrollY; });

    loadItems().then(() => {
      drawGrid();
      body.querySelector('.idx-total').innerHTML = ` There are <strong>${ITEMS.filter(inGameIndex).length} items</strong> in it right now.`;
      if (indexScrollY) { window.scrollTo(0, indexScrollY); indexScrollY = 0; }
    }).catch(() => {
      grid.innerHTML = '<p class="muted">The item list could not be loaded. If you opened index.html straight from your computer, open the wiki website instead.</p>';
    });
  }

  // Hover preview for Index cards.
  const popover = document.createElement('div');
  popover.className = 'idx-popover';
  popover.hidden = true;
  document.body.appendChild(popover);

  function showPopover(card) {
    const it = itemBySlug.get(card.dataset.slug);
    if (!it || !window.matchMedia('(hover: hover)').matches) return;
    const stats = itemStats(it).filter(([label]) => label !== 'Size').slice(0, 3);
    const price = itemPrice(it);
    if (price) stats.push(['Price', price]);
    popover.innerHTML = `
      <div class="idx-pop-head"><strong>${escapeHtml(it.name)}</strong>${tierChip(it.rarity)}</div>
      <div class="idx-pop-type">${escapeHtml(it.type)} &middot; ${it.seasonal ? 'Seasonal &middot; ' : ''}${it.legacy ? 'Legacy, no longer obtainable' : it.unobtainable ? goneText(it) : it.buyable ? 'Can be bought' : 'Can&#39;t be bought'}</div>
      ${stats.length ? `<dl class="idx-pop-stats">${stats.map(([k, v]) => `<dt>${escapeHtml(k)}</dt><dd>${k === 'Price' ? priceHtml(it) : escapeHtml(v)}</dd>`).join('')}</dl>` : ''}
      ${it.description ? `<p class="idx-pop-desc">${escapeHtml(it.description)}</p>` : ''}
      <p class="idx-pop-hint">Click for full details</p>`;
    popover.hidden = false;
    const r = card.getBoundingClientRect();
    const pw = popover.offsetWidth;
    const ph = popover.offsetHeight;
    let left = r.right + 8;
    if (left + pw > window.innerWidth - 8) left = r.left - pw - 8;
    if (left < 8) left = Math.max(8, Math.min(window.innerWidth - pw - 8, r.left));
    let top = r.top;
    if (top + ph > window.innerHeight - 8) top = Math.max(8, window.innerHeight - ph - 8);
    popover.style.left = `${left}px`;
    popover.style.top = `${top}px`;
  }
  function hidePopover() { popover.hidden = true; }
  window.addEventListener('scroll', hidePopover, { passive: true });

  // ---- Item page ----

  // ---- Colossal Stone Dropper tutorial (data in data/colossal-guide.js) ----
  // Shown on the Colossal Stone Dropper's item page. The visitor types their Life; the
  // stages are shown up to the first one where their rebirth is affordable.
  const COLOSSAL_SLUG = 'colossal-stone-dropper';
  function guideItem(name) { return ITEMS.find((it) => it.name === name); }
  function guideIcon(name) {
    const it = guideItem(name);
    if (!it) return `<strong>${escapeHtml(name)}</strong>`;
    return `<a class="cg-item" href="#/item/${it.slug}" data-slug="${it.slug}" style="${tierStyle(it.rarity)}"><img src="${escapeHtml(it.icon)}" alt="" width="24" height="24" /><span>${escapeHtml(it.name)}</span></a>`;
  }
  // "[[Item Name]]" in guide text becomes that item's icon and link.
  const guideText = (t) => escapeHtml(t).replace(/\[\[(.+?)\]\]/g, (m, name) => guideIcon(name.replace(/&#39;/g, "'").replace(/&amp;/g, '&')));
  const furnaceMulti = (name) => { const f = guideItem(name); return (f && f.multi) || 1; };

  function colossalLoopDiagram() {
    const ic = (slug, x, y, s = 44) => `<image href="icons/items/${slug}.png" x="${x - s / 2}" y="${y - s / 2}" width="${s}" height="${s}" />`;
    const label = (x, y, t, cls = '') => `<text x="${x}" y="${y}" class="cg-svg-label ${cls}">${t}</text>`;
    const arrow = (x1, y1, x2, y2, cls = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="cg-svg-arrow ${cls}" marker-end="url(#cg-head)" />`;
    const lane = (y, colour, name) => `
      <rect x="95" y="${y - 78}" width="560" height="134" rx="12" class="cg-svg-lane is-${colour}" />
      <text x="97" y="${y - 88}" class="cg-svg-title is-${colour}">${name} loop</text>
      <path d="M 590 ${y - 24} C 590 ${y - 80}, 160 ${y - 80}, 160 ${y - 26}" class="cg-svg-teleport is-${colour}" marker-end="url(#cg-head-${colour})" />
      ${label(375, y - 34, 'teleports back to the start', `is-small is-${colour}`)}
      ${ic(`${colour}-teleport-receiver`, 160, y)}${label(160, y + 40, 'Receiver')}
      ${arrow(186, y, 232, y)}
      ${ic(colour === 'blue' ? 'quad-rays-upgrader' : 'ore-purifier', 270, y)}${ic(colour === 'blue' ? 'advanced-ore-upgrader' : 'big-ore-upgrader', 326, y)}
      ${label(298, y + 40, 'Capgraders')}
      ${arrow(352, y, 412, y)}
      ${ic('reversible-conveyor', 440, y)}${label(440, y + 40, 'Switch')}
      ${arrow(468, y, 556, y)}${label(512, y - 8, 'loop', 'is-small')}
      ${ic(`${colour}-teleport-sender`, 590, y)}${label(590, y + 40, 'Sender')}`;
    return `
      <svg class="cg-diagram" viewBox="0 0 760 490" role="img" aria-label="Two loops: ore loops through blue, then the switch is flipped to send it into the red loop, and finally into the furnace">
        <defs>
          <marker id="cg-head" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#e8eef2" /></marker>
          <marker id="cg-head-blue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#5fb4ff" /></marker>
          <marker id="cg-head-red" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#ff6b6b" /></marker>
        </defs>
        ${ic('stone-dropper', 45, 120)}${label(45, 160, 'Stone Droppers')}
        ${arrow(70, 120, 132, 120)}
        ${lane(120, 'blue', 'Blue')}
        ${lane(340, 'red', 'Red')}
        ${arrow(466, 140, 572, 316, 'is-flip')}
        ${label(540, 214, 'flip the switch:', 'is-flip is-left')}
        ${label(540, 230, 'ore moves into red', 'is-flip is-left')}
        ${arrow(462, 358, 512, 432, 'is-flip')}
        ${ic('basic-furnace', 532, 456, 40)}
        ${label(560, 452, 'flip it to sell', 'is-flip is-left')}
        ${label(560, 468, '(or into a rebuilt blue loop)', 'is-left')}
      </svg>`;
  }

  function renderColossalGuide(host) {
    const guide = window.COLOSSAL_GUIDE;
    if (!guide) return;
    host.innerHTML = `
      <h3 class="wiki-section-heading">Tutorial: how to get it</h3>
      <div class="cg-warnings">
        <p><strong>The one rule:</strong> for this whole Life, the only dropper you can place is the ${guideIcon('Stone Dropper')}. Upgraders, furnaces and conveyors are all fine.</p>
        <p><strong>Your only money</strong> is Stone Dropper ore. Whenever you need cash for the next Shop item, sell some of the ore you've been looping.</p>
        <p><strong>Each Life</strong> you lose all your cash and Shop items and start again with $500. Your crystals, Premium items and everything else stay.</p>
      </div>
      <div class="rb-calc">
        <div class="cg-fields">
          <div class="cg-field">
            <label class="rb-label" for="cg-life">Your current Life</label>
            <input id="cg-life" class="rb-input" type="number" min="1" max="100000" step="1" inputmode="numeric" />
          </div>
          <div class="cg-field">
            <label class="rb-label" for="cg-ores">Your Ore Limit</label>
            <input id="cg-ores" class="rb-input" type="number" min="1" max="${guide.maxOresCap || 150}" step="1" inputmode="numeric" />
            <span class="muted cg-hint">${guide.maxOres} by default, up to ${guide.maxOresCap || 150}</span>
          </div>
        </div>
        <fieldset class="cg-toggles">
          <legend class="rb-label">Tick the ones you own</legend>
          <p class="muted cg-hint">They get added to your plan below, in the order you use them.</p>
          <div class="cg-toggle-list">${guide.toggles.map((t) => { const it = guideItem(t.item); return it ? `
            <label class="cg-toggle" style="${tierStyle(it.rarity)}">
              <input type="checkbox" data-own="${t.key}" />
              <img src="${escapeHtml(it.icon)}" alt="" width="36" height="36" />
              <span><strong>${escapeHtml(it.name)}</strong><span class="muted">${it.multi}x, $${shortNumber(it.minOreValue)} to $${shortNumber(it.maxOreValue)}</span></span>
            </label>` : ''; }).join('')}</div>
        </fieldset>
        <div class="rb-result cg-summary" aria-live="polite"></div>
      </div>
      <h3 class="wiki-section-heading">How to build a loop</h3>
      <div class="item-info-text cg-howto">
        <p>A <strong>loop</strong> sends the same ore through your upgraders again and again. Ore goes into a ${guideIcon('Blue Teleport Receiver')}, through your upgraders, onto a ${guideIcon('Reversible Conveyor')} and into a ${guideIcon('Blue Teleport Sender')}, which teleports it back to the start.</p>
        <p>The ${guideIcon('Reversible Conveyor')} is your <strong>switch</strong>. One way, ore keeps looping. Flip it and ore leaves the loop: into your next loop, or into your furnace to sell.</p>
        <p>The best upgraders for looping are <strong>capgraders</strong>: multipliers with a value range (like $10K to $100K). They work again and again, but only while the ore's value is inside their range.</p>
        <p><strong>Use two loops, blue and red.</strong> While ore loops in blue, build the red loop next to it with the next capgraders. When blue's ore has reached the top of its range, flip blue's switch so the ore moves into red. While it loops red, take blue apart and rebuild it with the next capgraders. Keep swapping like this until your ore is high enough.</p>
        <p class="muted">The red teleporters are Premium items, bought with crystals: ${guideIcon('Red Teleport Sender')} 50c and ${guideIcon('Red Teleport Receiver')} 75c. You keep them every Life.</p>
        <div class="cg-diagram-wrap">${colossalLoopDiagram()}</div>
      </div>
      <h3 class="wiki-section-heading">Your plan</h3>
      <div class="cg-stages"></div>
      <h3 class="wiki-section-heading">More items that help</h3>
      <div class="cg-owned"></div>`;
    const input = host.querySelector('#cg-life');
    const oresInput = host.querySelector('#cg-ores');
    const cap = guide.maxOresCap || 150;
    const summary = host.querySelector('.cg-summary');
    const stagesBox = host.querySelector('.cg-stages');
    const ownedBox = host.querySelector('.cg-owned');
    const ownBoxes = [...host.querySelectorAll('[data-own]')];
    // The plan for the ticked toggles: which stages, what is still left to buy in each, and
    // what one ore is worth at the end of it.
    function buildStages(own) {
      const bought = new Set();
      let value = 0;
      return guide.stages.filter((st) => !st.when || st.when(own)).map((st) => {
        const extra = st.extra && own[st.extra.own] ? st.extra : null;
        const buy = [...st.buy, ...(extra ? [extra.item] : [])].filter((n) => !bought.has(n));
        buy.forEach((n) => bought.add(n));
        value = st.oreTimes ? value * st.oreTimes : st.oreValue;
        return { ...st, buy, text: [...st.text, ...(extra ? [extra.text] : [])], oreValue: value, sell: value * furnaceMulti(st.furnace) };
      });
    }
    const ownedItems = new Set(guide.toggles.map((t) => t.item));
    const costOf = (st) => st.buy.reduce((sum, n) => { const it = guideItem(n); return sum + ((it && it.cost && it.cost.currency === 'cash' && it.cost.amount) || 0); }, 0);
    const ores = (cash, sell) => Math.max(1, Math.ceil(cash / sell));
    const oresText = (n) => `about <strong>${n.toLocaleString('en-US')}</strong> ore${n === 1 ? '' : 's'}`;

    function update() {
      const life = Math.floor(Number(input.value));
      if (!Number.isFinite(life) || life < 1 || life > 100000) {
        summary.innerHTML = '<span class="muted">Enter a Life from 1 to 100,000.</span>';
        stagesBox.innerHTML = '';
        drawOwned(0);
        return;
      }
      const own = {};
      ownBoxes.forEach((b) => { own[b.dataset.own] = b.checked; });
      const ticked = guide.toggles.filter((t) => own[t.key]);
      const stages = buildStages(own);
      const target = rebirthPrice(life);
      let limit = Math.floor(Number(oresInput.value));
      if (!Number.isFinite(limit) || limit < 1) limit = guide.maxOres;
      limit = Math.min(limit, cap);
      let last = stages.findIndex((st) => st.sell * limit >= target);
      const enough = last !== -1;
      if (!enough) last = stages.length - 1;
      // Ticked items the shown plan uses, and the ones it doesn't get to.
      const shown = new Set(stages.slice(0, last + 1).flatMap((st) => st.buy));
      const used = ticked.filter((t) => shown.has(t.item));
      const unused = ticked.filter((t) => !shown.has(t.item));
      const bigHelp = used.some((t) => t.key !== 'oil');
      const planWith = used.length ? 'Even with the items you ticked' : 'With Shop items only';
      let unusedNote = '';
      if (unused.length) {
        const names = unused.map((t) => escapeHtml(t.item)).join(', ').replace(/, ([^,]*)$/, ' or $1');
        unusedNote = enough ? `You don't need your ${names} at this Life.`
          : `Your ${escapeHtml(unused[0].item)} can't be used yet: this plan doesn't get ore up to $${shortNumber(guideItem(unused[0].item).minOreValue)}. A Diamond Refiner or Plas-Diamond Refiner would get you there.`;
      }
      const hard = !enough ? (used.length ? 'Very hard: you will need more than this plan. See "More items that help" below.' : 'Very hard: Shop items alone are not enough, so you will lean on the items you own.')
        : bigHelp ? 'Your own items do a lot of the work here.'
        : life >= 26 ? 'Very hard: you will need every Shop upgrader and a full Ore Limit.'
        : life >= 8 ? 'Hard: you will need almost every Shop upgrader.'
        : life >= 4 ? 'Medium: you will need to get past the $5B wall.'
        : 'Easy: this is the best time to do it.';
      summary.innerHTML = `On Life <strong>${life}</strong> you need <span class="rb-price">$${shortNumber(target)}</span> to rebirth.
        With an Ore Limit of <strong>${limit}</strong>, that's <strong>${last + 1}</strong> stage${last ? 's' : ''} below. <br><span class="cg-difficulty">${hard}</span>
        ${unusedNote ? `<br><span class="muted">${unusedNote}</span>` : ''}
        ${life > 1 ? '<br><span class="muted">The reward is the same at every Life, and Life 1 is the cheapest ($25K), so if you haven\'t rebirthed much yet, do it early.</span>' : ''}`;
      stagesBox.innerHTML = stages.slice(0, last + 1).map((st, i) => {
        const isLast = i === last;
        const next = stages[i + 1];
        const nextCost = next ? costOf(next) : 0;
        let end;
        if (isLast && enough) {
          end = `<p class="cg-goal">🏁 <strong>Rebirth here.</strong> Sell ${oresText(ores(target, st.sell))} to reach $${shortNumber(target)}, then rebirth. Still only Stone Droppers!</p>`;
        } else if (isLast && ores(target, st.sell) > limit * 10) {
          end = `<p class="cg-goal is-warn">⚠️ ${planWith}, you can't realistically reach $${shortNumber(target)}. Use more items you own (tick them at the top, or see below) to push your ore higher. To rebirth from one full Ore Limit of ${limit}, each ore has to sell for about <strong>$${shortNumber(target / limit)}</strong>.</p>`;
        } else if (isLast) {
          end = `<p class="cg-goal is-warn">⚠️ ${planWith}, you'd need to sell ${oresText(ores(target, st.sell))} to reach $${shortNumber(target)}. That's more than your Ore Limit of ${limit}, so sell in several batches, or use more items you own (tick them at the top, or see below) to push your ore higher.</p>`;
        } else if (!nextCost) {
          end = '<p class="cg-goal">You have everything for the next stage, so <strong>don\'t sell this ore</strong>: move it on.</p>';
        } else {
          end = `<p class="cg-goal">Next stage costs about <strong>$${shortNumber(nextCost)}</strong>: sell ${oresText(ores(nextCost, st.sell))}, then move on.</p>`;
        }
        return `
          <div class="cg-stage${isLast ? ' is-last' : ''}">
            <div class="cg-stage-head"><span class="cg-stage-num">${i + 1}</span><strong>${escapeHtml(st.title)}</strong></div>
            <div class="cg-buy">${st.buy.map((n) => (ownedItems.has(n) ? `<span class="cg-yours">${guideIcon(n)}<span class="cg-yours-tag">you own it</span></span>` : guideIcon(n))).join('')}</div>
            ${[...st.text, ...(isLast && st.lastText ? [st.lastText] : [])].map((t) => `<p>${guideText(t)}</p>`).join('')}
            <p class="cg-value">Ore reaches about <strong>$${shortNumber(st.oreValue)}</strong>. With your ${guideIcon(st.furnace)}, one ore sells for about <strong>$${shortNumber(st.sell)}</strong>.</p>
            ${end}
          </div>`;
      }).join('');
      drawOwned(life);
    }

    // Other non-Shop items that help: big one-time boosts and furnaces (the capgraders are the toggles).
    function drawOwned(life) {
      const lifeOf = (it) => parseInt((it.extraInfo || {})['Rebirth Life'], 10);
      const own = ITEMS.filter((it) => it.rarity !== 'Shop');
      // Total boost from every use. Items without one fixed multiplier use their multiCases:
      // either one multiplier per use, or the normal case (the one with no condition).
      const usesOf = (it) => (it.multiCases || []).filter((c) => c.use);
      const baseOf = (it) => it.multi || ((it.multiCases || []).find((c) => !c.when && !c.use) || {}).multi || 0;
      const totalOf = (it) => (usesOf(it).length ? usesOf(it).reduce((p, c) => p * c.multi, 1) : Math.pow(baseOf(it), it.maxUpgrades));
      const boostText = (it) => {
        const total = `${shortNumber(Math.round(totalOf(it) * 100) / 100)}x`;
        if (usesOf(it).length) return `${usesOf(it).map((c) => `${c.multi}x`).join(', then ')} (${total})`;
        return `${baseOf(it)}x${it.maxUpgrades > 1 ? `, up to ${it.maxUpgrades} times (${total})` : ''}`;
      };
      const boosts = own.filter((it) => it.type === 'Upgrader' && it.maxUpgrades && !it.noTeleported && totalOf(it) >= 4)
        .sort((a, b) => totalOf(b) - totalOf(a));
      const furnaces = own.filter((it) => it.type === 'Furnace' && it.multi >= 7).sort((a, b) => b.multi - a.multi);
      const row = (it, boost) => {
        const l = lifeOf(it);
        const note = l ? `<span class="${life && life >= l ? 'cg-unlocked' : 'muted'}">Rebirth item, Life ${l}+</span>` : tierChip(it.rarity);
        return `<tr><td>${guideIcon(it.name)}</td><td>${boost}</td><td>${note}${it.description ? `<br><span class="muted">${escapeHtml(it.description)}</span>` : ''}</td></tr>`;
      };
      const table = (head, rows) => `<div class="item-table-wrap"><table class="item-table cg-table stack-table"><thead><tr><th>Item</th><th>${head}</th><th>Notes</th></tr></thead><tbody>${rows}</tbody></table></div>`;
      ownedBox.innerHTML = `
        <p>Every upgrader and furnace you own still counts, as long as your only dropper is the Stone Dropper. The higher your Life, the more you'll need them. The ones that go in your loops are the tick boxes at the top. These help too:</p>
        <p><strong>One-time boosts</strong> go in the finishing line, once the ore is as high as your loops can take it. Put ${guideIcon('Electric Overdrive')} or ${guideIcon('Plasma Overdrive')} right after your biggest one to repeat it. ${guideIcon('Hacksaw')} copies ore, which doubles what you sell.</p>
        ${table('Boost', boosts.map((it) => row(it, boostText(it))).join(''))}
        <p><strong>Furnaces:</strong> sell through the best one you own.</p>
        ${table('Multiplier', furnaces.map((it) => row(it, `${it.multi}x`)).join('') + (window.COLOSSAL_GUIDE.effectFurnaces || []).filter((f) => guideItem(f.item)).map((f) => row(guideItem(f.item), f.boost)).join(''))}
        <p class="muted">Watch for effects: Fire, Corroded and Nuclear destroy ore after a few seconds. Sell it quickly or send it through an ${guideIcon('Ore Wash')}.</p>`;
    }

    input.value = loadSaved('rebirth-life', '1');
    input.addEventListener('input', () => { saveValue('rebirth-life', input.value); update(); });
    const savedOwn = loadSaved('colossal-owned', []);
    ownBoxes.forEach((b) => {
      b.checked = Array.isArray(savedOwn) && savedOwn.includes(b.dataset.own);
      b.addEventListener('change', () => { saveValue('colossal-owned', ownBoxes.filter((x) => x.checked).map((x) => x.dataset.own)); update(); });
    });
    oresInput.value = loadSaved('colossal-ore-limit', String(guide.maxOres));
    oresInput.addEventListener('input', () => { saveValue('colossal-ore-limit', oresInput.value); update(); });
    update();
  }

  // ---- Moving beam breakdown, on the page of an item with `sweep` in data/positions.js ----
  // The formula is explained in docs/base-planner-plan.md. Distances are in studs; the belt is 6 wide.
  const sweepOf = (slug) => ((window.ITEM_POSITIONS || {})[slug] || {}).sweep;
  const SWEEP_LANES = [['middle', 'Middle of the belt', 0], ['half', 'Halfway to the edge', 0.5], ['edge', 'Edge of the belt', 1]];
  function sweepChance(sweep, beltSpeed, ore, lanePart) {
    const lane = lanePart * Math.max(0, 3 - ore / 2);
    const reach = (ore + sweep.size) / 2;
    const turn = sweep.speed * (ore + sweep.size) / beltSpeed;
    const hi = Math.min(1, (lane + reach) / sweep.reach);
    const lo = Math.max(-1, Math.min(1, (lane - reach) / sweep.reach));
    const miss = Math.max(0, Math.PI - 2 * Math.asin(hi) - turn) + Math.max(0, Math.PI + 2 * Math.asin(lo) - turn);
    return 1 - miss / (2 * Math.PI);
  }
  function renderSweepGuide(host, it, sweep) {
    const swing = 2 * Math.PI / sweep.speed;
    const chance = (ore, part) => sweepChance(sweep, it.conveyorSpeed, ore, part);
    // Never rounds a small chance to miss up to 100%.
    const percent = (c) => `${c > 0.9999 ? 100 : Math.min(99, Math.round(c * 100))}%`;
    const sizes = [...new Set(ITEMS.filter((x) => x.type === 'Dropper' && x.oreSize).map((x) => x.oreSize))].sort((a, b) => a - b);
    host.innerHTML = `
      <h3 class="wiki-section-heading">How the beam moves</h3>
      <div class="item-info-text sweep-text">
        <div class="sweep-demo" aria-hidden="true" style="--swing: ${swing / 2}s; --pass: ${9 / it.conveyorSpeed}s"><i class="sweep-ore"></i><i class="sweep-beam"></i></div>
        <p>The beam is only ${sweep.size} studs wide, on a belt that is 6 studs wide. It swings from one side to the other and back in <strong>${swing.toFixed(2)} seconds</strong>. It is fastest in the middle and slows down near the edges.</p>
        <p>Ore only gets upgraded if the beam touches it while it passes. Bigger ore is easier to hit: it is wider, and it also takes longer to go past the beam.</p>
        <p>An ore can get this upgrade ${it.maxUpgrades} times, so it needs ${it.maxUpgrades} hits for the full x${it.multi ** it.maxUpgrades}.</p>
      </div>
      <h3 class="wiki-section-heading">Hit chance</h3>
      <div class="rb-calc">
        <label for="sw-size">Your ore size</label>
        <input id="sw-size" class="rb-input" type="number" min="0.1" max="6" step="0.1" inputmode="decimal" />
        <label for="sw-lane">Where the ore is</label>
        <select id="sw-lane" class="rb-input sweep-select">${SWEEP_LANES.map(([k, label]) => `<option value="${k}">${label}</option>`).join('')}</select>
      </div>
      <div class="item-stats sweep-results" aria-live="polite"></div>
      <table class="item-table sweep-table">
        <thead><tr><th>Ore Size</th>${SWEEP_LANES.map(([, label]) => `<th>${label}</th>`).join('')}</tr></thead>
        <tbody>${sizes.map((s) => `<tr><td>${s}</td>${SWEEP_LANES.map(([, , part]) => `<td>${percent(chance(s, part))}</td>`).join('')}</tr>`).join('')}</tbody>
      </table>
      <p class="muted">This is the chance that one scanner hits an ore once. The table has every ore size that droppers make.</p>
      <h3 class="wiki-section-heading">Formula</h3>
      <pre class="sweep-formula">beam position = ${sweep.reach} x sin(${sweep.speed} x seconds)
reach         = (ore size + ${sweep.size}) / 2
turn          = ${sweep.speed} x (ore size + ${sweep.size}) / ${it.conveyorSpeed}
hi            = (lane + reach) / ${sweep.reach}, at most 1
lo            = (lane - reach) / ${sweep.reach}, at least -1
miss          = max(0, &pi; - 2 x asin(hi) - turn)
              + max(0, &pi; + 2 x asin(lo) - turn)
hit chance    = 1 - miss / (2 x &pi;)</pre>
      <p class="muted">Lane is how many studs the middle of the ore is from the middle of the belt. ${it.conveyorSpeed} is this item's conveyor speed.</p>
      <p class="muted">The movement was measured from a video of the game. The hit chances are worked out from it and haven't been tested in the game yet, so they can be a little off.</p>`;
    const size = host.querySelector('#sw-size');
    const lane = host.querySelector('#sw-lane');
    size.value = loadSaved('sweep-ore-size', '1');
    lane.value = loadSaved('sweep-lane', 'middle');
    if (!lane.value) lane.value = 'middle';
    const update = () => {
      const ore = Number(size.value);
      const ok = ore > 0 && ore <= 6;
      const c = ok ? chance(ore, SWEEP_LANES.find(([k]) => k === lane.value)[2]) : 0;
      host.querySelector('.sweep-results').innerHTML = ok
        ? [['Hit chance', percent(c)], ['Missed out of 100 ores', c > 0.9999 ? 'None' : `About ${Math.max(1, Math.round((1 - c) * 100))}`]]
          .map(([k, v]) => `<div class="item-stat"><span>${k}</span><strong>${v}</strong></div>`).join('')
        : '<p class="muted">Type an ore size from 0.1 to 6.</p>';
      const demo = host.querySelector('.sweep-demo');
      const part = SWEEP_LANES.find(([k]) => k === lane.value)[2];
      if (ok) { demo.style.setProperty('--ore', ore); demo.style.setProperty('--lane', part * Math.max(0, 3 - ore / 2)); }
    };
    size.addEventListener('input', () => { saveValue('sweep-ore-size', size.value); update(); });
    lane.addEventListener('change', () => { saveValue('sweep-lane', lane.value); update(); });
    update();
  }

  // ---- "Portable Feedbacking", on portables that can upgrade an ore more than once (`feedback` in data/items.json) ----
  // The loop is the owner's, built from Quarter Conveyors. Ore crosses the beam in both rows, 3 tiles (9 studs) apart.
  const FEEDBACK_BELTS = [[3, 0, 90], [2, 0, 90], [1, 0, 90], [0, 0, 0], [0, 1, -90], [1, 1, -90], [2, 1, 0], [2, 2, 0], [2, 3, 0]];   // x, y, turn of the arrow
  function renderFeedbackGuide(host, it) {
    const { survive, note, beamWide } = it.feedback;
    const value = (hits) => `${Number((it.multi ** hits).toPrecision(3))}x`;
    const [long, wide] = it.size.split('x').map(Number);      // portables: length x width, with the beam coming out of the width side
    const loops = Math.floor(it.maxUpgrades / 2);
    const rows = [['Straight past 1 portable', 1], ['This loop with 1 portable', 2]];
    if (loops > 1) rows.push([`This loop with ${loops} portables`, loops * 2]);
    host.innerHTML = `
      <h3 class="wiki-section-heading">Portable Feedbacking</h3>
      <div class="item-info-text feedback-text">
        <div class="feedback-demo" style="--long: ${long}; --wide: ${wide}" role="img" aria-label="Ore moves past the beam, turns around and moves past it again">
          <span class="fb-item"><img src="${escapeHtml(it.icon)}" alt="" /></span>
          ${FEEDBACK_BELTS.map(([x, y, turn]) => `<i class="fb-belt" style="--x: ${x}; --y: ${y}; --turn: ${turn}deg"></i>`).join('')}
          <i class="fb-beam"${beamWide ? ` style="--beam: ${beamWide}"` : ''}></i>
          <i class="fb-ore"><b>1x</b><b>${value(1)}</b><b>${value(2)}</b></i>
        </div>
        <p>One portable can upgrade the same ore 2 times. The ore goes past the beam, turns around and goes past it again.</p>
        <p>Build the turn with Quarter Conveyors. They are 1 tile wide and the beam is 2 tiles long, so it reaches both rows.</p>
        ${note ? `<p>${escapeHtml(note)}</p>` : ''}
      </div>
      <table class="item-table tips-table feedback-table">
        <thead><tr><th>Setup</th><th>Hits</th><th>Ore Value</th>${survive ? '<th>Survives</th>' : ''}</tr></thead>
        <tbody>${rows.map(([setup, hits], i) => `<tr class="${i === rows.length - 1 ? 'is-best' : ''}"><td>${setup}</td><td>${hits}${hits === it.maxUpgrades ? ' (max)' : ''}</td><td>${value(hits)}</td>${survive ? `<td>${Math.round(survive ** hits * 100)}%</td>` : ''}</tr>`).join('')}</tbody>
      </table>`;
  }

  // Presents and the items inside them link to each other ("opens" in data/presents.js):
  // a present's page says what it opens into, and the item's page shows the present under How to get.
  function presentLinks(it) {
    const list = window.PRESENTS || [];
    const gift = list.find((p) => p.opens && p.item === it.name);
    const inside = list.find((p) => p.opens === it.name);
    if (!gift && !inside) return '';
    const other = guideItem(gift ? gift.opens : inside.item);
    if (!other) return '';
    return `<h3 class="wiki-section-heading">${gift ? 'Opens into' : 'How to get'}</h3>
      <a class="present-name present-link" href="#/item/${other.slug}" data-slug="${other.slug}">
        <img class="present-icon" style="${tierStyle(other.rarity)}" src="${escapeHtml(other.icon)}" alt="" width="64" height="64" />
        <span><strong>${escapeHtml(other.name)}</strong><br>${inside ? `Open this present (${escapeHtml(inside.name)})` : escapeHtml(other.type)}</span></a>`;
  }

  // "How to do Day N" on a present's page: its quest guide from data/presents.js.
  function presentGuide(it) {
    const p = (window.PRESENTS || []).find((x) => x.item === it.name && x.guide);
    if (!p) return '';
    return `<h3 class="wiki-section-heading">How to do the ${escapeHtml(p.name)} quest</h3>
      <div class="item-info-text present-guide">
        <p>${guideText(p.guide.intro)}</p>
        <ol>${p.guide.steps.map((t) => `<li>${guideText(t)}</li>`).join('')}</ol>
        ${p.guide.notes.map((t) => `<p>${guideText(t)}</p>`).join('')}
      </div>`;
  }

  // Optional advice section on an item's page ("tips" in data/items.json).
  function itemTips(t) {
    if (!t) return '';
    const table = t.table ? `<div class="item-table-wrap"><table class="item-table tips-table${t.table.head.length > 3 ? ' stack-table' : ''}">
      <thead><tr>${t.table.head.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead>
      <tbody>${t.table.rows.map((r, i) => `<tr class="${i === t.table.best ? 'is-best' : t.table.marks ? `is-${t.table.marks[i] || 'plain'}` : ''}">${r.map((c) => `<td>${escapeHtml(c)}</td>`).join('')}</tr>`).join('')}</tbody>
    </table></div>` : '';
    return `<h3 class="wiki-section-heading">${escapeHtml(t.title)}</h3>
      ${t.lead || t.text ? `<div class="item-info-text">${t.lead ? `<p><strong>${escapeHtml(t.lead)}</strong></p>` : ''}${(t.text || []).map((p) => `<p>${escapeHtml(p)}</p>`).join('')}</div>` : ''}
      ${table}${t.note ? `<p class="muted tips-note">${escapeHtml(t.note)}</p>` : ''}`;
  }

  function renderItemPage(body, slug) {
    body.innerHTML = '<p class="muted">Loading item...</p>';
    loadItems().then(() => {
      if (RENAMED_ITEMS[slug]) { slug = RENAMED_ITEMS[slug]; history.replaceState(history.state, '', `#/item/${slug}`); }
      const it = itemBySlug.get(slug);
      if (!it) {
        $('#wiki-page-title').textContent = 'Item not found';
        document.title = 'Item not found | Drillbit & Co. Wiki';
        body.innerHTML = '<p>This item is not in the wiki yet.</p>';
        return;
      }
      $('#wiki-page-title').textContent = it.name;
      document.title = `${it.name} | Drillbit & Co. Wiki`;
      const stats = itemStats(it);
      const price = itemPrice(it);
      if (price) stats.push(['Price', price]);
      const credit = (it.extraInfo || {})['Created by'];
      const extras = extraLines(it);
      const shortExtras = extras.filter(([, v]) => String(v).length <= 40);
      const longExtras = extras.filter(([, v]) => String(v).length > 40);
      stats.push(...shortExtras);
      body.innerHTML = `
        <div class="item-top">
          <div class="item-icon" style="${tierStyle(it.rarity)}"><img src="${escapeHtml(it.icon)}" alt="${escapeHtml(it.name)}" width="100" height="100" /></div>
          <div class="item-info">
            <div class="item-chips">${tierChip(it.rarity)}<span class="item-chip">${escapeHtml(it.type)}</span>${legacyChip(it)}${seasonalChip(it)}${buyChip(it)}</div>
            ${it.legacy ? `<p class="item-legacy-note">${LEGACY_NOTE}</p>` : ''}
            ${it.seasonal ? `<p class="item-legacy-note is-seasonal">${SEASONAL_NOTE}</p>` : ''}
            ${credit ? `<p class="item-credit">Created by <strong>${escapeHtml(credit)}</strong></p>` : ''}
            <div class="item-stats">
              ${stats.map(([k, v]) => `<div class="item-stat"><span>${escapeHtml(k)}</span><strong>${k === 'Price' ? priceHtml(it) : escapeHtml(v)}</strong></div>`).join('')}
            </div>
          </div>
        </div>
        ${it.obtain && !(window.PRESENTS || []).some((p) => p.opens === it.name) ? `<h3 class="wiki-section-heading">How to get</h3><p class="item-desc">${escapeHtml(it.obtain)}</p>` : ''}
        ${presentLinks(it)}
        ${it.recipe ? `<h3 class="wiki-section-heading">Recipe</h3><div class="item-recipe">${craftNeeds(it.recipe)}<p>Crafting cost: ${craftCost(it.recipe)}</p>${craftScratch(it.recipe)}</div>` : ''}
        ${it.description ? `<h3 class="wiki-section-heading">Description</h3><p class="item-desc">${escapeHtml(it.description)}</p>` : ''}
        ${(() => {
          const effects = itemEffects(it);
          return effects.length ? `<h3 class="wiki-section-heading">Effects</h3>
            ${it.allEffects ? '<p class="muted">This item can give an ore a random effect: any of the ones below.</p>' : ''}
            <div class="item-effects">${effects.map((t) => `
              <div class="item-effect"><a class="item-effect-name" href="#/term/${t.slug}">${escapeHtml(t.term)}</a>
                <span>${(() => { const d = (t.itemNotes || {})[it.name] || t.description;
                  return d ? escapeHtml(d) : '<span class="muted">No details yet.</span>'; })()}</span></div>`).join('')}
            </div>` : '';
        })()}
        ${presentGuide(it)}
        ${itemTips(it.tips)}
        ${longExtras.map(([k, v]) => `<h3 class="wiki-section-heading">${escapeHtml(k)}</h3><div class="item-info-text">${formatInfo(String(v))}</div>`).join('')}
        ${(it.tables || []).map(itemTips).join('')}
        ${slug === COLOSSAL_SLUG ? '<div class="cg-guide"></div>' : ''}
        ${sweepOf(slug) ? '<div class="sweep-guide"></div>' : ''}
        ${it.feedback ? '<div class="feedback-guide"></div>' : ''}`;
      if (it.feedback) renderFeedbackGuide(body.querySelector('.feedback-guide'), it);
      if (sweepOf(slug)) renderSweepGuide(body.querySelector('.sweep-guide'), it, sweepOf(slug));
      if (slug === COLOSSAL_SLUG) renderColossalGuide(body.querySelector('.cg-guide'));
    }).catch(() => {
      body.innerHTML = '<p class="muted">The item could not be loaded. If you opened index.html straight from your computer, open the wiki website instead.</p>';
    });
  }

  // ---- Phones: wide tables become cards (.stack-table in styles.css) ----
  // Copies each column heading onto its cells, so the cards can show it above the value.
  function labelStackTables() {
    document.querySelectorAll('#wiki-page-body .stack-table').forEach((table) => {
      const heads = [...table.querySelectorAll('thead th')].map((th) => th.textContent.trim());
      table.querySelectorAll('tbody td:not([data-label])').forEach((td) => {
        td.dataset.label = td.colSpan > 1 ? '' : heads[td.cellIndex] || '';
        if (/^(—|-|)$/.test(td.textContent.trim()) && !td.querySelector('img')) td.classList.add('is-empty');
        // Long text and lists of items get the full width of the card.
        if (td.colSpan > 1 || td.textContent.trim().length > 24 || td.querySelector('.p2w-gives, .craft-half, a:not(:only-child)')) td.classList.add('is-wide');
      });
    });
  }
  new MutationObserver(labelStackTables).observe($('#wiki-page-body'), { childList: true, subtree: true });

  // Filter lists: when one would open past the right edge of the screen, move it left to fit.
  document.addEventListener('toggle', (e) => {
    const menuBox = e.target.matches('.filter-list[open]') && e.target.querySelector('.filter-menu');
    if (!menuBox) return;
    menuBox.style.left = '';
    const over = menuBox.getBoundingClientRect().right - (document.documentElement.clientWidth - 8);
    if (over > 0) menuBox.style.left = `${-over}px`;
  }, true);

  // ---- Navigate grid ----
  const grid = $('#wiki-nav-grid');
  for (const page of WIKI_PAGES) {
    if (page.searchOnly) continue;
    const tile = document.createElement('button');
    tile.type = 'button';
    tile.className = 'wiki-nav-tile';
    tile.dataset.wikiPage = page.key;
    if (page.accent) tile.style.setProperty('--tile-accent', page.accent);
    if (page.accentHover) tile.style.setProperty('--tile-accent-hover', page.accentHover);
    if (page.image) tile.style.backgroundImage = `url('${page.image}')`;
    if (page.imageFit === 'label-bottom') tile.classList.add('is-label-bottom');
    if (page.imageSize) tile.style.backgroundSize = page.imageSize;
    if (page.imagePosition) tile.style.backgroundPosition = page.imagePosition;
    tile.innerHTML = `<span>${escapeHtml(page.title)}</span>`;
    tile.addEventListener('click', () => navigate(page.key));
    grid.appendChild(tile);
  }

  // ---- Routing (#/page-key) ----
  // History is kept to at most [home, one page]: going home -> page adds an
  // entry, page -> page replaces it. So however many pages someone opens or
  // searches, the browser's Back button (and "Back to Navigate") always lands
  // on the home page, never the previous page.
  const homeView = $('#wiki-home-view');
  const pageView = $('#wiki-page-view');
  const homeUrl = () => location.pathname + location.search;
  const currentKey = () => location.hash.replace(/^#\/?/, '').replace(/\?.*$/, '');   // ?b=... is a shared base
  const isItemKey = (key) => /^item\/[a-z0-9-]+$/.test(key);
  const isTermKey = (key) => /^term\/[a-z0-9-]+$/.test(key);
  const onPage = () => pageByKey.has(currentKey()) || isItemKey(currentKey()) || isTermKey(currentKey());
  const pageAboveHome = () => !!(history.state && history.state.wikiPage);

  function navigate(key) {
    if (!key) {
      // Step back onto the home entry we came from, if there is one.
      if (onPage() && pageAboveHome()) { history.back(); return; }
      history.replaceState(null, '', homeUrl());
    } else if (onPage()) {
      history.replaceState({ wikiPage: true }, '', `#/${key}`);
    } else {
      history.pushState({ wikiPage: true }, '', `#/${key}`);
    }
    render();
  }

  // Opened straight on a page (shared link): put the home page behind it so
  // Back goes home instead of leaving the site.
  if (onPage() && !pageAboveHome()) {
    const key = currentKey();
    history.replaceState(null, '', homeUrl());
    history.pushState({ wikiPage: true }, '', `#/${key}`);
  }

  const backButton = $('#wiki-page-back');

  function render() {
    const key = currentKey();
    const page = pageByKey.get(key);
    const body = $('#wiki-page-body');
    hidePopover();
    // Highlight the open tool in the Tool Menu.
    const openTool = page && page.tool ? key : 'wiki';
    document.documentElement.classList.toggle('planner-open', key === 'base-planner');
    document.querySelectorAll('.tool-nav-item').forEach((el) => {
      if (el.dataset.tool === openTool) el.setAttribute('aria-current', 'true');
      else el.removeAttribute('aria-current');
    });
    if (isItemKey(key)) {
      const backTerm = isTermKey(itemReturnKey) && termBySlug.get(itemReturnKey.slice('term/'.length));
      const back = itemReturnKey === '' ? { key: '', title: 'Navigate' }
        : backTerm ? { key: itemReturnKey, title: backTerm.term }
        : (pageByKey.get(itemReturnKey) || pageByKey.get('index'));
      backButton.textContent = `← Back to ${back.title}`;
      backButton.dataset.target = back.key;
      $('#wiki-page-title').textContent = '';
      renderItemPage(body, key.slice('item/'.length));
    } else if (isTermKey(key)) {
      backButton.textContent = '← Back to Navigate';
      backButton.dataset.target = '';
      renderTermPage(body, key.slice('term/'.length));
    } else if (page) {
      backButton.textContent = '← Back to Navigate';
      backButton.dataset.target = '';
      $('#wiki-page-title').textContent = page.title;
      if (page.key === 'index') {
        renderIndexPage(body);
      } else if (PAGE_RENDERERS[page.key]) {
        PAGE_RENDERERS[page.key](body);
      } else {
        body.innerHTML = page.body ||
          `<p>The <strong>${escapeHtml(page.title)}</strong> page is coming soon.</p>
           <p class="muted">Know something that belongs here? Let us know on the Discord.</p>`;
        if (page.key === 'father-time') fillFatherTime(body);
      }
      document.title = `${page.title} | Drillbit & Co. Wiki`;
    } else {
      indexScrollY = 0;
      homeView.hidden = false;
      pageView.hidden = true;
      document.title = 'Drillbit & Co. Wiki';
      return;
    }
    homeView.hidden = true;
    pageView.hidden = false;
    window.scrollTo(0, 0);
  }

  backButton.addEventListener('click', () => navigate(backButton.dataset.target || ''));
  window.addEventListener('popstate', render);
  render();

  // ---- Search ----
  const input = $('#wiki-search-input');
  const results = $('#wiki-search-results');
  let matches = [];
  let active = -1;

  function closeResults() {
    results.hidden = true;
    input.setAttribute('aria-expanded', 'false');
    active = -1;
  }

  function showResults() {
    const q = input.value.trim().toLowerCase();
    if (!q) { closeResults(); return; }
    const pageMatches = WIKI_PAGES.filter((p) =>
      `${p.title} ${p.key} ${p.keywords || ''}`.toLowerCase().includes(q))
      .map((p) => ({ key: p.key, label: p.title, sub: '', kind: p.tool ? 'Tool' : 'Page' }));
    // Key terms from data/search-terms.js.
    const termMatches = TERMS
      .filter((t) => t.words.some((w) => w.toLowerCase().includes(q)))
      .map((t) => ({ key: `term/${t.slug}`, label: t.term, sub: t.description || '', kind: t.type || 'Term' }));
    // Items: names starting with the search first, then other name matches,
    // then items whose description or info mentions the search.
    const nameHits = ITEMS
      .filter((it) => it.name.toLowerCase().includes(q))
      .sort((a, b) => (b.name.toLowerCase().startsWith(q) - a.name.toLowerCase().startsWith(q)) || a.order - b.order);
    const textHits = q.length < 3 ? [] : ITEMS.filter((it) => !it.name.toLowerCase().includes(q) && itemText(it).includes(q));
    const itemMatches = [
      ...nameHits.map((it) => ({ it, sub: `${it.rarity} ${it.type}` })),
      ...textHits.map((it) => ({ it, sub: `Mentions “${input.value.trim()}”` })),
    ].slice(0, 10)
      .map(({ it, sub }) => ({ key: `item/${it.slug}`, label: it.name, sub, kind: 'Item', icon: it.icon, tier: it.rarity }));
    matches = [...termMatches, ...pageMatches, ...itemMatches];
    active = matches.length ? 0 : -1;
    results.innerHTML = matches.length
      ? matches.map((m, i) => `
          <button type="button" role="option" class="wiki-search-result${i === active ? ' is-active' : ''}" data-key="${m.key}">
            ${m.icon ? `<img class="wiki-search-icon" style="${tierStyle(m.tier)}" src="${escapeHtml(m.icon)}" alt="" width="32" height="32" />` : ''}
            <span class="wiki-search-text">
              <span class="wiki-search-label">${escapeHtml(m.label)}</span>
              ${m.sub ? `<span class="wiki-search-sub">${escapeHtml(m.sub)}</span>` : ''}
            </span>
            <span class="wiki-search-kind">${m.kind}</span>
          </button>`).join('')
      : '<p class="wiki-search-empty">Nothing matches that search.</p>';
    results.hidden = false;
    input.setAttribute('aria-expanded', 'true');
  }

  function choose(key) {
    // Anything opened from search goes back to the home page (Navigate), not the page it was searched from.
    itemReturnKey = '';
    input.value = '';
    closeResults();
    input.blur();
    navigate(key);
  }

  input.addEventListener('input', showResults);
  input.addEventListener('focus', () => {
    showResults();
    // Load the items the first time someone uses search, then refresh the list.
    if (!ITEMS.length) loadItems().then(() => { if (document.activeElement === input) showResults(); }).catch(() => {});
  });
  input.addEventListener('keydown', (e) => {
    if (results.hidden) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      if (!matches.length) return;
      e.preventDefault();
      active = (active + (e.key === 'ArrowDown' ? 1 : -1) + matches.length) % matches.length;
      results.querySelectorAll('.wiki-search-result').forEach((el, i) => el.classList.toggle('is-active', i === active));
    } else if (e.key === 'Enter' && active >= 0) {
      e.preventDefault();
      choose(matches[active].key);
    } else if (e.key === 'Escape') {
      closeResults();
    }
  });
  results.addEventListener('click', (e) => {
    const btn = e.target.closest('.wiki-search-result');
    if (btn) choose(btn.dataset.key);
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.wiki-search')) closeResults();
  });

  // ---- Random Page button: any page, shown item or key term except the one already open ----
  $('#wiki-random').addEventListener('click', async () => {
    try { await loadItems(); } catch (e) { /* items can't load: pick from the rest */ }
    const keys = [
      ...WIKI_PAGES.filter((p) => !p.tool).map((p) => p.key),
      ...ITEMS.map((it) => `item/${it.slug}`),
      ...TERMS.map((t) => `term/${t.slug}`),
    ].filter((k) => k !== currentKey());
    choose(keys[Math.floor(Math.random() * keys.length)]);   // like search: Back goes to Navigate
  });

  // ---- Update panels: the newest few, with a button for the rest ----
  const UPDATES_SHOWN = 3;
  function renderUpdates(containerSel, entries) {
    const box = $(containerSel);
    if (!Array.isArray(entries) || !entries.length) return;
    const draw = (all) => {
      box.innerHTML = entries.slice(0, all ? entries.length : UPDATES_SHOWN).map((u) => `
      <div class="wiki-update-entry">
        <div class="wiki-update-meta">
          ${u.version ? `<span class="wiki-update-version">${escapeHtml(u.version)}</span>` : ''}
          ${u.date ? `<span class="wiki-update-date">${escapeHtml(u.date)}</span>` : ''}
        </div>
        ${u.title ? `<p class="wiki-update-title">${escapeHtml(u.title)}</p>` : ''}
        ${u.highlights && u.highlights.length
          ? `<ul class="wiki-update-highlights">${u.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}</ul>`
          : ''}
      </div>`).join('') + (entries.length > UPDATES_SHOWN
        ? `<button type="button" class="wiki-update-toggle" aria-expanded="${all}">${all ? 'Show less' : `Show all (${entries.length})`}</button>` : '');
    };
    draw(false);
    box.addEventListener('click', (e) => {
      const btn = e.target.closest('.wiki-update-toggle');
      if (!btn) return;
      const open = btn.getAttribute('aria-expanded') !== 'true';
      draw(open);
      box.querySelector('.wiki-update-toggle').focus({ preventScroll: true });
      if (!open) box.parentElement.scrollIntoView();   // back to the top of the list, which just got much shorter
    });
  }
  renderUpdates('#game-updates', window.GAME_UPDATES);
  renderUpdates('#wiki-tools-updates', window.WIKI_UPDATES);

  // ---- Up arrow button: shows after scrolling down most of a screen ----
  const toTop = $('#to-top');
  const updateToTop = () => { toTop.hidden = window.scrollY < window.innerHeight * 0.75; };
  window.addEventListener('scroll', updateToTop, { passive: true });
  window.addEventListener('resize', updateToTop);
  toTop.addEventListener('click', () => { window.scrollTo(0, 0); updateToTop(); });
  updateToTop();

  // ---- Tool menu ----
  const menu = $('#tool-nav-menu');
  $('#tool-nav-toggle').addEventListener('click', () => menu.showModal());
  menu.addEventListener('click', (e) => {
    // Close on the X, or a click on the backdrop (outside the card).
    if (e.target === menu || e.target.closest('[data-tool-nav-action="close"]')) menu.close();
    const tool = e.target.closest('.tool-nav-item');
    if (tool) { menu.close(); navigate(tool.dataset.tool === 'wiki' ? '' : tool.dataset.tool); }
  });
})();
