/* Pure deterministic models for "How a Database Index Finds One Row in 100 Million".
   UMD module: window.DiskModels in the browser, require('./models.js') in Node. No dependencies.
   Engine-neutral toys: a page-counting binary search, B+ tree shape arithmetic, a B+ tree that really splits,
   a composite-index scan over a seeded table, a Bloom filter, a B+ tree behind an LRU page pool against an LSM
   tree with the same memory, and the leveling/tiering cost arithmetic. Row sizes, memory sizes and workloads
   are choices made for this page, not measurements of any product. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.DiskModels = factory();
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function fmt(x, d, locale) {
    if (!isFinite(x)) return '∞';
    const dec = d == null ? 0 : d;
    return Number(x).toLocaleString(locale === 'zh' ? 'zh-CN' : 'en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });
  }
  function rng(seed) { // mulberry32
    let a = seed >>> 0;
    return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function shuffled(n, seed) {
    const r = rng(seed), a = Int32Array.from({ length: n }, (_, i) => i);
    for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  /* ═════════ 1. Binary search on a sorted file, counted in pages (chapter 1) ═════════ */
  function probeTrace(o) {
    const { rows, perPage, target } = o, seen = new Set(), probes = [];
    let lo = 0, hi = rows - 1;
    while (lo <= hi) {
      const mid = Math.floor((lo + hi) / 2), page = Math.floor(mid / perPage), fresh = !seen.has(page);
      seen.add(page); probes.push({ lo, hi, mid, page, fresh });
      if (mid === target) break;
      if (mid < target) lo = mid + 1; else hi = mid - 1;
    }
    return { probes, comparisons: probes.length, pages: seen.size, filePages: Math.ceil(rows / perPage) };
  }

  /* ═════════ 2. The shape of a B+ tree (chapter 2): exact arithmetic ═════════
     levels[0] is the leaf level. leafCap and fan are entries actually held per page (already times the fill). */
  function treeShape(o) {
    const levels = [Math.max(1, Math.ceil(o.rows / o.leafCap))];
    while (levels[levels.length - 1] > 1) levels.push(Math.ceil(levels[levels.length - 1] / o.fan));
    const total = levels.reduce((s, x) => s + x, 0);
    return { levels, height: levels.length, total, inner: total - levels[0] };
  }
  function indexShape(o) { // an index whose entries are a key plus an 8-byte pointer, on every level
    const per = Math.max(2, Math.floor(o.pageBytes * o.fill / (o.keyBytes + 8)));
    const s = treeShape({ rows: o.rows, leafCap: per, fan: per });
    s.per = per; s.bytes = s.total * o.pageBytes; s.innerBytes = s.inner * o.pageBytes;
    // memory filled from the root down; a level counts as cached only if all of it fits
    let left = Math.floor((o.ramBytes || 0) / o.pageBytes), cached = 0;
    for (let i = s.levels.length - 1; i >= 0; i--) { if (s.levels[i] <= left) { left -= s.levels[i]; cached++; } else break; }
    s.cached = cached; s.reads = s.height - cached;
    return s;
  }

  /* ═════════ 3. A B+ tree that really splits (chapters 3 and 5) ═════════
     Keys are integers; touch(node, 'r'|'w'|'new') reports every page access. */
  function BTree(o) {
    this.leafCap = o.leafCap; this.fan = o.fan; this.edge = !!o.edge; this.touch = o.touch || (() => {});
    this.ids = 0; this.splits = 0; this.size = 0; this.nodes = 0; this.leaves = 0;
    this.root = this.node(true);
  }
  BTree.prototype.node = function (leaf) {
    const n = { id: this.ids++, leaf, keys: [], kids: leaf ? null : [], vals: leaf ? [] : null, next: null };
    this.nodes++; if (leaf) this.leaves++; this.touch(n, 'new'); return n;
  };
  function upper(a, k) { let lo = 0, hi = a.length; while (lo < hi) { const m = (lo + hi) >> 1; if (a[m] <= k) lo = m + 1; else hi = m; } return lo; }
  function lower(a, k) { let lo = 0, hi = a.length; while (lo < hi) { const m = (lo + hi) >> 1; if (a[m] < k) lo = m + 1; else hi = m; } return lo; }
  BTree.prototype.height = function () { let h = 1, n = this.root; while (!n.leaf) { n = n.kids[0]; h++; } return h; };
  BTree.prototype.find = function (k) { let n = this.root; this.touch(n, 'r'); while (!n.leaf) { n = n.kids[upper(n.keys, k)]; this.touch(n, 'r'); } return n; };
  BTree.prototype.get = function (k) { const n = this.find(k), i = lower(n.keys, k); return n.keys[i] === k ? n.vals[i] : undefined; };
  BTree.prototype.put = function (k, v) {
    const path = []; let n = this.root; this.touch(n, 'r');
    while (!n.leaf) { const i = upper(n.keys, k); path.push([n, i]); n = n.kids[i]; this.touch(n, 'r'); }
    const i = lower(n.keys, k);
    if (n.keys[i] === k) { n.vals[i] = v; this.touch(n, 'w'); return n; }
    n.keys.splice(i, 0, k); n.vals.splice(i, 0, v); this.size++; this.touch(n, 'w');
    let home = n;
    if (n.keys.length > this.leafCap) {
      const atEnd = this.edge && !n.next && i === n.keys.length - 1;
      const cut = atEnd ? n.keys.length - 1 : Math.floor(n.keys.length / 2);
      const r = this.node(true);
      r.keys = n.keys.splice(cut); r.vals = n.vals.splice(cut); r.next = n.next; n.next = r;
      this.splits++; if (i >= cut) home = r;
      this.up(path, r.keys[0], r, atEnd);
    }
    return home;
  };
  BTree.prototype.up = function (path, key, right, atEnd) {
    let step = path.pop();
    while (step) {
      const [p, i] = step;
      p.keys.splice(i, 0, key); p.kids.splice(i + 1, 0, right); this.touch(p, 'w');
      if (p.kids.length <= this.fan) return;
      const c = atEnd ? p.keys.length - 1 : p.keys.length >> 1, r = this.node(false);
      key = p.keys[c]; r.keys = p.keys.splice(c + 1); p.keys.pop(); r.kids = p.kids.splice(c + 1);
      this.splits++; right = r; step = path.pop();
    }
    const old = this.root, r = this.node(false);
    r.keys = [key]; r.kids = [old, right]; this.root = r;
  };
  BTree.prototype.levels = function () { const out = [[this.root]]; while (!out[0][0].leaf) out.unshift(out[0].flatMap(n => n.kids)); return out; };
  BTree.prototype.fill = function () { return this.size / (this.leaves * this.leafCap); };
  function growTree(o) { // order: 'random' | 'asc'; edge: leave the old page full when appending at the right end
    const t = new BTree({ leafCap: o.cap, fan: o.fan || o.cap, edge: o.edge });
    const keys = o.order === 'asc' ? Array.from({ length: o.n }, (_, i) => i) : shuffled(o.total || o.n, o.seed || 7).subarray(0, o.n);
    let last = null;
    for (const k of keys) last = { key: k, leaf: t.put(k, k) };
    return { tree: t, last };
  }

  /* ═════════ 4. A composite index over one seeded table (chapter 4) ═════════
     100,000 people; city 0..99 and age 18..77 are independent and uniform. SELECT name ... */
  const TBL = { rows: 100000, cities: 100, age0: 18, ages: 60, rowsPerPage: 81, entry: 512, wideEntry: 256 };
  let table = null;
  function people() {
    if (table) return table;
    const r = rng(20261223), city = new Uint8Array(TBL.rows), age = new Uint8Array(TBL.rows);
    for (let i = 0; i < TBL.rows; i++) { city[i] = Math.floor(r() * TBL.cities); age[i] = TBL.age0 + Math.floor(r() * TBL.ages); }
    const order = f => { const a = new Float64Array(TBL.rows); for (let i = 0; i < TBL.rows; i++) a[i] = f(i) * 1e6 + i; a.sort(); return Int32Array.from(a, x => x % 1e6); };
    table = { city, age, ca: order(i => city[i] * 100 + age[i]), ac: order(i => age[i] * 100 + city[i]), pages: Math.ceil(TBL.rows / TBL.rowsPerPage) };
    return table;
  }
  const QUERIES = { city: { c: [42, 42], a: null }, both: { c: [42, 42], a: 30 }, range: { c: [40, 49], a: 30 }, age: { c: null, a: 30 } };
  function runQuery(index, qid) {
    const t = people(), q = QUERIES[qid];
    const hit = i => (!q.c || (t.city[i] >= q.c[0] && t.city[i] <= q.c[1])) && (q.a == null || t.age[i] === q.a);
    if (index === 'none') { let m = 0; for (let i = 0; i < TBL.rows; i++) if (hit(i)) m++; return { from: 0, to: TBL.rows, scanned: TBL.rows, matches: m, indexPages: 0, tablePages: t.pages, total: t.pages, full: true, hits: null, fetched: null }; }
    const cityFirst = index !== 'ac', ord = cityFirst ? t.ca : t.ac, per = index === 'cov' ? TBL.wideEntry : TBL.entry;
    // the scanned stretch: equality on leading columns plus one range; anything after a range only filters
    const lead = i => cityFirst ? (!q.c ? 0 : t.city[i] < q.c[0] ? -1 : t.city[i] > q.c[1] ? 1 : (q.c[0] === q.c[1] && q.a != null ? Math.sign(t.age[i] - q.a) : 0))
      : (q.a == null ? 0 : t.age[i] !== q.a ? Math.sign(t.age[i] - q.a) : !q.c ? 0 : t.city[i] < q.c[0] ? -1 : t.city[i] > q.c[1] ? 1 : 0);
    let from = 0, to = TBL.rows;
    while (from < to && lead(ord[from]) < 0) from++;
    while (to > from && lead(ord[to - 1]) > 0) to--;
    const hits = [], pages = new Set();
    for (let p = from; p < to; p++) if (hit(ord[p])) { hits.push(p); pages.add(Math.floor(ord[p] / TBL.rowsPerPage)); }
    const inner = treeShape({ rows: TBL.rows, leafCap: per, fan: TBL.entry }).height - 1;
    const indexPages = inner + Math.floor((to - 1) / per) - Math.floor(from / per) + 1;
    const tablePages = index === 'cov' ? 0 : pages.size;
    return { from, to, scanned: to - from, matches: hits.length, indexPages, tablePages, total: indexPages + tablePages, full: false, hits, fetched: index === 'cov' ? new Set() : pages };
  }

  /* ═════════ 5. A Bloom filter (chapters 5 and 6) ═════════ */
  function mix(x, i) { // one 32-bit hash per (key, i)
    let h = Math.imul(x ^ 0x9E3779B9, 0x85EBCA6B) ^ Math.imul(i + 1, 0xC2B2AE35);
    h ^= h >>> 15; h = Math.imul(h, 0x2C1B3C6D); h ^= h >>> 12; h = Math.imul(h, 0x297A2D39); h ^= h >>> 15; return h >>> 0;
  }
  function Bloom(bits, k) { this.m = Math.max(8, Math.round(bits)); this.k = k; this.w = new Uint32Array((this.m + 31) >> 5); }
  Bloom.prototype.pos = function (x, i) { return Math.floor(mix(x, i) / 4294967296 * this.m); };
  Bloom.prototype.add = function (x) { for (let i = 0; i < this.k; i++) { const b = this.pos(x, i); this.w[b >> 5] |= 1 << (b & 31); } };
  Bloom.prototype.has = function (x) { for (let i = 0; i < this.k; i++) { const b = this.pos(x, i); if (!(this.w[b >> 5] >>> (b & 31) & 1)) return false; } return true; };
  Bloom.prototype.ones = function () { let s = 0; for (const w of this.w) { let x = w; while (x) { x &= x - 1; s++; } } return s / this.m; };
  const bloomRate = (bitsPerKey, k) => Math.pow(1 - Math.exp(-k / bitsPerKey), k);
  const bloomBestK = bitsPerKey => { let b = 1; for (let k = 2; k <= 30; k++) if (bloomRate(bitsPerKey, k) < bloomRate(bitsPerKey, b)) b = k; return b; };
  function bloomTrial(o) {
    const n = o.n || 2000, probes = o.probes || 20000, base = (o.seed || 0) * 1000003, f = new Bloom(n * o.bits, o.k);
    for (let i = 0; i < n; i++) f.add(base + i);
    let missed = 0, fp = 0;
    for (let i = 0; i < n; i++) if (!f.has(base + i)) missed++;
    for (let i = 0; i < probes; i++) if (f.has(base + 500000 + i)) fp++;
    return { missed, fp, probes, rate: fp / probes, ones: f.ones() };
  }

  /* ═════════ 6. The same operations through two engines (chapter 5; reused in 6, 7, 8) ═════════
     4 KB pages, 64-byte rows, 40,000 rows, 64 pages (256 KB) of memory for each engine. */
  const BENCH = { rows: 40000, perPage: 64, fan: 256, mem: 64, memtable: 16, T: 4, ops: 20000, bits: 10, k: 7, pageBytes: 4096, burst: 16, scan: 100 };
  function Pool(cap) { this.cap = cap; this.m = new Map(); this.reads = 0; this.writes = 0; this.hits = 0; }
  Pool.prototype.trim = function () { while (this.m.size > this.cap) { const [id, d] = this.m.entries().next().value; this.m.delete(id); if (d) this.writes++; } };
  Pool.prototype.use = function (id, how) { // least recently used page leaves first; a dirty page is written when it leaves
    const had = this.m.has(id), dirty = this.m.get(id) || how !== 'r';
    if (had) { this.m.delete(id); this.hits++; } else if (how !== 'new') this.reads++;
    this.m.set(id, dirty); this.trim(); return had;
  };
  Pool.prototype.flush = function () { for (const [id, d] of this.m) if (d) { this.writes++; this.m.set(id, false); } };

  function mergeRuns(a, b) { // a is newer
    const k = new Int32Array(a.k.length + b.k.length), v = new Int32Array(k.length); let i = 0, j = 0, n = 0;
    while (i < a.k.length || j < b.k.length) {
      if (j >= b.k.length || (i < a.k.length && a.k[i] <= b.k[j])) { if (j < b.k.length && a.k[i] === b.k[j]) j++; k[n] = a.k[i]; v[n++] = a.v[i++]; }
      else { k[n] = b.k[j]; v[n++] = b.v[j++]; }
    }
    return { k: k.slice(0, n), v: v.slice(0, n) };
  }
  function Lsm(o) {
    o = o || {};
    this.T = o.T || BENCH.T; this.tier = o.policy === 'tier'; this.bloom = o.bloom !== false;
    this.per = o.perPage || BENCH.perPage; this.cap = (o.memtable || BENCH.memtable) * this.per; this.mem = o.mem || BENCH.mem;
    this.table = new Map(); this.levels = []; // levels[i] = runs, newest first
    this.ids = 0; this.reads = 0; this.writes = 0; this.jumps = 0; this.flushes = 0; this.moved = 0; this.probed = 0; this.useless = 0;
    this.cache = new Pool(1); this.resize();
  }
  Lsm.prototype.pg = function (n) { return Math.ceil(n / this.per); };
  Lsm.prototype.runs = function () { return this.levels.flat(); };
  Lsm.prototype.stored = function () { return this.runs().reduce((s, r) => s + r.k.length, 0); };
  Lsm.prototype.resize = function () { // filters and one 16-byte fence per page come out of the same memory
    const n = this.stored(), aux = Math.ceil(((this.bloom ? n * BENCH.bits / 8 : 0) + this.pg(n) * 16) / BENCH.pageBytes);
    this.aux = aux; this.cache.cap = Math.max(1, this.mem - this.cap / this.per - aux); this.cache.trim();
  };
  Lsm.prototype.io = function (n, write) { const p = this.pg(n); if (write) this.writes += p; else this.reads += p; this.jumps += Math.ceil(p / BENCH.burst); };
  Lsm.prototype.put = function (k, v) { this.table.set(k, v); if (this.table.size >= this.cap) this.flush(); };
  Lsm.prototype.flush = function () {
    if (!this.table.size) return;
    const ks = Int32Array.from(this.table.keys()).sort(); let carry = { k: ks, v: Int32Array.from(ks, x => this.table.get(x)) };
    this.table = new Map(); this.flushes++;
    // Each level holds at most T−1 batches. A batch that finds its level full merges with it and moves straight on.
    for (let i = 0; ; i++) {
      const lv = this.levels[i] || (this.levels[i] = []), batch = this.cap * Math.pow(this.T, i), deepest = this.levels.slice(i + 1).every(l => !l.length);
      if (this.tier) {
        if (lv.length < this.T - 1) { this.place(lv, carry); break; }
        for (const r of lv) { this.io(r.k.length, false); carry = mergeRuns(carry, r); }
        lv.length = 0;
        if (deepest && carry.k.length <= batch) { this.place(lv, carry); break; }
      } else {
        if (lv.length) { this.io(lv[0].k.length, false); carry = mergeRuns(carry, lv[0]); lv.length = 0; }
        if (carry.k.length <= batch * (this.T - 1)) { this.place(lv, carry); break; }
      }
    }
    this.resize();
  };
  Lsm.prototype.place = function (lv, run) { run.id = ++this.ids; run.f = null; lv.unshift(run); this.io(run.k.length, true); this.moved += run.k.length; };
  Lsm.prototype.get = function (k) {
    if (this.table.has(k)) return this.table.get(k);
    for (const r of this.runs()) {
      if (this.bloom) { if (!r.f) { r.f = new Bloom(r.k.length * BENCH.bits, BENCH.k); for (const x of r.k) r.f.add(x); } if (!r.f.has(k)) continue; }
      const i = lower(r.k, k), page = Math.floor(Math.min(i, r.k.length - 1) / this.per), before = this.cache.reads;
      this.cache.use(r.id * 1e5 + page, 'r'); this.jumps += this.cache.reads - before; this.probed++;
      if (r.k[i] === k) return r.v[i];
      this.useless++;
    }
    return undefined;
  };
  Lsm.prototype.scanPages = function (a, b) { // pages touched with nothing cached
    let s = 0; for (const r of this.runs()) { const i = lower(r.k, a), j = lower(r.k, b + 1); s += j > i ? Math.floor((j - 1) / this.per) - Math.floor(i / this.per) + 1 : 1; } return s;
  };
  Lsm.prototype.io2 = function () { return { r: this.reads + this.cache.reads, w: this.writes, j: this.jumps }; };

  function BEngine() {
    this.pool = new Pool(BENCH.mem); this.innerAsk = 0; this.innerHit = 0; this.leafAsk = 0; this.leafHit = 0;
    this.t = new BTree({ leafCap: BENCH.perPage, fan: BENCH.fan, edge: true, touch: (n, how) => {
      const hit = this.pool.use(n.id, how);
      if (how === 'r') { if (n.leaf) { this.leafAsk++; if (hit) this.leafHit++; } else { this.innerAsk++; if (hit) this.innerHit++; } }
    } });
  }
  BEngine.prototype.put = function (k, v) { this.t.put(k, v); };
  BEngine.prototype.get = function (k) { return this.t.get(k); };
  BEngine.prototype.scanPages = function (a, b) { const quiet = this.t.touch; this.t.touch = () => {}; let n = this.t.find(a), s = 1; /* leaves only: upper pages are cached, like the LSM fences */ this.t.touch = quiet; while (n.next && n.next.keys[0] <= b) { n = n.next; s++; } return s; };

  function bench(o) { // writes: percent; keys: 'over' (overwrite random rows) | 'new' (append increasing keys)
    const r = rng(41), load = shuffled(BENCH.rows, 5), be = new BEngine(), ls = new Lsm({ policy: o.policy, bloom: o.bloom, T: o.T });
    for (const k of load) { be.put(k, 0); ls.put(k, 0); }
    be.pool.flush(); ls.flush();
    const b0 = { r: be.pool.reads, w: be.pool.writes }, l0 = ls.io2();
    be.innerAsk = be.innerHit = be.leafAsk = be.leafHit = 0; ls.probed = ls.useless = ls.moved = ls.flushes = 0;
    let next = BENCH.rows, puts = 0, gets = 0, wrong = 0; const curve = [[0, 0, 0]], every = BENCH.ops / 200;
    for (let i = 1; i <= BENCH.ops; i++) {
      if (r() * 100 < o.writes) { const k = o.keys === 'new' ? next++ : Math.floor(r() * BENCH.rows); be.put(k, i); ls.put(k, i); puts++; }
      else { const k = Math.floor(r() * next); if (be.get(k) !== ls.get(k)) wrong++; gets++; }
      if (i % every === 0) { const l = ls.io2(); curve.push([i, be.pool.reads + be.pool.writes - b0.r - b0.w, l.r + l.w - l0.r - l0.w]); }
    }
    be.pool.flush(); const busy = ls.runs().length; ls.flush(); // both write out what is still in memory
    let sb = 0, sl = 0; for (let i = 0; i < 100; i++) { const a = Math.floor(r() * (next - BENCH.scan)); sb += be.scanPages(a, a + BENCH.scan - 1); sl += ls.scanPages(a, a + BENCH.scan - 1); }
    const l = ls.io2(), min = Math.ceil(next / BENCH.perPage);
    return {
      puts, gets, wrong, curve, rows: next,
      b: { r: be.pool.reads - b0.r, w: be.pool.writes - b0.w, j: be.pool.reads - b0.r + be.pool.writes - b0.w, space: be.t.nodes / min, scan: sb / 100, height: be.t.height(), leaves: be.t.leaves, inner: be.t.nodes - be.t.leaves, innerHit: be.innerHit / (be.innerAsk || 1), leafHit: be.leafHit / (be.leafAsk || 1) },
      l: { r: l.r - l0.r, w: l.w - l0.w, j: l.j - l0.j, space: ls.runs().reduce((s, x) => s + ls.pg(x.k.length), 0) / min, scan: sl / 100, runs: busy, levels: ls.levels.map(v => v.length), sizes: ls.levels.map(v => v.map(x => x.k.length)), flushes: ls.flushes, amp: puts ? ls.moved / puts : 0, probed: ls.probed, useless: ls.useless, aux: ls.aux, cache: ls.cache.cap }
    };
  }

  /* ═════════ 7. Leveling against tiering (chapter 7) ═════════
     ratio = data size ÷ memtable size. Level i holds at most (T−1)·T^(i−1) batches, as in the simulation above; L full
     levels plus the batch still in memory make T^L, so 1,000 batches at T = 10 fill exactly three levels.
     space is the worst case with every level full: all other files hold only newer or older versions of one bottom file.
     Rewrites per row per level: (T−1)/2 with leveling, (T−1)/T with tiering. */
  function design(o) {
    const { T, ratio } = o; let L = 1; while (Math.pow(T, L) < ratio) L++;
    const tier = o.policy === 'tier', full = (Math.pow(T, L) - 1) / Math.pow(T, L - 1);
    return { L, write: tier ? L * (T - 1) / T : L * (T - 1) / 2, runs: tier ? L * (T - 1) : L, space: tier ? full : full / (T - 1) };
  }

  return { fmt, rng, shuffled, probeTrace, treeShape, indexShape, BTree, growTree, TBL, people, QUERIES, runQuery, Bloom, bloomRate, bloomBestK, bloomTrial, BENCH, Pool, Lsm, BEngine, bench, design };
}));
