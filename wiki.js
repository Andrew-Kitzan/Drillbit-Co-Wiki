(() => {
  'use strict';

  // ---------------------------------------------------------------------
  // Wiki pages. Each entry becomes a tile in the Navigate grid and a page.
  //   key       - used in the URL (#/key)
  //   title     - tile + page heading
  //   accent    - tile border colour; accentHover - hover outline colour
  //   image     - optional tile background, e.g. 'icons/wiki/drills-bg.png'
  //   keywords  - extra words the search box should match
  //   body      - page HTML (leave empty for a "coming soon" placeholder)
  // These categories are placeholders: rename, add or remove freely.
  // ---------------------------------------------------------------------
  // Items Father Time holds from before the revamp. Each inner list is shown
  // as its own column on the Father Time page.
  const FATHER_TIME_ITEMS = [
    ['Crystalline Dropper', 'Tolenium Dropper', 'Ninja Dojo', 'Twitchium Dropper', 'Freedom Dropper',
     'Hardhat Dropper', 'Gunium Mine', 'Bling Dropper'],
    ['Derp Blaster', 'Castle Fortress', 'Dog Upgrader', 'Cat Upgrader', 'Sword Heights',
     'Dojo Training Ground', 'Tiki Evaluator', 'Sunset Paradise', "Builder's Club Upgrader",
     'Bling Upgrader', 'Ore Spill', 'Paint Spill', 'Ore Flamethrower', 'Hoarded Treasure'],
    ['Sakura Promise', 'Krakatoa'],
    ['Noob Conveyor', 'Zombie Conveyor', 'Crystalline Conveyor', 'VIP Conveyor', 'Patriotic Conveyor', 'Bling Conveyor'],
  ];

  const WIKI_PAGES = [
    { key: 'index',        title: 'Index',        accent: '#c9541f', accentHover: '#ffb066', keywords: 'all items list database' },
    { key: 'shop',         title: 'Shop',         accent: '#b81f1f', accentHover: '#ff7a7a', keywords: 'merchant buy store' },
    { key: 'p2w',          title: 'P2W',          accent: '#2f8fd6', accentHover: '#8fd6ff', keywords: 'pay to win robux gamepasses' },
    { key: 'rebirth',      title: 'Rebirth',      accent: '#b8802f', accentHover: '#ffcf7e', keywords: 'prestige reset' },
    { key: 'crates',       title: 'Crates',       accent: '#a03fd6', accentHover: '#e0a6ff', keywords: 'boxes unbox loot luck' },
    { key: 'decorations',  title: 'Decorations',  accent: '#c9a227', accentHover: '#ffe066', keywords: 'decoration decor cosmetics furniture',
      image: 'icons/wiki/decorations-bg.png' },
    { key: 'conveyor',     title: 'Conveyor',     accent: '#b83fa0', accentHover: '#ff8fe0', keywords: 'conveyors belts skins',
      image: 'icons/wiki/conveyor-bg.png' },
    { key: 'father-time',  title: 'Father Time',  accent: '#a08a6a', accentHover: '#f3e6cf',
      keywords: 'escrow revamp old items unlock life 10 secret collectable limited premium exotic ' + FATHER_TIME_ITEMS.flat().join(' '),
      image: 'icons/wiki/father-time-bg.webp',
      body: `
        <p><strong>Father Time</strong> is an escrow system that holds onto your items from before the revamp.</p>
        <p>He holds any prior <strong>Secret</strong>, <strong>Collectable</strong>, <strong>Limited</strong>, <strong>Premium</strong> and <strong>Exotic</strong> tier items.</p>
        <p>These items will be unlocked once you are past <strong>Life 10</strong>, or one week after launch.</p>
        <h3 class="wiki-section-heading">Items held by Father Time</h3>
        <div class="wiki-item-groups">
          ${FATHER_TIME_ITEMS.map((group) => `<ul>${group.map((item) => `<li>${item}</li>`).join('')}</ul>`).join('')}
        </div>` },
    { key: 'mystery',      title: '???',          accent: '#6b7480', accentHover: '#e7f0f3', keywords: 'secret mystery hidden question marks',
      image: 'icons/wiki/mystery-bg.png',
      body: '<p>maybe king cube has something to do with this...</p>' },
  ];

  const $ = (sel) => document.querySelector(sel);
  const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pageByKey = new Map(WIKI_PAGES.map((p) => [p.key, p]));

  // ---- Navigate grid ----
  const grid = $('#wiki-nav-grid');
  for (const page of WIKI_PAGES) {
    const tile = document.createElement('button');
    tile.type = 'button';
    tile.className = 'wiki-nav-tile';
    tile.dataset.wikiPage = page.key;
    if (page.accent) tile.style.setProperty('--tile-accent', page.accent);
    if (page.accentHover) tile.style.setProperty('--tile-accent-hover', page.accentHover);
    if (page.image) tile.style.backgroundImage = `url('${page.image}')`;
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
  const currentKey = () => location.hash.replace(/^#\/?/, '');
  const onPage = () => pageByKey.has(currentKey());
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

  function render() {
    const key = currentKey();
    const page = pageByKey.get(key);
    if (!page) {
      homeView.hidden = false;
      pageView.hidden = true;
      document.title = 'Drillbit & Co. Wiki';
      return;
    }
    $('#wiki-page-title').textContent = page.title;
    $('#wiki-page-body').innerHTML = page.body ||
      `<p>The <strong>${escapeHtml(page.title)}</strong> page is coming soon.</p>
       <p class="muted">Know something that belongs here? Let us know on the Discord.</p>`;
    homeView.hidden = true;
    pageView.hidden = false;
    document.title = `${page.title} | Drillbit & Co. Wiki`;
    window.scrollTo(0, 0);
  }

  $('#wiki-page-back').addEventListener('click', () => navigate(''));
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
    matches = WIKI_PAGES.filter((p) =>
      `${p.title} ${p.key} ${p.keywords || ''}`.toLowerCase().includes(q));
    active = matches.length ? 0 : -1;
    results.innerHTML = matches.length
      ? matches.map((p, i) => `
          <button type="button" role="option" class="wiki-search-result${i === active ? ' is-active' : ''}" data-key="${p.key}">
            <span class="wiki-search-text">
              <span class="wiki-search-label">${escapeHtml(p.title)}</span>
              ${p.keywords ? `<span class="wiki-search-sub">${escapeHtml(p.keywords)}</span>` : ''}
            </span>
            <span class="wiki-search-kind">Page</span>
          </button>`).join('')
      : '<p class="wiki-search-empty">No matching pages.</p>';
    results.hidden = false;
    input.setAttribute('aria-expanded', 'true');
  }

  function choose(key) {
    input.value = '';
    closeResults();
    input.blur();
    navigate(key);
  }

  input.addEventListener('input', showResults);
  input.addEventListener('focus', showResults);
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

  // ---- Update panels ----
  function renderUpdates(containerSel, entries) {
    const box = $(containerSel);
    if (!Array.isArray(entries) || !entries.length) return;
    box.innerHTML = entries.slice(0, 5).map((u) => `
      <div class="wiki-update-entry">
        <div class="wiki-update-meta">
          ${u.version ? `<span class="wiki-update-version">${escapeHtml(u.version)}</span>` : ''}
          ${u.date ? `<span class="wiki-update-date">${escapeHtml(u.date)}</span>` : ''}
        </div>
        ${u.title ? `<p class="wiki-update-title">${escapeHtml(u.title)}</p>` : ''}
        ${u.highlights && u.highlights.length
          ? `<ul class="wiki-update-highlights">${u.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}</ul>`
          : ''}
      </div>`).join('');
  }
  renderUpdates('#game-updates', window.GAME_UPDATES);
  renderUpdates('#wiki-tools-updates', window.WIKI_UPDATES);

  // ---- Tool menu ----
  const menu = $('#tool-nav-menu');
  $('#tool-nav-toggle').addEventListener('click', () => menu.showModal());
  menu.addEventListener('click', (e) => {
    // Close on the X, or a click on the backdrop (outside the card).
    if (e.target === menu || e.target.closest('[data-tool-nav-action="close"]')) menu.close();
    const tool = e.target.closest('.tool-nav-item');
    if (tool && tool.dataset.tool === 'wiki') { menu.close(); navigate(''); }
  });
})();
