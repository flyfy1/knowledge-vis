'use strict';
// Checks the page's models against independent derivations, pins the prose numbers, and verifies copy parity,
// REGISTRY.json and HTML hygiene. Run: node tech/vehicles/how-an-engine-moves-a-car/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
const PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);

/* ch2: area of the loop by quadrature against q x (1 - r^(1-g)); Carnot reconciliation with the carnot-cycle lesson */
for (const P of [{}, { r: 8 }, { r: 18, q: 2000 }, { r: 10, g: 1.3 }]) {
  const O = M.otto(P), m = 40000, tag = JSON.stringify(P); let area = 0;
  for (let i = 0; i < m; i++) { const x = 1 / O.p.r + (1 - 1 / O.p.r) * (i + 0.5) / m; area += (O.expn(x) - O.comp(x)) * (1 - 1 / O.p.r) / m; }
  near(`loop area = net work ${tag}`, area * O.v1, O.W, 1e-3 * O.W);
  near(`first law: heat out = cv (T4 - T1) ${tag}`, 0.287 / (O.p.g - 1) * (O.T4 - 300), O.out, 1e-6);
  near(`Otto efficiency = Carnot with the end-of-compression temperature ${tag}`, 1 - 300 / O.T2, O.eta, 1e-12);
  ok(`below Carnot at the peak temperature ${tag}`, O.eta < O.carnot);
}
near('carnot-cycle preset 900 K / 300 K = 66.7%', M.otto({ r: Math.pow(3, 2.5) }).eta, 2 / 3, 1e-9);
ok('measured 39.8% (EPA, SAE 2019-01-0249) lies below the hot-gas ideal at 13:1', 0.398 < M.otto({ r: 13, g: 1.3 }).eta);

/* ch3: published ratings, SAE 2019-01-0249: 249 Nm at 4,800 rpm, 151 kW at 6,600 rpm */
{ const E0 = M.engine(); near('rated torque', E0.Tmax, 249, 1); near('speed of peak torque', E0.nT, 4800, 100); near('rated power', E0.Pmax, 151, 1); near('speed of peak power', E0.nP, 6600, 100);
  near('9549 rule', E0.T(3000) * 3000 / 9549, E0.kW(3000), 0.01); }

/* ch4, ch5: force and time by a separate calculation */
{ const n = 60 * (30 / 3.6) / (2 * Math.PI * 0.334) * 5.250 * 2.802; near('first gear at 30 km/h', M.engF(0, 30 / 3.6), M.engine().T(n) * 5.250 * 2.802 * 0.93 / 0.334, 1e-6);
  near('motor speed at the published top speed, 157 km/h', M.motRpm(157 / 3.6), M.MOTOR.max, 60);
  near('motor from rest', M.motF(0), 340 * 8.193 * 0.95 / 0.323, 1e-6);
  near('motor above base speed gives constant power', M.motF(40) * 40, 160000 * 0.95, 1);
  // time to 100 km/h as the integral of m dv / F over speed, instead of stepping time
  let t = 0; const N = 20000, A = 24.889 * 4.4482216, Bb = 0.1738 * 4.4482216 / 0.44704, Cc = 0.020328 * 4.4482216 / 0.44704 ** 2;
  for (let i = 0; i < N; i++) { const v = (100 / 3.6) * (i + 0.5) / N, w = v / 0.323 * 8.193, T = Math.min(340, 160000 / w), F = Math.min(T * 8.193 * 0.95 / 0.323, 0.5 * 1700 * 9.81) - A - Bb * v - Cc * v * v; t += 1700 / F * (100 / 3.6) / N; }
  near('motor 0-100 by integrating over speed', M.sprint({ mode: 'motor' }).t, t, 0.02);
  near('real 160 kW car: within 10% of the published 6.9 s', M.sprint({ mode: 'motor', m: 4250 * M.LB }).t, 6.9, 0.69);
  ok('first gear only never reaches 100', M.sprint({ mode: 'first' }).t === Infinity); ok('first gear beats the motor at rest', M.engF(0, 0) > M.motF(0)); }

