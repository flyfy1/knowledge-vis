'use strict';
// Model, binding, content and registry tests for "How Database Indexes Work".
// Run: node computing/systems/how-data-is-found-on-disk/tests/models.cjs
// Oracles are independent of models.js: a plain Map for both engines, closed forms, an exact occupancy
// recurrence for the Bloom filter, a fringe recurrence for page fill, a base-T counter for LSM rewrites,
// and a plain filter over the table for the index scans.
const path = require('path'), fs = require('fs');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js'));
const RAW = require(path.join(DIR, 'bindings.cjs'))(M), used = new Set();
const B = new Proxy(RAW, { get: (o, k) => { used.add(k); return o[k]; } }); // section 8 fails on any binding no test has read
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error('FAIL ' + name + (info != null ? ': ' + info : '')); } };
const eq = (name, got, want) => ok(name, got === want, `got ${JSON.stringify(got)}, expected ${JSON.stringify(want)}`);
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const f = (x, d) => Number(x).toLocaleString('en-US', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 });

/* 1. binary search: a recursive re-implementation, and the information bound */
{
  const go = (lo, hi, x, pg) => { const m = Math.floor((lo + hi) / 2); pg.push(Math.floor(m / 81)); return m === x ? 1 : 1 + (m < x ? go(m + 1, hi, x, pg) : go(lo, m - 1, x, pg)); };
  const pg = [], c = go(0, 1e8 - 1, 73000000, pg), distinct = new Set(pg).size;
  eq('p.comp', B['p.comp'], f(c)); eq('p.pages', B['p.pages'], f(distinct)); eq('p.file', B['p.file'], f(Math.ceil(1e8 / 81)));
  eq('p.hdd', B['p.hdd'], f(distinct * 12.66e-3, 2)); eq('p.ssd', B['p.ssd'], f(distinct / 13, 1));
  let worst = 0; for (let i = 0; i < 5000; i++) worst = Math.max(worst, M.probeTrace({ rows: 1e6, perPage: 81, target: i * 199 }).comparisons);
  ok('never more than floor(log2 N) + 1 comparisons', worst <= Math.floor(Math.log2(1e6)) + 1, worst);
  const t = M.probeTrace({ rows: 1e8, perPage: 81, target: 73000000 });
  ok('new pages come first, repeats last', t.probes.map(p => (p.fresh ? 1 : 0)).join('').match(/^1+0+(10*)?$/), t.probes.map(p => (p.fresh ? 1 : 0)).join(''));
}

/* 2. tree height: smallest h with fan^h >= rows, and a tree actually built */
{
  const H = (rows, per) => { let h = 1, cap = per; while (cap < rows) { cap *= per; h++; } return h; };
  for (const rows of [1e3, 1e5, 1e8, 1e10, 1e12]) for (const key of [4, 8, 100, 200]) for (const fill of [0.5, 0.7, 1]) {
    const s = M.indexShape({ rows, keyBytes: key, pageBytes: 8192, fill, ramBytes: 0 }); eq(`height ${rows}/${key}/${fill}`, s.height, H(rows, Math.floor(8192 * fill / (key + 8))));
  }
  const per = Math.floor(8192 * 0.7 / 16), a = Math.ceil(1e8 / per), b = Math.ceil(a / per), c = Math.ceil(b / per);
  eq('h.per', B['h.per'], f(per)); eq('h.leaves', B['h.leaves'], f(a)); eq('h.l2', B['h.l2'], f(b)); eq('h.l3', B['h.l3'], f(c)); eq('h.h', B['h.h'], '4');
  eq('h.inner', B['h.inner'], f(b + c + 1)); eq('h.innerMB', B['h.innerMB'], f((b + c + 1) * 8192 / 1e6, 1)); eq('h.gb', B['h.gb'], f((a + b + c + 1) * 8192 / 1e9, 1));
  eq('h.full', B['h.full'], f(H(1e8, 512))); eq('h.big', B['h.big'], f(H(1e10, per))); eq('h.widePer', B['h.widePer'], f(Math.floor(8192 * 0.7 / 108))); eq('h.wide', B['h.wide'], f(H(1e8, 53)));
  // a tree built by ascending inserts with full pages has exactly the arithmetic's leaves
  for (const N of [100, 1000, 5000]) { const t = M.growTree({ n: N, cap: 10, fan: 10, order: 'asc', edge: true }).tree; eq(`built leaves, N=${N}`, t.leaves, M.treeShape({ rows: N, leafCap: 10, fan: 10 }).levels[0]); ok(`built height, N=${N}`, t.height() >= M.treeShape({ rows: N, leafCap: 10, fan: 10 }).height && t.height() <= M.treeShape({ rows: N, leafCap: 10, fan: 10 }).height + 1); }
  // whole levels only, from the root down
  const s = M.indexShape({ rows: 1e8, keyBytes: 8, pageBytes: 8192, fill: 0.7, ramBytes: (c + 1) * 8192 }); eq('memory for two levels caches two', s.cached, 2);
  eq('one page short caches one', M.indexShape({ rows: 1e8, keyBytes: 8, pageBytes: 8192, fill: 0.7, ramBytes: c * 8192 }).cached, 1);
}

