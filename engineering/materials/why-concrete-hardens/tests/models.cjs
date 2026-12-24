'use strict';
// Checks the page's models against calculations that do not use them (hand values, finite differences, a fibre section, numerical
// integration, Price's tests of 1951); pins the prose numbers; tries every setting of every lab for the truth of its result sentence;
// verifies copy parity, REGISTRY.json and HTML hygiene.
// Run: node engineering/materials/why-concrete-hardens/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en'), PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);

/* ch4: Powers' equation (52) as printed, X = N / (1 + (1/m)(vw/vc)(w/c)), N from his table 11, with the usual density of cement, 3.15 g/cm³,
   which the model doesn't use (it derives 0.322 cm³/g from N and 0.38); then the volumes and the picture */
for (const [w, m] of [[0.4, 0.5], [0.5, 1], [0.6, 0.3], [0.8, 0.9]]) near(`ch4 X at ${w}, ${m}`, M.paste(w, m).X, 2.18 / (1 + (1 / m) * 3.15 * w), 0.008);
for (let w = 25; w <= 80; w++) for (let q = 0; q <= 100; q += 5) {
  const p = M.paste(w / 100, q / 100), c = M.cells(p), k = [0, 0, 0]; c.forEach(v => k[v]++);
  if (Math.abs(p.cement + p.gel + p.cap - 1) > 1e-9 || p.S < 0 || p.S > 1 + 1e-9) ok(`ch4 volumes at ${w}, ${q}`, false);
  if (Math.abs(k[0] / M.CELLS - p.cement) > 0.002 || Math.abs(k[1] / M.CELLS - p.gel) > 0.002) ok(`ch4 cells at ${w}, ${q}`, false, k.join());
  const s = p.capped ? 'full' : p.m < 0.02 ? 'start' : p.X > 0.995 ? 'exact' : w / 100 > M.WCONT ? 'open' : p.m >= M.mMax(w / 100) - 1e-9 ? 'done' : 'mid';
  if (s === 'full') ok(`lab 4 full at ${w}, ${q}`, w < 38 && p.cap < 1e-9 && p.cement > 0, p.cap); if (s === 'exact') ok(`lab 4 exact at ${w}, ${q}`, p.cap < 0.01, p.cap); if (s === 'done' || s === 'open') ok(`lab 4 ${s} at ${w}, ${q}`, p.cap > 0.004, p.cap);
}
near('ch4 all space filled at 0.38', M.paste(0.38, 1).cap, 0, 1e-12); near('ch4 eight tenths filled, about half the strength', Math.pow(0.8, 3), 0.51, 0.003);

/* ch5: heat adds up; the time constant; Arrhenius by hand; Price */
{
  const r = M.hydrate(23, 999); near('ch5 rate integrates to the heat', r.rate.reduce((s, v) => s + v * r.dt * 3.6, 0), r.m[r.m.length - 1] * M.HYD.H, 1e-6);
  near('ch5 degree at te = tau is MU/e', M.degree(16.32), 0.882 / Math.E, 1e-9); near('ch5 5 °C by hand', M.speed(5), Math.exp(46269 / 8.314 * (1 / 296.15 - 1 / 278.15)), 1e-12);
  const f = M.hydrate(23, 3, 0.1); for (const d of [7, 28, 180]) near(`ch5 finer steps at ${d} days`, r.dt && M.hydrate(23, 3).S[Math.round(d * 48)], f.S[Math.round(d * 240)], 0.003);
  const err = (wet, from) => M.PRICE[wet].filter(q => q[0] >= from).map(([d, v]) => { const x = M.hydrate(23, wet); return x.S[M.at(x, d)] / M.REF28 - v / M.PRICE28; });
  for (const w of [3, 7]) near(`ch5 not fitted: ${w} days wet, at 28 days`, err(w, 28)[0], 0, 0.04);
  for (const w of [0, 14]) for (const e of err(w, 28)) near(`ch5 fitted curve ${w}`, e, 0, 0.08);
  const a = err(999, 0); ok('ch5 limits as stated: too high early, too low at half a year', a[0] > 0.1 && a[1] > 0.1 && a[a.length - 1] < -0.1, a.join());
  ok('ch5 limits as stated: no decline of dried samples', err(3, 180)[0] > 0.03);
}
{
  const ref = M.hydrate(23, 999), seen = {};
  for (const wet of M.WETS) for (let T = 5; T <= 35; T++) {
    const r = M.hydrate(T, wet), s = d => r.S[M.at(r, d)] / M.REF28, k = wet === 999 ? (T < 23 ? 'cold' : T > 23 ? 'hot' : 'ref') : s(180) < 0.95 ? 'stop' : 'near'; (seen[k] = seen[k] || []).push(`${wet}@${T}`);
    if (k === 'stop') ok(`lab 5 stop ${wet}@${T}: flat at the end`, s(180) - s(90) < 0.01, s(180) - s(90)); if (k === 'near') ok(`lab 5 near ${wet}@${T}: most of the reaction done`, r.m[M.at(r, 180)] > 0.7, r.m[M.at(r, 180)]);
    if (k === 'cold') ok(`lab 5 cold ${T}: catches up`, s(180) > 0.9 && s(1) < M.hydrate(23, 999).S[48] / M.REF28); if (k === 'hot') ok(`lab 5 hot ${T}: ahead after a day`, s(1) > ref.S[48] / M.REF28 && s(180) >= ref.S[M.at(ref, 180)] / M.REF28);
    ok(`lab 5 charts hold ${wet}@${T}`, Math.max(...r.rate) <= 8.2 && s(180) < 1.4, Math.max(...r.rate));
  }
  ok('lab 5: every sentence appears', ['cold', 'hot', 'ref', 'stop', 'near'].every(k => seen[k]), Object.keys(seen).join());
}

