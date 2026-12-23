'use strict';
// Checks the page's models against published tables and separate calculations, derives the prose numbers, and verifies
// copy parity and REGISTRY.json. Run: node tech/water/how-tap-water-reaches-you/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en'), PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8')), REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8'));
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);

/* viscosity against handbook values (mPa s) */
for (const [T, v] of [[0, 1.792], [10, 1.306], [20, 1.002], [30, 0.798]]) near(`viscosity at ${T} °C`, M.mu(T) * 1e3 / v, 1, 0.025);

/* ch2: a grain dropped from rest, integrated in time, against the steady speed the page uses */
function drop(d, drho, T) {                                            // m dv/dt = weight - drag, with the water's added mass; Schiller-Naumann drag
  const mu = M.mu(T), vol = Math.PI / 6 * d ** 3, mass = vol * (M.RHO + drho) + 0.5 * vol * M.RHO, tau = mass / (3 * Math.PI * mu * d), dt = tau / 200; let v = 0;
  for (let i = 0; i < 6000; i++) { const Re = M.RHO * v * d / mu, drag = 3 * Math.PI * mu * d * v * (1 + 0.15 * Re ** 0.687); v += dt * (vol * drho * M.G9 - drag) / mass; } return v;
}
for (const [d, r, T] of [[1e-6, 1650, 20], [3e-5, 1650, 10], [1e-4, 1650, 20], [3e-4, M.flocDrho(3e-4), 20], [1e-3, M.flocDrho(1e-3), 5]]) near(`settling ${d} m`, drop(d, r, T) / M.settle(d, r, T), 1, 0.003);
near('Stokes by hand', M.stokes(1e-6, 1650) * 1e6, 1650 * 9.81e-12 / 0.018 * 1e6, 0.01);
near('a tenth of the size, a hundredth of the speed', M.stokes(1e-5, 1650) / M.stokes(1e-6, 1650), 100, 1e-9);
ok('floc 50 to 80 grains across is 1,020 to 1,140 kg/m3, as measured by Moruzzi et al. 2020 (looser flocs than theirs below 50 grains are not claimed)', [50, 65, 80].every(k => { const x = M.flocDrho(k * 1e-6); return x > 20 && x < 140; }));
{ // tank: follow particles entering at every height and count those that reach the floor; Delft lecture example 0.5 m3/s, 20 x 45 x 2 m
  const Q = 0.5, L = 45, W = 20, H = 2, u = Q / (W * H); near('Delft example, mm/s', Q / (L * W) * 1e3, 0.56, 0.005);
  for (const v of [1e-4, 3e-4, 5e-4, 8e-4]) { let c = 0; for (let i = 0; i < 2000; i++) if ((i + 0.5) / 2000 * H <= v * L / u) c++; near(`caught at ${v}`, c / 2000, M.caught(v, Q / (L * W)), 0.001); }
}

/* ch3: the three terms written out again, a layer-by-layer bed, and the published behaviour (hardest size near 1 to 2 µm) */
{
  const F = { dc: 1e-3, U: 10 / 3600, L: 1 }, kb = 1.380649e-23, mu = M.mu(20), d = 1e-6; const c = M.collect({ ...F, dp: d });
  near('diffusion in its other form, 0.9 (kT / mu dp dc U)^(2/3)', c.diff / (0.9 * (kb * 293.15 / (mu * d * 1e-3 * F.U)) ** (2 / 3)), 1, 0.01);
  near('interception', c.touch, 1.5e-6, 1e-12); near('gravity', c.fall, 50 * 9.81 * d * d / (18 * mu) / F.U, 1e-12);
  let left = 1; const s = M.collect({ ...F, dp: 2e-5 }).sum, dz = 1e-4; for (let i = 0; i < 10000; i++) left -= left * 1.5 * 0.6 * s * dz / F.dc; near('bed in 0.1 mm slices', left / M.pass({ ...F, dp: 2e-5 }), 1, 0.01);
  near('worked example eta', s, 0.0045, 0.0001); near('worked exponent', Math.log(M.pass({ ...F, dp: 2e-5 })), -4.1, 0.05);
  for (const o of [F, { dc: 5e-4, U: 5 / 3600, L: 1 }, { dc: 2e-3, U: 20 / 3600, L: 0.5 }]) { const w = M.weakest(o).dp * 1e6; ok('hardest size 1 to 2 µm', w > 1 && w < 2.2, w); }
  ok('without sticking nearly all passes', M.pass({ ...F, dp: 2e-5, stick: 0.01 }) > 0.95); near('gap between three touching 1 mm balls, µm', (2 / Math.sqrt(3) - 1) * 1000, 154.7, 0.1);
}

