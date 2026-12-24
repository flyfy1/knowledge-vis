'use strict';
// Model, prose and copy checks. Run: node earth/astronomy/where-is-everybody/tests/models.cjs
const fs = require('fs'), path = require('path');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M), PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
const load = l => { const w = {}; new Function('window', fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'))(w); return w.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
let n = 0, fails = 0;
const ok = (name, c, got) => { n++; if (!c) { fails++; console.error('FAIL', name, got === undefined ? '' : got); } };
const near = (name, a, b, tol) => ok(name, Math.abs(a - b) <= tol, `${a} vs ${b}`);
const U = M.rng(41), u = (a, b) => a + (b - a) * U(), FI = [-3, 0], LL = [2, 10];

/* ch2: by hand */
near('seven numbers by hand', M.drake([Math.log10(3), 0, Math.log10(0.2), -1, -2, -1, 4]).N, 0.6, 1e-9); near("Drake's 10,000", M.drake([0, 0, 0, 0, 0, 0, 4]).N, 1e4, 1e-6); near('nobody when the mean is 1', M.drake([0, 0, 0, 0, 0, 0, 0]).none, 1 / Math.E, 1e-12);
/* ch4: Sandberg, Drexler, Ord 2018: mean 27 million, median 0.32, 52 %, 38 % */
{
  const p = M.spread({ paper: true, fi: FI, L: LL }); near('paper mean (million)', p.mean / 1e6, 27, 1); near('paper median', p.median, 0.32, 0.01); near('paper P(N<1)', p.below, 0.52, 0.005); near('paper P(N<1e-10)', p.cdf(-10), 0.38, 0.02);
  near('Fodor: life 1e-7 to 1 gives one half', M.spread({ fl: [-7, 0], fi: FI, L: LL }).below, 0.5, 0.005);
  near("Fodor's preferred ranges give 6.16 %", M.spread({ fixed: { R: [0, 1], fp: [0, 0], ne: [-1, 2], fc: [-1, 0] }, fl: [-2, 0], fi: [-4, 0], L: [3, 10] }).below, 0.0616, 0.004);
  for (const [fl, fi, L] of [[[-2, 0], FI, LL], [[-30, 0], FI, LL], [[-9, -4], [-6, -1], [3, 7]], [[0, 0], [0, 0], [10, 10]], [[-5, -5], [-3, -3], [4, 4]]]) {   // grid against independent sampling
    const s = M.spread({ fl, fi, L }), N = 3e5, xs = new Float64Array(N); let k = 0, m = 0; for (let i = 0; i < N; i++) { const x = u(0, 2) + u(-1, 0) + u(-1, 0) + u(-2, 0) + u(...fl) + u(...fi) + u(...L); xs[i] = x; if (x < 0) k++; m += 10 ** x / N; }
    xs.sort(); near(`P(N<1) by sampling ${fl}`, s.below, k / N, 0.004); near(`median by sampling ${fl}`, Math.log10(s.median), xs[N / 2], 0.09); near(`mean by sampling ${fl}`, s.mean / m, 1, 0.08); near(`mass adds up ${fl}`, s.p.reduce((a, b) => a + b, 0), 1, 1e-6);
  }
  let e = 0, m = 0; const K = 4e5; for (let i = 0; i < K; i++) { let v = 1e11; for (let j = 0; j < 9; j++) v *= 0.2 * U(); e += Math.exp(-v) / K; m += v / K; } near('toy example: empty in 21.45 %', e, 0.2145, 0.004); near('toy example: point answer', 1e11 * 0.1 ** 9, 100, 1e-6);
  const lo = M.spread({ fl: [-30, 0], fi: FI, L: LL }), hi = M.spread({ fl: [-2, 0], fi: FI, L: LL }); near('mean falls about fifteenfold', hi.mean / lo.mean, 15, 0.5); near('median falls by 14 powers of ten', Math.log10(hi.median / lo.median), 14, 0.2);
  let was = 0, mono = true; for (let x = -1; x >= -30; x--) { const b = M.spread({ fl: [x, 0], fi: FI, L: LL }).below; if (b < was) mono = false; was = b; } ok('a lower floor for life always raises P(N<1)', mono);
}
/* ch5: Carroll-Nellenback and others 2019: 300 Myr when stars carry the front */
near('300 million years', M.settle(1e-4, 10, 1e5, true).cross / 1e6, 300, 1); near('hops by stepping', (() => { let x = 0, T = 0; while (x < 1e5) { T += 10 / 0.01 + 1000; x += 10; } return T; })(), M.settle(0.01, 10, 1000, false).cross, 1); near('ships at 1e-4 c, no waits', 1e5 / 1e-4, 1e9, 1e-3);
{ let k = 0; const N = 4e5, r = 0.7; for (let i = 0; i < N; i++) { const a = u(-1, 1), b = u(-1, 1); if (a * a + b * b > 1) { i--; continue; } if (Math.hypot(a + 1, b) < 2 * r) k++; } near('share reached by scattering points', M.reached(1, r * M.GAL), k / N, 0.004); ok('all reached at the end, none at the start', Math.abs(M.reached(1, M.GAL) - 1) < 1e-9 && M.reached(1, 0) === 0); }
/* ch6: scatter in the real slab */
{ const d = 9000; let k = 0; const N = 4e5; for (let i = 0; i < N; i++) { const r = M.RAD * Math.sqrt(U()), a = 2 * Math.PI * U(); if (Math.hypot(r * Math.cos(a) - M.SUN, r * Math.sin(a), u(-500, 500)) < d) k++; } near('share within reach', M.share(d) / (k / N), 1, 0.03); near('tiny reach is a ball', M.share(100) / (4 / 3 * Math.PI * 1e6 / (Math.PI * M.RAD ** 2 * M.THICK)), 1, 0.002);
  let none = 0; const T = 4000, q = M.listen(2000, 1e8, 2e4, 1); for (let t = 0; t < T; t++) { let hit = false; for (let i = 0; i < 2000 && !hit; i++) { if (U() * M.SPAN > 1e8) continue; const r = M.RAD * Math.sqrt(U()), a = 2 * Math.PI * U(); if (Math.hypot(r * Math.cos(a) - M.SUN, r * Math.sin(a), u(-500, 500)) < 2e4) hit = true; } if (!hit) none++; } near('chance of none, by rolling whole histories', q.quiet, none / T, 0.03); }
near('8,000 litres of the oceans', 6.0e-18 * 1.335e21, 8000, 20);
/* ch8: Spiegel and Turner 2012, table 1: R = 300, 1.1, 15 */
for (const [a, b, r] of [[0.01, 3, 300], [0.8, 0.9, 1.1], [0.2, 3, 15]]) near(`table 1, R = ${r}`, M.oneCase(a, b, 0.5, 'cond').lr, r, 0.03);
{ // full likelihood, equation 3 of the paper: its slow limit is A/B, its fast limit 1
  const P = (l, a, b) => -Math.expm1(-l * a) / -Math.expm1(-l * b); near('slow limit', P(1e-6, 0.2, 3), 1 / 15, 1e-5); near('fast limit', P(200, 0.2, 3), 1, 1e-9); const rate = M.RARE / 3, own = P(rate, 0.2, 3); near('hard world with the page\'s one in a million', own, 1 / 15, 1e-5);
  let hard = 0, early = 0; for (let i = 0; i < 2e6; i++) { const t = -Math.log(1 - U()) / 0.01; if (t < 3) { hard++; if (t < 0.2) early++; } } near('hard worlds that got life in time: share that did so early', early / hard, 1 / 15, 0.006); }
near('1 % becomes 13 %', M.oneCase(0.2, 3, 0.01, 'cond').post, 0.15 / 1.14, 1e-9); near('counting our existence weighs the same as a second start', M.oneCase(0.2, 3, 0.3, 'exist').post, M.oneCase(0.2, 3, 0.3, 'second').post, 1e-12);
{ // hard steps taken one after another, simulated: exponential waits 20 times the window, keep only the worlds that finish in time
  const T = 1, mean = 3; for (const n of [1, 2, 4]) { let kept = 0, last = 0, early = 0; while (kept < 4e4) { let t = 0, first = 0, w = 1; for (let i = 0; i < n; i++) { const left = T - t; if (left <= 0) { w = 0; break; } const d = -mean * 20 * Math.log(1 - U() * -Math.expm1(-left / (mean * 20))); if (U() > left / T) { w = 0; break; } t += d; if (!i) first = d; } if (!w) continue; kept++; last += t; if (first < 1 / 15) early++; }
    near(`last of ${n} hard steps`, last / kept, M.kth(n, n, T), 0.006); near(`first of ${n} hard steps done early`, early / kept, M.firstBy(n, 1 / 15, T), 0.01); }
  near('one hard step weighs 15', 1 / M.firstBy(1, 0.2, 3), 15, 1e-9); let c = 0; for (let i = 0; i < 4e5; i++) if (Math.min(U(), U(), U(), U()) < 0.2 / 5.5) c++; near('first of four within 5.5 billion years, by drawing', 1 / M.firstBy(4, 0.2, 5.5), 4e5 / c, 0.15); }
{ // Baak & Snoek 2026, table 2: cutting the paper's spread at their lower limit must lower P(alone) far more for the universe than for the galaxy
  const p = M.spread({ paper: true, fi: FI, L: LL }), cut = Math.log10(8e-13), a = (x) => (p.cdf(x) - p.cdf(cut)) / (1 - p.cdf(cut)); ok('their direction: universe falls far, galaxy less', a(-10) / p.cdf(-10) < 0.15 && a(0) / p.cdf(0) > 0.4, `${a(-10)} ${a(0)}`); }
/* figures drawn to scale */
{
  const svg = k => fs.readFileSync(path.join(DIR, `figures/dg-${k}.html`), 'utf8'), X = v => 24 + 200 * v, R = [...svg('eta').matchAll(/<rect x="([\d.]+)"[^>]*width="([\d.]+)"/g)].map(q => [+q[1], +q[1] + +q[2]]);
  [[0.37 - 0.21, 0.60 + 0.90], null, [0.0937 - 0.0248, 0.0937 + 0.0340], [0.16 - 0.07, 0.16 + 0.17]].forEach((q, i) => q && (near(`Fig. 2 bar ${i} low`, R[i][0], X(q[0]), 0.15), near(`Fig. 2 bar ${i} high`, R[i][1], X(q[1]), 0.15)));
  const W = [...svg('reach').matchAll(/<rect [^>]*width="([\d.]+)"/g)].map(q => +q[1]); [9.1e-10, 3.6e-2, 0.97, 4, 5.7, 65, 1.2e4].forEach((d, i) => near(`Fig. 4 bar ${i}`, W[i], (Math.log10(d) + 10) * 21, 0.1));
}
/* prose numbers */
const want = {"ch2.eg":"0.6","ch3.count":"6,488","ch4.mean":{"zh":"2,770 万","en":"28 million"},"ch4.med":"0.32","ch4.p":"52","ch4.f7":"50","ch5.def":{"zh":"2,000","en":"20"},"ch5.slow":{"zh":"10","en":"1"},"ch6.cube":"2","ch6.sea":"1,100","ch8.a":{"zh":"2 亿","en":"200"},"ch8.b":{"zh":"30 亿","en":"3"},"ch8.r":"15","ch8.r2":"300","ch8.r3":"1.1","ch8.post":"13","ch8.t":{"zh":"55 亿","en":"5.5"},"ch8.t1":{"zh":"27.5 亿","en":"2.75"},"ch8.t4":{"zh":"44 亿","en":"4.4"},"ch8.r4":"7"};
for (const [k, v] of Object.entries(want)) ok(`prose ${k}`, JSON.stringify(B[k]) === JSON.stringify(v), `${JSON.stringify(B[k])} vs ${JSON.stringify(v)}`);
ok('every bound number is pinned', Object.keys(B).every(k => k in want));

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
  const used = [...app.matchAll(/t\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => k.includes('.') && !k.endsWith('.')), miss = [...new Set(used)].filter(k => Z[k] == null);
  ok('every literal key exists', miss.length === 0, miss.join());
  for (const [pre, keys] of Object.entries(PJ.dynamicKeys)) for (const k of keys) ok(`dynamic key ${pre}.${k}`, Z[pre + '.' + k] != null);
  ok('page.json: essay layout, no status while a draft (flip at registration)', PJ.layout === 'essay' && PJ.status == null);
  const REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8'));
  ok('at most 6 concepts plus the frontier', REG.concepts.length <= 7);
  const sq = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-·’'–—]/g, ''), taken = new Map();
  for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== 'where-is-everybody') for (const l of ['zh', 'en']) for (const a of [...((c.aliases || {})[l] || []), c.title[l] || '']) taken.set(sq(a), id);
  const all = REG.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(sq));
  ok('no duplicate alias', new Set(all).size === all.length, all.filter((a, i) => all.indexOf(a) !== i).join());
  ok('no alias collides with a live concept', all.every(a => !taken.has(a)), all.filter(a => taken.has(a)).join());
  for (const c of REG.concepts) { ok(`${c.id} is new`, !SR.concepts[c.id] || SR.concepts[c.id].page === 'where-is-everybody'); ok(`${c.anchor} exists`, raw.includes(`id="${c.anchor.slice(1)}"`)); ok(`${c.id} related pages live`, c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live')); }
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
