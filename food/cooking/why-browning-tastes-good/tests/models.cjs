'use strict';
// Pins the page's models against analytical solutions, grid/dt refinement, conservation laws,
// independent recomputation, bindings, copy parity, and app.js wiring.
// Run: node food/cooking/why-browning-tastes-good/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const { unprefill } = require(path.join(ROOT, 'scripts/lib/prefill.cjs'));
const load = l => {
  const ctx = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx);
  return ctx.window.ESSAY_COPY[l];
};
const Z = load('zh'), E = load('en');
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const rel = (name, got, want, r) => ok(name, Math.abs(got / want - 1) <= r, `got ${got}, expected ${want} ± ${r * 100}%`);
const eq = (name, key, want) => ok(name, B[key] === want, `${key} = ${JSON.stringify(B[key])}, expected ${want}`);

/* 1. Arrhenius & Q10 */
{
  near('rateRel at Tref=150 is 1', M.rateRel(150), 1, 1e-12);
  near('goldenTime at 150 is 60 s', M.goldenTime(150), 60, 1e-12);
  const handRate = (T, Ea) => Math.exp(-Ea * 1000 / 8.314 * (1 / (T + 273.15) - 1 / (150 + 273.15)));
  for (const T of [25, 100, 140, 180, 200]) {
    rel(`rateRel(${T}) matches hand Arrhenius`, M.rateRel(T, 109), handRate(T, 109), 1e-12);
  }
  ok('Q10 falls as T rises (Ea=109)', M.q10(30) > M.q10(100) && M.q10(100) > M.q10(150) && M.q10(150) > M.q10(200));
  const f = 5;
  const dT = M.degreesFor(f, 150);
  rel('degreesFor(5, 150) gives 5x rateRel', M.rateRel(150 + dT) / M.rateRel(150), f, 1e-6);
}

/* 2. Sear finite-volume solver */
{
  const d = M.searFrom('fridge', 200, 'dry');
  const m = M.searFrom('fridge', 200, 'damp');
  const w = M.searFrom('fridge', 200, 'wet');
  const o = M.searFrom('oven', 200);
  ok('drying order: oven < dry < damp < wet', o.tDry < d.tDry && d.tDry < m.tDry && m.tDry < w.tDry);
  ok('golden order: oven < dry < damp < wet', o.tGold < d.tGold && d.tGold < m.tGold && m.tGold < w.tGold);

  // dt refinement: dt=0.02 vs dt=0.005
  const r2 = M.sear({ panT: 200, dt: 0.02 });
  const r05 = M.sear({ panT: 200, dt: 0.005 });
  near('dt refinement tDry (0.02 vs 0.005)', r2.tDry, r05.tDry, 0.5);
  near('dt refinement tGold (0.02 vs 0.005)', r2.tGold, r05.tGold, 0.5);

  // 100 °C clamp while wet, then climb toward crustSteady
  const beforeDry = m.hist.filter(([t]) => t < m.tDry - 1);
  ok('crust never exceeds 100.1 °C before tDry', beforeDry.every(([, Tc]) => Tc <= 100.1));
  const late = m.hist[m.hist.length - 1][1];
  ok('crust approaches crustSteady(200) at end', late > 140 && Math.abs(late - M.crustSteady(200)) < 0.5, `late=${late}, steady=${M.crustSteady(200)}`);
  rel('filmDelay formula', M.filmDelay(390, 200), 0.39 * 2.257e6 / (500 * 100), 1e-12);
}

/* 3. pH & Henderson-Hasselbalch */
{
  near('amineFrac at pH = pKa is 0.5', M.amineFrac(10.5, 10.5), 0.5, 1e-12);
  near('phFactor at ref=6 is 1', M.phFactor(6, 10.5, 6), 1, 1e-12);
  ok('pH factor ordering: lemon < meat < water < soda < egg < baked < lye',
    M.phFactor(M.PH.lemon) < M.phFactor(M.PH.meat) &&
    M.phFactor(M.PH.meat) < M.phFactor(M.PH.water) &&
    M.phFactor(M.PH.water) < M.phFactor(M.PH.soda) &&
    M.phFactor(M.PH.soda) < M.phFactor(M.PH.egg) &&
    M.phFactor(M.PH.egg) < M.phFactor(M.PH.sodaBaked) &&
    M.phFactor(M.PH.sodaBaked) < M.phFactor(M.PH.lye));
}

/* 4. Aroma serial model P -> A -> C */
{
  for (const T of [140, 160, 180, 200]) {
    const r = M.aroma(T);
    for (const tm of [0.2, 1, 3, 10]) {
      near(`P+A+C=1 at T=${T}, t=${tm}`, r.P(tm) + r.A(tm) + r.C(tm), 1, 1e-9);
    }
    rel(`A(lo) = 0.8*peak at T=${T}`, r.A(r.lo), 0.8 * r.peak, 1e-6);
    rel(`A(hi) = 0.8*peak at T=${T}`, r.A(r.hi), 0.8 * r.peak, 1e-6);
    near(`C(tBurnt) = 1/3 at T=${T}`, r.C(r.tBurnt), 1 / 3, 1e-6);
  }
  const a140 = M.aroma(140), a160 = M.aroma(160), a200 = M.aroma(200);
  ok('hotter T peaks earlier, lower, and narrower',
    a200.tPeak < a160.tPeak && a160.tPeak < a140.tPeak &&
    a200.peak < a160.peak && a160.peak < a140.peak &&
    a200.width < a160.width && a160.width < a140.width);
}

/* 5. Bindings & copy parity */
{
  eq('ch2.lv = 2,257', 'ch2.lv', '2,257');
  eq('ch2.g150 = 60', 'ch2.g150', '60');
  eq('ch3.h = 500', 'ch3.h', '500');
  eq('ch4.ea = 109', 'ch4.ea', '109');
  eq('ch5.pka = 10.5', 'ch5.pka', '10.5');
  eq('ch6.k1 = 0.5', 'ch6.k1', '0.5');
  eq('ch6.k2 = 0.1', 'ch6.k2', '0.1');
  eq('ch6.ea2 = 160', 'ch6.ea2', '160');

  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  ok('copy zh/en key parity', JSON.stringify(zk) === JSON.stringify(ek), `diff: ${zk.filter(k => !E[k]).concat(ek.filter(k => !Z[k]))}`);

  // No CJK in copy.en.js or unprefilled index.html
  for (const k of ek) {
    ok(`en copy ${k} has no CJK`, !/[\u4e00-\u9fff]/.test(E[k]), E[k]);
  }
  const html = unprefill(fs.readFileSync(path.join(DIR, 'index.html'), 'utf8'), Z)
    .replace(/<details class="page-provenance"[\s\S]*?<\/details>/, '') // the authorship label is bilingual by design
    .replace(/<title>[\s\S]*?<\/title>/, '')
    .replace(/<meta name="description"[^>]*>/, '');
  ok('index.html has no hardcoded CJK after unprefill', !/[\u4e00-\u9fff]/.test(html.replace(/中 \| EN|>中<\/button>|知识图谱/g, '')));

  // Every literal key in app.js exists in Z
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8');
  for (const m of app.matchAll(/\bt\(\s*['"]([a-z0-9_.]+)['"]/g)) {
    if (m[1].endsWith('.')) continue;
    ok(`app.js key ${m[1]} exists in copy`, Z[m[1]] != null, m[1]);
  }
}

console.log(`${n - fails}/${n} checks passed`);
process.exit(fails ? 1 : 0);