/* ch4: EPA 815-R-20-003. Its worked example, then table B-1 at 1.0 mg/L, then the virus table */
near('EPA example: pH 6.7, 6 °C, 0.9 mg/L', M.giardia3(0.9, 6, 6.7), 134, 0.5);
{ let worst = 0; for (const [T, pH, v] of [[0.5, 7.5, 253], [5, 7.5, 179], [10, 7, 112], [10, 7.5, 134], [10, 8, 162], [20, 7.5, 67], [25, 7.5, 45]]) { const r = M.giardia3(1, T, pH) / v - 1; worst = Math.max(worst, r); ok(`formula against table, ${T} °C pH ${pH}`, r > 0 && r < 0.12, r); } near('largest gap among these seven', worst, 0.115, 0.01); }
{ // the rows of table B-1 at the lowest and highest strength, every pH, and the one entry the formula meets exactly: never below, at most 17% above
  const pHs = [6, 6.5, 7, 7.5, 8, 8.5, 9], rows = [[0.4, 10, [73, 88, 104, 125, 149, 177, 209]], [0.4, 25, [24, 29, 35, 42, 50, 59, 70]], [3, 25, [32, 38, 46, 55, 67, 81, 97]], [3, 20, [47, 57, 68, 83, 101, 122, 146]], [0.4, 0.5, [137, 163, 195, 237, 277, 329, 390]]], g = [];
  for (const [C, T, v] of rows) v.forEach((x, i) => g.push(M.giardia3(C, T, pHs[i]) / x - 1)); ok('formula never below the table', Math.min(...g) > -0.001, Math.min(...g)); near('largest gap in table B-1 (0.4 mg/L, 25 °C, pH 9)', Math.max(...g), 0.174, 0.002);
}
for (const [T, v] of [[0.5, 12], [5, 8], [10, 6], [15, 4], [20, 3], [25, 2]]) near(`virus table ${T} °C`, M.virus4(T), v, 1e-9);
{ const k = M.kill({ C: 1, time: 60, bf: 0.5, T: 10, pH: 7.5 }); near('CT', k.ct, 30, 1e-9); near('Giardia logs', k.g, 3 * 30 / M.giardia3(1, 10, 7.5), 1e-9); near('twice the strength, half the time: same CT', M.kill({ C: 2, time: 30, bf: 0.5, T: 10, pH: 7.5 }).v, k.v, 1e-9); near('0.08 mg min/L at 0.5 mg/L, seconds', 0.08 / 0.5 * 60, 9.6, 1e-9); }

/* ch5: decay along the pipe, stepped, and EPANET's wall term rebuilt from radius and rates per day */
for (const o of [{ T: 20, kw: 0.3, d: 0.15, v: 0.3 }, { T: 28, kw: 0, d: 0.4, v: 0.5 }, { T: 5, kw: 0.3, d: 0.1, v: 0.1 }]) {
  const D = M.decay(o); let C = 0.7; const N = 20000; for (let i = 0; i < N; i++) C -= C * D.k * (5000 / o.v / N); near('decay stepped', C / M.residual(0.7, o, 5000), 1, 0.005);
  const nu = M.mu(o.T) / 1000, Re = o.v * o.d / nu, f = 0.0149 * Re ** 0.88 * (nu / 1.21e-9) ** (1 / 3) * 1.21e-9 / o.d * 86400, R = o.d / 2; near('wall term per day = 2 kw kf / (R (kw + kf))', D.wall * 86400, o.kw ? 2 * o.kw * f / (R * (o.kw + f)) : 0, 1e-9);
  near('reach is where the curve crosses', M.residual(0.7, o, M.reach(0.7, o, 0.2)), 0.2, 1e-12);
}
near('Koechling’s factor 1.1 per degree', M.bulk(0.5, 30), 0.5 * 1.1 ** 10, 1e-12); ok('narrow old pipes use up more', M.decay({ T: 20, kw: 0.3, d: 0.1, v: 0.3 }).wall > M.decay({ T: 20, kw: 0.3, d: 0.4, v: 0.3 }).wall * 3);