/* ch6: the model against EPA results it was not fitted to, and the trace against known totals */
{ near('UDDS is 7.45 miles', M.trace('city', M.BODY).km / 1.609344, 7.45, 0.05); near('HWFET is 10.26 miles', M.trace('hwy', M.BODY).km / 1.609344, 10.26, 0.05);
  const held = M.CARS.filter(c => !c.fit); ok('three cars set the constants, eight test them', held.length === 8 && M.CARS.length === 11);
  for (const c of held) for (const x of M.check(c)) ok(`held-out ${c.id} ${x.k} within 13%`, Math.abs(x.err) < 0.13, x.err);
  { const e = held.filter(c => c.pt === 'petrol').flatMap(c => M.check(c).map(x => x.err * 100)); near('held-out petrol, lowest error', Math.min(...e), -5, 0.5); near('held-out petrol, highest error', Math.max(...e), 13, 0.5); }
  for (const k of ['city', 'hwy']) { const w = M.trace(k, M.BODY); near(`${k}: work in = rolling + air + braking`, w.pos, w.roll + w.air + w.neg, 1e-6); }
  // fueleconomy.gov: 12-30% petrol, 24-38% hybrid reach the road. Electric 60-66% city, 71-73% highway, recovered energy counted once
  const s = (pt, prof) => M.ledger({ pt, prof }).share; for (const [pt, lo, hi] of [['petrol', 0.12, 0.30], ['hybrid', 0.24, 0.38]]) for (const p of ['city', 'hwy']) ok(`${pt} share ${p} within the published range (1 point slack)`, s(pt, p) > lo - 0.01 && s(pt, p) < hi + 0.01, s(pt, p));
  ok('electric city share in the published 60-66%', s('ev', 'city') > 0.60 && s('ev', 'city') < 0.66, s('ev', 'city')); near('electric highway share near the published 71-73%', s('ev', 'hwy'), 0.72, 0.04);
  const a = v => M.ledger({ pt: 'ev', prof: 'steady', v }).w.air; near('air energy x4 at double speed', a(100) / a(50), 4, 1e-9);
  near('air at 100 km/h by hand', a(100), 0.020328 * 4.4482216 / 0.44704 ** 2 * (100 / 3.6) ** 2 * 1e5 / 3.6e6, 1e-9); }

/* ch6: units and other cars. EPA's list against fueleconomy.gov's unadjusted MPGe (UCity, UHighway), 33.705 kWh per gallon */
{ const mpge = x => 3370.5 / x, car = id => M.CARS.find(c => c.id === id);
  for (const [id, uc, uh] of [['small SUV, electric A', 183.0, 146.6], ['small SUV, electric B', 184.0, 147.5], ['small SUV, electric B, 19-inch', 171.6, 142.0], ['hatchback, electric', 172.9, 140.1]]) { near(`${id}: city kWh per 100 miles`, car(id).city, mpge(uc), 0.1); near(`${id}: highway kWh per 100 miles`, car(id).hwy, mpge(uh), 0.1); }
  const L = require(path.join(__dirname, 'epa-2025.json')), fit = M.CARS.filter(c => c.fit), lim = { petrol: 0.23, hybrid: 0.15, ev: 0.28 };
  for (const pt of ['petrol', 'hybrid', 'ev']) {
    const R = L.filter(r => r[0] === pt), e = R.flatMap(r => M.check({ pt, c: M.coef(...r.slice(2, 6)), city: r[6], hwy: r[7] }).map(x => x.err));
    ok(`${pt}: the car that set the constants is not in the test set`, !R.some(r => fit.some(c => c.pt === pt && Math.abs(c.c.A / M.LBF - r[3]) < 1e-6 && Math.abs(c.c.m / M.LB - r[2]) < 1e-6)));
    ok(`${pt}: every other car within ${lim[pt]}`, e.every(x => Math.abs(x) < lim[pt]), Math.max(...e.map(Math.abs)));
    ok(`${pt}: at least four-fifths within 12%`, e.filter(x => Math.abs(x) < 0.12).length >= 0.8 * e.length); } }

