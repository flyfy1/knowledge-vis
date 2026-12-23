'use strict';
// Model and copy tests for "Why Do Children Draw That Way?". Run: node childhood/learning/why-children-draw-that-way/tests/models.cjs
// Each model is compared with published figures or with a calculation done another way, never with itself.
const fs = require('fs'), path = require('path'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
let n = 0, fails = 0;
const ok = (name, c, extra) => { n++; if (!c) { fails++; console.error('FAIL ' + name + (extra ? ': ' + extra : '')); } };
const near = (name, a, b, tol) => ok(name, Math.abs(a - b) <= tol, `${a} vs ${b}`);
const load = l => { const c = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), c); return c.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');

/* ch2: draw the figure in thin slices down the page and stop at the edge, instead of using the closed proportions */
function bySlices(first, look, aim, order) {
  const A = M.AIMS[aim], share = { head: A.head, trunk: A.trunk, legs: 1 - A.head - A.trunk }, lead = order, size = { head: 0, trunk: 0, legs: 0 };
  size[lead] = share[lead] * look + first * (1 - look / 100);
  const others = ['head', 'trunk', 'legs'].filter(k => k !== lead), d = 0.001; let used = size[lead];
  // the parts grow together, a sliver at a time, until each has reached the size that fits the first part, or the paper is used up
  while (used + d <= 100 && size[others[0]] < size[lead] * share[others[0]] / share[lead] - 1e-9) { const s = others.reduce((a, k) => a + share[k], 0); others.forEach(k => { size[k] += d * share[k] / s; }); used += d; }
  return size.head / used;
}
for (const aim of ['child', 'adult']) for (const order of ['head', 'trunk']) for (const first of [8, 14, 20, 32, 45, 60]) for (const look of [0, 50, 100]) near(`ch2 ${aim} ${order} ${first} ${look}`, M.plan({ order, first, look, aim }).share, bySlices(first, look, aim, order), 2e-4);
// direction of Thomas & Tsalimi (1988): head first is never too small, trunk first never too big, over the whole range of settings
let bigger = 0, plain = 0;
for (const aim of ['child', 'adult']) for (let first = 8; first <= 60; first++) for (let look = 0; look <= 100; look += 5) {
  const h = M.plan({ order: 'head', first, look, aim }), t = M.plan({ order: 'trunk', first, look, aim });
  if (!(h.share >= h.aim - 1e-9 && t.share <= t.aim + 1e-9)) ok('ch2 direction', false, `${aim} ${first} ${look}`);
  if (h.times > 1.01) bigger++; else plain++;
}
ok('ch2 some settings give a big head and some a normal figure', bigger > 100 && plain > 100, `${bigger} ${plain}`);

/* ch3: cast rays from the eye and see what each one meets first */
function rays(th, D, e) {
  const R = M.CUP.R, h = M.CUP.TH / 2, t = th * Math.PI / 180, u = [Math.sin(t), Math.cos(t)], v = [Math.cos(t), -Math.sin(t)];
  let seen = 0, side = 0; const step = 0.00005;
  for (let a = -0.45; a <= 0.45; a += step) {
    const d = [Math.sin(a), -Math.cos(a)], o = [0, D]; // ray from the eye towards the cup
    const b = o[1] * d[1], disc = b * b - (D * D - R * R), wall = disc >= 0 ? -b - Math.sqrt(disc) : Infinity;
    // slab test in the handle's own axes
    const ou = o[0] * u[0] + o[1] * u[1], ov = o[0] * v[0] + o[1] * v[1], du = d[0] * u[0] + d[1] * u[1], dv = d[0] * v[0] + d[1] * v[1];
    let lo = -Infinity, hi = Infinity;
    for (const [p, q, x0, x1] of [[ou, du, R * 0.95, R + e], [ov, dv, -h, h]]) { const s = (x0 - p) / q, r = (x1 - p) / q; lo = Math.max(lo, Math.min(s, r)); hi = Math.min(hi, Math.max(s, r)); }
    if (lo < hi && lo > 0 && lo < wall) { seen++; if (wall === Infinity) side += M.CUP.PANE * (Math.tan(a + step) - Math.tan(a)); }
  }
  return { seen: seen > 0, side };
}
for (const [D, e] of [[50, 2.5], [30, 1.5], [200, 4]]) for (const th of [0, 40, 75, 90, 110, 130, 138, 146, 155, 165, 180, 215, 230, 270, 330]) {
  const r = rays(th, D, e), q = M.cup({ th, dist: D, len: e });
  ok(`ch3 seen ${D} ${e} ${th}`, r.seen === q.visible, `${r.seen} ${q.visible}`); near(`ch3 width ${D} ${e} ${th}`, q.side, r.side, 0.012);
}
near('ch3 cup width on the glass is about size x 25 / 50', 2 * M.cup({ th: 90, dist: 50, len: 2.5 }).half, 8 * 25 / 50, 0.02);
near('ch3 height on the glass', M.cup({ th: 90, dist: 50, len: 2.5 }).height, 4.5, 1e-12);