/* ch6: first crack by hand; steel force × lever arm; a fibre section; deflection of the whole beam in closed form */
{
  near('ch6 first crack 10.8 kN·m', M.beam(1, 'none').Mcr / 1e6, 3.6 * 200 * 300 * 300 / 6 / 1e6, 1e-9);
  near('ch6 multiples: "a little" steel by hand', M.loadFor(M.beam(1, 'two12').Mu) / M.FIRST, ((226.195 * 420 * (260 - 226.195 * 420 / (0.85 * 30 * 200) / 2) / 1e6 - 1.4122 * 9 / 8) * 4 / 3) / ((10.8 - 1.4122 * 9 / 8) * 4 / 3), 0.002);
  near('ch6 load at first crack', M.loadFor(10.8e6), (10.8 - 1.4122 * 9 / 8) * 4 / 3, 0.002);
  for (const k of ['two12', 'two16', 'three16']) {
    const r = M.beam(25, k), S = M.STEEL[k], As = S.n * Math.PI * S.dia * S.dia / 4; near(`ch6 ${k} equilibrium`, r.fs * As * r.z, r.M, 1);
    // fibre section: linear strain, no tension in concrete, solve depth and curvature by bisection
    const F = x => { const N = 4000; let C = 0, m = 0; for (let i = 0; i < N; i++) { const y = (i + 0.5) * 300 / N; if (y < x) { const s = (x - y) * 30000; C += s * 200 * 300 / N; m += s * 200 * 300 / N * (260 - y); } } return { net: C - (260 - x) * 200000 * As, m }; };
    let lo = 5, hi = 255; for (let i = 0; i < 50; i++) { const q = (lo + hi) / 2; F(q).net < 0 ? lo = q : hi = q; } near(`ch6 ${k} neutral axis by fibres`, r.x, lo, 0.2); const phi = r.M / F(lo).m; near(`ch6 ${k} steel stress by fibres`, r.fs, phi * (260 - lo) * 200000, 0.6);
    ok(`ch6 ${k}: steel yields before the end`, r.My < r.Mu && 0.0035 * (260 - As * 420 / (0.85 * 30 * 200) / 0.8) / (As * 420 / (0.85 * 30 * 200) / 0.8) > 420 / 200000);
  }
  near('ch6 sag of the whole beam', M.sag(5, 'none'), 5000 * 27e9 / (48 * 30000 * 4.5e8) + 5 * M.wSelf * 81e12 / (384 * 30000 * 4.5e8), 0.0005);
  const seen = new Set(), run = {}; for (const k of Object.keys(M.STEEL)) { let last = 0; const rank = { whole: 0, cracked: 1, yield: 2, over: 3, snap: 3, thin: 3 }; run[k] = []; for (let q = 0; q <= 70; q++) { const P = q / 10, r = M.atLoad(P, k); seen.add(r.state); run[k].push(r.state); if (rank[r.state] < last) ok(`lab 6 ${k} at ${P}: never gets better`, false); last = rank[r.state]; if (r.state === 'cracked') { ok(`lab 6 ${k} at ${P}: below yield, more than uncracked`, r.fs < 420 && r.fs > 0); ok(`lab 6 ${k} at ${P}: cracked zone inside the beam`, r.xc > 0 && r.xc < 1500); } } }
  ok('lab 6: every state appears', seen.size === 6, [...seen].join()); ok('lab 6: three bars reach their limit on the slider', run.three16.includes('over')); ok('ch6 same first crack with and without steel', run.none.indexOf('snap') === run.two12.indexOf('cracked') && run.none.indexOf('snap') === run.wire.indexOf('thin') && run.none.indexOf('snap') === 10); ok('lab 6 shows no size, load in kN or strength', [Z, E].every(l => Object.keys(l).filter(k => k.startsWith('ch6.')).every(k => !/\d\s*(kN|MPa|mm|兆帕|毫米)/.test(l[k]))));
}