/* 3. the splitting tree: invariants, a Map oracle, and page fill */
function audit(name, t) {
  let depth = null, bad = 0, count = 0, prev = -Infinity; const chain = [];
  (function walk(x, d, lo, hi) {
    if (x.leaf) { if (depth == null) depth = d; if (depth !== d) bad++; if (x.keys.length > t.leafCap || (x !== t.root && !x.keys.length)) bad++; chain.push(x); for (const k of x.keys) { if (k <= prev || k < lo || k >= hi) bad++; prev = k; count++; } }
    else { if (x.kids.length !== x.keys.length + 1 || x.kids.length > t.fan) bad++; x.kids.forEach((y, i) => walk(y, d + 1, i ? x.keys[i - 1] : lo, i < x.keys.length ? x.keys[i] : hi)); }
  })(t.root, 1, -Infinity, Infinity);
  chain.forEach((x, i) => { if (x.next !== (chain[i + 1] || null)) bad++; });
  eq(name + ': invariants', bad, 0); eq(name + ': size', count, t.size); eq(name + ': leaves', chain.length, t.leaves); eq(name + ': height', depth, t.height());
}
for (const order of ['random', 'asc']) for (const edge of [false, true]) for (const cap of [4, 8, 100]) for (const N of [1, 34, 60, 3000]) audit(`tree ${order}/${edge}/${cap}/${N}`, M.growTree({ n: N, cap, fan: 4, order, edge }).tree);
{
  // Fringe recurrence: expected number of leaves holding j keys after each random insert (no simulation, no tree).
  // An insert lands in a j-key leaf with probability j / N; a leaf that would exceed cap splits into halves.
  const cap = 100; let x = new Float64Array(cap + 1); x[50] = 1; x[51] = 1; let N = 101;
  while (N < 20000) { const y = x.slice(); for (let j = 1; j <= cap; j++) { const p = x[j] * j / N; y[j] -= p; if (j < cap) y[j + 1] += p; else { y[50] += p; y[51] += p; } } x = y; N++; }
  const expected = N / (cap * x.reduce((s, v) => s + v, 0)); let sum = 0;
  for (let s = 1; s <= 12; s++) sum += M.growTree({ n: 20000, cap, fan: cap, order: 'random', seed: s }).tree.fill();
  near('random fill matches the fringe recurrence', sum / 12, expected, 0.012); near('and Yao\'s ln 2', expected, Math.LN2, 0.03);
  near('s.rand binding is near it', +B['s.rand'] / 100, expected, 0.02); eq('s.asc', B['s.asc'], '50'); eq('s.edge', B['s.edge'], '100');
}