/* ch5: the four index values the paper prints for its own targets, 32 and 96 px at 256 and 512 px */
[[256, 96, 2.41], [512, 96, 3.41], [256, 32, 4.00], [512, 32, 5.00]].forEach(([A, W, v]) => near(`ch5 published ID ${A}/${W}`, M.id(A, W), v, 0.011));
ok('ch5 published throughputs', M.TP.child === 3.84 && M.TP.teen === 5.88 && M.TP.adult === 6.46);
for (const who of ['child', 'teen', 'adult']) for (const [A, W] of [[50, 5], [20, 2], [100, 20]]) { // halve the target until the time is used up
  const T = M.time(A, W, who); let w = 2 * A, left = T * M.TP[who]; while (left >= 1) { w /= 2; left--; } w /= Math.pow(2, left); near(`ch5 ${who} ${A}/${W}`, w, W, 1e-9); near(`ch5 back ${who}`, M.hit(A, T, who), W, 1e-9);
}

/* ch7: the exact arcsine law at the median cut, and counting simulated children */
near('Phi(1.96)', M.Phi(1.96), 0.9750021, 1e-6); near('Phi(-3.5)', M.Phi(-3.5), 0.000232629, 1e-8);
for (const r of [0, 0.2, 0.27, 0.33, 0.7]) near(`ch7 arcsine ${r}`, M.lowestAboveMedian(r, 0.5), 0.5 - Math.asin(r) / Math.PI, 1e-6);
for (const r of [0.2, 0.27, 0.33, 0.6]) {
  const R = M.rng(99), N = 400000, z = () => { let s = -6; for (let i = 0; i < 12; i++) s += R(); return s; }, q = M.PhiInv(0.25); let a = 0, up = 0, lo = 0;
  for (let i = 0; i < N; i++) { const g = z(), x = Math.sqrt(r) * g + Math.sqrt(1 - r) * z(), y = Math.sqrt(r) * g + Math.sqrt(1 - r) * z(); if (x < q) { a++; if (y > 0) up++; if (y < q) lo++; } } // shared cause, not a regression
  near(`ch7 counted ${r}`, M.lowestAboveMedian(r, 0.25), up / a, 0.006); near(`ch7 counted low ${r}`, M.lowestAlsoLowest(r, 0.25), lo / a, 0.006);
}
{ // Imuta et al. 2013: 100 children, 20 flagged by the drawing, 10 high on the IQ test, 5 on both
  const I = M.IMUTA, p = M.caught(I.r, 0.2, 0.1), choose = (a, b) => { let c = 1; for (let i = 0; i < b; i++) c = c * (a - i) / (i + 1); return c; };
  let tail = 0; for (let k = I.both; k <= 10; k++) tail += choose(10, k) * p ** k * (1 - p) ** (10 - k);
  ok('ch7 the published count is within ordinary chance of the model', tail > 0.05 && tail < 0.95, tail.toFixed(3));
}

/* ch8: count child by child */
for (const o of [M.SIGN, { base: 1, hit: 90, fa: 10 }, { base: 30, hit: 40, fa: 40 }, { base: 5, hit: 0, fa: 0 }]) {
  let tp = 0, fp = 0; const yes = o.base * 10; for (let i = 0; i < 1000; i++) { if (i < yes) { if (i < yes * o.hit / 100 - 1e-9) tp++; } else if (i - yes < (1000 - yes) * o.fa / 100 - 1e-9) fp++; }
  const s = M.sign(o); near('ch8 hits', s.tp, tp, 1); near('ch8 false', s.fp, fp, 1); ok('ch8 adds up', s.tp + s.missed + s.fp + s.clear === 1000);
}
for (const hit of [60, 100]) { // walk the false-alarm rate down in a large population until half of the flagged children are affected
  const N = 2e6, yes = N * M.SIGN.base / 100; let f = 1; while (yes * hit / 100 < (N - yes) * f) f -= 1e-5; near(`ch8 half right at ${hit}`, M.evenFalse(M.SIGN.base / 100, hit / 100), f, 2e-5);
}
{ // the lesson over the whole range: with 5% affected or fewer and one in ten or more of the others drawing the sign, most suspicions are false
  let worst = 0; for (let base = 1; base <= 5; base++) for (let hit = 0; hit <= 100; hit += 5) for (let fa = 10; fa <= 100; fa += 5) worst = Math.max(worst, M.sign({ base, hit, fa }).ppv); ok('ch8 lesson holds for other values', worst < 0.5, String(worst));
}
ok('ch8 equal rates say nothing', Math.abs(M.sign({ base: 30, hit: 40, fa: 40 }).ppv - 0.3) < 1e-9);

