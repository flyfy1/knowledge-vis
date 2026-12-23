'use strict';
// Checks models.js against known results and independent routes (closed forms, numerical integration, second programs), pins the prose
// numbers, and checks copy parity, registry and page.json. Run: node society/inequality/why-the-rich-get-richer/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const c = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), c); return c.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en'), json = f => JSON.parse(fs.readFileSync(f, 'utf8'));
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const pin = (k, want) => ok(`binding ${k}`, B[k] === want, `${B[k]}, expected ${want}`);
/* ch1, ch2: known values of the Gini coefficient */
{
  const lor = a => 1 - 2 * M.areaUnder(M.lorenz(a)), r = M.rng(99);
  near('equal incomes', M.gini([7, 7, 7, 7]), 0, 1e-12);
  for (const n of [2, 5, 100]) near(`one of ${n} takes all`, M.gini([...Array(n - 1).fill(0), 1]), (n - 1) / n, 1e-12);
  for (let k = 0; k < 20; k++) { const a = Array.from({ length: 3 + k }, () => Math.exp(3 * r())); near(`ranks, pairs and Lorenz area agree ${k}`, Math.max(M.gini(a), M.byPairs(a).gini, lor(a)) - Math.min(M.gini(a), M.byPairs(a).gini, lor(a)), 0, 1e-12); }
  const N = 200000; near('uniform incomes: 1/3', M.gini(Array.from({ length: N }, (_, i) => i + 0.5)), 1 / 3, 1e-4);
  near('exponential incomes: 1/2', M.gini(Array.from({ length: N }, (_, i) => -Math.log(1 - (i + 0.5) / N))), 0.5, 1e-3);
  near('Pareto with exponent 3: 1/5', M.gini(Array.from({ length: N }, (_, i) => Math.pow(1 - (i + 0.5) / N, -1 / 3))), 0.2, 2e-3);
  near('log-normal sd 1: erf(1/2)', M.gini(Array.from({ length: N }, (_, i) => Math.exp(M.qnorm((i + 0.5) / N)))), 0.5204999, 1e-3);
  const EX = [2, 4, 6, 8, 30]; near('the street, by hand', (2 * (2 + 8 + 18 + 32 + 150)) / (5 * 50) - 6 / 5, 0.48, 1e-12); ok('the page uses that street', JSON.stringify(M.EX) === JSON.stringify(EX));
  near('doubling changes nothing', M.gini(EX.map(x => 2 * x)), 0.48, 1e-12); near('adding 10 each halves it', M.gini(EX.map(x => x + 10)), 0.24, 1e-12);
  { const distinct = a => { let s = 0, k = 0; a.forEach((x, i) => a.forEach((y, j) => { if (i !== j) { s += Math.abs(x - y); k++; } })); return s / k / (2 * M.sum(a) / a.length); }; near('street, two different people', distinct(EX), 0.6, 1e-12); near('one takes all, two different people', distinct([0, 0, 0, 0, 50]), 1, 1e-12); near('that is the n/(n - 1) correction', M.gini(EX) * 5 / 4, distinct(EX), 1e-12); }
  pin('ch1.sum', '240'); pin('ch1.gap', '9.6'); pin('ch1.g', '0.48'); pin('ch2.area', '0.26'); pin('ch2.A', '0.24'); pin('ch2.one', '0.8');
}
/* ch3: figures typed again from the World Bank's PIP output */
{
  const T = { USA: [2024, 'inc', 0.4176], SWE: [2023, 'inc', 0.2928], CHN: [2022, 'con', 0.3605], IND: [2023, 'con', 0.23], NAM: [2015, 'con', 0.5907], SVK: [2023, 'inc', 0.2382] };
  for (const [k, [y, w, g]] of Object.entries(T)) { const c = M.COUNTRIES[k]; ok(`${k} year, type, Gini`, c.y === y && c.w === w && c.g === g); }
  const all = Object.keys(M.COUNTRIES).map(M.country); ok('32 countries, high to low', all.length === 32 && all.every((c, i) => !i || all[i - 1].g >= c.g));
  for (const c of all) { near(`${c.id} tenths add to 1`, M.sum(c.d), 1, 0.0006); ok(`${c.id} tenths rise`, c.d.every((v, i) => !i || v >= c.d[i - 1])); ok(`${c.id} ten groups give slightly less than published`, c.mine < c.g && c.g - c.mine < 0.02, `${c.mine} vs ${c.g}`); }
  for (const k of ['a', 'b']) near(`same Gini, shape ${k}`, 1 - 2 * M.areaUnder(M.SAME[k]), 0.5, 1e-12);
  near('South Africa as the World Bank prints it', M.country('ZAF').g100, 54.1, 1e-9); near('China as the World Bank prints it', M.country('CHN').g100, 36.0, 1e-9); pin('ch3.us', '41.8'); pin('ch3.usMine', '40.8');
}
/* ch4: savers of 1..n years: (n - 1)/(3n) */
near('saver snapshot', M.saverGini(45), 44 / 135, 1e-12); pin('ch4.saver', '0.33');
/* ch5: conservation, drift to one owner, and a second program with a different generator and pairing order */
{
  const second = (T, f, chi, seed) => { let s = seed; const r = () => (s = (s * 48271) % 2147483647) / 2147483647; let w = Array(100).fill(1); for (let t = 0; t < T; t++) { const q = w.map((x, i) => [r(), i]).sort((a, b) => a[0] - b[0]).map(x => x[1]); for (let i = 0; i < 100; i += 2) { const lo = w[q[i]] < w[q[i + 1]] ? w[q[i]] : w[q[i + 1]], e = r() < 0.5 ? f * lo : -f * lo; w[q[i]] += e; w[q[i + 1]] -= e; } if (chi) w = w.map(x => x + chi * (1 - x)); } return M.byPairs(w).gini; };
  const mean = (T, f, chi) => { let s = 0; for (let k = 1; k <= 30; k++) s += second(T, f, chi, 1000 * k + 7); return s / 30; };
  for (const [T, f, chi, tol] of [[300, 0.2, 0, 0.02], [300, 0.2, 0.01, 0.02], [300, 0.2, 0.05, 0.02], [100, 0.1, 0, 0.02]]) near(`second program T=${T} f=${f} levy=${chi}`, M.yardMean({ rounds: T, stake: f, chi }, 20).gini, mean(T, f, chi), tol);
  near('wealth is conserved', M.yard({ rounds: 1000, chi: 0.03 }).total, 100, 1e-9); near('no trades', M.yard({ rounds: 0 }).gini, 0, 1e-12);
  for (const seed of [1, 2, 3]) ok(`almost all with ten people after 3,000 rounds, seed ${seed}`, M.yard({ rounds: 3000, seed }).top10 > 0.98);
  ok('poorer 50 under 1%', M.yard().bottom50 < 0.01);
  pin('ch5.g', '0.83'); pin('ch5.top', '72'); pin('ch5.below', '78'); pin('ch5.lo', '0.80'); pin('ch5.hi', '0.85'); pin('ch5.top1000', '94'); pin('ch5.mean', '0.83'); pin('ch5.chi1', '0.47'); pin('ch5.chi5', '0.27');
}
/* ch6: closed forms against numerical integration of the density, and against a direct simulation of the equation */
{
  const byGrid = (mu) => { const N = 400000, a = -14, b = 26, h = (b - a) / N; let W = 0, V = 0; const p = [], v = []; for (let i = 0; i < N; i++) { const y = a + (i + 0.5) * h, x = Math.exp(y), d = Math.exp(-(mu - 1) / x - mu * y); p.push(d); v.push(d * x); W += d; V += d * x; } let L = 0, A = 0, P = 0, top = null; for (let i = 0; i < N; i++) { const n = L + v[i] / V; A += p[i] / W * (L + n) / 2; L = n; P += p[i] / W; if (top == null && P >= 0.99) top = 1 - L; } return [1 - 2 * A, top]; };
  for (const [o, mu] of [[{}, 1.5], [{ r: 0.055 }, 1.25], [{ sigma: 0.1 }, 3], [{ r: 0.04 }, 2]]) { const W = M.wealth(o), [g, t] = byGrid(mu); near(`mu ${mu}`, W.mu, mu, 1e-9); near(`ch6 Gini, mu ${mu}`, W.gini, g, 0.004); near(`ch6 top 1%, mu ${mu}`, W.top1, t, 0.006); }
  near('mu 3/2 has Gini 2/pi', M.wealth().gini, 2 / Math.PI, 1e-9);
  const r = M.rng(5), nrm = () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r()), n = 20000, k = 0.05, s = 0.2; let w = Array(n).fill(1); for (let t = 0; t < 400; t++) { for (let i = 0; i < n; i++) w[i] = w[i] * Math.exp(s * Math.sqrt(0.25) * nrm() - s * s * 0.125 - k * 0.25) + k * 0.25; }
  near('ch6 simulated Gini, pull 5%', M.gini(w), M.wealth({ r: 0.01 }).gini, 0.015);
  ok('no steady state once r - g reaches c', !M.wealth({ r: 0.06 }).steady && !M.wealth({ r: 0.08 }).steady && M.wealth({ r: 0.0599 }).steady);
  pin('ch6.top', '27'); pin('ch6.top55', '45'); pin('ch6.topS', '7'); pin('ch6.half', '69');
}
/* ch7: people drawn one by one */
{
  const v = M.couples().x, r = M.rng(8), draw = s => { const h = []; for (let i = 0; i < 200000; i++) { const a = Math.floor(r() * 10), b = r() < Math.abs(s) ? (s > 0 ? a : 9 - a) : Math.floor(r() * 10); h.push((v[a] + v[b]) / 2); } return M.gini(h); };
  for (const s of [-0.5, 0, 0.5, 1]) near(`ch7 drawn couples, matching ${s}`, M.couples({ s }).gini, draw(s), 0.004);
  near('ch7 alike = individuals', M.couples({ s: 1 }).gini, M.couples().own, 1e-12); pin('ch7.own', '0.35'); pin('ch7.rand', '0.26');
}
/* ch8: table typed again by parent fifth; families followed one by one */
{
  const P = [[33.7, 28.0, 18.4, 12.3, 7.5], [24.2, 24.2, 21.7, 17.6, 12.3], [17.8, 19.8, 22.1, 22.0, 18.3], [13.4, 16.0, 20.9, 24.4, 25.4], [10.9, 11.9, 17.0, 23.6, 36.5]];
  P.forEach((row, f) => row.forEach((x, i) => near(`ch8 parents ${f} child ${i}`, M.mobility({ from: f }).now[i], x / 100, 0.0006)));
  const r = M.rng(3), step = f => { let u = r() * M.sum(P[f]), i = 0; while (i < 4 && u > P[f][i]) u -= P[f][i++]; return i; }; let top = 0; for (let k = 0; k < 200000; k++) { let f = 0; for (let g = 0; g < 3; g++) f = step(f); if (f === 4) top++; }
  near('ch8 third generation, followed one by one', M.mobility({ gens: 3 }).now[4], top / 200000, 0.004); near('ch8 every row of the long run is a fifth', Math.max(...M.mobility({}).all[300].map(x => Math.abs(x - 0.2))), 0, 0.002);
  pin('ch8.up', '7.5'); pin('ch8.stay', '36.5'); pin('ch8.fade', '4');
}
/* ch9 */
near('flat tax shared equally', M.gini([4, 5.5, 7, 8.5, 25]), 0.36, 1e-12); near('ch9 same in the model', M.gini(M.taxShare(M.EX, 0.25)), 0.36, 1e-12); pin('ch9.after', '0.36');
/* copy, html, registry */
{
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  ok('zh and en have the same keys', zk.length === ek.length && zk.every((k, i) => k === ek[i]));
  for (const k of ek) ok(`no Chinese in en ${k}`, !/[\u4e00-\u9fff]/.test(String(E[k])), E[k]);
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8'), html = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8'), PJ = json(path.join(DIR, 'page.json'));
  ok('no Chinese in app.js or models.js', !/[\u4e00-\u9fff]/.test(app + fs.readFileSync(path.join(DIR, 'models.js'), 'utf8')));
  const miss = [...app.matchAll(/\b[tu]\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => !k.endsWith('.')).filter(k => Z[k] == null && Z['u.' + k] == null);
  ok('every key app.js uses exists', miss.length === 0, miss.join());
  for (const [p, ks] of Object.entries(PJ.dynamicKeys)) for (const k of ks) ok(`dynamic key ${p}.${k}`, Z[p + '.' + k] != null);
  ok('page.json: essay layout, live', PJ.layout === 'essay' && PJ.status === 'live');
  const R = json(path.join(DIR, 'REGISTRY.json')), SR = json(path.join(ROOT, 'site-registry.json')), taken = new Map();
  ok('six concepts, one of them the frontier', R.concepts.length === 6);
  for (const c of R.concepts) ok(`anchor ${c.anchor}`, html.includes(`id="${c.anchor.slice(1)}"`));
  for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== R.slug) for (const a of [...((c.aliases || {}).zh || []), ...((c.aliases || {}).en || [])]) taken.set(a.toLowerCase(), id);
  const all = R.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(a => a.toLowerCase())), clash = all.filter(a => taken.has(a));
  ok('no duplicate alias', new Set(all).size === all.length); ok('no alias owned by a live concept', clash.length === 0, clash.join()); ok('no concept id taken', R.concepts.every(c => !SR.concepts[c.id] || SR.concepts[c.id].page === R.slug));
  const dead = R.concepts.flatMap(c => c.relatedPages).filter(p => !(SR.pages[p] && SR.pages[p].status === 'live')); ok('related pages are live', dead.length === 0, dead.join());
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