/* ch7: by hand; finite differences for the strip on springs: u'' = u in grip lengths, free ends */
near('ch7 480 millionths held completely', M.shrink(480, 0).free, 14.4, 1e-9); near('ch7 cracks at 100 millionths', M.SLAB.ft / M.SLAB.E * 1e6, 100, 1e-9);
for (const len of [1, 2.7, 8]) { // stress s in units of E·eps: s'' = s − 1, s = 0 at the ends (Thomas algorithm)
  const N = 2000, h = len / N, c = [0], d = [0], s = Array(N + 1).fill(0), b = -2 - h * h; for (let i = 1; i < N; i++) { const q = b - c[i - 1]; c[i] = 1 / q; d[i] = (-h * h - d[i - 1]) / q; } for (let i = N - 1; i > 0; i--) s[i] = d[i] - c[i] * s[i + 1];
  near(`ch7 pull in the middle, length ${len}`, M.pull(100, len, 0) / 3, s[N / 2], 1e-4); near(`ch7 pull at a quarter, length ${len}`, M.pull(100, len, len / 4) / 3, s[N / 4], 1e-4);
}
{ const seen = new Set(); for (let e = 0; e <= 800; e += 10) for (let c = 0; c <= 7; c++) { const r = M.shrink(e, c), k = r.wild.length ? (c ? 'some' : 'wild') : c ? 'held' : 'none'; seen.add(k); if (r.max > 3 + 1e-9 || r.panels.length !== 1 + c + r.wild.length || (!r.wild.length && r.max > 3)) ok(`lab 7 at ${e}, ${c}`, false, r.max); if (e <= 100 && r.wild.length) ok(`lab 7 no crack at ${e}`, false); } ok('lab 7: every sentence appears', seen.size === 4); ok('lab 7: seven cuts leave no wild crack', M.shrink(800, 7).wild.length === 0); }

/* ch8: four times the time, twice the depth; the normal share by numerical integration */
near('ch8 25 against 100 years', M.depth(2.83, 100) / M.depth(2.83, 25), 2, 1e-12);
for (const [p, c, y] of [['dry', 20, 50], ['rain', 15, 30], ['dry', 40, 100]]) { const k = M.CARB[p]; let a = 0, b = 0; for (let x = 0; x < 9; x += 0.0005) { const g = Math.exp(-Math.pow((x - k.k) / k.sd, 2) / 2); b += g; if (x * Math.sqrt(y) >= c) a += g; } near(`ch8 share ${p} ${c} ${y}`, M.reached(p, c, y), a / b, 0.0006); }
for (const p of ['dry', 'rain']) for (let c = 10; c <= 60; c++) for (let y = 1; y <= 100; y++) { const q = M.reached(p, c, y), d = M.depth(M.CARB[p].k, y); if (q >= 0.5 && Math.round(d) < c - 1) ok(`lab 8 most ${p} ${c} ${y}`, false, d); if (q < 0.5 && Math.round(d) > c) ok(`lab 8 part ${p} ${c} ${y}`, false, d); }

/* ch10: molar masses by hand */
near('ch10 44.01/56.08', M.perCaO, 0.785, 0.0005); near('ch10 limestone per tonne of clinker', M.ledger(1, 'none', 0).out, 510, 1); near('ch10 starting point', M.ledger(0.9, 'coal', 0).all, 0.9 * (0.65 * 784.8 + 3.6 * 85.8), 0.2);
for (let k = 50; k <= 95; k++) for (const f of ['coal', 'gas', 'none']) for (let c = 0; c <= 90; c += 5) { const r = M.ledger(k / 100, f, c / 100); if (Math.abs(r.out + r.caught - r.stone - r.fire) > 1e-9 || r.all > 800) ok(`lab 10 at ${k} ${f} ${c}`, false, r.all); }

