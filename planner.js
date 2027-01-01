// Base Planner tool (#/base-planner). Plan: docs/base-planner-plan.md
// wiki.js calls BasePlanner.open(element, helpers) when the page opens.
//
// A placed item is { slug, x, y, r }: x / y = its top-left tile on the plot,
// r = quarter turns clockwise. At r = 0 the item's front points down the screen.
// Sizes are width x length, so a 4x3 item facing down is 4 tiles wide and 3 tall.
(() => {
  'use strict';

  const DIRS = [[0, 1], [-1, 0], [0, -1], [1, 0]];   // down, left, up, right
  const TYPES = [['Dropper', 'Droppers'], ['Upgrader', 'Upgraders'], ['Furnace', 'Furnaces'], ['Conveyor', 'Conveyors']];   // the keys 1 to 4; decorations are only found by searching
  const TYPE_COLORS = { Dropper: '#5fb4ff', Upgrader: '#b98cff', Furnace: '#ff8a5f', Conveyor: '#8fa6b3', Decoration: '#6fcf8a' };
  // Conveyors look alike in the game, so each kind gets its own colour and short name on the plot.
  const CONVEYOR_LOOKS = {
    'conveyor': ['#6f9dc4', ''],
    'half-conveyor': ['#6f9dc4', ''],
    'quarter-conveyor': ['#6f9dc4', ''],
    'centering-conveyor': ['#e4ecf2', 'Center'],
    'reversible-conveyor': ['#ffb02e', 'Reversible'],
    'supercharged-conveyor': ['#ff4b45', 'Super'],
    'ultracharged-conveyor': ['#ff4fe0', 'Ultracharged'],
    'raised-conveyor': ['#27d3c3', 'Raised'],
    'raised-half-conveyor': ['#27d3c3', ''],
    'raised-quarter-conveyor': ['#27d3c3', ''],
    'raised-left-conveyor-converter': ['#9be15d', 'Left'],
    'raised-right-conveyor-converter': ['#c79bff', 'Right'],
    'conveyor-ramp': ['#27d3c3', 'Ramp'],
    'conveyor-wall': ['#a8aeb4', 'Wall'],
    'large-conveyor-wall': ['#d9dde1', 'Large'],
    'blue-teleport-sender': ['#2fd6ee', 'Sender'],
    'blue-teleport-receiver': ['#2fd6ee', 'Receiver'],
    'green-teleport-sender': ['#4dea3a', 'Sender'],
    'green-teleport-receiver': ['#4dea3a', 'Receiver'],
    'red-teleport-sender': ['#ff4b45', 'Sender'],
    'red-teleport-receiver': ['#ff4b45', 'Receiver'],
    'vip-conveyor': ['#ffd23d', 'VIP'],
    'bling-conveyor': ['#d9b400', 'Bling'],
    'crystalline-conveyor': ['#f7a8f5', 'Crystalline'],
    'noob-conveyor': ['#f4f04a', 'Noob'],
    'zombie-conveyor': ['#a9f0b4', 'Zombie'],
    'patriotic-conveyor': ['#6c8cff', 'Patriotic'],
  };
  const STORE = 'base-planner:v1';
  const MAX_CODE = 20000;      // longest share code that will be read
  const DEFAULT_SIZE = 20;
  const SPEEDS = { minZoom: 6, maxZoom: 90 };   // pixels per tile

  const ICONS = {
    undo: 'M9 7H15a5 5 0 0 1 0 10H8M9 7l3.5-3.5M9 7l3.5 3.5',
    redo: 'M15 7H9a5 5 0 0 0 0 10h7M15 7l-3.5-3.5M15 7l-3.5 3.5',
    rotate: 'M19 12a7 7 0 1 1-2.2-5.1M19 3.5V8h-4.5',
    move: 'M12 3v18M3 12h18M12 3 9.5 5.5M12 3l2.5 2.5M12 21l-2.5-2.5M12 21l2.5-2.5M3 12l2.5-2.5M3 12l2.5 2.5M21 12l-2.5-2.5M21 12l-2.5 2.5',
    copy: 'M9 9h11v11H9zM5 15H4V4h11v1',
    trash: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5',
    items: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
    info: 'M12 11v6M12 7.5v.5M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z',
    close: 'M6 6l12 12M18 6 6 18',
    share: 'M12 15V4M12 4 8 8M12 4l4 4M5 12v8h14v-8',
    picture: 'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15.5 9v.5',
    help: 'M9 9a3 3 0 1 1 4.5 2.6c-1 .6-1.5 1.1-1.5 2.4M12 17v.5M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z',
    more: 'M5 12h.5M12 12h.5M19 12h.5',
    fit: 'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5',
    select: 'M5 3l14 8-6 2-3 6z',
  };
  const svg = (name) => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ICONS[name]}"/></svg>`;
  const button = (action, icon, label, extra = '') => `<button type="button" class="bp-btn" data-do="${action}" title="${label}" ${extra}>${svg(icon)}<span>${label}</span></button>`;

  // ---- Saved bases (this browser only) ----
  function readStore() {
    try {
      const s = JSON.parse(localStorage.getItem(STORE));
      if (s && Array.isArray(s.bases)) return s;
    } catch (e) { /* nothing saved, or storage is blocked */ }
    return { current: null, bases: [] };
  }
  const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  // ---- Share codes: "1" + compressed, or "0" + plain when the browser can't compress ----
  const toBase64 = (bytes) => {
    let s = '';
    for (const b of bytes) s += String.fromCharCode(b);
    return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  };
  const fromBase64 = (text) => Uint8Array.from(atob(text.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
  const pump = async (bytes, stream) => new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer());

  async function encodeBase(base) {
    const slugs = [...new Set(base.items.map((i) => i.slug))];
    const data = { n: base.name, s: base.size, i: slugs, p: base.items.flatMap((i) => [slugs.indexOf(i.slug), i.x, i.y, i.r]) };
    const bytes = new TextEncoder().encode(JSON.stringify(data));
    if (!window.CompressionStream) return '0' + toBase64(bytes);
    return '1' + toBase64(await pump(bytes, new CompressionStream('deflate-raw')));
  }
  async function decodeBase(code) {
    if (code.length > MAX_CODE || !/^[01][\w-]+$/.test(code)) throw new Error('bad code');
    let bytes = fromBase64(code.slice(1));
    if (code[0] === '1') bytes = await pump(bytes, new DecompressionStream('deflate-raw'));
    const d = JSON.parse(new TextDecoder().decode(bytes));
    const items = [];
    for (let k = 0; k + 3 < d.p.length; k += 4) items.push({ slug: d.i[d.p[k]], x: d.p[k + 1], y: d.p[k + 2], r: d.p[k + 3] });
    return { name: String(d.n || 'Shared base').slice(0, 40), size: d.s, items };
  }
  const codeInUrl = () => (location.hash.match(/^#\/?base-planner\?b=([\w-]+)$/) || [])[1];
  // wiki.js tidies the address while it starts up, so remember a shared link from before that.
  let pendingCode = codeInUrl();

  let closeLast = null;        // stops the previous planner's listeners

  function open(host, wiki) {
    if (closeLast) closeLast();
    const stop = new AbortController();
    closeLast = () => stop.abort();
    const on = (el, type, fn, opts) => el.addEventListener(type, fn, { ...opts, signal: stop.signal });
    const esc = wiki.escapeHtml;
    const code = codeInUrl() || pendingCode;
    pendingCode = null;

    host.innerHTML = '<div class="bp"><p class="bp-loading">Loading items...</p></div>';
    const root = host.firstElementChild;
    wiki.loadItems().then((items) => { if (!stop.signal.aborted) start(items); }).catch((err) => {
      console.error(err);
      root.innerHTML = '<p class="bp-loading">The items could not be loaded. If you opened index.html straight from your computer, open the wiki website instead.</p>';
    });

    function start(ITEMS) {
      const bySlug = new Map(ITEMS.map((it) => [it.slug, it]));
      const SIZES = wiki.plotLevels.map(([side]) => side);
      const placeOf = (slug) => (window.ITEM_POSITIONS || {})[slug] || {};     // measured parts: data/positions.js
      const sizeOf = (slug) => placeOf(slug).size || bySlug.get(slug).size;
      const dims = (slug, r) => {
        const [w, l] = sizeOf(slug).split('x').map(Number);
        return r % 2 ? [l, w] : [w, l];
      };

      root.innerHTML = `
        <header class="bp-bar">
          <button type="button" class="bp-name" data-do="bases" title="Your bases"><span class="bp-name-text"></span><span aria-hidden="true">&#9662;</span></button>
          <em class="wip-tag">WIP</em>
          <span class="bp-saved" role="status"></span>
          <span class="bp-gap"></span>
          ${button('undo', 'undo', 'Undo')}${button('redo', 'redo', 'Redo')}
          <button type="button" class="bp-btn bp-more-btn" data-do="more" title="More" aria-expanded="false">${svg('more')}<span>More</span></button>
          <div class="bp-more">
            <label class="bp-size">Plot <select aria-label="Plot size">${SIZES.map((s, i) => `<option value="${s}">${s} x ${s} (Level ${i + 1})</option>`).join('')}</select></label>
            ${button('clear', 'trash', 'Clear base')}${button('share', 'share', 'Share')}${button('picture', 'picture', 'Save picture')}${button('help', 'help', 'Help')}
          </div>
        </header>
        <aside class="bp-items" aria-label="Items">
          <div class="bp-items-top">
            <div class="bp-search"><input type="search" placeholder="Search all items..." aria-label="Search items" autocomplete="off" />
              <button type="button" class="bp-btn bp-sheet-close" data-do="close-sheets" title="Close">${svg('close')}</button></div>
            <div class="bp-tabs" role="group" aria-label="Item type">${TYPES.map(([t, label], k) => `<button type="button" data-type="${t}"><kbd>${k + 1}</kbd>${label}</button>`).join('')}</div>
            <select class="bp-tier" aria-label="Tier"><option value="">All tiers</option>${wiki.tiers.map((t) => `<option>${t}</option>`).join('')}</select>
          </div>
          <div class="bp-list"></div>
        </aside>
        <div class="bp-stage">
          <canvas tabindex="0" aria-label="Your plot. Pick an item from the list, then click a tile to place it."></canvas>
          <div class="bp-hint" role="status"></div>
          <div class="bp-zoom">
            <button type="button" data-do="zoom-out" title="Zoom out">&minus;</button>
            <button type="button" data-do="fit" title="Fit the whole plot (F)">${svg('fit')}</button>
            <button type="button" data-do="zoom-in" title="Zoom in">+</button>
          </div>
          <div class="bp-toast" role="alert" hidden></div>
        </div>
        <aside class="bp-info" aria-label="Details"></aside>
        <section class="bp-keys" aria-label="Controls"></section>
        <nav class="bp-dock" aria-label="Building tools"></nav>
        <dialog class="bp-dialog"></dialog>`;
      const $ = (sel) => root.querySelector(sel);
      const canvas = $('canvas');
      const g = canvas.getContext('2d');
      const stage = $('.bp-stage');
      const dialog = $('.bp-dialog');

      // ---- State ----
      let base;                       // { id, name, size, items, shared }
      let undo = [];
      let redo = [];
      let selected = new Set();       // placed item objects
      let carry = null;               // { pieces, w, h, move: Set|null, single: slug|null }
      let pointerTile = null;         // where the carried item would go, in tiles (fractions)
      let clipboard = null;
      let gesture = null;
      let view = { scale: 24, x: 0, y: 0 };   // pixels per tile, and where tile (0, 0) is
      let panel = { type: 'Conveyor', tier: '', q: '', recent: [] };
      let fitted = false;
      let hovered = null;             // placed item under the mouse: its name shows in the hint

      // ---- Plot maths ----
      const fits = (x, y, w, h) => x >= 0 && y >= 0 && x + w <= base.size && y + h <= base.size;
      function occupied(skip) {
        const grid = new Uint8Array(base.size * base.size);
        for (const it of base.items) {
          if (skip && skip.has(it)) continue;
          const [w, h] = dims(it.slug, it.r);
          for (let y = it.y; y < it.y + h; y++) for (let x = it.x; x < it.x + w; x++) grid[y * base.size + x] = 1;
        }
        return grid;
      }
      function isFree(grid, x, y, w, h) {
        if (!fits(x, y, w, h)) return false;
        for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) if (grid[j * base.size + i]) return false;
        return true;
      }
      const allFree = (grid, list) => list.every((p) => isFree(grid, p.x, p.y, ...dims(p.slug, p.r)));
      const itemAt = (tx, ty) => base.items.find((it) => {
        const [w, h] = dims(it.slug, it.r);
        return tx >= it.x && ty >= it.y && tx < it.x + w && ty < it.y + h;
      });
      // Items -> a group whose top-left corner is (0, 0).
      function toGroup(list) {
        const x0 = Math.min(...list.map((p) => p.x));
        const y0 = Math.min(...list.map((p) => p.y));
        const pieces = list.map((p) => ({ slug: p.slug, x: p.x - x0, y: p.y - y0, r: p.r }));
        return { x: x0, y: y0, pieces, ...groupSize(pieces) };
      }
      function groupSize(pieces) {
        let w = 0, h = 0;
        for (const p of pieces) {
          const [pw, ph] = dims(p.slug, p.r);
          w = Math.max(w, p.x + pw);
          h = Math.max(h, p.y + ph);
        }
        return { w, h };
      }
      function rotateGroup(group) {   // a quarter turn clockwise
        const pieces = group.pieces.map((p) => {
          const ph = dims(p.slug, p.r)[1];
          return { slug: p.slug, x: group.h - (p.y + ph), y: p.x, r: (p.r + 1) % 4 };
        });
        return { ...group, pieces, w: group.h, h: group.w };
      }
      // Where the carried group lands: centred on the pointer, kept inside the plot.
      function carryPlace() {
        if (!carry || !pointerTile) return null;
        const clamp = (v, size) => Math.max(0, Math.min(base.size - size, v));
        const x = clamp(Math.round(pointerTile.x - carry.w / 2), carry.w);
        const y = clamp(Math.round(pointerTile.y - carry.h / 2), carry.h);
        return carry.pieces.map((p) => ({ slug: p.slug, x: x + p.x, y: y + p.y, r: p.r }));
      }

      // ---- Saving, undo ----
      const snapshot = () => JSON.stringify({ size: base.size, items: base.items });
      function restore(text) {
        const s = JSON.parse(text);
        base.size = s.size;
        base.items = s.items;
        selected.clear();
        carry = null;
      }
      let before = null;              // the base as it was before the change being made
      function begin() { if (before === null) before = snapshot(); }
      function commit() {
        if (before !== null && before !== snapshot()) {
          undo.push(before);
          if (undo.length > 200) undo.shift();
          redo = [];
          save();
        }
        before = null;
        refresh();
      }
      // A shared base stays in the address until it is saved, so refreshing the page doesn't lose it.
      const setUrl = (shareCode) => history.replaceState(history.state, '', `#/base-planner${shareCode ? `?b=${shareCode}` : ''}`);
      function save() {
        if (base.shared) setUrl('');
        base.shared = false;
        const store = readStore();    // read again: another tab may have saved
        const entry = { id: base.id, name: base.name, size: base.size, updated: Date.now(), items: base.items.map((i) => [i.slug, i.x, i.y, i.r]) };
        store.bases = [entry, ...store.bases.filter((b) => b.id !== base.id)];
        store.current = base.id;
        store.facing = facing;
        let ok = true;
        try { localStorage.setItem(STORE, JSON.stringify(store)); } catch (e) { ok = false; }
        $('.bp-saved').textContent = ok ? 'Saved' : 'Not saved';
        if (!ok) toast("This browser won't save your base. Use Share to keep a link to it.");
      }
      // Checks a base from storage or a link, and leaves out anything that can't be on the plot.
      function useBase(data, shared) {
        base = {
          id: data.id || newId(),
          name: String(data.name || 'My base').slice(0, 40),
          size: SIZES.includes(data.size) ? data.size : DEFAULT_SIZE,
          items: [],
          shared: !!shared,
        };
        const list = data.items || [];
        const grid = new Uint8Array(base.size * base.size);
        for (const raw of list) {
          const p = Array.isArray(raw) ? { slug: raw[0], x: raw[1], y: raw[2], r: raw[3] } : raw;
          if (p.slug === 'necrotite-breath') p.slug = 'necrotic-breath';   // renamed; old saves and shared links
          if (!bySlug.has(p.slug) || ![p.x, p.y, p.r].every(Number.isInteger) || p.r < 0 || p.r > 3) continue;
          const [w, h] = dims(p.slug, p.r);
          if (!isFree(grid, p.x, p.y, w, h)) continue;
          for (let y = p.y; y < p.y + h; y++) for (let x = p.x; x < p.x + w; x++) grid[y * base.size + x] = 1;
          base.items.push({ slug: p.slug, x: p.x, y: p.y, r: p.r });
        }
        undo = []; redo = []; before = null; carry = null;
        selected.clear();
        $('.bp-saved').textContent = shared ? 'Not saved yet' : '';
        const lost = list.length - base.items.length;
        if (lost) toast(`${lost} item${lost > 1 ? 's' : ''} could not be loaded and ${lost > 1 ? 'were' : 'was'} left out.`);
        fit();
        refresh();
      }
      const newBase = () => {
        const names = new Set(readStore().bases.map((b) => b.name));
        let n = 1;
        while (names.has(`Base ${n}`)) n++;
        useBase({ name: `Base ${n}`, size: base ? base.size : DEFAULT_SIZE });
        setUrl('');
      };

      // ---- Actions ----
      // The way the last placed, moved or turned item faces. New items start that way; it is saved with the bases.
      let facing = [0, 1, 2, 3].includes(readStore().facing) ? readStore().facing : 0;
      function rememberFacing(list) {
        if (list.length && list.every((p) => p.r === list[0].r)) facing = list[0].r;   // a mixed group has no single direction
      }
      function pick(slug) {
        const r = carry && carry.single ? carry.pieces[0].r : facing;
        const pieces = [{ slug, x: 0, y: 0, r }];
        carry = { pieces, ...groupSize(pieces), move: null, single: slug };
        selected.clear();
        pointerTile = null;
        panel.recent = [slug, ...panel.recent.filter((s) => s !== slug)].slice(0, 5);
        closeSheets();
        drawList();
        refresh();
      }
      function lift(list) {           // pick up placed items to move them
        if (!list.length) return;
        const group = toGroup(list);
        carry = { pieces: group.pieces, w: group.w, h: group.h, move: new Set(list), single: null };
        pointerTile = { x: group.x + group.w / 2, y: group.y + group.h / 2 };
        closeSheets();
        refresh();
      }
      function drop() {               // put down what is being carried
        const list = carryPlace();
        if (!list) return false;
        if (!allFree(occupied(carry.move), list)) { toast("There isn't enough free space there."); return false; }
        begin();
        if (carry.move) {
          const moving = carry.move;
          base.items = base.items.filter((it) => !moving.has(it));
          selected = new Set(list);
          carry = null;
        }
        base.items.push(...list);
        rememberFacing(list);
        commit();
        return true;
      }
      function cancel() {
        carry = null;
        pointerTile = null;
        gesture = null;
        drawList();
        refresh();
      }
      function rotate() {
        if (carry) { Object.assign(carry, rotateGroup(carry)); refresh(); return; }
        if (!selected.size) return;
        const old = toGroup([...selected]);
        const turned = rotateGroup(old);
        const clamp = (v, size) => Math.max(0, Math.min(base.size - size, v));
        // Keep the middle in place; with odd sizes try the spots next to it too.
        const x = Math.floor(old.x + (old.w - turned.w) / 2);
        const y = Math.floor(old.y + (old.h - turned.h) / 2);
        const grid = occupied(selected);
        for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [1, 1], [-1, 0], [0, -1]]) {
          const px = clamp(x + dx, turned.w), py = clamp(y + dy, turned.h);
          const list = turned.pieces.map((p) => ({ ...p, x: px + p.x, y: py + p.y }));
          if (!allFree(grid, list)) continue;
          begin();
          base.items = base.items.filter((it) => !selected.has(it)).concat(list);
          selected = new Set(list);
          rememberFacing(list);
          commit();
          return;
        }
        toast("There isn't enough space to rotate here. Move it first.");
      }
      function remove() {
        if (carry && carry.move) { selected = carry.move; carry = null; }
        if (!selected.size) return;
        begin();
        base.items = base.items.filter((it) => !selected.has(it));
        selected.clear();
        commit();
      }
      function clearBase() {          // no "are you sure": Undo brings it all back
        closeSheets();
        if (!base.items.length) return;
        begin();
        base.items = [];
        selected.clear();
        carry = null;
        commit();
        drawList();
        toast('Base cleared. Press Undo to bring it back.');
      }
      function copy() {
        if (!selected.size) return;
        clipboard = toGroup([...selected]);
        paste();
      }
      function paste() {
        if (!clipboard) return;
        const one = clipboard.pieces.length === 1 ? clipboard.pieces[0].slug : null;
        carry = { pieces: clipboard.pieces, w: clipboard.w, h: clipboard.h, move: null, single: one };
        pointerTile = null;
        selected.clear();
        closeSheets();
        drawList();
        refresh();
      }
      function nudge(dx, dy) {
        const list = [...selected].map((p) => ({ ...p, x: p.x + dx, y: p.y + dy }));
        if (!list.length || !allFree(occupied(selected), list)) return;
        begin();
        base.items = base.items.filter((it) => !selected.has(it)).concat(list);
        selected = new Set(list);
        rememberFacing(list);
        commit();
      }
      function step(from, to) {
        if (gesture) return;
        if (!from.length) return;
        $('.bp-toast').hidden = true;
        to.push(snapshot());
        restore(from.pop());
        save();
        refresh();
      }
      function resizePlot(size) {
        if (base.items.length) {
          const all = toGroup(base.items);
          if (all.w > size || all.h > size) { toast(`Your base is ${all.w} x ${all.h} tiles, so it doesn't fit on a ${size} x ${size} plot.`); refresh(); return; }
          begin();
          const dx = Math.min(0, size - (all.x + all.w)), dy = Math.min(0, size - (all.y + all.h));
          base.items = base.items.map((p) => ({ ...p, x: p.x + dx, y: p.y + dy }));
        } else begin();
        selected.clear();
        carry = null;
        base.size = size;
        commit();
        fit();
      }

      // ---- Drawing ----
      const images = new Map();
      function iconOf(slug) {
        let img = images.get(slug);
        if (!img) {
          img = new Image();
          img.onload = dirty;
          img.src = bySlug.get(slug).icon;
          images.set(slug, img);
        }
        return img;
      }
      const colorOf = (it) => (CONVEYOR_LOOKS[it.slug] || [TYPE_COLORS[it.type]])[0];
      // Belts that carry ore straight to their front.
      const isBelt = (it) => it.type === 'Conveyor' && it.conveyorSpeed > 0 && !/Ramp|Teleport|Converter|Reversible/.test(it.name);
      function drawPiece(c, p, s, look) {
        const it = bySlug.get(p.slug);
        const [w, h] = dims(p.slug, p.r);
        const [iw, il] = dims(p.slug, 0);
        const color = look === 'bad' ? '#ff5b5b' : look === 'ok' ? '#6fe08a' : colorOf(it);
        const gap = Math.min(1, s * 0.04);
        c.save();
        c.translate((p.x + w / 2) * s, (p.y + h / 2) * s);
        c.globalAlpha = look ? 0.85 : 1;
        c.fillStyle = '#16242f';
        c.fillRect(-w * s / 2 + gap, -h * s / 2 + gap, w * s - gap * 2, h * s - gap * 2);
        c.globalAlpha = look ? 0.4 : it.type === 'Conveyor' ? 0.34 : 0.26;
        c.fillStyle = color;
        c.fillRect(-w * s / 2 + gap, -h * s / 2 + gap, w * s - gap * 2, h * s - gap * 2);
        c.globalAlpha = 1;
        c.lineWidth = Math.max(1, s * 0.05);
        c.strokeStyle = color;
        if (placeOf(p.slug).raised || (/^Raised/.test(it.name) && it.type === 'Conveyor')) c.setLineDash([s * 0.22, s * 0.14]);   // raised: dashed edge
        c.strokeRect(-w * s / 2 + gap + c.lineWidth / 2, -h * s / 2 + gap + c.lineWidth / 2, w * s - gap * 2 - c.lineWidth, h * s - gap * 2 - c.lineWidth);
        c.setLineDash([]);
        const conveyor = it.type === 'Conveyor';
        const turn = p.r * Math.PI / 2;
        const thin = conveyor && iw !== il && Math.min(iw, il) === 1 && isBelt(it);   // half belts: icon on one tile, arrow on the other
        const img = iconOf(p.slug);
        const d = Math.min(w, h) * s * (conveyor && !thin && iw > 1 ? 0.76 : 0.92);
        // Icons always stay upright. On belts they sit a little back, to leave room for the arrow.
        const back = conveyor && iw > 1 && !thin ? 0.14 * s : 0;
        const ix = (thin && w > h ? -0.5 * s : 0) + Math.sin(turn) * back;
        const iy = (thin && h > w ? -0.5 * s : 0) - Math.cos(turn) * back;
        const { sell, raised, raisedIn, raisedOut, fuel, belt: lane, beltWidth } = placeOf(p.slug);
        if (lane) drawParts(c, p, s);
        if (!fuel && img.complete && img.naturalWidth) {
          if (lane) {                 // beside the belt, so the belt and beams stay clear
            const left = Math.min(...lane.map(([x]) => x)) - beltWidth / 2;
            const right = iw - Math.max(...lane.map(([x]) => x)) - beltWidth / 2;
            const room = Math.max(left, right);
            const size = (room ? Math.min(il, room * (room > 1 ? 1 : 1.3)) : 0.95) * s;
            const px = ((room ? (left >= right ? room / 2 : iw - room / 2) : iw / 2) - iw / 2) * s;
            c.drawImage(img, px * Math.cos(turn) - size / 2, px * Math.sin(turn) - size / 2, size, size);
          } else c.drawImage(img, ix - d / 2, iy - d / 2, d, d);
        }
        if (!lane) drawParts(c, p, s);
        // A cell that takes ore: a bright box with its name in it.
        const cell = ([x, y, cw, cl], rgb, name, up) => {
          c.save();
          c.rotate(turn);
          const [sx, sy, sw, sl] = [(x - iw / 2) * s, (y - il / 2) * s, cw * s, cl * s];
          const edge = Math.max(1.5, s * 0.1);
          c.fillStyle = `rgba(${rgb},.3)`;
          c.fillRect(sx, sy, sw, sl);
          c.strokeStyle = `rgb(${rgb})`;
          c.lineWidth = edge;
          c.strokeRect(sx + edge / 2, sy + edge / 2, sw - edge, sl - edge);
          c.translate(sx + sw / 2, sy + sl / 2 - up * s);
          c.rotate(-turn);
          const size = s * 0.5;
          if (fuel) {                 // the icon sits under the name, whichever way the item is turned
            const d = (size >= 8 ? 1.1 : 1.5) * s;
            if (img.complete && img.naturalWidth) c.drawImage(img, -d / 2, (size >= 8 ? 0.35 * s : 0) - d / 2, d, d);
            c.translate(0, -0.38 * s);
          }
          if (size >= 8) {
            c.font = `900 ${size}px system-ui, sans-serif`;
            c.textAlign = 'center';
            c.textBaseline = 'middle';
            c.lineWidth = size * 0.28;
            c.strokeStyle = 'rgba(8,16,23,.95)';
            c.strokeText(name, 0, 0);
            c.fillStyle = `rgb(${rgb})`;
            c.fillText(name, 0, 0);
          }
          c.restore();
        };
        if (sell) cell(sell, '255,211,107', 'SELL', sell[3] > 1 ? 0.34 : 0);   // leaves room for the arrow at the front
        if (fuel) cell(fuel, '255,138,61', 'FUEL', 0);
        // The arrow points to the item's front (down the screen at r = 0).
        if (!lane) {                  // upgraders with a known belt show their direction on it instead (drawParts)
        c.save();
        c.translate(thin && w > h ? 0.5 * s : 0, thin && h > w ? 0.5 * s : 0);
        c.rotate(turn);
        c.lineCap = 'round';
        c.lineJoin = 'round';
        const big = isBelt(it);
        const half = (sell ? 0.36 : !big ? 0.26 : iw === 1 ? 0.25 : thin ? 0.3 : 0.48) * s;
        // On a furnace the arrow is in the selling cell, or just behind it if the cell is only 1 tile long.
        if (sell) c.translate((sell[0] + sell[2] / 2 - iw / 2) * s, 0);
        const at = (sell ? (sell[3] > 1 ? il / 2 - 0.42 : sell[1] - il / 2 - 0.35) : thin ? 0 : il / 2 - (big && iw > 1 ? 0.34 : 0.22)) * s;
        c.beginPath();
        c.moveTo(-half, at - half * 0.45);
        c.lineTo(0, at + half * 0.45);
        c.lineTo(half, at - half * 0.45);
        c.strokeStyle = 'rgba(0,0,0,.8)';
        c.lineWidth = Math.max(2.5, s * 0.19);
        c.stroke();
        c.strokeStyle = big ? '#fff' : '#ffd36b';
        c.lineWidth = Math.max(1.2, s * 0.1);
        c.stroke();
        c.restore();
        }
        // A short name on the edge away from the arrow, once it is big enough to read.
        const tag = conveyor ? (CONVEYOR_LOOKS[p.slug] || [])[1] : raised ? 'Raised' : raisedIn ? 'Raised in' : raisedOut && 'Raised out';
        const font = s * 0.36;
        if (tag && font >= 8) {
          c.font = `800 ${font}px system-ui, sans-serif`;
          c.textAlign = 'center';
          c.textBaseline = 'middle';
          let [tx, tagW, tagH, mid] = [0, w, h, 0];
          if (fuel && lane) {         // on the belt, so the FUEL cell stays clear
            const off = lane[0][0] - iw / 2;
            [tx, mid] = [Math.cos(turn) * off * s, Math.sin(turn) * off * s];
            [tagW, tagH] = p.r % 2 ? [il, beltWidth] : [beltWidth, il];
          }
          const ty = mid + (p.r === 2 ? 1 : -1) * (raisedOut && p.r % 2 === 0 ? -1 : 1) * (tagH * s / 2 - font * 0.72 - (tag === 'Receiver' ? s * 0.24 : 0));   // Receivers have a wall there
          const tw = Math.min(c.measureText(tag).width + font * 0.5, tagW * s - gap * 2);
          c.fillStyle = 'rgba(8,16,23,.88)';
          c.fillRect(tx - tw / 2, ty - font * 0.6, tw, font * 1.2);
          c.fillStyle = color;
          c.fillText(tag, tx, ty + font * 0.05, tw - font * 0.3);
        }
        c.restore();
      }
      // The belt and upgrade beams of an upgrader, where they really are (data/positions.js).
      // Called with the middle of the item as (0, 0).
      function drawParts(c, p, s) {
        const { belt: lane, beltWidth, beams, looks, walls, round, outline, lanes, drops } = placeOf(p.slug);
        if (!lane && !beams && !walls && !drops) return;
        const [iw, il] = dims(p.slug, 0);
        const turn = p.r * Math.PI / 2;
        c.save();
        c.rotate(turn);
        c.scale(s, s);
        c.translate(-iw / 2, -il / 2);
        c.lineCap = 'butt';
        c.lineJoin = 'miter';
        if (lane) {
          const path = (width, color) => {
            c.beginPath();
            lane.forEach(([x, y], k) => (k ? c.lineTo(x, y) : c.moveTo(x, y)));
            c.lineWidth = width;
            c.strokeStyle = color;
            c.stroke();
          };
          if (outline) {
            c.beginPath();
            outline.forEach(([x, y], k) => (k ? c.lineTo(x, y) : c.moveTo(x, y)));
            c.closePath();
            c.fillStyle = '#12344c';
            c.fill();
            c.lineWidth = 0.07;
            c.strokeStyle = 'rgba(126,200,255,.9)';
            c.stroke();
          } else {
            path(beltWidth, 'rgba(126,200,255,.9)');
            path(beltWidth - 0.14, '#12344c');
          }
          // Arrows along the belt.
          const wing = beltWidth > 1 && !lanes ? 0.5 : 0.28;
          let next = 0.35;
          for (const way of lanes || [lane]) for (let k = 1; k < way.length; k++) {
            const [[x0, y0], [x1, y1]] = [way[k - 1], way[k]];
            const long = Math.hypot(x1 - x0, y1 - y0);
            const [dx, dy] = [(x1 - x0) / long, (y1 - y0) / long];
            const curve = way.length > 3;                          // arrows keep an even distance all the way round
            if (k === 1) next = 0.35;
            let at = curve ? next : 0.35;
            for (; at < long; at += 1) {
              if (!curve && k < way.length - 1 && at > long - 1) break;      // leave the corner free
              if (!curve && k > 1 && at < 1) continue;
              const [cx, cy] = [x0 + dx * at, y0 + dy * at];
              const h = wing * 0.42;
              c.beginPath();
              c.moveTo(cx - dx * h - dy * wing, cy - dy * h + dx * wing);
              c.lineTo(cx + dx * h, cy + dy * h);
              c.lineTo(cx - dx * h + dy * wing, cy - dy * h - dx * wing);
              c.lineWidth = 0.1;
              c.strokeStyle = 'rgba(255,255,255,.75)';
              c.stroke();
            }
            next = at - long;
          }
        }
        const spots = [];
        for (const [b, real] of [...(looks || []).map((v) => [v, false]), ...(beams || []).map((v) => [v, true])]) {
          const line = (from, to) => {
            for (const [width, color] of real ? [[0.24, 'rgba(8,16,23,.85)'], [0.14, '#ff6ad5']] : [[0.06, 'rgba(190,205,214,.5)']]) {
              c.beginPath();
              c.moveTo(...from);
              c.lineTo(...to);
              c.lineWidth = width;
              c.strokeStyle = color;
              c.stroke();
            }
          };
          if (typeof b === 'number') {
            const [x, y] = lane[0];
            line([x - beltWidth / 2, y + b], [x + beltWidth / 2, y + b]);
            if (real) spots.push([x + beltWidth / 2 + 0.32, y + b]);
          } else if (Array.isArray(b[0]) && b.length === 2) line(b[0], b[1]);
          else {
            c.fillStyle = 'rgba(255,106,213,.5)';
            c.beginPath();
            if (Array.isArray(b[0])) { b.forEach(([x, y], k) => (k ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); }
            else if (round) c.ellipse(b[0] + b[2] / 2, b[1] + b[3] / 2, b[2] / 2, b[3] / 2, 0, 0, Math.PI * 2);
            else c.rect(...b);
            c.fill();
            c.lineWidth = 0.07;
            c.strokeStyle = '#ff9ae4';
            c.stroke();
          }
        }
        for (const wall of walls || []) {
          for (const [width, color] of [[0.3, 'rgba(8,16,23,.9)'], [0.18, '#a9a3ad']]) {
            c.beginPath();
            wall.forEach(([x, y], k) => (k ? c.lineTo(x, y) : c.moveTo(x, y)));
            c.lineWidth = width;
            c.strokeStyle = color;
            c.stroke();
          }
        }
        // Where a dropper's ore lands: a box as big as the ore, with a line to the dropper.
        for (const [x, y] of drops || []) {
          const ore = Number(bySlug.get(p.slug).oreSize) / 3;
          for (const [width, color] of [[0.2, 'rgba(8,16,23,.85)'], [0.1, '#8dff7a']]) {
            c.lineWidth = width;
            c.strokeStyle = color;
            c.beginPath();
            c.moveTo(x, il - 0.05);
            c.lineTo(x, y - ore / 2);
            c.stroke();
            c.strokeRect(x - ore / 2, y - ore / 2, ore, ore);
          }
          c.fillStyle = 'rgba(141,255,122,.45)';
          c.fillRect(x - ore / 2, y - ore / 2, ore, ore);
        }
        // Number the beams when there are several, in the order ore reaches them.
        const size = s * 0.46;
        const label = (text, x, y, color) => {
          c.save();
          c.translate(x, y);
          c.rotate(-turn);
          c.scale(1 / s, 1 / s);
          c.font = `900 ${size}px system-ui, sans-serif`;
          c.textAlign = 'center';
          c.textBaseline = 'middle';
          c.lineWidth = size * 0.28;
          c.lineJoin = 'round';
          c.strokeStyle = 'rgba(8,16,23,.95)';
          c.strokeText(text, 0, 0);
          c.fillStyle = color;
          c.fillText(text, 0, 0);
          c.restore();
        };
        if (size >= 8) {
          if (spots.length > 1) spots.forEach(([x, y], k) => label(String(k + 1), x, y, '#ffb0ea'));
        }
        c.restore();
      }
      function drawBase(c, s, skip) {
        c.fillStyle = '#0d1720';
        c.fillRect(0, 0, base.size * s, base.size * s);
        for (let i = 0; i <= base.size; i++) {
          c.strokeStyle = i % 5 ? 'rgba(147,168,177,.16)' : 'rgba(147,168,177,.38)';
          c.lineWidth = 1;
          c.beginPath();
          c.moveTo(i * s, 0); c.lineTo(i * s, base.size * s);
          c.moveTo(0, i * s); c.lineTo(base.size * s, i * s);
          c.stroke();
        }
        const shown = base.items.filter((p) => !skip || !skip.has(p));
        for (const p of shown) drawPiece(c, p, s);
        // Beams and ore landing spots that reach past their item go on top of its neighbours.
        for (const p of shown) {
          if (!placeOf(p.slug).drops && (!placeOf(p.slug).beams || placeOf(p.slug).belt)) continue;
          const [w, h] = dims(p.slug, p.r);
          c.save();
          c.translate((p.x + w / 2) * s, (p.y + h / 2) * s);
          drawParts(c, p, s);
          c.restore();
        }
      }
      let frame = 0;
      function dirty() { if (!frame) frame = requestAnimationFrame(draw); }
      function draw() {
        frame = 0;
        if (!root.isConnected || !base) return;
        const dpr = window.devicePixelRatio || 1;
        g.setTransform(dpr, 0, 0, dpr, 0, 0);
        g.clearRect(0, 0, canvas.width, canvas.height);
        g.translate(view.x, view.y);
        const s = view.scale;
        drawBase(g, s, carry && carry.move);
        g.strokeStyle = '#f2b84b';
        g.lineWidth = 2;
        g.strokeRect(-1, -1, base.size * s + 2, base.size * s + 2);
        g.lineWidth = Math.max(2, s * 0.1);
        for (const p of selected) {
          if (carry) break;
          const [w, h] = dims(p.slug, p.r);
          g.strokeRect(p.x * s + 1, p.y * s + 1, w * s - 2, h * s - 2);
        }
        const ghost = carryPlace();
        if (ghost) {
          const ok = allFree(occupied(carry.move), ghost);
          for (const p of ghost) drawPiece(g, p, s, ok ? 'ok' : 'bad');
        }
        if (gesture && gesture.kind === 'box') {
          const { from, to } = gesture;
          g.fillStyle = 'rgba(242,184,75,.15)';
          g.lineWidth = 1.5;
          g.fillRect(from.x * s, from.y * s, (to.x - from.x) * s, (to.y - from.y) * s);
          g.strokeRect(from.x * s, from.y * s, (to.x - from.x) * s, (to.y - from.y) * s);
        }
      }

      // ---- View: zoom and pan ----
      function keepInView() {         // at least a bit of the plot always stays on screen
        const side = base.size * view.scale, edge = 60;
        view.x = Math.max(edge - side, Math.min(stage.clientWidth - edge, view.x));
        view.y = Math.max(edge - side, Math.min(stage.clientHeight - edge, view.y));
        dirty();
      }
      function fit() {
        const w = stage.clientWidth, h = stage.clientHeight;
        if (!w || !h) return;
        const top = 12, bottom = 52;  // leaves room for the zoom buttons
        view.scale = Math.max(SPEEDS.minZoom, Math.min((w - 24) / base.size, (h - top - bottom) / base.size));
        view.x = (w - base.size * view.scale) / 2;
        view.y = top + (h - top - bottom - base.size * view.scale) / 2;
        fitted = true;
        dirty();
      }
      function zoomAt(px, py, factor) {
        const next = Math.max(SPEEDS.minZoom, Math.min(SPEEDS.maxZoom, view.scale * factor));
        const k = next / view.scale;
        view.x = px - (px - view.x) * k;
        view.y = py - (py - view.y) * k;
        view.scale = next;
        fitted = false;
        keepInView();
      }
      const zoomMiddle = (f) => zoomAt(stage.clientWidth / 2, stage.clientHeight / 2, f);
      const resizer = new ResizeObserver(() => {
        const dpr = window.devicePixelRatio || 1;
        canvas.width = Math.round(stage.clientWidth * dpr);
        canvas.height = Math.round(stage.clientHeight * dpr);
        if (!base) return;
        if (fitted) fit(); else keepInView();
        draw();                       // right away, so the plot doesn't blink
      });
      resizer.observe(stage);
      stop.signal.addEventListener('abort', () => resizer.disconnect());

      // ---- Mouse and touch ----
      // gesture.kind: 'pan' | 'line' (place a row) | 'box' (select) | 'drag' (move) | 'tap' (undecided) | 'pinch'
      const pointers = new Map();
      const spot = (e) => {
        const b = canvas.getBoundingClientRect();
        return { px: e.clientX - b.left, py: e.clientY - b.top };
      };
      const toTile = ({ px, py }) => ({ x: (px - view.x) / view.scale, y: (py - view.y) / view.scale });
      let spaceDown = false;

      // A row of the same item from where the press started to the pointer, along one axis.
      function layLine(tile) {
        const { slug } = carry.pieces[0];
        const from = gesture.from;
        const dx = tile.x - from.x, dy = tile.y - from.y;
        const across = Math.abs(dx) > Math.abs(dy);
        const far = Math.max(Math.abs(dx), Math.abs(dy));
        let r = gesture.r;
        // A row of belts points the way it was dragged.
        if (isBelt(bySlug.get(slug)) && far > 0.8) r = across ? (dx > 0 ? 3 : 1) : (dy > 0 ? 0 : 2);
        const [w, h] = dims(slug, r);
        const clamp = (v, size) => Math.max(0, Math.min(base.size - size, v));
        const x0 = clamp(Math.round(from.x - w / 2), w), y0 = clamp(Math.round(from.y - h / 2), h);
        const size = across ? w : h;
        const sign = (across ? dx : dy) < 0 ? -1 : 1;
        const end = across ? tile.x : tile.y;
        const start = across ? x0 : y0;
        base.items = gesture.items.slice();
        const grid = occupied();
        for (let n = 0; n <= base.size; n++) {
          const at = start + sign * n * size;
          // Stop once the next one would start past the pointer.
          if (n && (sign > 0 ? at > end : at + size < end)) break;
          const p = { slug, x: across ? at : x0, y: across ? y0 : at, r };
          if (!isFree(grid, p.x, p.y, w, h)) continue;
          base.items.push(p);
        }
        carry.pieces = [{ slug, x: 0, y: 0, r }];
        Object.assign(carry, groupSize(carry.pieces));
        pointerTile = tile;
        if (base.items.length === gesture.items.length && !gesture.told) { gesture.told = true; toast("There isn't enough free space there."); }
        dirty();
      }
      function startLine(tile) {
        begin();
        gesture = { kind: 'line', from: tile, items: base.items, r: carry.pieces[0].r };
        layLine(tile);
      }

      function pointerDown(e) {
        if (e.target !== canvas) return;
        canvas.focus({ preventScroll: true });
        closeSheets();
        const p = spot(e);
        pointers.set(e.pointerId, p);
        try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* the pointer is already gone */ }
        const tile = toTile(p);
        const touch = e.pointerType === 'touch';
        if (pointers.size === 2) {    // second finger: zoom instead, and drop what the first one started
          endGesture(true);
          const [a, b] = [...pointers.values()];
          gesture = { kind: 'pinch', dist: Math.hypot(a.px - b.px, a.py - b.py), mid: { px: (a.px + b.px) / 2, py: (a.py + b.py) / 2 } };
          return;
        }
        if (pointers.size > 2) return;
        if (e.button === 1 || e.button === 2 || spaceDown) { gesture = { kind: 'pan', last: p }; return; }
        if (touch) { gesture = { kind: 'tap', start: p, last: p, from: tile, hit: itemAt(tile.x, tile.y) }; return; }
        if (carry) {
          pointerTile = tile;
          if (carry.single && !carry.move) startLine(tile);
          else { drop(); gesture = null; }
          return;
        }
        const hit = itemAt(tile.x, tile.y);
        const add = e.shiftKey || e.ctrlKey || e.metaKey;
        if (!hit) {
          gesture = { kind: 'box', from: tile, to: tile, keep: add ? new Set(selected) : new Set() };
          if (!add) selected.clear();
        } else {
          if (add && selected.has(hit)) selected.delete(hit);
          else if (add) selected.add(hit);
          else if (!selected.has(hit)) selected = new Set([hit]);
          gesture = add ? null : { kind: 'tap', start: p, last: p, from: tile, hit, mouse: true };
        }
        refresh();
      }
      function startDrag(from) {
        const list = [...selected];
        const group = toGroup(list);
        lift(list);
        // Keep hold of the spot that was grabbed.
        gesture = { kind: 'drag', dx: group.x + group.w / 2 - from.x, dy: group.y + group.h / 2 - from.y };
      }
      function pointerMove(e) {
        const p = spot(e);
        const known = pointers.has(e.pointerId);
        if (known) pointers.set(e.pointerId, p);
        const tile = toTile(p);
        if (!gesture) {
          if (carry && e.pointerType !== 'touch') { pointerTile = tile; dirty(); }
          else if (!carry && itemAt(tile.x, tile.y) !== hovered) { hovered = itemAt(tile.x, tile.y); drawHint(); }
          return;
        }
        if (!known) return;
        if (gesture.kind === 'pinch') {
          if (pointers.size < 2) return;
          const [a, b] = [...pointers.values()];
          const dist = Math.hypot(a.px - b.px, a.py - b.py);
          const mid = { px: (a.px + b.px) / 2, py: (a.py + b.py) / 2 };
          view.x += mid.px - gesture.mid.px;
          view.y += mid.py - gesture.mid.py;
          zoomAt(mid.px, mid.py, dist / (gesture.dist || 1));
          gesture.dist = dist;
          gesture.mid = mid;
          return;
        }
        if (gesture.kind === 'tap') {
          if (Math.hypot(p.px - gesture.start.px, p.py - gesture.start.py) < (gesture.mouse ? 4 : 9)) return;
          const { from, hit, last } = gesture;
          if (carry && !gesture.mouse && carry.single && isBelt(bySlug.get(carry.single))) startLine(from);   // one finger draws belts
          else if (!carry && hit && selected.has(hit)) startDrag(from);
          else gesture = { kind: 'pan', last };
        }
        if (gesture.kind === 'pan') {
          view.x += p.px - gesture.last.px;
          view.y += p.py - gesture.last.py;
          gesture.last = p;
          fitted = false;
          keepInView();
        } else if (gesture.kind === 'line') layLine(tile);
        else if (gesture.kind === 'drag') { pointerTile = { x: tile.x + gesture.dx, y: tile.y + gesture.dy }; dirty(); }
        else if (gesture.kind === 'box') {
          gesture.to = tile;
          const x0 = Math.min(gesture.from.x, tile.x), x1 = Math.max(gesture.from.x, tile.x);
          const y0 = Math.min(gesture.from.y, tile.y), y1 = Math.max(gesture.from.y, tile.y);
          selected = new Set(gesture.keep);
          for (const it of base.items) {
            const [w, h] = dims(it.slug, it.r);
            if (it.x < x1 && it.x + w > x0 && it.y < y1 && it.y + h > y0) selected.add(it);
          }
          dirty();
        }
      }
      function endGesture(cancelled) {
        const done = gesture;
        gesture = null;
        if (!done) return;
        if (done.kind === 'line') {
          if (cancelled) { base.items = done.items; before = null; } else { rememberFacing(carry.pieces); commit(); }
          pointerTile = null;         // no red preview on top of what was just placed
        } else if (done.kind === 'drag') {
          if (cancelled || !drop()) { carry = null; pointerTile = null; }   // no room: it goes back
        } else if (done.kind === 'tap' && !cancelled) {
          if (done.mouse) { if (selected.size > 1) selected = new Set([done.hit]); }
          else if (carry) {
            pointerTile = done.from;
            const placed = drop();
            if (placed && carry) pointerTile = null;      // ready to place another one
          } else if (done.hit) selected = selected.size === 1 && selected.has(done.hit) ? new Set() : new Set([done.hit]);
          else selected.clear();
        }
        refresh();
      }
      function pointerUp(e, cancelled) {
        if (!pointers.delete(e.pointerId)) return;
        if (gesture && gesture.kind === 'pinch') { if (!pointers.size) gesture = null; return; }
        endGesture(cancelled);
      }
      on(stage, 'pointerdown', pointerDown);
      on(stage, 'pointermove', pointerMove);
      on(stage, 'pointerup', (e) => pointerUp(e, false));
      on(stage, 'pointercancel', (e) => pointerUp(e, true));
      on(canvas, 'pointerleave', () => { hovered = null; drawHint(); if (!gesture && carry && !carry.move) { pointerTile = null; dirty(); } });
      on(canvas, 'contextmenu', (e) => e.preventDefault());
      on(canvas, 'wheel', (e) => {
        e.preventDefault();
        const p = spot(e);
        zoomAt(p.px, p.py, Math.exp(-Math.max(-100, Math.min(100, e.deltaY)) * 0.0022));
      }, { passive: false });

      // ---- Keyboard ----
      on(document, 'keydown', (e) => {
        if (!root.isConnected || dialog.open || document.querySelector('dialog[open]')) return;
        if (e.target.matches('input, select, textarea')) { if (e.key === 'Escape') e.target.blur(); return; }
        const key = e.key.toLowerCase();
        let used = true;
        if (e.ctrlKey || e.metaKey) {
          if (key === 'z') e.shiftKey ? step(redo, undo) : step(undo, redo);
          else if (key === 'y') step(redo, undo);
          else if (key === 'c' && selected.size) copy();
          else if (key === 'v' && clipboard) paste();
          else if (key === 'a') { carry = null; selected = new Set(base.items); refresh(); }
          else used = false;
        } else if (key === 'r') rotate();
        else if (key === 'delete' || key === 'backspace') remove();
        else if (key === 'q' || key === 'escape') { if (carry) cancel(); else { selected.clear(); closeSheets(); refresh(); } }
        else if (key === 'm') lift([...selected]);
        else if (key === 'f') fit();
        else if (key >= '1' && key <= String(TYPES.length) && !e.altKey) {
          if (document.activeElement.matches('.bp-tabs button')) document.activeElement.blur();   // or the last clicked one keeps its outline
          showType(TYPES[key - 1][0]);
        }
        else if (key === ' ' && !e.target.matches('button')) spaceDown = true;
        else if (key.startsWith('arrow') && selected.size) nudge((key === 'arrowright') - (key === 'arrowleft'), (key === 'arrowdown') - (key === 'arrowup'));
        else used = false;
        if (used) e.preventDefault();
      });
      on(document, 'keyup', (e) => { if (e.key === ' ') spaceDown = false; });
      on(window, 'blur', () => { spaceDown = false; });

      // ---- Item list ----
      function drawList() {
        const q = panel.q.trim().toLowerCase();
        root.querySelectorAll('.bp-tabs button').forEach((b) => b.setAttribute('aria-pressed', String(!q && b.dataset.type === panel.type)));
        const list = ITEMS.filter((it) => (q ? it.name.toLowerCase().includes(q) : it.type === panel.type) && (!panel.tier || it.rarity === panel.tier));
        const held = carry && carry.single;
        const card = (it) => `
          <button type="button" class="bp-card" data-slug="${it.slug}" aria-pressed="${held === it.slug}" style="--tier: ${wiki.tierColors[it.rarity]}${it.type === 'Conveyor' ? `; --look: ${colorOf(it)}` : ''}" title="${esc(it.name)}">
            <img src="${esc(it.icon)}" alt="" loading="lazy" width="48" height="48" />
            <span class="bp-card-name">${esc(it.name)}</span><small>${sizeOf(it.slug).replace('x', ' x ')}</small>
          </button>`;
        const recent = panel.recent.length && !q ? `<h3>Recent</h3><div class="bp-grid is-recent">${panel.recent.map((s) => card(bySlug.get(s))).join('')}</div>` : '';
        const box = $('.bp-list');
        const top = box.scrollTop;
        box.innerHTML = `${recent}${recent ? `<h3>${TYPES.find(([t]) => t === panel.type)[1]}</h3>` : ''}
          ${list.length ? `<div class="bp-grid">${list.map(card).join('')}</div>` : '<p class="muted">No items match.</p>'}`;
        box.scrollTop = top;
      }
      function showType(type) {
        panel.type = type;
        panel.q = '';
        $('.bp-search input').value = '';
        drawList();
        $('.bp-list').scrollTop = 0;
      }
      on($('.bp-items'), 'click', (e) => {
        const tab = e.target.closest('[data-type]');
        const card = e.target.closest('[data-slug]');
        if (tab) {
          showType(tab.dataset.type);
        } else if (card) {
          if (carry && carry.single === card.dataset.slug && !carry.move) cancel();
          else pick(card.dataset.slug);
        }
      });
      on($('.bp-search input'), 'input', (e) => { panel.q = e.target.value; drawList(); });
      on($('.bp-tier'), 'change', (e) => { panel.tier = e.target.value; drawList(); });

      // ---- Details panel, buttons and hints ----
      const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
      function partsHtml(slug) {      // the measured belt and beams in words, for upgraders
        const { belt: lane, beltWidth, beams, check, raisedIn, raisedOut, fuel, walls, fits, looks, note, wide, drags, drops } = placeOf(slug);
        if (drops) {
          const away = Math.round((drops[0][1] - dims(slug, 0)[1]) * 100) / 100;
          return `<h3>Where its ore lands</h3><p class="bp-small">The green ${drops.length > 1 ? 'boxes show' : 'box shows'} where the ore lands and how big it is: about ${away} tiles in front of the dropper.</p>`;
        }
        if (!beams && lane && check !== undefined) return `<h3>Conveyor</h3><dl><dt>Conveyor</dt><dd>${beltWidth} wide</dd></dl><p class="bp-small muted">The beam isn't shown yet. ${esc(check)}</p>${fits && !walls ? `<p class="bp-warn">Only ore of size ${fits} or smaller fits through it.</p>` : ''}${note ? `<p class="bp-small">${esc(note)}</p>` : ''}`;
        if (!beams) return note ? `<p class="bp-small">${esc(note)}</p>` : '';
        const at = !lane || lane.length > 3 ? [] : beams.map((b) => (typeof b === 'number' ? b : Array.isArray(b[0]) ? null : `${b[1]} to ${Math.round((b[1] + b[3]) * 100) / 100}`)).filter((v) => v !== null);
        return `<h3>Conveyor and beams</h3><dl>
            ${lane ? `<dt>Conveyor</dt><dd>${wide || `${beltWidth} wide`}</dd>` : ''}
            ${at.length ? `<dt>Beam${at.length > 1 ? 's' : ''}, in tiles from where ore goes in</dt><dd>${[...new Set(at)].join(', ')}</dd>` : ''}</dl>
          ${fuel ? '<p class="bp-small">The orange FUEL box is where the ore that powers it goes. Coal powers it, Firecrystal overcharges it.</p>' : ''}
          ${note ? `<p class="bp-small">${esc(note)}</p>` : ''}
          ${looks ? '<p class="bp-small">Only the pink beam upgrades the ore. The thin grey ones are just for looks.</p>' : ''}
          ${fits && !walls ? `<p class="bp-warn">Only ore of size ${fits} or smaller fits through it.</p>` : ''}
          ${fits && walls ? `<p class="bp-small">The grey line is a wall. Ore up to size ${fits} fits under it. Bigger ore slides along it to the side.</p>` : ''}
          ${drags ? `<p class="bp-warn">Ore can drag on the ${drags} wall (going the way ore moves), stop, and get destroyed.</p>` : ''}
          ${raisedIn ? '<p class="bp-warn">Ore has to come in from a raised conveyor.</p>' : ''}
          ${raisedOut ? '<p class="bp-warn">Ore comes out raised, so put a raised conveyor after it.</p>' : ''}
          ${check !== undefined ? `<p class="bp-small muted">The beams aren't confirmed yet. ${esc(check)}</p>` : ''}`;
      }
      function infoHtml() {
        const list = [...selected];
        const close = `<button type="button" class="bp-btn bp-sheet-close" data-do="close-sheets" title="Close">${svg('close')}</button>`;
        const tools = `<div class="bp-tools">${button('rotate', 'rotate', 'Rotate')}${button('move', 'move', 'Move')}${button('copy', 'copy', 'Copy')}${button('remove', 'trash', 'Delete')}</div>`;
        const one = list.length === 1 ? bySlug.get(list[0].slug) : !list.length && carry && carry.single ? bySlug.get(carry.single) : null;
        if (one) {
          const price = wiki.itemPrice(one);
          return `${close}
            <div class="bp-info-head"><img src="${esc(one.icon)}" alt="" width="64" height="64" style="--tier: ${wiki.tierColors[one.rarity]}" />
              <div><h2>${esc(one.name)}</h2><p class="muted">${one.rarity} ${one.type}</p></div></div>
            ${list.length ? tools : ''}
            <dl>${wiki.itemStats(one).map(([k, v]) => [k, k === 'Size' ? sizeOf(one.slug).replace('x', ' x ') : v]).concat(price ? [['Price', price]] : []).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>
            ${partsHtml(one.slug)}
            ${placeOf(one.slug).raised ? '<p class="bp-warn">This is raised, so a belt on the ground can&#39;t reach it. Use a raised conveyor or a ramp.</p>' : ''}
            ${one.description ? `<p>${esc(one.description)}</p>` : ''}
            <a href="#/item/${one.slug}" target="_blank" rel="noopener">Open its wiki page</a>`;
        }
        if (list.length) return `${close}<h2>${list.length} items selected</h2>${tools}`;
        const counts = new Map();
        let tiles = 0, cash = 0, crystals = 0;
        for (const p of base.items) {
          const it = bySlug.get(p.slug);
          const [w, h] = dims(p.slug, 0);
          counts.set(p.slug, (counts.get(p.slug) || 0) + 1);
          tiles += w * h;
          if (it.cost) { if (it.cost.currency === 'cash') cash += it.cost.amount || 0; else crystals += it.cost.amount || 0; }
        }
        const over = [...counts].filter(([s, n]) => n > Number((bySlug.get(s).extraInfo || {})['Placement Limit'] || Infinity));
        const sorted = [...counts].sort((a, b) => bySlug.get(a[0]).order - bySlug.get(b[0]).order);
        return `${close}<h2>Your base</h2>
          <dl><dt>Items</dt><dd>${base.items.length}</dd>
            <dt>Tiles used</dt><dd>${tiles} of ${base.size * base.size}</dd>
            <dt>Shop cost</dt><dd>${wiki.money(cash)}</dd>
            ${crystals ? `<dt>Crystal cost</dt><dd>${crystals.toLocaleString('en-US')}</dd>` : ''}</dl>
          ${over.map(([s, n]) => `<p class="bp-warn">The game only lets you place ${bySlug.get(s).extraInfo['Placement Limit']} ${esc(bySlug.get(s).name)}. You have ${n}.</p>`).join('')}
          ${sorted.length ? `<h3>Items used</h3><p class="muted bp-small">Press one to select all of them.</p><div class="bp-used">${sorted.map(([s, n]) => `
            <button type="button" data-all="${s}"><img src="${esc(bySlug.get(s).icon)}" alt="" width="30" height="30" /><span>${esc(bySlug.get(s).name)}</span><b>x${n}</b></button>`).join('')}</div>`
          : '<p class="muted">Nothing placed yet. Pick an item, then press a tile.</p>'}
          <p class="bp-soon">Cash per second and ore values are coming later.</p>`;
      }
      on($('.bp-info'), 'click', (e) => {
        const all = e.target.closest('[data-all]');
        if (!all) return;
        selected = new Set(base.items.filter((p) => p.slug === all.dataset.all));
        closeSheets();
        refresh();
      });

      // Bottom right on PC: the controls that work right now. Each list has 9 rows so the box keeps its size.
      const VIEW_KEYS = [['1 - 4', 'Change item type'], ['Scroll', 'Zoom'], ['Right drag', 'Move the view']];
      function keysHtml() {
        const [title, keys] = carry ? ['Placing', [['Click', carry.move ? 'Put it down' : 'Place'], carry.single ? ['Drag', 'Place a row'] : ['Delete', carry.move ? 'Delete' : ''], ['R', 'Rotate'], ['Q', carry.move ? 'Put it back' : 'Stop placing'], ['Ctrl + Z', 'Undo'], ['F', 'Fit the plot']].filter(([, v]) => v)]
          : selected.size ? ['Selected', [['R', 'Rotate'], ['Drag', 'Move'], ['Arrows', 'Move 1 tile'], ['Ctrl + C', 'Copy'], ['Delete', 'Delete'], ['Q', 'Unselect']]]
          : ['Controls', [['Click', 'Select'], ['Drag', 'Select several'], ['Ctrl + A', 'Select all'], ['Ctrl + Z', 'Undo'], ['Ctrl + Y', 'Redo'], ['F', 'Fit the plot']]];
        return `<h3>${title}</h3><dl>${keys.concat(VIEW_KEYS).map(([k, v]) => `<dt><kbd>${k}</kbd></dt><dd>${v}</dd>`).join('')}</dl>`;
      }
      function refresh() {
        $('.bp-keys').innerHTML = keysHtml();
        $('.bp-name-text').textContent = base.name;
        $('.bp-size select').value = String(base.size);
        root.querySelector('[data-do="undo"]').disabled = !undo.length;
        root.querySelector('[data-do="redo"]').disabled = !redo.length;
        root.querySelector('[data-do="clear"]').disabled = !base.items.length;
        $('.bp-info').innerHTML = infoHtml();
        // Phone buttons: only the ones that do something right now.
        const dock = carry ? button('rotate', 'rotate', 'Rotate') + (carry.move ? button('remove', 'trash', 'Delete') : button('items', 'items', 'Items')) + button('cancel', 'close', carry.move ? 'Cancel' : 'Done')
          : selected.size ? button('rotate', 'rotate', 'Rotate') + button('move', 'move', 'Move') + button('copy', 'copy', 'Copy') + button('remove', 'trash', 'Delete') + button('info', 'info', 'Info')
          : button('items', 'items', 'Items') + button('info', 'info', 'Base info');
        $('.bp-dock').innerHTML = dock;
        drawHint();
        canvas.style.cursor = carry ? 'copy' : 'default';
        dirty();
      }
      function drawHint() {
        const shown = !carry && (hovered && base.items.includes(hovered) ? hovered : selected.size === 1 ? [...selected][0] : null);
        if (shown) {
          const it = bySlug.get(shown.slug);
          $('.bp-hint').innerHTML = `<strong>${esc(it.name)}</strong>${it.conveyorSpeed > 0 ? ` Speed ${it.conveyorSpeed}` : ''}`;
          return;
        }
        const belt = carry && carry.single && isBelt(bySlug.get(carry.single));
        const name = carry && carry.single ? bySlug.get(carry.single).name : carry ? plural(carry.pieces.length, 'item') : '';
        const mouse = !carry ? '' : carry.move ? 'Click where it should go' : carry.single ? 'Click to place, or drag to place a row' : 'Click to place';
        const finger = !carry ? '' : carry.move ? 'Tap where it should go' : belt ? 'Tap to place, or drag to draw a belt' : 'Tap to place';
        $('.bp-hint').innerHTML = carry ? `<strong>${esc(name)}</strong> <span class="bp-mouse">${mouse}</span><span class="bp-finger">${finger}</span>` : '';
      }

      let toastTimer = 0;
      function toast(text) {
        const el = $('.bp-toast');
        el.textContent = text;
        el.hidden = false;
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => { el.hidden = true; }, 3500);
      }

      // Phone: the item list and details slide up; "More" drops down.
      function closeSheets() {
        root.classList.remove('show-items', 'show-info', 'show-more');
        $('.bp-more-btn').setAttribute('aria-expanded', 'false');
      }
      function toggleSheet(name) {
        const openNow = !root.classList.contains(name);
        closeSheets();
        root.classList.toggle(name, openNow);
        if (name === 'show-more') $('.bp-more-btn').setAttribute('aria-expanded', String(openNow));
      }

      // ---- Dialogs ----
      function showDialog(title, html) {
        closeSheets();
        dialog.innerHTML = `<div class="bp-dialog-head"><h2>${title}</h2><button type="button" class="bp-btn" data-do="close-dialog" title="Close">${svg('close')}</button></div>${html}`;
        if (!dialog.open) dialog.showModal();
      }
      on(dialog, 'click', (e) => { if (e.target === dialog) dialog.close(); });

      function preview(entry) {       // small picture of a saved base
        const c = document.createElement('canvas');
        c.width = c.height = 64;
        const x = c.getContext('2d');
        const s = 64 / entry.size;
        x.fillStyle = '#0d1720';
        x.fillRect(0, 0, 64, 64);
        for (const [slug, px, py, r] of entry.items) {
          if (!bySlug.has(slug)) continue;
          const [w, h] = dims(slug, r);
          x.fillStyle = colorOf(bySlug.get(slug));
          x.fillRect(px * s, py * s, Math.max(1, w * s - 0.5), Math.max(1, h * s - 0.5));
        }
        return c.toDataURL();
      }
      function basesDialog() {
        const { bases } = readStore();
        showDialog('Your bases', `
          <label class="bp-field">Name of this base<input type="text" class="bp-rename" maxlength="40" value="${esc(base.name)}" /></label>
          <div class="bp-row">${button('new', 'items', 'New base')}${button('duplicate', 'copy', 'Copy this base')}</div>
          <p class="muted bp-small">Every change is saved by itself, in this browser only. To keep a base somewhere else, use Share.</p>
          <div class="bp-bases">${bases.map((b) => `
            <div class="bp-base${b.id === base.id ? ' is-open' : ''}">
              <button type="button" class="bp-base-open" data-open="${esc(b.id)}"><img src="${preview(b)}" alt="" width="64" height="64" />
                <span><strong>${esc(b.name)}</strong><small>${b.size} x ${b.size}, ${plural(b.items.length, 'item')}${b.id === base.id ? ' (open now)' : ''}</small></span></button>
              <button type="button" class="bp-btn" data-delete="${esc(b.id)}" title="Delete ${esc(b.name)}">${svg('trash')}</button>
            </div>`).join('') || '<p class="muted">No saved bases yet. Place an item and it saves by itself.</p>'}</div>`);
      }
      on(dialog, 'change', (e) => {
        if (!e.target.matches('.bp-rename')) return;
        base.name = e.target.value.trim().slice(0, 40) || 'My base';
        save();
        refresh();
        if (dialog.open) basesDialog();
      });
      on(dialog, 'click', (e) => {
        const openBtn = e.target.closest('[data-open]');
        const del = e.target.closest('[data-delete]');
        if (openBtn) {
          const store = readStore();
          const found = store.bases.find((b) => b.id === openBtn.dataset.open);
          dialog.close();
          if (!found || found.id === base.id) return;
          useBase(found);
          setUrl('');
          try { localStorage.setItem(STORE, JSON.stringify({ ...store, current: found.id })); } catch (err) { /* it still opens */ }
        } else if (del) {
          const store = readStore();
          const found = store.bases.find((b) => b.id === del.dataset.delete);
          if (found) showDialog('Delete this base?', `<p><strong>${esc(found.name)}</strong> has ${plural(found.items.length, 'item')}. This can't be undone.</p>
            <div class="bp-row"><button type="button" class="bp-btn is-danger" data-really="${esc(found.id)}">${svg('trash')}<span>Delete it</span></button>${button('bases', 'close', 'Keep it')}</div>`);
        } else if (e.target.closest('[data-really]')) {
          const id = e.target.closest('[data-really]').dataset.really;
          const store = readStore();
          store.bases = store.bases.filter((b) => b.id !== id);
          try { localStorage.setItem(STORE, JSON.stringify(store)); } catch (err) { /* storage is blocked */ }
          if (id === base.id) { if (store.bases[0]) useBase(store.bases[0]); else newBase(); }
          basesDialog();
        }
      });
      async function shareDialog() {
        if (!base.items.length) { toast('Place some items first, then share your base.'); return; }
        const link = `${location.origin}${location.pathname}#/base-planner?b=${await encodeBase(base)}`;
        showDialog('Share this base', `
          <p>Anyone with this link gets their own copy of your base. Changes you make later need a new link.</p>
          <label class="bp-field">Link<input type="text" class="bp-link" readonly value="${esc(link)}" /></label>
          <div class="bp-row">${button('copy-link', 'copy', 'Copy link')}</div>`);
      }
      function savePicture() {
        const s = 40;
        const c = document.createElement('canvas');
        c.width = c.height = base.size * s;
        drawBase(c.getContext('2d'), s);
        c.toBlob((blob) => {
          const a = document.createElement('a');
          a.href = URL.createObjectURL(blob);
          a.download = `${base.name.replace(/[^\w -]+/g, '').trim() || 'base'}.png`;
          a.click();
          setTimeout(() => URL.revokeObjectURL(a.href), 10000);
        });
      }
      const helpDialog = () => showDialog('How to build', `
        <div class="bp-mouse"><ul>
          <li><strong>Place:</strong> pick an item, then click a tile. Drag to place a row. Belts point the way you drag.</li>
          <li><strong>Select:</strong> click an item, or drag a box over several. Hold <kbd>Shift</kbd> to add more.</li>
          <li><strong>Move:</strong> drag what you selected, or nudge it with the arrow keys.</li>
          <li><strong>Look around:</strong> scroll to zoom. Drag with the right or middle mouse button to move the view.</li></ul>
          <table><tbody>${[['R', 'Rotate'], ['Delete', 'Delete'], ['M', 'Pick up and move'], ['Ctrl + C', 'Copy'], ['Ctrl + V', 'Paste'], ['Ctrl + Z', 'Undo'], ['Ctrl + Y', 'Redo'], ['Ctrl + A', 'Select everything'], ['1 - 4', 'Droppers, Upgraders, Furnaces, Conveyors'], ['F', 'Fit the whole plot'], ['Q', 'Stop placing']].map(([k, v]) => `<tr><td><kbd>${k}</kbd></td><td>${v}</td></tr>`).join('')}</tbody></table></div>
        <div class="bp-finger"><ul>
          <li><strong>Place:</strong> press Items, pick one, then tap a tile. With a belt, drag your finger to draw a row.</li>
          <li><strong>Select:</strong> tap an item. The buttons at the bottom rotate, move, copy or delete it.</li>
          <li><strong>Move:</strong> drag an item you selected, or press Move and tap its new spot.</li>
          <li><strong>Look around:</strong> drag an empty spot to move the view. Pinch with two fingers to zoom.</li></ul></div>
        <p>The box marked <strong>SELL</strong> is the part of a furnace that sells ore. The <strong>yellow arrow</strong> shows which way an item faces.</p>
        <p>The <strong>green box</strong> in front of a dropper is where its ore lands. It can be off by about 0.2 tiles. Painite Goliath, Netrozite, Necrocrystal and Prismakunzite don't have one yet.</p>
        <p>On upgraders, the <strong>blue lane</strong> is the conveyor and the <strong>pink parts</strong> do the upgrade, numbered in the order ore reaches them. Thin grey beams are only for looks. An orange <strong>FUEL</strong> box takes the ore that powers the upgrader. All upgraders are done. Some spots are estimates: the item's details say so.</p>
        <p>Each kind of conveyor has its own colour, and <strong>white arrows</strong> show which way it moves ore. Raised ones have a dashed edge. Zoom in to see their short names, or point at one (tap it on a phone) for its full name and speed.</p>`);

      const ACTIONS = {
        undo: () => step(undo, redo),
        redo: () => step(redo, undo),
        rotate, remove, copy, cancel, fit,
        clear: clearBase,
        move: () => lift([...selected]),
        items: () => toggleSheet('show-items'),
        info: () => toggleSheet('show-info'),
        more: () => toggleSheet('show-more'),
        'close-sheets': closeSheets,
        'close-dialog': () => dialog.close(),
        'zoom-in': () => zoomMiddle(1.3),
        'zoom-out': () => zoomMiddle(1 / 1.3),
        bases: basesDialog,
        new: () => { dialog.close(); newBase(); },
        duplicate: () => { base = { ...base, id: newId(), name: `${base.name} copy`.slice(0, 40), items: base.items.map((p) => ({ ...p })) }; undo = []; redo = []; selected.clear(); carry = null; save(); refresh(); basesDialog(); },
        share: () => { closeSheets(); shareDialog().catch((err) => { console.error(err); toast("The link couldn't be made."); }); },
        picture: () => { closeSheets(); savePicture(); },
        help: helpDialog,
        'copy-link': async () => {
          const box = $('.bp-link');
          try { await navigator.clipboard.writeText(box.value); } catch (e) { box.select(); document.execCommand('copy'); }
          dialog.close();
          toast('Link copied.');
        },
      };
      on(root, 'click', (e) => {
        const btn = e.target.closest('[data-do]');
        if (btn && ACTIONS[btn.dataset.do]) ACTIONS[btn.dataset.do]();
      });
      on($('.bp-size select'), 'change', (e) => { resizePlot(Number(e.target.value)); e.target.blur(); });

      // ---- Open the last base, or a shared one ----
      const store = readStore();
      const last = store.bases.find((b) => b.id === store.current) || store.bases[0];
      if (last) useBase(last); else newBase();
      drawList();
      if (code) {
        decodeBase(code).then((data) => {
          useBase(data, true);
          setUrl(code);
          toast('This is a shared base. Change anything to save your own copy.');
        }).catch(() => { setUrl(''); toast("That link doesn't work. It may have been cut short."); });
      }
    }
  }

  window.BasePlanner = { open };
})();