/* 4. composite index: compare with a plain filter over the table */
{
  const t = M.people(), Q = { city: (c, a) => c === 42, both: (c, a) => c === 42 && a === 30, range: (c, a) => c >= 40 && c <= 49 && a === 30, age: (c, a) => a === 30 };
  const idx = Array.from({ length: 100000 }, (_, i) => i), P = 1235;
  // what a contiguous scan must cover, stated in words rather than taken from the model
  const span = { ca: { city: Q.city, both: Q.both, range: (c, a) => c >= 40 && c <= 49, age: () => true }, ac: { city: () => true, both: Q.both, range: Q.range, age: Q.age } }; span.cov = span.ca;
  eq('table pages', t.pages, P); eq('c.pages', B['c.pages'], f(P));
  const R = {};
  for (const q of Object.keys(Q)) {
    const rows = idx.filter(i => Q[q](t.city[i], t.age[i])), pg = new Set(rows.map(i => Math.floor(i / 81))).size;
    for (const i of ['ca', 'ac', 'cov']) {
      const r = M.runQuery(i, q); R[i + q] = { rows: rows.length, pg, scan: idx.filter(k => span[i][q](t.city[k], t.age[k])).length };
      eq(`${i}/${q} matches`, r.matches, rows.length); eq(`${i}/${q} scanned`, r.scanned, R[i + q].scan); eq(`${i}/${q} table pages`, r.tablePages, i === 'cov' ? 0 : pg);
      const per = i === 'cov' ? 256 : 512, min = Math.ceil(r.scanned / per); ok(`${i}/${q} index pages`, r.indexPages >= min + 1 && r.indexPages <= min + 2, r.indexPages); eq(`${i}/${q} total`, r.total, r.indexPages + r.tablePages);
    }
    eq(`none/${q}`, M.runQuery('none', q).matches, rows.length);
  }
  const pagesOf = q => R[q].rows; ok('c.bothAll: root + one or two leaves + table pages', [2, 3].includes(+B['c.bothAll'] - R.caboth.pg), B['c.bothAll']); eq('c.ageIp: the root and all 100,000 / 512 leaves', B['c.ageIp'], f(1 + Math.ceil(1e5 / 512)));
  ok('c.cityCov: the root and 1,000 entries at 256 a page', [1 + Math.ceil(pagesOf('covcity') / 256), 2 + Math.ceil(pagesOf('covcity') / 256)].includes(+B['c.cityCov']), B['c.cityCov']);
  eq('c.bothM', B['c.bothM'], f(R.caboth.rows)); eq('c.rangeS', B['c.rangeS'], f(R.carange.scan)); eq('c.rangeM', B['c.rangeM'], f(R.carange.rows)); eq('c.rangeAc', B['c.rangeAc'], f(R.acrange.scan));
  eq('c.cityM', B['c.cityM'], f(R.cacity.rows)); eq('c.cityT', B['c.cityT'], f(R.cacity.pg)); eq('c.ageM', B['c.ageM'], f(R.caage.rows)); eq('c.ageT', B['c.ageT'], f(R.caage.pg));
  near('distinct pages against the occupancy formula', R.cacity.pg, P * (1 - Math.pow(1 - 1 / P, R.cacity.rows)), 30);
  ok('prose: more than half the table', R.cacity.pg > P / 2); ok('prose: at 4 to 1 the full scan is cheaper', 4 * M.runQuery('ca', 'city').total > P);
}

