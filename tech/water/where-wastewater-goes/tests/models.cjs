'use strict';
// Checks the page's models against published tables and separate calculations, derives the prose numbers, and verifies
// copy parity and REGISTRY.json. Run: node tech/water/where-wastewater-goes/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en'), PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8')), REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8'));
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);

/* ch2: Ten States Standards 2014, 33.41. Minimum slopes for 2.0 ft/s flowing full, n = 0.013: inches, slope in % */
for (const [i, s] of [[8, 0.4], [10, 0.28], [12, 0.22], [15, 0.15], [18, 0.12], [21, 0.1], [24, 0.08], [27, 0.067], [30, 0.058], [36, 0.046], [42, 0.037]]) { const v = M.speed(i * 0.0254, s / 100, 1) / 0.3048; ok(`${i} inch pipe at the standard's slope reaches 2.0 ft/s, at most 10% more`, v > 1.99 && v < 2.2, v); }
{ // wetted area and perimeter by thin horizontal strips; then the speed from them
  for (const [D, r] of [[0.2, 0.1], [0.3, 0.45], [0.5, 0.8]]) { let A = 0, P = 0; const N = 20000, h = D * r, half = y => Math.sqrt(Math.max(0, D * D / 4 - (y - D / 2) ** 2)); for (let i = 0; i < N; i++) { const a = h * i / N, b = h * (i + 1) / N; A += (half(a) + half(b)) * (b - a); P += 2 * Math.hypot(b - a, half(b) - half(a)); } const s = M.section(D, r); near('area by strips', s.A / A, 1, 1e-3); near('wetted perimeter by strips', s.P / P, 1, 2e-3); }
  for (const o of [{ D: 0.2, S: 0.004, Q: 0.005 }, { D: 0.4, S: 0.002, Q: 0.035 }]) { const s = M.sewer(o); near('depth found carries the flow', M.carry(o.D, o.S, s.r), o.Q, 1e-9); near('slope needed gives 0.6 m/s at that depth', M.speed(o.D, s.need, s.r), 0.6, 1e-9); }
  near('full and half full run equally fast', M.speed(0.2, 0.004, 0.5), M.speed(0.2, 0.004, 1), 1e-12); near('twice the diameter', M.carry(0.4, 0.004, 1) / M.carry(0.2, 0.004, 1), Math.pow(2, 8 / 3), 1e-9);
  let best = 0, at = 0; for (let r = 0.5; r <= 1; r += 0.001) { const q = M.carry(0.3, 0.01, r); if (q > best) { best = q; at = r; } } near('carries most at 94% full', at, M.TOP, 0.002); near('by hand', 0.05 ** (2 / 3) * Math.sqrt(0.004) / 0.013, 0.66, 0.002); near('seal', M.seal(50), 490.5, 1e-9); near('seal over 101,325 Pa', M.seal(50) / 101325, 0.005, 2e-4);
}

/* ch3: conservation of water, a hand sum, and the spill by area under the curve */
for (const o of [{ rain: 10, hours: 2 }, { rain: 20, hours: 4, vol: 4000 }, { rain: 40, hours: 6, keep: 0.5, vol: 1000 }, { rain: 5, hours: 12, vol: 500 }]) {
  const s = M.storm(o); near('water in = treated + spilled + left', s.total + s.dry, s.spill + s.treated + s.left, 1e-6 * s.total); ok('the sewage part is no more than the dry flow while it spills', s.sewage <= M.QDRY * s.hours * 3600 + 1e-6);
}
{ // no tank: triangle above the plant's limit, exactly
  const V = 4000, T = 7200, peak = 2 * V / T, over = 2 * M.QDRY, h = peak - over; near('spill of a triangular storm in closed form', M.storm({ rain: 10, hours: 2 }).spill, h * h / peak * T / 2, 3); near('tank for no overflow equals that volume', M.storageFor({ rain: 10, hours: 2 }), h * h / peak * T / 2, 5);
  near('850 billion US gallons in billions of m3', 850 * 3.785411784e-3, 3.2, 0.05); near('Thames: 3 instead of 21 is 86% less', 1 - 3 / 21, 0.86, 0.005);
}

