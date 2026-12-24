'use strict';
// Checks the page's models against published tables, closed forms and separate calculations written here, then every
// {=…} prose number, the numbers typed in the prose, the result sentences' conditions, copy parity and REGISTRY.json.
// Run: node food/cooking/why-oil-and-water-dont-mix/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const c = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), c); return c.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error('FAIL ' + name + (info != null ? ': ' + info : '')); } };
const near = (name, a, b, tol) => ok(name, Math.abs(a - b) <= tol, `got ${a}, expected ${b} ± ${tol}`);

/* ch1: Stokes from the force balance: buoyancy 4/3 π r³ Δρ g = drag 6 π μ r v */
for (const r of [5, 23, 50, 100]) for (const mu of [1, 100]) {
  const s = M.rise({ r, mu }), a = r * 1e-6; near(`buoyancy = drag, r ${r}`, 6 * Math.PI * mu * 1e-3 * a * s.v / (4 / 3 * Math.PI * a ** 3 * 78 * 9.81), 1, 1e-9);
  ok('creeping flow holds (Re < 1)', s.Re < 1, s.Re); near('half the radius, four times the time', M.rise({ r: r / 2, mu }).time / s.time, 4, 1e-9);
}
/* where Stokes stops: drag coefficient 24/Re (1 + 0.15 Re^0.687) balanced against buoyancy by bisection on the speed */
{
  const speed = r => { const a = r * 1e-6, F = 4 / 3 * Math.PI * a ** 3 * 78 * 9.81; let lo = 0, hi = 1; for (let i = 0; i < 100; i++) { const v = (lo + hi) / 2, Re = 2 * a * 998 * v / 1e-3, drag = 24 / Re * (1 + 0.15 * Re ** 0.687) * 0.5 * 998 * v * v * Math.PI * a * a; if (drag > F) hi = v; else lo = v; } return lo; };
  for (const r of [20, 50, 100, 150]) near('Stokes too fast by, r ' + r, M.stokesExcess(r), M.rise({ r }).v / speed(r) - 1, 1e-6);
  const e = M.stokesExcess(100), f = M.stokesExcess(150); ok('0.2 mm across: a few percent', e > 0.05 && e < 0.08, e); ok('0.3 mm across: over 10 percent, Re about 1', f > 0.1 && Math.abs(M.rise({ r: 150 }).Re - 1.1) < 0.1, f);
}
/* ch2: IUPAC-NIST table; heat of solution from the slope of ln x; Van't Hoff value printed in the evaluation */
{
  let worst = 0; for (const [T, g] of M.BEST) { const e = M.dissolve(T - 273.15).g / g - 1; worst = Math.max(worst, Math.abs(e)); if (T >= 278 && T <= 338) ok(`benzene at ${T} K, 2.5–5 % low as the page says`, e < -0.025 && e > -0.05, e); }
  ok('worst point 7 to 7.5 %', worst > 0.07 && worst < 0.075, worst);
  for (const T of [5, 25, 60, 100]) { const h = 0.01, K = T + 273.15, d = (Math.log(M.dissolve(T + h).x) - Math.log(M.dissolve(T - h).x)) / (2 * h); near(`energy part from the slope at ${T}`, M.R * K * K * d / 1000, M.dissolve(T).dH, 1e-3); const q = M.dissolve(T); near('parts add up', q.dH + q.dS, q.dG, 1e-9); }
  near('energy part at 25 °C, published 2.07 kJ/mol', M.dissolve(25).dH, 2.07, 0.02); near('least soluble near 16 °C', M.BENZ.Tm - 273.15, 15.85, 1e-9);
  const X = M.crossOver(); near('parts equal', M.dissolve(X).dH, M.dissolve(X).dS, 1e-6);
  for (let T = 1; T <= 110; T++) { const a = M.dissolve(T), b = M.dissolve(T + 0.5); if (a.dH < 0) ok('cold: warming lowers solubility ' + T, M.dissolve(Math.min(T + 0.5, 15.8)).g <= a.g); else ok('above 16 °C warming raises it ' + T, b.g > a.g); if (T > 70) ok('beyond the data energy leads', a.dH > a.dS); }
  const F = M.flat(), S = M.HEX, slope = (S[5][1] - S[0][1]) / (S[5][0] - S[0][0]);
  near('hexane surface: line meets the 25 °C reading', F.dG, S[0][1], 0.1); near('entropy part from the end points', F.dS, 298.15 * slope, 0.5); near('parts add up', F.dH + F.dS, F.dG, 1e-9);
  /* two other 2014 data sets: [K, mN/m], Tian et al. and Saien et al. (NIST ThermoML) */
  const T1 = M.flat(298.15, [[293.2, 50.81], [298.2, 50.49], [303.2, 50.11], [308.2, 49.68], [313.2, 49.28], [318.2, 48.84], [323.2, 48.46], [328.2, 47.94], [333.2, 46.92]]), T2 = M.flat(298.15, [[288.2, 51.4], [293.2, 51.0], [298.2, 50.7], [303.2, 50.4], [308.2, 50.2]]);
  near('energy 69 to 78', T2.dH, 69, 0.5); near('energy 69 to 78', T1.dH, 78, 0.5); near('entropy 18 to 27', -T2.dS, 18, 0.5); near('entropy 18 to 27', -T1.dS, 27, 0.5);
  const fig = fs.readFileSync(path.join(DIR, 'figures', 'dg-cost.html'), 'utf8'); for (const [v, w] of [[F.dH, 165], [F.dS, 55], [F.dG, 110]]) { ok('figure 3 prints ' + v, fig.includes((v < 0 ? '−' : '+') + Math.abs(v).toFixed(0) + '<')); ok('figure 3 bar ' + v, fig.includes(`width="${w}"`) && Math.abs(Math.abs(v) * 2.2 - w) < 2); }
}
/* ch3–4: spheres counted one by one; the published balance d = 6ΦΓ/((1−Φ)C) */
{
  for (const [oil, r, load] of [[100, 3, 2], [250, 0.5, 4.6]]) {
    const d = M.drops({ oil, r, load }), a = r * 1e-6; near('count × one surface', d.n * 4 * Math.PI * a * a / d.area, 1, 1e-9); near('count × one volume', d.n * 4 / 3 * Math.PI * a ** 3 / (oil * 1e-6), 1, 1e-9);
    const water = 50, C = d.have / (water / 1000); near('smallest drops = published balance', 2 * d.rmin / M.poorRegime({ phi: oil / (oil + water), load, c: C }), 1, 1e-9);
    near('at the smallest size the cover is exactly 1', M.drops({ oil, r: d.rmin, load }).cover, 1, 1e-9);
  }
  near('Laplace pressure 2γ/r', M.drops({ r: 3 }).lap, 2 * 0.028 / 3e-6 / 1000, 1e-9); ok('almost a fifth of an atmosphere', M.drops({ r: 3 }).lap / 101.325 > 0.18 && M.drops({ r: 3 }).lap / 101.325 < 0.2);
  const c = M.drops({ oil: 100, r: 3 }).n / 1e9; ok('nearly 900 billion drops', c > 870 && c < 900, c); near('a sixth of an A4 sheet', 104 / (21 * 29.7), 1 / 6, 0.005); near('half a singles court', 8.23 * 23.77 / 2, 100, 3); near('apple lifted three metres', 0.1 * 9.81 * 3, 2.8, 0.2);
}
/* ch5 */
{
  near('stacked balls π/√18', M.PACK.best, 0.7405, 1e-4); const p = M.pack({ oil: 150, water: 40 }); near('share', p.phi, 150 / 190, 1e-12); near('oil per part of water', p.ratio, 3.75, 1e-12);
  const w = 0.65; near('65 % by weight is about 67 % by volume', w / 920 / (w / 920 + 0.35 / 998), 0.668, 0.001);
  for (const [o, z] of [[40, 'free'], [60, 'crowd'], [100, 'jam'], [150, 'press']]) ok('zone ' + z, M.pack({ oil: o }).zone === z);
  near('two spoons of water: 79 to 68 %', M.pack({ oil: 150, water: 70 }).phi, 0.68, 0.003); near('thickness at half the limit', M.pack({ oil: 32, water: 68 }).thick, 4, 1e-9); near('dilute: 1 + 2φ/0.64', M.pack({ oil: 1, water: 999 }).thick, 1 + 0.002 / 0.64, 1e-4);
}
/* ch7 */
for (const N of [2, 10, 60]) for (const c of [1, 5, 8.2, 12, 40]) { const s = M.soap({ c, n: N }); near('nothing lost', s.single + s.inn, c, 1e-9); ok('mass action', Math.abs(s.inn - 8.2 * (s.single / 8.2) ** N) < 1e-6 * Math.max(1, s.inn)); }
ok('singles level off with 60', M.soap({ c: 40, n: 60 }).single - M.soap({ c: 12, n: 60 }).single < 0.5); near('at 20 mmol/l, clusters hold what is above the threshold', M.soap({ c: 20, n: 60 }).inn, 20 - 8.2, 0.1); ok('pairs: no levelling', M.soap({ c: 40, n: 2 }).single / M.soap({ c: 12, n: 2 }).single > 2);
/* numbers typed in the prose */
{
  const all = l => Object.values(l === 'zh' ? Z : E).join('\n'), has = (a, b) => { ok('zh has ' + a, all('zh').includes(a)); ok('en has ' + b, all('en').includes(b)); };
  has('九千亿', '900 billion'); near('1.84 million US gallons in litres', 1.84 * 3.785, 7, 0.05); has('700 万升', '7 million litres');
  const h = M.rise({ r: 35, H: 1000 }).time / 3600; ok('70 µm drop climbs a metre in over an hour', h > 1 && h < 1.6, h);
  near('cooking oil about ten times benzene', 885 / 78, 10, 1.5);
  const pick = Math.PI * 50e-9 ** 2 * 0.028 / (1.380649e-23 * 298.15); near('grain', pick, 53400, 300); 
}
/* bindings used, copies aligned, English free of Chinese */
for (const [k, v] of Object.entries(B)) for (const l of ['zh', 'en']) ok(`${k} finite (${l})`, /^\d/.test(v) && fs.readFileSync(path.join(DIR, `content.${l}.md`), 'utf8').includes(`{=${k}}`));
ok('same keys', Object.keys(Z).sort().join() === Object.keys(E).sort().join());
for (const k of Object.keys(E)) if (!/^(site\.|nav\.)/.test(k)) ok('no Chinese in English ' + k, !/[\u4e00-\u9fff]/.test(E[k]), E[k].slice(0, 60));
/* registry */
{
  const R = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), S = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8')), P = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
  ok('at most 6 concepts plus the frontier', R.concepts.length <= 7); ok('live, or no status before registration', P.status === undefined || P.status === 'live');
  const sq = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-‐-–·'’]/g, ''), own = new Map();
  for (const [id, c] of Object.entries(S.concepts)) if (c.page !== R.slug) for (const s of [id, c.title.zh, c.title.en, ...((c.aliases || {}).zh || []), ...((c.aliases || {}).en || [])]) own.set(sq(s), id);
  for (const c of R.concepts) { for (const s of [c.id, c.title.zh, c.title.en, ...c.aliases.zh, ...c.aliases.en]) ok('free name ' + s, !own.has(sq(s)), own.get(sq(s))); for (const p of c.relatedPages) ok('live page ' + p, !!S.pages[p]); ok('anchor ' + c.anchor, Z[c.anchor.slice(1) + '.law'] != null); }
}
console.log(`${n - fails}/${n} model checks passed`); process.exit(fails ? 1 : 0);