/* ch6: Hazen-Williams against EPANET's own US form, and against Darcy-Weisbach with Swamee-Jain */
{
  const ft = 0.3048; for (const [Q, d, L, C] of [[0.05, 0.3, 2000, 120], [0.2, 0.5, 1000, 140], [0.01, 0.15, 300, 100]]) {
    const us = 4.727 * C ** -1.852 * (d / ft) ** -4.871 * (L / ft) * (Q / ft ** 3) ** 1.852 * ft; near(`US units, ${Q} m3/s`, M.headloss(Q, d, L, C) / us, 1, 0.003);
  }
  const dw = (Q, d, L, e) => { const v = 4 * Q / Math.PI / d / d, Re = v * d / 1e-6, f = 0.25 / Math.log10(e / 3.7 / d + 5.74 / Re ** 0.9) ** 2; return f * L / d * v * v / 2 / 9.81; };
  for (const [Q, d] of [[0.03, 0.2], [0.06, 0.3], [0.2, 0.5]]) near('Darcy-Weisbach, smooth new pipe (0.0015 mm) against C = 150: the two formulas are known to differ by several per cent', M.headloss(Q, d, 1000, 150) / dw(Q, d, 1000, 1.5e-6), 1, 0.08);
  near('Darcy-Weisbach, 0.5 mm roughness against C = 120', M.headloss(0.0585, 0.3, 2000, 120) / dw(0.0585, 0.3, 2000, 5e-4), 1, 0.12);
}
{ // the tower against a separate 1-second balance, and mass conservation
  const o = { pump: 1.1, vol: 800, H: 30, d: 0.3 }, R = M.tower(o); near('water in = water out + change', R.given - R.used, R.end - R.start, 1e-6 * R.used); near('a day of use', R.used, 3000, 3);
  let V = 800, lo = 1e9; for (let s = 0; s < 4 * 86400; s += 5) { const h = (s % 86400) / 3600, q = M.QBAR * M.demand(h); V = Math.min(800, V + (M.QBAR * 1.1 - q) * 5); if (s >= 3 * 86400) lo = Math.min(lo, 30 + 5 * V / 800 - M.headloss(q, 0.3, 2000)); } near('lowest head, separate steps', R.low, lo, 0.05); near('six floors', R.floors, 6, 0);
  ok('no tower at 110%: shortage', M.tower({ ...o, vol: 0 }).short > 8); ok('no tower: pumps must match the peak', M.tower({ ...o, vol: 0, pump: M.PEAK + 0.01 }).short === 0 && M.tower({ ...o, vol: 0, pump: M.PEAK - 0.05 }).short > 0);
  ok('narrow main: enough water, no head', M.tower({ ...o, d: 0.2 }).short === 0 && M.tower({ ...o, d: 0.2 }).floors === 0); near('demand averages to one', Array.from({ length: 1440 }, (_, i) => M.demand(i / 60)).reduce((a, b) => a + b) / 1440, 1, 1e-6);
  { // how far the six floors depend on our own town and pipe: a separate 10-second balance
    const sep = (k, C) => { let V = 800, lo = 1e9; for (let s = 0; s < 4 * 86400; s += 10) { const h = (s % 86400) / 3600, q = M.QBAR * k * M.demand(h); V = Math.min(800, V + (M.QBAR * k * 1.1 - q) * 10); if (s >= 3 * 86400) lo = Math.min(lo, 30 + V / 160 - 10.67 * 2000 * q ** 1.852 / (C ** 1.852 * 0.3 ** 4.871)); } return lo; };
    for (const [k, C] of [[1.3, 120], [1, 90]]) { const r = M.tower({ ...o, people: k, C }); near(`lowest head, people x ${k}, C ${C}`, r.low, sep(k, C), 0.05); near('only five floors then', r.floors, 5, 0); }
  }
  near('30 m in kPa', M.kPa(30), 294.3, 0.01); near('0.1 to 0.35 MPa as head', 0.35e6 / 9810, 35.7, 0.1); near('20 psi as head', 20 * 6894.757 / 9810, 14.06, 0.01); near('lift 100 m', M.lift(100, 1), 981000 / 3.6e6, 1e-9); near('6,500 feet', 6500 * 0.3048, 1981, 1);
}
/* ch7: wave speeds, Joukowsky, slow closure, and energy */
{
  near('steel wave speed from the formula', M.wave('steel'), Math.sqrt(2.2e9 / 1000 / (1 + 2.2e9 / 200e9 * 50)), 1e-6); near('PVC, 3 GPa', M.wave('pvc'), Math.sqrt(2.2e6 / (1 + 2.2 / 3 * 17)), 1e-6); near('plastic', M.wave('plastic'), Math.sqrt(2.2e9 / 1000 / (1 + 2.2e9 / 1e9 * 17)), 1e-6);
  for (const mat of ['steel', 'plastic']) for (const v0 of [0.5, 1.5]) { const R = M.hammer({ v0, Tc: 0, L: 600, mat }); near(`instant closure, ${mat}`, R.rise, R.c * v0 / 9.81, 0.01 * R.full); near('and the mirror drop', R.lo, 40 - R.full, 0.01 * R.full); let i = R.trace.findIndex(p => p[1] < 40); near('first drop after 2L/a', R.trace[i][0], R.period, R.period / 30); }
  { const p = M.wave('steel') * 0 + 1200 / M.wave('steel'); near('closing just inside 2L/a gives the full rise', M.hammer({ v0: 1, Tc: 0.95 * p, L: 600, mat: 'steel' }).rise / M.jouk(M.wave('steel'), 1), 1, 0.01); }
  { const R = M.hammer({ v0: 1, Tc: 12, L: 600, mat: 'steel' }); ok('slow closure is gentle, and close to the rigid column L v/(g T) times a factor of order one', R.rise < 0.1 * R.full && R.rise > 0.5 * 600 / 9.81 / 12 && R.rise < 2.2 * 600 / 9.81 / 12, R.rise); }
  for (const Tc of [0, 1, 4]) near('finer grid, same peak', M.hammer({ v0: 1, Tc, L: 600, mat: 'steel', N: 160 }).rise, M.hammer({ v0: 1, Tc, L: 600, mat: 'steel' }).rise, 3);
  near('leak by hand', M.leak(0.005, 40) * 86400, 0.6 * Math.PI / 4 * 25e-6 * Math.sqrt(2 * 9.81 * 40) * 86400, 1e-9);
}
/* ch8, ch9 */
near('pipe volume', M.pipeLitres(0.015, 10), 1.767, 0.001); near('missed, by drawing', (() => { let x = 1; for (let i = 0; i < 1000; i++) x *= 1 - 0.1 / 1000; return x; })(), M.missed(1, 100), 1e-4);

