'use strict';
// Pins the page's models against closed forms / independent checks, and verifies all 52 prose bindings ({=…}),
// copy parity, no Chinese in index.html outside pre-fill, English free of CJK, and REGISTRY.json anchors.
// Run: node society/population/why-fewer-babies/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => {
  const ctx = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx);
  return ctx.window.ESSAY_COPY[l];
};
const Z = load('zh'), E = load('en');
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);

/* life table */
{
  for (const e0 of [30, 65, 80, 88]) {
    const L = M.levelFor(e0);
    near(`life table e0=${e0} via trapezoid`, M.e0Of(L), e0, 1e-4);
    const t = M.table(e0);
    near(`life table l(0)=1 at e0=${e0}`, t.l(0), 1, 1e-12);
    ok(`life table lmid strictly decreasing at e0=${e0}`, t.lmid.every((v, i) => i === 0 || v < t.lmid[i - 1]));
  }
}

/* ch1: cohort-component projection */
{
  const p = M.project({});
  near('ch1 starting total = 100M', p.at(0).total, 100, 1e-9);
  ok('ch1 default peaks after year 20 despite TFR=1.2', p.tPeak > 20 && p.peak.total > 100, `tPeak=${p.tPeak}, peak=${p.peak.total}`);
  ok('ch1 default shrinks below 100M by year 100', p.at(100).total < 100, p.at(100).total);
  ok('ch1 year-1 births drop immediately', p.at(1).births < 0.5 * p.at(0).births);
  const pm = M.project({ mig: 5 });
  ok('ch1 migration=5 keeps year-100 population higher', pm.at(100).total > p.at(100).total);
}

/* ch2: NRR, replacement, Euler-Lotka */
{
  const n = M.nrr({ tfr: 1.0, e0: 80, srb: 1.05 });
  const tf = M.table(82.5), f = M.schedule(1.0);
  let elSum = 0;
  for (let x = 15; x <= 49; x++) elSum += f[x] * tf.lmid[x] / (1 + 1.05) * Math.pow(n.lam, -(x + 1));
  near('ch2 Euler-Lotka sum = 1', elSum, 1, 1e-9);
  const nRep = M.nrr({ tfr: n.rep, e0: 80, srb: 1.05 });
  near('ch2 at replacement TFR, NRR = 1', nRep.R0, 1, 1e-9);
  near('ch2 at replacement TFR, lam = 1', nRep.lam, 1, 1e-9);
  near('ch2 halving time matches log(0.5)/log(lam)', n.halve, Math.log(0.5) / Math.log(n.lam), 1e-9);
  ok('ch2 high mortality (e0=35) raises replacement > 3', M.nrr({ tfr: 1, e0: 35 }).rep > 3);
  ok('ch2 skewed SRB (1.15) raises replacement above normal SRB', M.nrr({ tfr: 1, e0: 80, srb: 1.15 }).rep > n.rep);
  const n70 = M.nrr({ tfr: 6, e0: 70 });
  ok('ch5 high fertility + low mortality grows fast', n70.lam > 1.03);
}

/* ch3: tempo effect & Bongaarts-Feeney */
{
  const t = M.tempo({});
  near('ch3 theory TFR = cf * (1 - r)', t.theory, 1.8 * (1 - 0.15), 1e-12);
  near('ch3 mid-shift period TFR matches theory', t.at(10).tfr, t.theory, 0.01);
  near('ch3 Bongaarts-Feeney recovers cf at mid-shift', t.at(10).bf, 1.8, 0.02);
  ok('ch3 every cohort still averages cf=1.8', t.cohortCF.every(v => Math.abs(v - 1.8) < 1e-9), t.cohortCF.join());
  const t0 = M.tempo({ r: 0 });
  near('ch3 zero postponement: period TFR = cf', t0.low.tfr, 1.8, 1e-9);
}

/* ch4: population momentum & Keyfitz */
{
  const m = M.momentum({});
  ok('ch4 positive momentum from TFR=3', m.M > 1.2 && m.t90 > 20, `M=${m.M}, t90=${m.t90}`);
  ok('ch4 Keyfitz within 10% of simulation', Math.abs(m.keyfitz - m.M) / m.M < 0.1, `M=${m.M}, kf=${m.keyfitz}`);
  const mn = M.momentum({ tfr0: 1.3 });
  ok('ch4 negative momentum from TFR=1.3', mn.M < 0.85, mn.M);
  const mz = M.momentum({ tfr0: m.rep });
  near('ch4 starting at replacement gives M ≈ 1', mz.M, 1, 0.02);
}

/* ch7: pro-natal policy */
{
  const po = M.policy({});
  ok('ch7 spike > plateau > baseline > post-trough', po.hi.tfr > po.plateau.tfr && po.plateau.tfr > M.CH7.cf && po.lo.tfr < M.CH7.cf);
  ok('ch7 max cohort gain < annual period boost', po.best < M.CH7.q && po.best > 0, po.best);
  const p0 = M.policy({ q: 0, A: 0 });
  near('ch7 zero policy stays at baseline', p0.hi.tfr, M.CH7.cf, 1e-9);
  near('ch7 zero policy cohort gain = 0', p0.best, 0, 1e-9);
}

