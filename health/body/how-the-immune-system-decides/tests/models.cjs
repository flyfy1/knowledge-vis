'use strict';
// Pins the models against closed forms and independent recomputation, derives the numbers the prose states, and checks
// copy parity and REGISTRY.json. Run: node health/body/how-the-immune-system-decides/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
const json = f => JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8'));
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, a, b, tol) => ok(name, Math.abs(a - b) <= tol, `got ${a}, expected ${b} ± ${tol}`);
const is = (key, want) => ok(key, B[key] === want, `bound ${B[key]}, expected ${want}`);

/* helpers */
ok('sci', M.sci(1766400) === '1.8 × 10⁶' && M.sci(9.99e6) === '1.0 × 10⁷' && M.sci(12345) === '12,345');

/* ch2: (1 − p)^N is e^(−Np) */
near('ch2 miss vs exact binomial', M.cov({ N: 1e5 }).miss, Math.pow(1 - 1e-5, 1e5), 1e-5);
is('ch2.fits', '10'); is('ch2.miss6', '0.005'); is('ch2.fits5', '1'); is('ch2.miss5', '37');

/* ch3 */
is('ch3.heavy', (40 * 23 * 6).toLocaleString('en-US')); is('ch3.light', String(36 * 5 + 30 * 4)); is('ch3.pairs', (5520 * 300).toLocaleString('en-US')); is('ch3.pieces', String(40 + 23 + 6 + 36 + 5 + 30 + 4));
near('ch3 six letters', M.vdj().total, 5520 * 300 * 4096, 0); is('ch3.total', '6.8 × 10⁹');
ok('ch3 crosses 3e11 cells at the 9th letter', M.vdj().q.cells === 3e11 && 5520 * 300 * 4 ** 8 < 3e11 && 5520 * 300 * 4 ** 9 > 3e11 && B['ch3.cross'] === '9');
ok('ch3 counts inside the IMGT ranges', (q => q.V >= 38 && q.V <= 46 && q.D === 23 && q.J === 6 && q.kV >= 34 && q.kV <= 38 && q.kJ === 5 && q.lV >= 29 && q.lV <= 33 && q.lJ >= 4 && q.lJ <= 5)(M.vdj().q));
is('ch3.two', '56');

/* ch4: Monte Carlo of the exam, and the optimum by scan */
{
  const r = M.rng(5), T = M.thy(); let pass = 0, esc = 0; const N = 40000;
  const poisson = l => { let k = 0, p = Math.exp(-l), s = p; const u = r(); while (u > s) { k++; p *= l / k; s += p; } return k; };
  for (let i = 0; i < N; i++) if (poisson(0.9) === 0) { pass++; if (poisson(0.1) > 0) esc++; }
  near('ch4 pass rate vs simulation', pass / N, T.pass, 0.01); near('ch4 escape vs simulation', esc / pass, T.escape, 0.01);
  let best = 0, bp = 0; for (let x = -6.5; x < -4; x += 0.001) { const f = M.thy({ p: 10 ** x }).fits; if (f > best) { best = f; bp = 10 ** x; } }
  near('ch4 best p = 1/(fS)', bp / T.best, 1, 0.005);
  near('ch4 removes 1 − 1/e at the best p ("somewhat over six in ten")', 1 - M.thy({ p: T.best }).pass, 0.632, 0.001);
}
is('ch4.pass', '41'); is('ch4.cover', '98'); is('ch4.escape', '9.5'); is('ch4.passL', '91'); is('ch4.coverL', '60'); is('ch4.leftH', '123'); is('ch4.coverH', '1.2');

/* ch5 */
{
  const C = M.clo(), H = M.clo({ dt: 0.01 }), S = M.clo({ N: 100 });
  ok('ch5 repeatable', JSON.stringify(M.clo().at(7).B) === JSON.stringify(C.at(7).B));
  near('ch5 clearing day stable under a halved step', H.cleared, C.cleared, 0.15);
  ok('ch5 largest clone is the closest receptor', C.at(7).B.indexOf(C.at(7).top) === C.order[0]);
  ok('ch5 fewer receptors: later and higher', S.cleared > C.cleared && S.peakA > C.peakA);
  // every slider position and virus: cleared, and the removal rate (recomputed here step by step without the cap) never reaches the cap of 30
  let kmax = 0;
  for (let N = 50; N <= 800; N += 50) for (let a = 0; a < 4; a++) {
    const c = M.clo({ N, ant: a }), q = c.q; ok(`ch5 cleared in range N=${N} ant=${a}`, c.cleared != null);
    const b = c.pts.map(() => 1); let A = 10, s = 0;
    for (; s < 1400 && A >= 1; s++) { let k = 0; c.pts.forEach((p, i) => { k += p.a * b[i]; }); k *= q.k; kmax = Math.max(kmax, k);
      c.pts.forEach((p, i) => { const z = p.a * A; b[i] += q.dt * (q.rho * z / (q.K + z) * b[i] - q.mu * (b[i] - 1)); }); A += q.dt * (q.g * A * (1 - A / q.Amax) - k * A); }
    near(`ch5 same clearing day without the cap N=${N} ant=${a}`, s * q.dt, c.cleared, 1e-6);
  }
  ok('ch5 cap of 30 per day never reached', kmax < 30, kmax);
}
is('ch5.grown', '38'); is('ch5.tpk', '5.8'); is('ch5.clr', '7.3'); is('ch5.clrS', '8.6'); is('ch5.pkRatio', '7');