/* prose numbers */
const want = JSON.parse(fs.readFileSync(path.join(__dirname, 'prose.json'), 'utf8'));
for (const [k, v] of Object.entries(want)) ok(`prose ${k}`, B[k] === v, `${B[k]} vs ${v}`);
ok('every binding is pinned', Object.keys(B).every(k => want[k] != null), Object.keys(B).filter(k => want[k] == null).join());
near('ch3 582 miles', 582 * 1.609344, 937, 0.5); near('ch2 2,700 °F', (2700 - 32) / 1.8, 1480, 3); near('ch10 just under 4%', 1.477 / 38.995, 0.038, 0.0005);

/* copy parity, HTML hygiene, registry */
{
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  ok('zh/en copy keys match', zk.length === ek.length && zk.every((k, i) => k === ek[i]));
  ok('no CJK in English', ek.every(k => !/[\u4e00-\u9fff]/.test(String(E[k]))));
  const slots = s => (String(s).match(/\{\w+\}/g) || []).sort().join(); ok('same slots in both languages', zk.every(k => new Set(slots(Z[k]).split(',')).size === new Set(slots(E[k]).split(',')).size), zk.filter(k => new Set(slots(Z[k]).split(',')).size !== new Set(slots(E[k]).split(',')).size).join());
  const { unprefill } = require(path.join(ROOT, 'scripts/lib/prefill.cjs'));
  const raw = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  const left = (unprefill(raw, Z).replace(/<!--[\s\S]*?-->/g, '').replace(/<details class="page-provenance"[\s\S]*?<\/details>/, '').replace(/<title>[\s\S]*?<\/title>/, '').replace(/<meta[^>]*>/g, '').match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中');
  ok('no hand-typed CJK in index.html', left.length === 0, left.join(' '));
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8');
  ok('no Chinese in scripts', !/[\u4e00-\u9fff]/.test(app + fs.readFileSync(path.join(DIR, 'models.js'), 'utf8')));
  const used = [...app.matchAll(/\bt\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => !k.endsWith('.')), miss = [...new Set(used)].filter(k => Z[k] == null);
  ok('every literal key exists', miss.length === 0, miss.join());
  for (const m of raw.matchAll(/data-i18n(?:-html|-aria)?="([^"]+)"/g)) if (Z[m[1]] == null) ok(`key in the page exists: ${m[1]}`, false);
  for (const [pre, keys] of Object.entries(PJ.dynamicKeys)) for (const k of keys) ok(`dynamic key ${pre}.${k}`, Z[pre + '.' + k] != null);
  ok('page.json: essay layout, no status before registration', PJ.layout === 'essay' && PJ.status === undefined);
  for (const l of [Z, E]) ok('every lab says it cannot judge a real structure or mix', (raw.match(/data-i18n="lab\.not"/g) || []).length === 6 && l['lab.not'].length > 30);
  ok('no link to a held page', !/how-cancer-starts|why-teeth-decay|what-blood-pressure-means|why-food-goes-bad/.test(raw));
  const REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8'));
  ok('at most 6 concepts plus the frontier', REG.concepts.length <= 7);
  const SLUG = 'why-concrete-hardens', sq = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-·’'–—]/g, ''), taken = new Map();
  for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== SLUG) for (const l of ['zh', 'en']) for (const a of [...((c.aliases || {})[l] || []), c.title[l] || '']) taken.set(sq(a), id);
  const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'atlas/data.js'), 'utf8'), ctx);
  const own = new Set(REG.concepts.map(c => c.id));
  for (const x of (ctx.window.ATLAS.nodes || [])) if (!own.has(x.id)) for (const l of ['zh', 'en']) for (const a of [...((x.aliases || {})[l] || []), (x.title || {})[l] || '']) if (a) taken.set(sq(a), x.id);
  const all = REG.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(sq));
  ok('no duplicate alias', new Set(all).size === all.length, all.filter((a, i) => all.indexOf(a) !== i).join());
  ok('no alias collides with a live concept', all.every(a => !taken.has(a)), all.filter(a => taken.has(a)).map(a => a + '<-' + taken.get(a)).join());
  for (const c of REG.concepts) { ok(`${c.id} is new`, !SR.concepts[c.id] || SR.concepts[c.id].page === SLUG); ok(`${c.anchor} exists`, raw.includes(`id="${c.anchor.slice(1)}"`)); ok(`${c.id} related pages live`, c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live'), c.relatedPages.join()); }
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