/* prose numbers, pinned */
const WANT = { 'ch2.days': '26', 'ch2.um': '0.9', 'ch2.dens': '40', 'ch2.fmm': '1.8', 'ch2.fmin': '18', 'ch2.fcold': '29', 'ch2.rate': '2.0', 'ch2.ratemm': '0.56', 'ch3.gap': '150', 'ch3.p1': '89', 'ch3.p20': '2', 'ch3.psmall': '24', 'ch3.weak': '1.6', 'ch4.whoct': '15', 'ch4.whog': '0.3', 'ch4.whoshare': '55', 'ch4.reg': '138', 'ch4.bact': '10', 'ch4.gap': '17', 'ch5.slow': '83', 'ch5.fast': '17', 'ch6.more': '24', 'ch6.rough': '24', 'ch7.pvc': '400', 'ch5.half': '33', 'ch5.c20': '0.42', 'ch5.k30': '1.3', 'ch5.c30': '0.19', 'ch6.kpa': '294', 'ch6.peak': '1.7', 'ch6.mean': '35', 'ch6.six': '26', 'ch6.thirty': '98', 'ch6.loss': '5.5', 'ch6.low': '28', 'ch6.half': '29', 'ch6.lift': '0.27', 'ch6.liftr': '0.4', 'ch7.leak': '29', 'ch7.people': '190', 'ch7.c': '1,190', 'ch7.cp': '240', 'ch7.bar': '12', 'ch7.trip': '1', 'ch7.home': '0.017', 'ch8.litres': '1.8', 'ch8.sec': '18', 'ch9.miss': '90' };
for (const k in WANT) ok(`prose ${k}`, B[k] === WANT[k], `got ${B[k]}, expected ${WANT[k]}`);

/* copy, registry, page.json */
ok('same keys in both languages', JSON.stringify(Object.keys(Z).sort()) === JSON.stringify(Object.keys(E).sort()));
{ const bad = Object.keys(E).filter(k => /[\u4e00-\u9fff]/.test(E[k]) && !/lang/i.test(k)); ok('no Chinese in the English copy', bad.length === 0, bad.join()); }
{ const v = s => (String(s).match(/\{\w+\}/g) || []).sort().join(); const bad = Object.keys(Z).filter(k => v(Z[k]) !== v(E[k])); ok('same variables', bad.length === 0, bad.join()); }
ok('page is live', PJ.status === 'live'); ok('six concepts and the frontier', REG.concepts.length === 7);
{ const SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8')); delete SR.pages[REG.slug]; const own = new Set(Object.keys(SR.concepts).filter(id => SR.concepts[id].page === REG.slug)); own.forEach(id => delete SR.concepts[id]); SR.edges = SR.edges.filter(x => !own.has(x.from) && !own.has(x.to)); const S = JSON.stringify(SR); for (const c of REG.concepts) ok(`concept id ${c.id} is new`, !S.includes(`"${c.id}"`)); for (const c of REG.concepts) for (const l of ['zh', 'en']) for (const a of c.aliases[l]) ok(`alias ${a} is new`, !S.toLowerCase().includes(JSON.stringify(a).toLowerCase())); for (const c of REG.concepts) for (const p of c.relatedPages) ok(`related page ${p} exists`, S.includes(`"${p}"`)); }
if (fails) { console.log(`${n - fails}/${n} model checks passed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