/* 5. the two engines against a plain Map, with small sizes so that every path runs */
for (const policy of ['level', 'tier']) for (const T of [2, 3, 4, 10]) for (const bloom of [true, false]) {
  const l = new M.Lsm({ policy, T, bloom, memtable: 1, perPage: 8, mem: 64 }), b = new M.BEngine(), map = new Map(), r = M.rng(T * 7 + (bloom ? 1 : 0)); let bad = 0;
  for (let i = 0; i < 6000; i++) { const k = Math.floor(r() * 900) * 2; if (r() < 0.6) { l.put(k, i); b.put(k, i); map.set(k, i); } else { const q = k + (r() < 0.3 ? 1 : 0); if (l.get(q) !== map.get(q) || b.get(q) !== map.get(q)) bad++; } }
  for (let k = 0; k < 1800; k++) if (l.get(k) !== map.get(k)) bad++;
  eq(`engines agree with a Map: ${policy} T=${T} bloom=${bloom}`, bad, 0);
  ok(`${policy} T=${T}: run count within bounds`, l.levels.every(v => v.length <= (policy === 'tier' ? T - 1 : 1)));
  ok(`${policy} T=${T}: runs sorted and distinct`, l.runs().every(x => x.k.every((k, i) => !i || k > x.k[i - 1])));
}
{ // the LRU pool against a naive list
  const p = new M.Pool(5), list = [], r = M.rng(3); let reads = 0, writes = 0;
  for (let i = 0; i < 5000; i++) { const id = Math.floor(r() * 9), w = r() < 0.3, j = list.findIndex(e => e.id === id); let e; if (j >= 0) e = list.splice(j, 1)[0]; else { e = { id, d: false }; reads++; } e.d = e.d || w; list.push(e); if (list.length > 5) { const o = list.shift(); if (o.d) writes++; } p.use(id, w ? 'w' : 'r'); }
  eq('pool reads', p.reads, reads); eq('pool writes', p.writes, writes);
}
/* rewrites per row: unique keys, a completely filled tree, against a base-T counter and against the formula */
for (const T of [2, 3, 4, 5]) for (const L of [2, 3]) for (const policy of ['level', 'tier']) {
  const F = Math.pow(T, L) - 1, l = new M.Lsm({ policy, T, bloom: false, memtable: 1, perPage: 16 }); for (let i = 0; i < F * 16; i++) l.put((i * 7919) % (F * 16 * 7919 + 1), i);
  const d = Array(L + 1).fill(0); let w = 0; // digits of a base-T counter: each carry merges everything below into the next digit
  for (let i = 0; i < F; i++) { let j = 0; while (d[j] === T - 1) d[j++] = 0; w += (policy === 'tier' ? 1 : d[j] + 1) * Math.pow(T, j); d[j]++; }
  eq(`flushes T=${T} L=${L}`, l.flushes, F); eq(`batches rewritten ${policy} T=${T} L=${L}`, l.moved / 16, w);
  const g = M.design({ T, ratio: F, policy }); eq(`levels T=${T} L=${L}`, g.L, L); near(`formula ${policy} T=${T} L=${L}`, w / F * (1 - Math.pow(T, -L)), g.write, 1e-9);
  eq(`files ${policy} T=${T} L=${L}`, l.runs().length, g.runs);
  const last = l.levels[L - 1][0].k.length; near(`space ${policy} T=${T} L=${L}`, l.stored() / last, g.space, 1e-9);
}
for (const p of ['write', 'runs', 'space']) eq('T = 2: policies coincide in ' + p, M.design({ T: 2, ratio: 1000, policy: 'level' })[p], M.design({ T: 2, ratio: 1000, policy: 'tier' })[p]);
{
  // T = 10, 1,000 batches: 9 + 90 + 900 on disk and 1 in memory, so three levels, as Monkey's Eq. 1 gives: ceil(log10(1000 * 9 / 10)) = 3
  const L = Math.ceil(Math.log10(1000 * 9 / 10)); eq('three levels', L, 3); eq('one batch more opens a level', M.design({ T: 10, ratio: 1001, policy: 'level' }).L, 4);
  eq('d.lW', B['d.lW'], f(L * 9 / 2, 1)); eq('d.lR', B['d.lR'], f(L)); eq('d.tW', B['d.tW'], f(L * 9 / 10, 1)); eq('d.tR', B['d.tR'], f(L * 9));
  // worst space, by listing file sizes: every file repeats keys of one bottom-level file
  for (const T of [4, 10]) { let all = 0; for (let i = 0; i < 3; i++) all += (T - 1) * Math.pow(T, i); near(`tiered worst space T=${T}`, M.design({ T, ratio: Math.pow(T, 3), policy: 'tier' }).space, all / Math.pow(T, 2), 1e-9); near(`leveled worst space T=${T}`, M.design({ T, ratio: Math.pow(T, 3), policy: 'level' }).space, all / ((T - 1) * Math.pow(T, 2)), 1e-9); }
  eq('d.lS (CIDR 2017: 1.111…)', B['d.lS'], '1.11'); eq('d.tS', B['d.tS'], '10');
  eq('d.2W', B['d.2W'], '5'); eq('d.2R', B['d.2R'], '10');
}
/* the bench: answers agree, and the B+ tree's I/O agrees with a closed form for uniform access */
{
  const all = [[0, true], [50, true], [50, false], [100, true]].map(([writes, bloom]) => M.bench({ writes, bloom }));
  for (const r of all) eq('bench: both engines answer alike', r.wrong, 0);
  for (const policy of ['level', 'tier']) for (const keys of ['over', 'new']) for (const writes of [5, 50, 95]) eq(`bench ${policy}/${keys}/${writes}: no wrong answers`, M.bench({ writes, policy, keys }).wrong, 0);
  const [rd, half, noB, w] = all, miss = 1 - (64 - rd.b.inner) / rd.b.leaves;
  near('uniform reads miss as often as the leaves outside the pool', rd.b.r / 20000, miss, 0.01); eq('upper pages always hit', B['e.innerHit'], '100');
  near('every random write writes a page back', w.b.w / 20000, miss, 0.01); near('B+ tree space is 1 / fill', w.b.space, 1 / Math.LN2, 0.06);
  eq('e.bAll', B['e.bAll'], f(w.b.r + w.b.w)); eq('e.lAll', B['e.lAll'], f(w.l.r + w.l.w)); eq('e.x', B['e.x'], f((w.b.r + w.b.w) / (w.l.r + w.l.w)));
  near('e.bAmp: 64 rows per page written', +B['e.bAmp'], 64 * miss, 1); ok('filters save reads', noB.l.r > half.l.r * 1.5);
  const num = k => +B[k].replace(/,/g, ''), leaves = num('e.leaves'), inner = num('e.inner');
  near('e.leaves: 40,000 rows at ln 2 of 64', leaves, 40000 / (64 * Math.LN2), 40); ok('e.inner can hold the leaves', inner >= Math.ceil(leaves / 256) && inner <= 1 + Math.ceil(leaves / 128), inner);
  near('e.leafHit: the share of leaves that fits', num('e.leafHit'), 100 * (64 - inner) / leaves, 1); near('e.space', num('e.space'), (leaves + inner) / 625, 0.011);
  near('e.bJ: every B+ tree page is its own jump', num('e.bJ'), 2 * 20000 * miss, 300); ok('e.lJ: between pages / 16 and a tenth of the pages', num('e.lJ') >= num('e.lAll') / 16 && num('e.lJ') < num('e.lAll') / 10, B['e.lJ']);
  near('e.lAmp: rows rewritten against pages written', num('e.lAmp') * 20000 / 64 / w.l.w, 1, 0.08);
  near('e.rdB', num('e.rdB'), 20000 * miss, 300); near('e.rdL: one data page per lookup, less the cache', num('e.rdL'), 20000 * (1 - rd.l.cache / 625), 700);
  eq('e.withB', num('e.withB'), half.l.r); eq('e.noB', num('e.noB'), noB.l.r); ok('e.noB: a lookup never reads more than every run', noB.l.r <= 10000 * 4 + half.l.r, noB.l.r);
  near('e.apB: 20,000 / 64 pages', num('e.apB'), 20000 / 64, 10); ok('e.apL: every appended row is rewritten at least twice', num('e.apL') > 2 * 20000 / 64, B['e.apL']);
  // scans: data pages only on both sides; an independent count of pages under 100 consecutive rows
  near('B+ tree scan of 100 rows', rd.b.scan, 1 + 99 / (40000 / leaves), 0.35); ok('tiering makes scans dearer', M.bench({ writes: 50, policy: 'tier' }).l.scan > half.b.scan);
  const ap = M.bench({ writes: 100, keys: 'new' }); near('appending writes each new page once', ap.b.w, 20000 / 64, 10); ok('prose: append flips the result', ap.l.r + ap.l.w > 5 * (ap.b.r + ap.b.w));
  near('prose: read-only is nearly equal', rd.l.r / rd.b.r, 1, 0.05); ok('LSM memory is within the budget', w.l.cache + w.l.aux + 16 <= 64);
}