/* ch5: the closed form against Moore's design equation, and a full two-equation simulation that also steps the food */
near('Moore: Se = Ks (1 + kd t) / (t (mu - kd) - 1), at 10 days', M.foodLeft(10), 60 * 1.8 / (10 * 4.92 - 1), 1e-9);
near('Moore: V = Y Q t (So - Se) / (X (1 + kd t)) returns the tank volume', (() => { const s = M.steady(6, 0.975); return 0.6 * 3000 * s.th * (280 - s.S) / (s.X * (1 + 0.08 * s.th)); })(), 750, 1e-6);
for (const [h, b] of [[6, 0.975], [6, 0.9], [12, 0.95], [6, 0.5], [6, 0]]) {
  let S = 280, X = 100; const dt = 2e-5, th = h / 24 / (1 - b); for (let i = 0; i < 40 / dt; i++) { const mu = 5 * S / (60 + S); const dS = (280 - S) * 24 / h - mu * X / 0.6; X += dt * X * (mu - 0.08 - 1 / th); S = Math.max(0, S + dt * dS); }
  const t = M.tank({ hrt: h, back: b }); near(`food after 40 days, ${h} h, ${b}`, t.S, S, 0.6); near('bacteria after 40 days', t.X / Math.max(1, X), 1, 0.03);
}
ok('washed out when the stay is shorter than the time to grow', M.steady(4, 0).out && M.tank({ hrt: 4, back: 0 }).X < 1);
near('return ratio of von Sperling’s example', 3125 / (10000 - 3125), 0.45, 0.005);
for (const [th, v] of [[2, 0.70], [6, 0.83], [10, 0.91], [14, 0.97], [18, 1.01], [22, 1.04], [26, 1.07], [30, 1.09]]) near(`oxygen per kg of BOD, table 2.6, ${th} days`, M.oxygenPer(th), v, 0.0101);
for (const [T, a] of [[5, 12], [10, 9.5], [15, 6.5], [20, 3.5]]) near('sludge age for nitrification', M.nitroAge(T), a, 1e-9); near('between the table’s rows', M.nitroAge(12.5), 8, 1e-9);
near('NH4+ + 2 O2 → NO3-: grams of oxygen per gram of N', 4 * 15.999 / 14.007, M.O2N, 0.01); near('nitrate gives back five eighths', M.O2N * 0.625, M.O2BACK, 0.01);
near('field oxygen per kWh in the design example', 1.8 * 6374 / 10449, M.AIR, 0.01); near('biogas: 26 kW for 10,000 people', M.biogasPower * 10000 / 24, 26, 1e-9); { const share = M.biogasPower / (0.0283168 * 0.65 * 9.97); ok('electricity is a plausible part of the energy in the gas (one cubic foot, 65% methane, 9.97 kWh per m3)', share > 0.25 && share < 0.42, share); }

/* ch7: oxygen in water (table in MIT 1.77, chapter 7), NPTEL's worked example, and the stepped river against the formula */
for (const [T, v] of [[0, 14.6], [10, 11.3], [20, 9.1], [30, 7.6]]) near(`saturation ${T} °C`, M.saturation(T), v, 0.06);
{ const L0 = 20.08, D0 = 1.91, a = 0.273, r = 0.424, tc = M.tWorst(L0, D0, a, r), day = km => km / (0.25 * 86.4); near('NPTEL: critical time, days', tc, 2.557, 0.01); near('critical deficit', M.deficit(tc, L0, D0, a, r), 6.432, 0.02); near('distance, km', tc * 0.25 * 86.4, 55.23, 0.3); for (const [km, d] of [[20, 4.97], [40, 6.211], [80, 6.056], [100, 5.427]]) near(`deficit at ${km} km`, M.deficit(day(km), L0, D0, a, r), d, 0.02); }
for (const o of [{ Q: 1, bod: 400 }, { Q: 1, bod: 25 }, { Q: 5, bod: 280, T: 10, k2: 0.8 }]) { const r = M.river(o), tc = M.tWorst(r.L0, r.D0, r.k1, r.k2); near('stepped river against the formula: lowest oxygen', r.low.c, r.cs - M.deficit(tc, r.L0, r.D0, r.k1, r.k2), 0.01); near('and where', r.low.km, tc * 21.6, 0.6); }
{ const r = M.river({ Q: 0.3, bod: 400 }); ok('oxygen never negative, and it runs out', r.low.c === 0 && r.out.every(p => p.c >= 0)); near('mix by hand', M.mix(1, 2, M.QDRY, 400), (2 + 3000 / 86400 * 400) / (1 + 3000 / 86400), 1e-12); near('BOD5 is what five days use', M.ultimate(10) * (1 - Math.exp(-5 * M.K1)), 10, 1e-9); }