/* the published series behind the charts */
ok('ch5 chart rows', ['all', 'low', 'mid', 'high'].every(k => M.FIG[k].length === M.FIG.ages.length));
ok('ch5 thirds are ordered from age 3', M.FIG.ages.every((a, i) => a < 3 || (M.FIG.low[i] < M.FIG.mid[i] && M.FIG.mid[i] < M.FIG.high[i])));

/* prose numbers and the hand-written claims next to them */
const want = { 'ch2.h': '32%', 'ch2.a': '17%', 'ch2.half': '24%', 'ch3.arc': '76', 'ch3.p': '21%', 'ch3.lo': '55', 'ch3.hi': '98', 'ch5.tc': '1.13', 'ch5.ta': '0.67', 'ch5.x': '1.7', 'ch5.all': '18', 'ch5.low': '7', 'ch5.mid': '15', 'ch5.high': '16', 'ch7.a27': '36%', 'ch7.a33': '33%', 'ch7.a20': '40%', 'ch7.exp': '3.7', 'ch8.f': '220', 'ch8.t': '30', 'ch8.p': '14%', 'ch8.weak': '22%', 'ch8.even': '3%', 'ch8.even100': '5%' };
for (const [k, v] of Object.entries(want)) ok(`prose ${k}`, B[k] === v, `${B[k]} vs ${v}`);
ok('every binding is pinned', Object.keys(B).every(k => want[k] != null), Object.keys(B).filter(k => want[k] == null).join());

/* copy parity, HTML hygiene, registry */
{
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  ok('zh/en copy keys match', zk.length === ek.length && zk.every((k, i) => k === ek[i]));
  ok('no CJK in English', ek.every(k => !/[\u4e00-\u9fff]/.test(String(E[k]))));
  const { unprefill } = require(path.join(ROOT, 'scripts/lib/prefill.cjs'));
  const raw = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  const left = (unprefill(raw, Z).replace(/<!--[\s\S]*?-->/g, '').replace(/<details class="page-provenance"[\s\S]*?<\/details>/, '').replace(/<title>[\s\S]*?<\/title>/, '').replace(/<meta[^>]*>/g, '').match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中');
  ok('no hand-typed CJK in index.html', left.length === 0, left.join(' '));
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8');
  ok('no Chinese in scripts', !/[\u4e00-\u9fff]/.test(app + fs.readFileSync(path.join(DIR, 'models.js'), 'utf8')));
  const used = [...app.matchAll(/\bt\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => !k.endsWith('.')), miss = [...new Set(used)].filter(k => Z[k] == null);
  ok('every literal key exists', miss.length === 0, miss.join());
  for (const [pre, keys] of Object.entries(PJ.dynamicKeys)) for (const k of keys) ok(`dynamic key ${pre}.${k}`, Z[pre + '.' + k] != null);
  ok('page.json: essay layout, no status while a draft (flip at registration)', PJ.layout === 'essay' && PJ.status == null);
  const REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8'));
  ok('at most 6 concepts plus the frontier', REG.concepts.length <= 7);
  for (const [l, C] of [['zh', Z], ['en', E]]) { ok(`${l} title matches the page`, Object.values(C).includes(REG.title[l])); ok(`${l} desc matches the page`, C['doc.desc'] === REG.desc[l]); }
  const SLUG = 'why-children-draw-that-way', sq = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-·’'–—]/g, ''), taken = new Map();
  for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== SLUG) for (const l of ['zh', 'en']) for (const a of [...((c.aliases || {})[l] || []), c.title[l] || '']) taken.set(sq(a), id);
  const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'atlas/data.js'), 'utf8'), ctx);
  const own = new Set(REG.concepts.map(c => c.id));
  for (const x of (ctx.window.ATLAS.nodes || [])) if (!own.has(x.id)) for (const l of ['zh', 'en']) for (const a of [...((x.aliases || {})[l] || []), (x.title || {})[l] || '']) if (a) taken.set(sq(a), x.id);
  const all = REG.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(sq));
  ok('no duplicate alias', new Set(all).size === all.length, all.filter((a, i) => all.indexOf(a) !== i).join());
  ok('no alias collides with a live concept', all.every(a => !taken.has(a)), all.filter(a => taken.has(a)).map(a => a + '<-' + taken.get(a)).join());
  for (const c of REG.concepts) { ok(`${c.id} is new`, !SR.concepts[c.id] || SR.concepts[c.id].page === SLUG); ok(`${c.anchor} exists`, raw.includes(`id="${c.anchor.slice(1)}"`)); ok(`${c.id} related pages live`, c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live')); }
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