/* ch8: by hand from the source tables (ICCT tables 4 and 8, Ember) */
{ const W = M.wtw(), MJ = 33.705 * 3.6 / 3.785411784; near('petrol', W.sumP, 6.9 / 100 * MJ * 93.3, 1e-6); near('hybrid', W.sumH, 5.3 / 100 * MJ * 93.3, 1e-6); near('electric', W.ev, 0.202 * 458 / 0.94, 1e-9);
  near('tailpipe per litre against EPA 8,887 g per gallon', MJ * 73.4, 8887 / 3.785411784, 0.03 * 2348);
  near('at the break-even grid the two are equal', M.wtw({ grid: W.beH }).ev, W.sumH, 1e-9); }

/* ch9: minutes by summing small slices; the measured car (Auto Express: 27 min for 16-76%, 28 min for 80-100%) */
{ const sum = (a, b) => { let t = 0; const N = 50000; for (let i = 0; i < N; i++) { const s = a + (b - a) * (i + 0.5) / N, p = s <= 0.55 ? 128 : 128 - 116 * (s - 0.55) / 0.45; t += 78 * (b - a) / N / p * 60; } return t; };
  near('10-80%', M.mins(0.1, 0.8), sum(0.1, 0.8), 1e-3); near('80-100%', M.mins(0.8, 1), sum(0.8, 1), 1e-3);
  near('measured 16-76%', M.mins(0.16, 0.76), 27, 3); near('measured 80-100%', M.mins(0.8, 1), 28, 3); }

/* prose numbers, typed by hand */
const want = { 'ch1.fires': '67', 'ch2.e8': '56', 'ch2.e13': '64', 'ch2.h13': '54', 'ch2.t2c': '564', 'ch2.r900': '15.6', 'ch3.t15': '234', 'ch3.p3': '75', 'ch3.loP': '122', 'ch4.v1': '58', 'ch4.v2': '101', 'ch4.f1': '9.9', 'ch4.tTop': '49', 'ch4.leaf': '7.4', 'ch4.kw110': '18', 'ch5.vb': '67', 'ch6.pC': '56', 'ch6.pH': '39', 'ch6.hC': '31', 'ch6.hH': '33', 'ch6.eC': '11', 'ch6.eH': '14', 'ch6.np': '171', 'ch6.nh': '37', 'ch6.ne': '80', 'ch6.ipLo': '−11', 'ch6.ihLo': '−7', 'ch6.ieLo': '−9', 'ch6.ieHi': '6', 'ch6.ipW': '22', 'ch6.ihW': '14', 'ch6.ieW': '28', 'ch7.eNo': '17.6', 'ch7.rt': '74', 'ch7.eX': '72', 'ch7.pX': '46', 'ch8.p': '206', 'ch8.h': '159', 'ch8.e': '98', 'ch8.coal': '220', 'ch8.beH': '738', 'ch8.beP': '960', 'ch8.gH': '34', 'ch8.cH': '45', 'ch9.t80': '29', 'ch9.t100': '30', 'ch9.best': '67', 'ch10.efx': '5' };
for (const [k, v] of Object.entries(want)) ok(`prose ${k}`, B[k] === v, `${B[k]} vs ${v}`);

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
  for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== 'how-an-engine-moves-a-car') for (const l of ['zh', 'en']) for (const a of [...((c.aliases || {})[l] || []), c.title[l] || '']) taken.set(sq(a), id);
  const all = REG.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(sq));
  ok('no duplicate alias', new Set(all).size === all.length, all.filter((a, i) => all.indexOf(a) !== i).join());
  ok('no alias collides with a live concept', all.every(a => !taken.has(a)), all.filter(a => taken.has(a)).join());
  for (const c of REG.concepts) { ok(`${c.id} is new`, !SR.concepts[c.id] || SR.concepts[c.id].page === 'how-an-engine-moves-a-car'); ok(`${c.anchor} exists`, raw.includes(`id="${c.anchor.slice(1)}"`)); ok(`${c.id} related pages live`, c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live')); }
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
