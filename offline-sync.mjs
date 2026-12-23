/* Progressive offline download for knowledge.integ.life (specs/offline.md "Tiers").
   Classic script (.mjs only so Cloudflare does not edge-cache it, like sw.mjs). Loaded by the offline loader in
   every page's head block once the worker is ready, and by /offline/ directly.
   - Tier 1: the page being read is stored with its whole file list from /offline-pages.json.
   - Tier 2: in idle time, online, without Save-Data / 2g / cellular and under the storage budget, the neighbours
     of read pages, the search pack, then the rest of the categories read.
   - window.KGOffline: stats, manual downloads and test hooks for /offline/ and tests/offline-browser.cjs.
   Everything is fetched through the service worker, which stores what passes (one storage path, one layout). */
(function (global) {
  'use strict';
  if (global.KGOffline || !global.caches || !global.fetch) return;
  var SCHEMA = 2, LS = 'kg-offline', PAGES = 'visual-pages-v1', ASSETS = 'visual-assets-v1';
  var DEFAULT_LIMIT_MB = 200, QUOTA_SHARE = 0.5, ENGAGED = 3, CATEGORY_READS = 2, MAX_READS = 60, ITEMS_PER_VIEW = 40;
  var AUTO_CONC = 2, VISIT_CONC = 3, MANUAL_CONC = 4, PAUSE_MS = 4000, AUTO_DELAY_MS = 3000;
  var doc = global.document, nav = global.navigator || {}, loc = global.location;

  // ---------- pure helpers (also unit-tested in tests/offline.cjs) ----------
  function baseRoute(pathname) {
    var en = /^\/en(\/|$)/.test(pathname);
    var p = en ? (pathname.slice(3) || '/') : pathname;
    p = p.replace(/index\.html$/, '');
    if (!/\/$/.test(p)) p += '/';
    return {route: p, en: en};
  }
  // Storage identity of a URL: pages by path, other files by path without the query and without /en/ (symlinks).
  function pathKey(u) {
    var p = String(u).split('#')[0].split('?')[0];
    return /\/$|\.html$/.test(p) ? p : p.replace(/^\/en\//, '/');
  }
  function fileList(pg, en) {
    var pre = en ? '/en' : '', out = [{u: pre + pg.p, b: pg.b, page: true}];
    (pg.f || []).forEach(function (f) { out.push({u: f[0].charAt(0) === '/' ? f[0] : pre + pg.p + f[0], b: f[1]}); });
    var frag = pg.s && pg.s[en ? 1 : 0];
    if (frag) out.push({u: '/pagefind/fragment/' + frag, b: 0});
    return out;
  }
  function searchFiles(m) { return m.search ? m.search.core.concat(m.search.index).map(function (f) { return {u: f[0], b: f[1]}; }) : []; }
  function pageBytes(pg) { var b = pg.b || 0; (pg.f || []).forEach(function (f) { b += f[1]; }); return b; }
  function connectionOk(n) {
    if (!n || n.onLine === false) return false;
    var c = n.connection;
    if (c) {
      if (c.saveData) return false;
      if (/(^|-)2g$/.test(c.effectiveType || '')) return false;
      if (c.type === 'cellular') return false;
    }
    return true;
  }
  function budgetBytes(limitMB, quota) {
    var cap = Math.max(0, limitMB) * 1048576;
    if (quota) cap = Math.min(cap, quota * QUOTA_SHARE);
    return cap;
  }
  function indexManifest(m) {
    if (!m || m.schema !== SCHEMA || !Array.isArray(m.pages)) return null;
    m.byPath = {};
    m.pages.forEach(function (pg, i) { pg.i = i; m.byPath[pg.p] = pg; });
    return m;
  }
  function itemKey(it) { return it.search ? 'search' : (it.en ? 'en:' : '') + it.pg.p; }
  // Tier 2 order (specs/offline.md "Tier 2 rules").
  function plan(m, state) {
    var out = [], seen = {}, autoMax = m.autoPageMaxBytes || Infinity;
    var reads = state.reads.slice(0, MAX_READS);
    function push(pg, en, why) {
      if (!pg) return;
      var it = {pg: pg, en: !!en, why: why}, k = itemKey(it);
      if (seen[k]) return;
      if (why !== 'read' && pageBytes(pg) > autoMax) return;
      seen[k] = 1; out.push(it);
    }
    reads.forEach(function (r) { push(m.byPath[r[0]], r[1], 'read'); });
    reads.forEach(function (r) {
      var pg = m.byPath[r[0]];
      if (pg) (pg.n || []).forEach(function (j) { push(m.pages[j], r[1], 'neighbour'); });
    });
    if (reads.length >= ENGAGED) {
      if (m.search) out.push({search: true, why: 'search'});
      var count = {}, order = [], en = reads.length ? reads[0][1] : 0;
      reads.forEach(function (r) { var pg = m.byPath[r[0]]; if (pg && pg.c) { if (!count[pg.c]) order.push(pg.c); count[pg.c] = (count[pg.c] || 0) + 1; } });
      order = order.filter(function (c) { return count[c] >= CATEGORY_READS; });
      order.sort(function (a, b) { return count[b] - count[a]; });
      order.forEach(function (c) { m.pages.forEach(function (pg) { if (pg.c === c) push(pg, en, 'category'); }); });
    }
    return out;
  }

  // ---------- state ----------
  function readState() {
    var s = {};
    try { s = JSON.parse(global.localStorage.getItem(LS) || '{}') || {}; } catch (e) { s = {}; }
    if (!Array.isArray(s.reads)) s.reads = [];
    if (!s.done || typeof s.done !== 'object') s.done = {};
    if (typeof s.limit !== 'number') s.limit = DEFAULT_LIMIT_MB;
    return s;
  }
  function writeState(s) { try { global.localStorage.setItem(LS, JSON.stringify(s)); } catch (e) {} }
  function noteRead(route, en) {
    var s = readState();
    s.reads = s.reads.filter(function (r) { return !(r[0] === route && !!r[1] === en); });
    s.reads.unshift([route, en ? 1 : 0, Date.now()]);
    if (s.reads.length > MAX_READS) s.reads.length = MAX_READS;
    writeState(s);
    return s;
  }
  function askPersist(s) {
    if (s.persistAsked || !nav.storage || !nav.storage.persist) return;
    s.persistAsked = Date.now(); writeState(s);
    nav.storage.persist().catch(function () {});
  }

  // ---------- manifest ----------
  var manifestP = null;
  function manifest() {
    // The worker answers /offline-pages.json from its release shell (sw.mjs), so this is local after install.
    if (!manifestP) manifestP = fetch('/offline-pages.json', {credentials: 'same-origin'})
      .then(function (r) { if (!r.ok) throw new Error('manifest ' + r.status); return r.json(); })
      .then(indexManifest)
      .catch(function () { manifestP = null; return null; });
    return manifestP;
  }

  // ---------- the pack (offline-pack.mjs): the whole site, saved on purpose ----------
  var PACK = 'visual-pack-v1';
  function packActive() {
    return caches.has(PACK).then(function (has) {
      return has ? caches.match(loc.origin + '/__pack/active', {cacheName: PACK}).then(function (r) { return r ? r.json() : null; }) : null;
    }).catch(function () { return null; });
  }
  // The installed app saves everything by itself; elsewhere only after somebody asked for it.
  function installed() { return !!((global.matchMedia && global.matchMedia('(display-mode: standalone)').matches) || nav.standalone); }
  function packWanted() { try { return !!JSON.parse(global.localStorage.getItem('kg-pack') || '{}').want; } catch (e) { return false; } }
  function loadPack() {
    if (global.KGPack || doc.querySelector('script[data-kg-pack]')) return;
    var s = doc.createElement('script'); s.src = '/offline-pack.mjs'; s.async = true; s.setAttribute('data-kg-pack', ''); doc.head.appendChild(s);
  }

  // ---------- storage checks ----------
  // One keys() pass per job into a set of stored paths (a per-file caches.match with ignoreSearch scans the whole
  // cache, which is slow once a reader has saved thousands of files).
  function storedSet() {
    return caches.keys().then(function (names) {
      names = names.filter(function (n) { return n === PAGES || n === ASSETS || n.indexOf('visual-shell-') === 0; });
      return Promise.all(names.map(function (n) { return caches.open(n).then(function (c) { return c.keys(); }); }));
    }).then(function (lists) {
      var set = {};
      lists.forEach(function (l) { l.forEach(function (r) { set[new URL(r.url).pathname] = 1; }); });
      return set;
    }).catch(function () { return {}; });
  }
  // Stored under its canonical key, or (pages, and assets stored before /en/ keys were merged) under its own path.
  function inSet(set, u) {
    var p = new URL(u, loc.origin).pathname;
    return !!(set[pathKey(p)] || set[p]);
  }
  function estimate() {
    return nav.storage && nav.storage.estimate ? nav.storage.estimate().catch(function () { return {}; }) : Promise.resolve({});
  }
  // Pagefind file names are content hashes: drop index shards and fragments the current release no longer has.
  function pruneSearch(m) {
    var keep = {};
    searchFiles(m).forEach(function (f) { keep[f.u] = 1; });
    m.pages.forEach(function (pg) { (pg.s || []).forEach(function (s) { if (s) keep['/pagefind/fragment/' + s] = 1; }); });
    return caches.has(ASSETS).then(function (has) {
      if (!has) return;
      return caches.open(ASSETS).then(function (c) {
        return c.keys().then(function (reqs) {
          return Promise.all(reqs.map(function (r) {
            var p = new URL(r.url).pathname;
            if (/^\/pagefind\/(index|fragment)\//.test(p) && !keep[p]) return c.delete(r);
          }));
        });
      });
    }).catch(function () {});
  }

  // ---------- the download engine ----------
  // items: [{pg, en} | {search: true}]. opts: {auto, conc, budget, onProgress(job)}. One job at a time per tab.
  var lastActivity = 0;
  function idleWait() {
    return new Promise(function (resolve) {
      (function check() {
        var wait = lastActivity + PAUSE_MS - Date.now();
        if (wait > 0) return setTimeout(check, wait);
        if (global.requestIdleCallback) global.requestIdleCallback(function () { resolve(); }, {timeout: 2000});
        else setTimeout(resolve, 50);
      })();
    });
  }
  function Job(m, items, opts) {
    var job = this;
    job.total = items.length; job.done = 0; job.files = 0; job.fetched = 0; job.bytes = 0; job.failed = 0;
    job.stopped = false; job.paused = false; job.reason = ''; job.items = items;
    var seen = {}, queue = items.slice(), resumeFns = [], have = opts.have || storedSet();
    job.newItems = 0;
    job.pause = function () { job.paused = true; report(); };
    job.resume = function () { job.paused = false; resumeFns.splice(0).forEach(function (f) { f(); }); report(); };
    job.stop = function (why) { job.stopped = true; job.reason = job.reason || why || 'stopped'; job.resume(); };
    function report() { if (opts.onProgress) try { opts.onProgress(job); } catch (e) {} }
    function gate() {
      if (job.stopped) return Promise.resolve(false);
      var p = job.paused ? new Promise(function (r) { resumeFns.push(r); }) : Promise.resolve();
      return p.then(function () {
        if (job.stopped) return false;
        if (!opts.auto) return true;
        return idleWait().then(function () {
          if (!connectionOk(nav)) { job.stop('connection'); return false; }
          return !job.stopped;
        });
      });
    }
    function underBudget() {
      if (!opts.budget) return Promise.resolve(true);
      return estimate().then(function (e) {
        var cap = budgetBytes(opts.budget, e.quota);
        if ((e.usage || 0) >= cap) { job.stop('budget'); return false; }
        return true;
      });
    }
    function one(f) {
      var k = pathKey(f.u);
      if (seen[k]) return Promise.resolve(true);
      seen[k] = 1; job.files++;
      return Promise.resolve(have).then(function (set) {
        if (inSet(set, f.u)) return true;
        return gate().then(function (go) {
          if (!go) return false;
          return fetch(f.u, {credentials: 'same-origin'}).then(function (r) {
            return r.arrayBuffer().then(function (buf) {
              if (!r.ok) { job.failed++; return false; }
              job.fetched++; job.bytes += buf.byteLength; f.got = 1; return true;
            });
          }).catch(function () { job.failed++; return false; });
        });
      });
    }
    function runItem(it) {
      var list = it.search ? searchFiles(m) : fileList(it.pg, it.en);
      var pre = it.search ? pruneSearch(m) : Promise.resolve();
      var ok = true;
      list.forEach(function (f) { f.got = 0; });
      return pre.then(function () {
        return list.reduce(function (p, f) {
          return p.then(function () { if (job.stopped) { ok = false; return; } return one(f).then(function (r) { if (!r) ok = false; }); });
        }, Promise.resolve());
      }).then(function () {
        if (ok && !job.stopped) { var s = readState(); s.done[itemKey(it)] = m.release; writeState(s); }
        if (!job.stopped) job.done++;
        // The per-view cap counts only items that downloaded something: after a release, already-stored items are
        // re-stamped for free and do not use up the view's share.
        if (list.some(function (f) { return f.got; }) && ++job.newItems >= (opts.maxItems || Infinity)) job.stop('cap');
        report();
      });
    }
    function worker() {
      if (job.stopped || !queue.length) return Promise.resolve();
      var it = queue.shift();
      return underBudget().then(function (go) { return go ? runItem(it) : null; }).then(worker);
    }
    var workers = [];
    for (var i = 0; i < (opts.conc || 2); i++) workers.push(worker());
    job.promise = Promise.all(workers).then(function () { job.finished = true; report(); return job; });
  }
  // Drop items already complete for this release (one cheap check: the page itself is still stored).
  function pending(m, items, set) {
    var s = readState();
    return items.filter(function (it) {
      if (s.done[itemKey(it)] !== m.release) return true;
      return !it.search && !inSet(set, fileList(it.pg, it.en)[0].u);
    });
  }

  // ---------- tier 1: the page being read ----------
  function pill(text) {
    if (!doc || !doc.body) return;
    var el = doc.createElement('div');
    el.className = 'kg-offline-pill';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    el.style.cssText = 'position:fixed;left:12px;bottom:72px;z-index:2147483000;padding:5px 12px;border-radius:999px;' +
      'background:rgba(10,14,20,.88);color:#e6edf6;border:1px solid #1f2c42;font:13px/1.4 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC",sans-serif;' +
      'pointer-events:none;opacity:0;transition:opacity .4s';
    var dot = doc.createElement('span');
    dot.style.cssText = 'display:inline-block;width:8px;height:8px;border-radius:50%;background:#4ade80;margin-right:7px;vertical-align:1px';
    el.appendChild(dot); el.appendChild(doc.createTextNode(text));
    doc.body.appendChild(el);
    setTimeout(function () { el.style.opacity = '1'; }, 30);
    setTimeout(function () { el.style.opacity = '0'; }, 4000);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 4600);
  }
  var visitP = null;
  function visit(m) {
    var here = baseRoute(loc.pathname), pg = m.byPath[here.route];
    if (!pg) return Promise.resolve(null);
    var key = itemKey({pg: pg, en: here.en}), wasDone = !!readState().done[key];
    // The home is tier 0 and not a reading signal; every other page counts as read.
    var s = pg.p === '/' ? readState() : noteRead(pg.p, here.en);
    if (s.reads.length >= ENGAGED) askPersist(s);
    if (pageBytes(pg) > (m.autoPageMaxBytes || Infinity)) return Promise.resolve(null); // the rest is tier 2
    if (!nav.onLine) return Promise.resolve(null);
    var list = fileList(pg, here.en);
    if (!nav.serviceWorker || !nav.serviceWorker.controller) {
      // First visit, not yet controlled: the worker stores the list itself (as the loader does).
      return nav.serviceWorker && nav.serviceWorker.ready.then(function (reg) {
        if (reg.active) reg.active.postMessage({type: 'cache-urls', urls: list.map(function (f) { return f.u; }).slice(0, 300)});
      });
    }
    var job = new Job(m, [{pg: pg, en: here.en, why: 'visit'}], {conc: VISIT_CONC});
    return job.promise.then(function (j) {
      if (!wasDone && !j.failed && !j.stopped && pg.p !== '/') {
        var en = /^en/i.test((doc.documentElement && doc.documentElement.lang) || '') || here.en;
        pill(en ? 'Available offline' : '已可离线阅读');
      }
      return j;
    });
  }

  // ---------- tier 2: automatic prefetch ----------
  var auto = {state: 'idle', job: null, promise: null};
  function autoRun(m) {
    var s = readState();
    if (!s.limit || !connectionOk(nav) || !nav.serviceWorker || !nav.serviceWorker.controller) {
      auto.state = 'skipped'; return Promise.resolve(null);
    }
    return storedSet().then(function (set) {
      var items = pending(m, plan(m, s), set);
      if (!items.length) { auto.state = 'complete'; return null; }
      auto.state = 'running';
      // Grows with use: each page view adds at most ITEMS_PER_VIEW new pages (the search pack counts as one).
      auto.job = new Job(m, items, {auto: true, conc: AUTO_CONC, budget: s.limit, maxItems: ITEMS_PER_VIEW, have: set});
      return auto.job.promise.then(function (j) { auto.state = j.stopped ? 'stopped:' + j.reason : 'complete'; return j; });
    });
  }
  function startAuto(m) {
    if (auto.promise) return auto.promise;
    var run = function () { return autoRun(m); };
    auto.promise = new Promise(function (r) { setTimeout(r, AUTO_DELAY_MS); }).then(function () {
      // One tab at a time; another tab already running it simply wins.
      if (nav.locks && nav.locks.request) return nav.locks.request('kg-offline-auto', {ifAvailable: true}, function (lock) { return lock ? run() : null; });
      return run();
    }).catch(function () { return null; });
    return auto.promise;
  }

  // ---------- manual downloads and stats (/offline/) ----------
  var manual = null;
  function download(kind, arg, opts) {
    opts = opts || {};
    if (manual && !manual.finished) return Promise.resolve(manual);
    if (auto.job && !auto.job.finished) auto.job.stop('manual');
    return manifest().then(function (m) {
      if (!m) throw new Error('manifest');
      var s = readState(), en = !!opts.en, items = [];
      askPersist(s);
      if (kind === 'category') m.pages.forEach(function (pg) { if (pg.c === arg) items.push({pg: pg, en: en}); });
      else if (kind === 'read') {
        var seen = {};
        var add = function (pg, e) { if (pg && !seen[(e ? 'en:' : '') + pg.p]) { seen[(e ? 'en:' : '') + pg.p] = 1; items.push({pg: pg, en: !!e}); } };
        s.reads.forEach(function (r) { add(m.byPath[r[0]], r[1]); });
        s.reads.forEach(function (r) { var pg = m.byPath[r[0]]; if (pg) (pg.n || []).forEach(function (j) { add(m.pages[j], r[1]); }); });
        if (m.search) items.push({search: true});
      } else if (kind === 'all') {
        m.pages.forEach(function (pg) { items.push({pg: pg, en: en}); });
        if (m.search) items.push({search: true});
      }
      manual = new Job(m, items, {conc: MANUAL_CONC, onProgress: opts.onProgress});
      return manual;
    });
  }
  function itemsBytes(m, items) {
    var seen = {}, b = 0;
    items.forEach(function (it) {
      (it.search ? searchFiles(m) : fileList(it.pg, it.en)).forEach(function (f) { var k = pathKey(f.u); if (!seen[k]) { seen[k] = 1; b += f.b; } });
    });
    return b;
  }
  function readSet(m) {
    var s = readState(), items = [], seen = {};
    var add = function (pg, e) { if (pg && !seen[pg.p]) { seen[pg.p] = 1; items.push({pg: pg, en: !!e}); } };
    s.reads.forEach(function (r) { add(m.byPath[r[0]], r[1]); });
    s.reads.forEach(function (r) { var pg = m.byPath[r[0]]; if (pg) (pg.n || []).forEach(function (j) { add(m.pages[j], r[1]); }); });
    return items;
  }
  function stats() {
    return Promise.all([manifest(), caches.keys(), estimate(), nav.storage && nav.storage.persisted ? nav.storage.persisted().catch(function () { return false; }) : Promise.resolve(false), packActive()])
      .then(function (r) {
        var m = r[0], names = r[1].filter(function (n) { return n === PAGES || n.indexOf('visual-shell-') === 0; });
        return Promise.all(names.map(function (n) { return caches.open(n).then(function (c) { return c.keys(); }); })).then(function (lists) {
          var have = {};
          lists.forEach(function (l) { l.forEach(function (q) { have[new URL(q.url).pathname] = 1; }); });
          if (r[4]) Object.keys(r[4].files).forEach(function (p) { have[p] = 1; });
          var out = {pack: !!r[4], release: m ? m.release : '', pages: 0, bytes: 0, byCat: {}, cats: m ? m.cats : {}, usage: r[2].usage || 0,
            quota: r[2].quota || 0, persisted: !!r[3], reads: readState().reads.length, limit: readState().limit, auto: auto.state};
          if (!m) return out;
          m.pages.forEach(function (pg) {
            var c = pg.c || '';
            var row = out.byCat[c] || (out.byCat[c] = {stored: 0, total: 0, bytes: 0, totalBytes: 0});
            row.total++; row.totalBytes += pageBytes(pg);
            if (have[pg.p] || have['/en' + pg.p]) { row.stored++; row.bytes += pageBytes(pg); out.pages++; out.bytes += pageBytes(pg); }
          });
          out.readSet = readSet(m).length; out.readSetBytes = itemsBytes(m, readSet(m));
          out.allPages = m.pages.length; out.allBytes = itemsBytes(m, m.pages.map(function (pg) { return {pg: pg}; }).concat(m.search ? [{search: true}] : []));
          out.searchBytes = itemsBytes(m, m.search ? [{search: true}] : []);
          return out;
        });
      });
  }
  function clear() {
    if (auto.job) auto.job.stop('clear');
    if (manual) manual.stop('clear');
    var s = readState();
    writeState({limit: s.limit, reads: [], done: {}});
    if (global.KGPack) global.KGPack.forget();
    return Promise.all([caches.delete(PAGES), caches.delete(ASSETS), caches.delete(PACK)]).then(function () {
      if (nav.serviceWorker && nav.serviceWorker.controller) nav.serviceWorker.controller.postMessage({type: 'pack-changed'});
    });
  }
  function setLimit(mb) { var s = readState(); s.limit = Math.max(0, +mb || 0); writeState(s); }

  global.KGOffline = {
    manifest: manifest, packActive: packActive, stats: stats, download: download, clear: clear, setLimit: setLimit,
    state: readState, auto: function () { return auto; },
    // Resolves when this page's tier 1 and tier 2 work has finished (tests).
    idle: function () { return Promise.resolve(visitP).then(function () { return auto.promise; }).then(function () { return auto; }); },
    _: {baseRoute: baseRoute, pathKey: pathKey, fileList: fileList, connectionOk: connectionOk, budgetBytes: budgetBytes, plan: plan, indexManifest: indexManifest, pageBytes: pageBytes}
  };

  // ---------- start ----------
  if (!doc || global.top !== global.self || global.KGOfflinePage) return;
  ['scroll', 'wheel', 'keydown', 'pointerdown', 'touchstart'].forEach(function (t) {
    global.addEventListener(t, function () { lastActivity = Date.now(); }, {passive: true, capture: true});
  });
  // A new worker that a browser has left waiting (sw.mjs, install) is asked once more to take over.
  if (nav.serviceWorker && nav.serviceWorker.getRegistration) nav.serviceWorker.getRegistration().then(function (reg) {
    if (!reg) return;
    var nudge = function () { if (reg.waiting) reg.waiting.postMessage({type: 'skip'}); };
    nudge(); [5000, 15000, 40000].forEach(function (ms) { setTimeout(nudge, ms); });
  }).catch(function () {});
  global.addEventListener('appinstalled', function () { try { global.localStorage.setItem('kg-pack', '{"want":1}'); } catch (e) {} loadPack(); });
  var whole = installed() || packWanted();
  if (whole) loadPack();
  // With everything saved, or on its way, there is nothing left to collect page by page.
  visitP = (whole ? Promise.resolve(null) : manifest()).then(function (m) {
    if (!m) return null;
    return Promise.resolve(visit(m)).catch(function () {}).then(function () { return startAuto(m); });
  });
})(typeof window !== 'undefined' ? window : this);