/* ch6: the claims hold across seeds, not only for the one shown */
{
  const med = P => { const a = []; for (let s = 1; s <= 25; s++) a.push(M.mat({ ...P, seed: s }).fold); return a.sort((x, y) => x - y)[12]; };
  ok('ch6 both beats either alone', med({}) > 40 && med({ m: 0 }) < 6 && med({ keep: 1 }) < 0.05);
  near('ch6 seed shown is typical', Math.log10(M.mat().fold), Math.log10(med({})), 0.2);
  ok('ch6 weak selection with full mutation loses grip', med({ keep: 0.5, m: 1 }) < 1);
}
is('ch6.fold0', '3.7');

/* ch7 */
{
  const q = M.VIR, W = M.vir({ eps: 0 }); near('ch7 R0', W.R0, q.beta * q.p * q.T0 / (q.c * q.delta), 1e-9);
  near('ch7 final size relation', -Math.log(W.saved), W.R0 * (1 - W.saved), 0.02);
  near('ch7 step size', M.vir({ eps: 0, dt: 0.004 }).tpk, W.tpk, 0.02);
  ok('ch7 a day matters more than strength', M.vir({ eps: 0.9, ti: 1 }).saved > 0.9 && M.vir({ eps: 0.9, ti: 2 }).saved < 0.05 && M.vir({ eps: 0.5, ti: 1 }).saved < 0.01);
}
// the 90% default sits just above the threshold: it only looks level within the ten days shown
{ const v = d => M.vir({ eps: 0.9, days: d }), a = v(10), at = t => a.out.find(o => o[0] >= t - 1e-6)[2];
  ok('ch7 default R just above 1', a.Re > 1 && a.Re < 1.15); ok('ch7 virus creeps up from day 2 to 10', at(10) > at(2) && at(10) < 10 * at(2));
  ok('ch7 cells still being lost after day 10', v(60).saved < a.saved - 0.05); ok('ch7 95% dies out', M.vir({ eps: 0.95 }).Re < 1 && M.vir({ eps: 0.95 }).out.at(-1)[2] < 1); }
is('ch7.re1', '1.1'); is('ch7.saved60', '84'); is('ch7.r0', '11'); is('ch7.tpk', '2.3'); is('ch7.low', '7.1'); ok('ch7 "fewer than 0.1% left"', M.vir({ eps: 0 }).saved < 0.001); is('ch7.saved1', '96'); is('ch7.saved2', '2.7'); is('ch7.savedH', '0.5');

/* ch9, ch11 */
is('ch9.esc99', '1.0'); is('ch11.totA', '6.0'); is('ch11.totB', '9.6'); is('ch11.lymA', '30'); is('ch11.lymB', '19'); is('ch11.neuA', '60'); is('ch11.neuB', '75');
near('ch11 at least one of 20', 1 - 0.95 ** 20, 0.6415, 1e-3); is('ch11.out', '64');
{ const svg = fs.readFileSync(path.join(DIR, 'figures/dg-blood.html'), 'utf8'); const w = [...svg.matchAll(/width="([\d.]+)" height="26"/g)].map(m => +m[1] + 2);
  [3.6, 1.8, 0.6, 7.2, 1.8, 0.6].forEach((v, i) => near(`ch11 bar ${i} to scale`, w[i], v * 34, 0.11)); }

/* copy and registry */
ok('same keys', Object.keys(Z).sort().join() === Object.keys(E).sort().join());
const cjk = Object.entries(E).filter(([k, v]) => !k.startsWith('site.') && /[\u4e00-\u9fff]/.test(v)).map(([k]) => k);
ok('no Chinese in English copy', cjk.length === 0, cjk.join());
const R = json('REGISTRY.json');
ok('title', R.title.en === 'How the Immune System Works: Telling Friend from Foe' && R.title.zh === '免疫系统怎么分清敌我');
ok('description length', R.desc.en.length <= 165, R.desc.en.length);
ok('at most 6 concepts plus the frontier', R.concepts.length <= 7 && R.concepts.every(c => new RegExp(`id="${c.anchor.slice(1)}"`).test(fs.readFileSync(path.join(DIR, 'index.html'), 'utf8'))));
// Holds for a draft; the registrar flips it when "status": "live" is added.
ok('draft has no status', !('status' in json('page.json')));

console.log(`${n - fails}/${n} model checks passed`);
process.exit(fails ? 1 : 0);