/* 6. Bloom filter: exact occupancy, the formula, and no false negatives */
{
  // exact false-positive rate for n keys, m bits, k independent uniform hashes, by the distribution of set bits
  const exact = (m, keys, k) => { let p = new Float64Array(m + 1); p[0] = 1; for (let t = 0; t < keys * k; t++) { const q = new Float64Array(m + 1); for (let i = 0; i <= Math.min(t, m); i++) { q[i] += p[i] * i / m; if (i < m) q[i + 1] += p[i] * (m - i) / m; } p = q; } return p.reduce((s, v, i) => s + v * Math.pow(i / m, k), 0); };
  for (const [bits, k] of [[4, 3], [8, 5], [10, 7]]) {
    const e = exact(100 * bits, 100, k); near(`formula against exact, ${bits} bits`, M.bloomRate(bits, k) / e, 1, 0.06);
    let fp = 0, pr = 0; for (let s = 0; s < 60; s++) { const t = M.bloomTrial({ n: 100, bits, k, probes: 4000, seed: s }); fp += t.fp; pr += t.probes; eq('no false negatives', t.missed, 0); } near(`measured against exact, ${bits} bits`, fp / pr / e, 1, 0.12);
  }
  for (let bits = 2; bits <= 20; bits++) { const b = M.bloomBestK(bits); ok(`best k for ${bits} bits is next to ${bits} ln 2`, Math.abs(b - bits * Math.LN2) < 1, b); }
  eq('f.p10', B['f.p10'], f(100 * Math.pow(1 - Math.exp(-0.7), 7), 2)); eq('f.p16', B['f.p16'], f(100 * Math.pow(1 - Math.exp(-11 / 16), 11), 2)); eq('f.bpw', B['f.bpw'], '5.8'); eq('f.z10', B['f.z10'], '0.497'); eq('f.o10', B['f.o10'], '0.503'); eq('f.mb', B['f.mb'], '125'); eq('f.waste', B['f.waste'], f(5 * Math.pow(1 - Math.exp(-0.7), 7), 3));
  near('prose: one more bit multiplies the rate by about 0.62', Math.exp(-Math.LN2 * Math.LN2), 0.62, 0.005);
  for (let bits = 2; bits <= 20; bits += 3) for (let k = 1; k <= 14; k += 3) { const t = M.bloomTrial({ bits, k }), p = M.bloomRate(bits, k); near(`lab ${bits}/${k}`, t.rate, p, 0.004 + 0.12 * p + 4 * Math.sqrt(p / 20000)); }
}

