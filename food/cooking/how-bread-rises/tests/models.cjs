'use strict';
// Checks the page's models against closed forms, published tables and separate calculations written here, then every
// {=…} prose number, the numbers typed in the prose, copy parity and REGISTRY.json.
// Run: node food/cooking/how-bread-rises/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const c = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), c); return c.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error('FAIL ' + name + (info != null ? ': ' + info : '')); } };
const near = (name, a, b, tol) => ok(name, Math.abs(a - b) <= tol, `got ${a}, expected ${b} ± ${tol}`);
const avg = a => a.reduce((s, x) => s + x, 0) / a.length;

/* ch3: worked formulas from a flour company, and starter arithmetic by hand */
{
  near('50 lb flour, 33 lb water = 66 % (King Arthur)', M.dough({ flour: 50, water: 33, salt: 1 }).hyd, 66, 1e-9);
  const d = M.dough({ flour: 500, water: 300, starter: 100, salt: 10 }); near('default: 350 / 550', d.hyd, 350 / 550 * 100, 1e-9); near('salt 10 / 550', d.salt, 10 / 5.5, 1e-9);
  near('stiff starter: 100 g at 50 % holds 66.7 g flour', M.dough({ starter: 100, starterHyd: 50 }).sf, 66.6667, 1e-3);
}
/* ch4–5: chemistry by hand, then rises measured elsewhere */
{
  near('molar volume at 0 °C and 1 atm, L', M.molVol(0) / 1000, 22.414, 0.001);
  near('CO2 in water at 25 °C and 1 atm, g/kg (0.034 mol/(kg bar))', M.solub(25), 0.034 * 1.01325 * 44.01, 1e-9);
  ok('CO2 in dough water at 35 °C near the 1.0 g/kg given by Campden BRI', Math.abs(M.solub(35) - 1.0) < 0.2, M.solub(35));
  const r = M.rise({ yeast: 1, T: 26, hyd: 65 }), litres = r.gas(r.t) / 1000, mol = litres / (0.082057 * 299.15);
  near('sugar for that gas: 180.16 g gives 2 mol', r.sugarT, mol / 2 * 180.16, 0.002); ok('under 1 % of the flour', r.sugarT < 1, r.sugarT);
  near('10 °C warmer, twice the rate (UBC 1.54 / 0.774)', M.rise({ T: 35 }).r / M.rise({ T: 25 }).r, 1.54 / 0.774, 0.03);
  const bun = M.rise({ yeast: 1, T: 35, hyd: 50, salt: 0 }).mult(30); ok('FIT, not a test: bun recipe reaches 1.4–1.5', bun > 1.38 && bun < 1.52, bun);
  const p = M.rise({ yeast: 1.2, T: 25, hyd: 54.1, salt: 1.6 }).mult(90); ok('Purlis dough about doubles in 1.5 h', p > 1.7 && p < 2.3, p);
  const c = M.rise({ yeast: 1.2, T: 20, hyd: 54.1, salt: 1.6 }).mult(90); ok('at 20 °C the same dough falls well short, so the match needs a warm room', c < 1.7, c);
  for (const wat of [0.55, 0.65]) { const y = 315 * 7 / (250 * (1 + wat) + 7), rate = 1774.11 / 180 / y, k = rate / M.rise({ yeast: 1, T: 28.5 }).r; ok('rheofermentometer, shop-bought yeast (PMC7866614): 10–17 % below the model', k > 0.83 && k < 0.92, k); }
  near('gas lost there: nearly 30 %', 1 - 1273.46 / 1774.11, 0.28, 0.005); near('freshly grown yeast: 400 mL in 90 min from 0.6 g, about 3 times', 400 / 90 / 0.6 / M.rise({ yeast: 1, T: 30 }).r, 3.2, 0.1);
  ok('16 °C for three hours: not doubled; ready in about an hour or so at 32 °C', M.rise({ T: 16, hyd: 65 }).mult(180) < 1.8 && M.rise({ T: 32, hyd: 65 }).t < 80);
  ok('Illinois Extension: 1–2 h at 26–30 °C', M.rise({ T: 30, hyd: 65 }).t > 60 && r.t < 120, r.t);
  near('water temperature: 78×3 − 72 − 71 − 22 = 69 °F (King Arthur)', M.C2F(M.waterTemp({ target: M.F2C(78), flour: M.F2C(72), room: M.F2C(71), friction: 22 / 1.8 })), 69, 1e-9);
  near('the factor is three times the real warming: his 22 °F warms the dough about 7 °F', 78 - (72 + 71 + 69) / 3, 22 / 3, 1e-9);
  ok('friction inside the published ranges', M.FRICTION.hand * 1.8 >= 6 && M.FRICTION.hand * 1.8 <= 8 && M.FRICTION.machine * 1.8 >= 22 && M.FRICTION.machine * 1.8 <= 24);
}
/* ch6: the author's own printed table, optimum temperatures */
{
  // every printed row from 10 °C up; two entries are misprints and are left out (yeast at 16 °C, bacteria at 28 °C)
  const lab = [.063, .084, .11, .14, .19, .24, .30, .37, .45, null, .61, .66, .66, .58, .39], yst = [.033, .052, .078, null, .16, .23, .30, .37, .42, .42, .35, .20, .05];
  lab.forEach((v, i) => { if (v != null) near('Gänzle table, bacteria ' + (10 + 2 * i), M.grow(M.SOUR.lab, 10 + 2 * i), v, 0.006); }); yst.forEach((v, i) => { if (v != null) near('Gänzle table, yeast ' + (10 + 2 * i), M.grow(M.SOUR.yeast, 10 + 2 * i), v, 0.008); });
  const top = o => { let b = 0, t = 0; for (let T = 5; T < 41; T += 0.01) if (M.grow(o, T) > b) { b = M.grow(o, T); t = T; } return t; };
  near('yeast fastest near 27 °C (abstract)', top(M.SOUR.yeast), 27, 0.5); near('bacteria fastest near 33 °C', top(M.SOUR.lab), 33, 0.2);
  let x = 1, y = 1; for (let i = 0; i < 80000; i++) { x *= 1 + M.grow(M.SOUR.lab, 30) * 1e-4; y *= 1 + M.grow(M.SOUR.yeast, 30) * 1e-4; } near('ratio after 8 h by small steps', M.sour({ T: 30, h: 8 }).ratio, x / y, 0.02);
}
/* ch7: steam table, then the bubble solved by bisection on a mole balance */
{
  for (const [T, p] of [[30, 4.24697], [50, 12.3519], [70, 31.2009], [90, 70.1818], [100, 101.418]]) near('vapour pressure at ' + T, M.pSat(T), p, p * 2e-4);
  for (const T1 of [50, 70, 85]) {
    const V0 = 146, w = 0.060, P = 101.325, H = T => 0.034 * Math.exp(2400 * (1 / (T + 273.15) - 1 / 298.15)) / 100;   // mol/(kg kPa)
    const tot = (V, T) => (P - M.pSat(T)) * (V / 1e6) * 1000 / (8.314462 * (T + 273.15)) + H(T) * (P - M.pSat(T)) * w, N = tot(V0, 30);
    let a = V0, b = V0 * 30; for (let i = 0; i < 100; i++) { const m = (a + b) / 2; if (tot(m, T1) < N) a = m; else b = m; } near('bubble volume at ' + T1 + ' by mole balance', M.spring({ T1 }).all, a, 0.01);
  }
  const s = M.spring(); ok('no-leak sum is above the Belgian doughs (18.6–31.5 %)', s.rise > 0.315, s.rise); ok('but not a ceiling: other doughs grew 36–113 %', s.rise > 0.36 && s.rise < 1.13, s.rise);
  { const P = 101.325, V0 = 161.1 / 1.12, w = 0.057, H = T => 0.034 * Math.exp(2400 * (1 / (T + 273.15) - 1 / 298.15)) / 100, dis = H(30) * P * w * 8.314462 * 303.15 / P * 1000, Vg = 400 - dis, n = T => (P - M.pSat(T)); const mol = n(30) * Vg / 1000 / (8.314462 * 303.15) + H(30) * n(30) * w, V1 = (mol - H(70) * n(70) * w) * 8.314462 * 343.15 / n(70) * 1000;
    near('Belgian dough, 400 mL already made: separate mole balance', Number(B['ch7.be']), (V1 - Vg) / (V0 + Vg) * 100, 0.6); }
  ok('vapour is about half (Bloksma: more than half)', s.share.vap > 0.42 && s.share.vap < 0.6, s.share.vap);
}
/* ch9: a separate solver for the ball (u = r·T on another grid, heat content instead of temperature), published cores, energy */
{
  const ball = (D, sv, min) => {                                             // conduction in a ball, surface held at 100 °C, wet dough only
    const N = 60, Ro = D / 200, d = Ro / N, rho = 1000 / sv / 1.65, C = T => rho * (5 * (T + 273.15) + 25 + 0.65 * 4190), k = T => 0.9 / (1 + Math.exp(-0.1 * (T - 80.01))) + 0.2;
    const G = []; let g = 0; for (let T = 0; T <= 101; T += 0.01) { G.push(g); g += k(T + 0.005) * 0.01; } const th = T => { const i = Math.min(G.length - 2, Math.floor(T * 100)); return G[i] + (G[i + 1] - G[i]) * (T * 100 - i); };
    let T = new Float64Array(N + 1).fill(25); T[N] = 100; const dt = 0.12 * d * d * rho * 4300 / 1.1;
    for (let t = 0; t < min * 60; t += dt) { const q = T.map(th), X = T.slice(); X[0] += dt * 6 * (q[1] - q[0]) / d / d / C(T[0]); for (let i = 1; i < N; i++) X[i] += dt * ((i + 1) * q[i + 1] - 2 * i * q[i] + (i - 1) * q[i - 1]) / i / d / d / C(T[i]); T = X; }
    return T[0];
  };
  const bun = M.piece({ mode: 'steam', D: 6 });
  for (const m of [4, 6, 9, 12]) near('bun core, separate solver, ' + m + ' min', bun.at('core', m), ball(6, 2, m), 1.2);
  ok('bun core at 9 min: 92 °C measured', Math.abs(bun.at('core', 9) - 92) < 4, bun.at('core', 9)); ok('steamed: no dry shell', bun.at('crust', 40) === 0);
  const loaf = M.piece({ mode: 'oven', D: 10 }); ok('loaf loss at 30 min: 13.1 % measured', Math.abs(loaf.at('loss', 30) * 100 - 13.1) < 3, loaf.at('loss', 30));
  ok('core never passes 100 °C, as measured', loaf.rec.every(r => r.core <= 100.001)); ok('surface passes 100 °C', loaf.at('surf', 30) > 120);
  const pup = M.bake({ D: 7.5, Toven: 215, T0: 30 }); for (const [m, c, tol] of [[6, 42.2, 6], [10, 67, 15], [13, 87.3, 8], [16, 98.1, 4]]) ok(`pup loaf at ${m} min within ${tol} of ${c}`, Math.abs(pup.at('core', m) - c) <= tol, pup.at('core', m));
  near('pup loaf at 10 min about 14 °C too hot, as the page warns', pup.at('core', 10) - 67, 14, 0.9); near('pup loaf passes 91 °C about two minutes early', 13 + 3 * (91 - 87.3) / (98.1 - 87.3) - pup.reach(91), 2, 0.4);
  ok('model times are shorter than the recipes, so the page sends cooks to the recipe', loaf.reach(96) < 35 && bun.reach(92) < 12);
  for (const [T, m, c] of [[200, 20, 2.8], [220, 21, 3.4]]) { const x = M.bake({ Toven: T, D: 4 }).at('crust', m) / c; ok('crust too thick by the factor the page states (2.5–3)', x > 2.4 && x < 3.1, x); }
  for (const p of [{ D: 10, Toven: 220 }, { mode: 'steam', shape: 2, sv: 2, D: 6 }]) { const a = M.bake({ ...p, minutes: 20 }), b = M.bake({ ...p, minutes: 20, n: 80 }); for (const m of [5, 10, 18]) near('finer grid, core at ' + m, a.at('core', m), b.at('core', m), 1); near('finer grid, loss', a.at('loss', 18), b.at('loss', 18), 0.006); }
  const e = M.bake({ D: 10, Toven: 220, minutes: 10 }), P = e.profile(10), Ro = 0.05, dr = Ro / P.T.length; let kept = 0;
  P.T.forEach((T, i) => { const v = (2 * i + 1) / P.T.length ** 2, cs = 2.5 * ((T + 273.15) ** 2 - 298.15 ** 2) + 25 * (T - 25); kept += v * e.rho * (cs + 0.65 * 4190 * (Math.min(T, 100) - 25) * (1 - P.dry[i]) + 0.65 * P.dry[i] * (2.257e6 + 4190 * 75)); });
  let inn = 0; e.rec.forEach((r, i) => { if (!i || r.t > P.t + 1e-9) return; const K = 493.15, S = (r.surf + e.rec[i - 1].surf) / 2 + 273.15; inn += ((7.68 * (K - S)) + 0.9 * 5.67e-8 * (K ** 4 - S ** 4)) * (r.t - e.rec[i - 1].t) * 60 * 2 / Ro; });
  near('heat in = heat stored + steam', kept / inn, 1, 0.04);
}
/* numbers typed in the prose */
{
  const all = l => Object.values(l === 'zh' ? Z : E).join('\n'), has = (a, b) => { ok('zh has ' + a, all('zh').includes(a)); ok('en has ' + b, all('en').includes(b)); };
  has('195 克', '195 g'); near('325/500 and 195/300', 325 / 500, 195 / 300, 1e-12);
  ok('vapour at 70 °C is almost a third of an atmosphere', M.pSat(70) / 101.325 > 0.29 && M.pSat(70) / 101.325 < 0.334); has('大气压的三分之一', 'almost a third of atmospheric');
  near('1/4 cup (50 g) sugar in 3 cups (360 g) flour', 50 / 360 * 100, 14, 0.5); has('139 °F', '139 °F'); near('139 °F', M.F2C(139), 59, 0.5); near('195 °F', M.F2C(195), 91, 0.6); near('210 °F', M.F2C(210), 99, 0.2); near('75 °F', M.F2C(75), 24, 0.2); near('78 °F', M.F2C(78), 26, 0.5);
  near('17 °C against 27 °C: half', M.rise({ T: 17 }).r / M.rise({ T: 27 }).r, 0.5, 1e-9);
  const D = M.spring().share; ok('heating alone is the smallest share', D.heat < D.co2 && D.co2 < D.vap);
}
/* bindings used, copies aligned, English free of Chinese */
for (const [k, v] of Object.entries(B)) for (const l of ['zh', 'en']) ok(`${k} finite (${l})`, /^\d/.test(v) && fs.readFileSync(path.join(DIR, `content.${l}.md`), 'utf8').includes(`{=${k}}`));
ok('same keys', Object.keys(Z).sort().join() === Object.keys(E).sort().join());
for (const k of Object.keys(E)) if (!/^(site\.|nav\.)/.test(k)) ok('no Chinese in English ' + k, !/[\u4e00-\u9fff]/.test(E[k]), E[k].slice(0, 60));
/* registry */
{
  const R = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), S = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8')), P = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
  ok('at most 6 concepts plus the frontier', R.concepts.length <= 7); ok('no status before registration', P.status === undefined);
  const sq = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-‐-–·'’]/g, ''), own = new Map();
  for (const [id, c] of Object.entries(S.concepts)) if (c.page !== R.slug) for (const s of [id, c.title.zh, c.title.en, ...((c.aliases || {}).zh || []), ...((c.aliases || {}).en || [])]) own.set(sq(s), id);
  for (const c of R.concepts) { for (const s of [c.id, c.title.zh, c.title.en, ...c.aliases.zh, ...c.aliases.en]) ok('free name ' + s, !own.has(sq(s)), own.get(sq(s))); for (const p of c.relatedPages) ok('live page ' + p, !!S.pages[p]); ok('anchor ' + c.anchor, Z[c.anchor.slice(1) + '.law'] != null); }
}
console.log(`${n - fails}/${n} model checks passed`); process.exit(fails ? 1 : 0);