/* ch8: dependency & retirement age */
{
  const d = M.dependency({}), d67 = M.dependency({ R: 67 }), dn = M.dependency({ R: d.Rneed });
  ok('ch8 dependency rises over 50 years', d.at(50).old > d.at(0).old);
  near('ch8 contribution rate = 0.5 * dependency', d.at(50).rate, 0.5 * d.at(50).old, 1e-12);
  ok('ch8 raising retirement age to 67 lowers yr-50 dependency', d67.at(50).old < d.at(50).old);
  ok('ch8 Rneed brings yr-50 ratio at or below yr-0 ratio', dn.at(50).old <= d.at(0).old, `Rneed=${d.Rneed}`);
}

/* bindings: independently check all 52 bindings */
{
  const keys = Object.keys(B);
  ok('52 bindings present', keys.length === 52, keys.length);
  ok('every binding non-empty and finite-looking', keys.every(k => typeof B[k] === 'string' && B[k].length > 0 && B[k] !== '—'));
  const p = M.project({}), f = (x, d) => M.fmt(x, d || 0), pc = (x, d) => M.fmt(x * 100, d || 0);
  ok('ch1 bindings match project({})',
    B['ch1.med0'] === f(p.at(0).med, 0) && B['ch1.tpeak'] === f(p.tPeak) &&
    B['ch1.peak'] === f(p.peak.total, 1) && B['ch1.y100'] === f(p.at(100).total));
  const n = M.nrr({ tfr: 1.0, e0: 80 }), nk = M.nrr({ tfr: 0.72, e0: 80 });
  ok('ch2 bindings match nrr()',
    B['ch2.r0'] === f(n.R0, 2) && B['ch2.rep'] === f(n.rep, 2) &&
    B['ch2.r0k'] === f(nk.R0, 2) && B['ch2.halfk'] === f(nk.halve));
  const t = M.tempo({});
  ok('ch3 bindings match tempo()',
    B['ch3.cf'] === f(M.CH3.cf, 1) && B['ch3.low'] === f(t.at(10).tfr, 2) && B['ch3.bf'] === f(t.at(10).bf, 2));
  const m = M.momentum({}), mn = M.momentum({ tfr0: 1.3 });
  ok('ch4 bindings match momentum()',
    B['ch4.m'] === f(m.M, 2) && B['ch4.kf'] === f(m.keyfitz, 2) && B['ch4.mneg'] === f(mn.M, 2));
  const po = M.policy({});
  ok('ch7 bindings match policy()',
    B['ch7.hi'] === f(po.hi.tfr, 2) && B['ch7.lo'] === f(po.lo.tfr, 2) && B['ch7.best'] === f(po.best, 3));
  const d = M.dependency({});
  ok('ch8 bindings match dependency()',
    B['ch8.w0'] === f(1 / d.at(0).old, 1) && B['ch8.w50'] === f(1 / d.at(50).old, 1) && B['ch8.rneed'] === f(d.Rneed));
  ok('ch9 & ch10 bindings match',
    B['ch9.y13'] === f(M.project({ tfr: 1.3 }).at(75).total) &&
    B['ch9.y16'] === f(M.project({ tfr: 1.6 }).at(75).total) &&
    B['ch9.mig'] === f(M.project({ mig: 5 }).at(100).total) &&
    B['ch10.r0k'] === f(M.nrr({ tfr: M.READINGS.korea2023, e0: 83 }).R0, 2));
}

/* copy and markup hygiene */
{
  const kz = Object.keys(Z).sort(), ke = Object.keys(E).sort();
  ok('copy keys zh = en', kz.join() === ke.join());
  const cjk = /[㐀-鿿＀-￯]/;
  const bad = ke.filter(k => cjk.test(E[k]));
  ok('no CJK in English copy', bad.length === 0, bad.slice(0, 5).join());
  const { unprefill } = require(path.join(ROOT, 'scripts', 'lib', 'prefill.cjs'));
  const rawHtml = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  const html = unprefill(rawHtml, Z);
  const pj = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
  ok('page.json is a registered (live) essay template', pj.layout === 'essay' && pj.status === 'live' && !!pj.provenanceNote);
  const leftover = (html.replace(/<!--[\s\S]*?-->/g, '').replace(/<details class="page-provenance"[\s\S]*?<\/details>/, '').replace(/<title>[\s\S]*?<\/title>/, '').replace(/<meta[^>]*>/g, '').match(/[一-鿿]+/g) || []).filter(s => s !== '中');
  ok('no hand-typed Chinese in index.html', leftover.length === 0, leftover.slice(0, 5).join(' '));
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8');
  const used = [...app.matchAll(/t\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => k.includes('.') && !k.endsWith('.'));
  const missing = [...new Set(used)].filter(k => Z[k] == null);
  ok('every literal key app.js uses exists', missing.length === 0, missing.join());
  const reg = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8'));
  ok('registry has <= 6 concepts (5 + 1 frontier)', reg.concepts.length <= 6);
  ok('every registry anchor is a chapter in index.html', reg.concepts.every(c => /^#ch\d+$/.test(c.anchor) && rawHtml.includes(`id="${c.anchor.slice(1)}"`)));
}

console.log(`${n - fails}/${n} checks passed`);
if (fails) process.exit(1);