/* 7. content, registry, links */
{
  const md = { zh: fs.readFileSync(path.join(DIR, 'content.zh.md'), 'utf8'), en: fs.readFileSync(path.join(DIR, 'content.en.md'), 'utf8') };
  const R = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), reg = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8'));
  ok('English description is about 150 characters', R.desc.en.length >= 130 && R.desc.en.length <= 165, R.desc.en.length);
  const must = ['binary-search', 'big-o-notation', 'hashing', 'sorting-algorithms', 'pg-nbtree-lehman-yao', 'pg-shared-buffers-clock', 'redis-zset-skiplist', 'cache-replacement', 'page-replacement', 'hdd-seek-rotation-latency', 'ssd-write-amplification-trim', 'flash-translation-layer-gc', 'exp-log'];
  const taken = new Map(), ids = new Set(Object.keys(reg.concepts)); const own = (c, id) => { for (const l of ['zh', 'en']) { for (const a of ((c.aliases || {})[l] || [])) taken.set(a.toLowerCase(), id); if (c.title && c.title[l]) taken.set(c.title[l].toLowerCase(), id); } };
  for (const [id, c] of Object.entries(reg.concepts)) if (c.page !== R.slug) own(c, id);
  (function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { if (e.name === 'node_modules' || e.name[0] === '.') continue; const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (e.name === 'REGISTRY.json' && path.dirname(p) !== DIR) { try { for (const c of JSON.parse(fs.readFileSync(p, 'utf8')).concepts || []) { ids.add(c.id); own(c, c.id); } } catch (x) { /* another writer's unfinished file */ } } } })(ROOT);
  ok('at most 6 concepts plus the frontier concept', R.concepts.length <= 7);
  for (const c of R.concepts) {
    ok(`${c.id}: id is new`, !ids.has(c.id) || (reg.concepts[c.id] || {}).page === R.slug);
    for (const l of ['zh', 'en']) { ok(`${c.id}: anchor in ${l}`, md[l].includes('{' + c.anchor + '}')); ok(`${c.id}: at most 8 ${l} aliases`, c.aliases[l].length <= 8); for (const a of c.aliases[l]) ok(`${c.id}: alias "${a}" is free`, !taken.has(a.toLowerCase()), taken.get(a.toLowerCase())); }
  }
  for (const l of ['zh', 'en']) {
    for (const id of must) { const c = reg.concepts[id], whole = /^step0$/.test(c.anchor); ok(`${l} links ${id}`, md[l].includes('[[' + c.page + (whole ? '' : '#' + c.anchor)), c.page + '#' + c.anchor); }
    for (const m of md[l].matchAll(/\[\[([a-z0-9-]+)/g)) ok(`${l}: [[${m[1]}]] is live`, (reg.pages[m[1]] || {}).status === 'live');
  }
}

/* 8. every number bound into the prose has been read by a check above */
for (const k of Object.keys(RAW)) ok('binding ' + k + ' is checked', used.has(k));

console.log(`models: ${n - fails}/${n} passed`);
process.exit(fails ? 1 : 0);