/* ch8, ch9 */
near('one cubic foot in litres', 0.3048 ** 3 * 1000, 28.3, 0.05); near('130 million US gallons', 130 * 3785.411784, 492104, 1);
{ const s = M.septic({ vol: 4, people: 3 }); near('a quarter: 750 L in the first year, then 450 a year', s.quarter, 1 + 250 / 450, 0.03); near('a half', s.half, 1 + 1250 / 450, 0.03); near('empty tank', M.rest(4, 0, 3), 4000 / 450, 1e-9); near('pumped each year', M.septic({ vol: 4, people: 3, every: 1 }).top, 750 / 4000, 0.005); near('fresh start after pumping', M.septic({ vol: 4, people: 3, every: 3 }).top, (750 + 900) / 4000, 0.006); }

{ // years to half full against a published table (Oregon State University Extension EC 1343, table 1): US gallons, then years for 1 to 6 people
  for (const [gal, row] of [[1000, [12.4, 5.9, 3.7, 2.6, 2.0, 1.5]], [1250, [15.6, 7.5, 4.8, 3.4, 2.6, 2.0]], [1500, [18.9, 9.1, 5.9, 4.2, 3.3, 2.6]]]) row.forEach((y, i) => near(`half full, ${gal} gallons, ${i + 1} people`, M.septic({ vol: gal * 3.785411784e-3, people: i + 1, years: 25 }).half / y, 1, 0.08)); }
{ // a real plant: Durham, Oregon (US DOE profile, 2018): 250,000 people, a 500 kW engine short by about 30%; later 13 million kWh a year with added grease
  near('Durham before the grease, kW per 10,000 people', 500 * 1.3 / 25, M.biogasPower * 10000 / 24, 1); const x = 13e6 / 365 / 250000 / M.biogasPower; ok('with grease: more than twice the rule of thumb', x > 2 && x < 2.5, x); ok('the EPA model plant (9.1 MGD) is over ten times our town', 9.1 * 3785.41 / M.FLOW > 10); }
near('final oxygen demand by hand', (2 + 3000 / 86400 * 400) / (1 + 3000 / 86400) / (1 - Math.exp(-1.15)), 22.5, 0.05); near('eight accidents, people killed', 4 + 3 + 3 + 3 + 3 + 3 + 4 + 3, 26, 0);

/* prose numbers, pinned */
const WANT = JSON.parse(fs.readFileSync(path.join(__dirname, 'prose.json'), 'utf8'));
ok('every prose number is pinned', Object.keys(B).sort().join() === Object.keys(WANT).sort().join()); for (const k in WANT) ok(`prose ${k}`, B[k] === WANT[k], `got ${B[k]}, expected ${WANT[k]}`);

/* copy, registry, page.json */
ok('same keys in both languages', JSON.stringify(Object.keys(Z).sort()) === JSON.stringify(Object.keys(E).sort()));
{ const bad = Object.keys(E).filter(k => /[\u4e00-\u9fff]/.test(E[k]) && !/lang/i.test(k)); ok('no Chinese in the English copy', bad.length === 0, bad.join()); }
{ const v = s => (String(s).match(/\{\w+\}/g) || []).sort().join(); const bad = Object.keys(Z).filter(k => v(Z[k]) !== v(E[k])); ok('same variables', bad.length === 0, bad.join()); }
{ const svg = fs.readFileSync(path.join(DIR, 'figures', 'dg-world.html'), 'utf8'), shown = [...svg.matchAll(/>(\d+\.\d)%</g)].map(m => m[1]); for (const [l, X] of [['zh', Z], ['en', E]]) { const said = [...X['dg.world.aria'].matchAll(/(\d+\.\d)%/g)].map(m => m[1]); ok(`sanitation chart and its ${l} description agree`, shown.length === 11 && shown.join() === said.join()); } }
ok('page is live', PJ.status === 'live'); ok('six concepts and the frontier', REG.concepts.length === 7);
{ const SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8')); delete SR.pages[REG.slug]; const own = new Set(Object.keys(SR.concepts).filter(id => SR.concepts[id].page === REG.slug)); own.forEach(id => delete SR.concepts[id]); SR.edges = SR.edges.filter(x => !own.has(x.from) && !own.has(x.to)); const S = JSON.stringify(SR); for (const c of REG.concepts) ok(`concept id ${c.id} is new`, !S.includes(`"${c.id}"`)); for (const c of REG.concepts) for (const l of ['zh', 'en']) for (const a of c.aliases[l]) ok(`alias ${a} is new`, !S.toLowerCase().includes(JSON.stringify(a).toLowerCase())); for (const c of REG.concepts) for (const p of c.relatedPages) ok(`related page ${p} exists`, S.includes(`"${p}"`)); }
if (fails) { console.log(`${n - fails}/${n} model checks passed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
