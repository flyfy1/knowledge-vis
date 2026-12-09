'use strict';
// Pins the page's models against closed forms, independent derivations and numerical checks, and the prose numbers
// ({=…} bindings) against independent recomputation where a closed form exists. Also: copy parity, every literal key
// app.js uses exists, registry shape, and the literal model inputs the prose states.
// Run: node earth/climate/how-weather-is-forecast/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const zh = fs.readFileSync(path.join(DIR, 'content.zh.md'), 'utf8');
const bind = k => { const v = B[k]; return typeof v === 'object' ? v.zh : v; };
const f = M.fmt;

/* ch1: f-plane parcel */
{
  const OM = 2 * Math.PI / 86164.1; // sidereal day
  near('ch1 Ω is the sidereal rotation rate', M.OMEGA, OM, 1e-8);
  near('ch1 f = 2Ω sin φ', M.fcor(45), 2 * OM * Math.sin(Math.PI / 4), 1e-9);
  // the closed forms below use the model's own Ω (7.2921e-5), so the comparison is exact, not off by the rounding of Ω
  const f45 = 2 * M.OMEGA * Math.sin(Math.PI / 4), Gp = 1.5 * 100 / 1e5 / 1.2, vg = Gp / f45;
  const g = M.geo({ lat: 45, dp: 1.5 });
  near('ch1 geostrophic speed = Gp/f', g.vg, vg, 1e-3);
  near('ch1 inertial period = 2π/f (h)', g.period, 2 * Math.PI / f45 / 3600, 1e-3);
  near('ch1 inertial radius = Vg/f (km)', g.radius, vg / f45 / 1000, 1e-2);
  // analytic solution from rest without friction: u = Vg(1 − cos ft), v = Vg sin ft, y = Vg(1 − cos ft)/f, x = Vg(t − sin ft / f)
  const p = M.parcel({ lat: 45, dp: 1.5 }, 48, 30);
  let maxDev = 0; for (const q of p) { const tt = q.t * 3600, ft = f45 * tt; maxDev = Math.max(maxDev, Math.abs(q.u - vg * (1 - Math.cos(ft))), Math.abs(q.v - vg * Math.sin(ft)), Math.abs(q.y * 1000 - vg * (1 - Math.cos(ft)) / f45), Math.abs(q.x * 1000 - vg * (tt - Math.sin(ft) / f45)) / 1000); }
  ok('ch1 RK4 parcel matches the analytic inertial oscillation', maxDev < 1e-3, maxDev);
  near('ch1 the parcel overshoots to twice the geostrophic speed', Math.max(...p.map(q => Math.hypot(q.u, q.v))), 2 * vg, 0.02);
  // friction: steady state from a long run equals the closed form; crossing angle atan(r/f)
  for (const r of [M.DRAG.sea, M.DRAG.land]) {
    const gs = M.geo({ lat: 45, dp: 1.5, r }), run = M.parcel({ lat: 45, dp: 1.5, r }, 24 * 20, 120), last = run[run.length - 1];
    near(`ch1 drag ${r}: long-run speed equals Gp/√(f²+r²)`, Math.hypot(last.u, last.v), gs.speed, 1e-3);
    near(`ch1 drag ${r}: crossing angle atan(r/f)`, Math.atan2(last.v, last.u) * 180 / Math.PI, Math.atan(r / f45) * 180 / Math.PI, 1e-2);
  }
  ok('ch1 prose: f, Vg, period, radius', bind('ch1.f') === f(f45 * 1e4, 2) && bind('ch1.vg') === f(vg, 1) && bind('ch1.per') === f(2 * Math.PI / f45 / 3600, 1) && bind('ch1.rad') === f(vg / f45 / 1000, 0));
  ok('ch1 prose: crossing angles', bind('ch1.xSea') === f(Math.atan(4e-5 / f45) * 180 / Math.PI, 0) && bind('ch1.xLand') === f(Math.atan(9e-5 / f45) * 180 / Math.PI, 0));
  ok('ch1 prose: Rossby numbers (bathtub rounded to hundreds)', bind('ch1.roTub') === f(Math.round(0.1 / (f45 * 0.5) / 100) * 100, 0) && bind('ch1.roSea') === f(5 / (f45 * 2e4), 1) && bind('ch1.roCyc') === f(10 / (f45 * 1e6), 1));
  ok('ch1 prose: Vg at 10°', bind('ch1.vg10') === f(Gp / (2 * OM * Math.sin(10 * Math.PI / 180)), 0));
  ok('ch1 prose inputs: 45°, 1.5 hPa per 100 km', /北纬 45°/.test(zh) && /每 100 千米 1\.5 hPa/.test(zh));
}

/* ch2: thermal wind and Eady */
{
  near('ch2 Eady: fastest μ = 1.6062', M.EMAX.mu, 1.6062, 2e-4);
  near('ch2 Eady: maximum growth factor 0.3098', M.EMAX.s, 0.3098, 1e-4);
  ok('ch2 Eady: short-wave cutoff at μ = 2.3994', M.eadyGrowth(2.401) === 0 && M.eadyGrowth(2.39) > 0);
  // brute-force maximum over a fine grid agrees with the golden-section search
  let best = 0; for (let mu = 0.01; mu < 2.4; mu += 1e-4) best = Math.max(best, M.eadyGrowth(mu));
  near('ch2 Eady: grid maximum equals the search', best, M.EMAX.s, 1e-7);
  const f45 = M.fcor(45), lam = 9.81 / (f45 * 280) * 10 / 1e6, e = M.eady({ lat: 45, dT: 10 });
  near('ch2 thermal wind shear', e.lam, lam, 1e-12);
  near('ch2 e-folding time (days)', e.efold, 1 / (0.30982 * f45 * lam / 0.01) / 86400, 1e-3);
  near('ch2 growth rate does not depend on latitude', M.eady({ lat: 30, dT: 10 }).sigma, M.eady({ lat: 60, dT: 10 }).sigma, 1e-15);
  near('ch2 fastest wavelength = 2π·NH/f/1.6062 (km)', e.wavelength, 2 * Math.PI * (0.01 * 1e4 / f45) / 1.60615 / 1000, 0.5);
  near('ch2 doubling = ln2 × e-folding', e.doubling, Math.LN2 * e.efold, 1e-12);
  ok('ch2 prose: shear wind, wavelength, e-fold, doubling, cutoff, seasons', bind('ch2.dU') === f(lam * 1e4, 0) && bind('ch2.wl') === f(Math.round(e.wavelength / 10) * 10, 0)
    && bind('ch2.ef') === f(e.efold, 1) && bind('ch2.dbl') === f(e.doubling, 1) && bind('ch2.cut') === f(Math.round(2 * Math.PI * (0.01 * 1e4 / f45) / 2.3994 / 1e4) * 10, 0)
    && bind('ch2.efS') === f(e.efold * 2, 1) && bind('ch2.efW') === f(e.efold * 10 / 15, 1));
  ok('ch2 prose inputs: 10 K over 1,000 km', /南北每 1,000 千米差 10 K/.test(zh));
}

/* ch3: advection */
{
  // one step on a pure Fourier mode multiplies it by the von Neumann factor
  const nn = 60;
  for (const C of [0.3, 0.5, 0.9, 1.2]) for (const k of [1, 5, 15, 30]) {
    const th = 2 * Math.PI * k / nn, re = [], im = [];
    for (let i = 0; i < nn; i++) { re.push(Math.cos(th * i)); im.push(Math.sin(th * i)); }
    const r1 = M.advStep(re, C, 'upwind'), i1 = M.advStep(im, C, 'upwind');
    near(`ch3 upwind amplification C=${C} k=${k}`, Math.hypot(r1[7], i1[7]), M.upwindAmp(C, th), 1e-12);
  }
  ok('ch3 upwind stable for C ≤ 1 (all modes |g| ≤ 1)', [0.1, 0.5, 0.99, 1].every(C => [...Array(31).keys()].every(k => M.upwindAmp(C, 2 * Math.PI * k / 60) <= 1 + 1e-12)));
  ok('ch3 upwind unstable for C > 1 (the shortest wave grows)', M.upwindAmp(1.1, Math.PI) > 1);
  near('ch3 C = 1 is exact after one lap', M.advRun(1, 'upwind', 1).rms, 0, 1e-12);
  ok('ch3 semi-Lagrangian stays bounded for C up to 3', [1.5, 2.5, 3].every(C => M.advRun(C, 'semilag', 5).peak <= 1 + 1e-12));
  ok('ch3 semi-Lagrangian with integer C is exact', M.advRun(2, 'semilag', 1).rms < 1e-12);
  const area = 4 * Math.PI * 6371 * 6371;
  ok('ch3 prose: columns and points', bind('ch3.cols') === f(area / 81 / 1e4, 0) + ' 万' && bind('ch3.pts') === f(area / 81 * 137 / 1e8, 1) + ' 亿');
  ok('ch3 prose: time steps', bind('ch3.dt100') === '90' && bind('ch3.dt300') === '30' && bind('ch3.n10') === '28,800');
  ok('ch3 prose: diffusion, blow-up, semi-Lagrangian', bind('ch3.keep') === f(M.advRun(0.5, 'upwind', 1).peak * 100, 0) && /^1\.6 × 10⁸$/.test(bind('ch3.blow')) && bind('ch3.sl') === f(M.advRun(2.5, 'semilag', 1).peak, 2));
  ok('ch3 prose inputs: 9 km, 137 levels, C = 0.5, 1.1, 2.5', /9 千米/.test(zh) && /137 层/.test(zh) && /C = 0\.5/.test(zh) && /C = 1\.1/.test(zh) && /C = 2\.5/.test(zh));
}

/* Lorenz-96 */
{
  const x = new Array(40).fill(8);
  ok('L96 x = F is a fixed point', M.l96Tend(x, 8, new Array(40)).every(v => Math.abs(v) < 1e-12));
  const cl = M.climate();
  ok('L96 climatology: mean ≈ 2.3, sd ≈ 3.6 (literature for F = 8)', Math.abs(cl.mean - 2.35) < 0.15 && Math.abs(cl.sd - 3.63) < 0.15, `${cl.mean} ${cl.sd}`);
  const lam = M.lyapunov(100) * 5; // per model time unit
  ok('L96 leading Lyapunov exponent ≈ 1.68 per time unit (Lorenz 1996; literature 1.6–1.75)', lam > 1.55 && lam < 1.8, lam);
  // RK4 is fourth order: halving dt shrinks the one-unit error ~16×
  const a0 = M.attractor(), run = dt => { let y = a0.slice(); for (let i = 0; i < Math.round(0.5 / dt); i++) y = M.l96Step(y, 8, dt); return y; };
  const ref = run(0.0015625), e1 = M.rmse(run(0.025), ref), e2 = M.rmse(run(0.0125), ref);
  ok('L96 RK4 converges at fourth order', e1 / e2 > 12 && e1 / e2 < 20, e1 / e2);
}

/* ch4: assimilation */
{
  // a single observation: the 3D-Var gain at the observed point is σb²/(σb² + σo²), and decays with the correlation
  const K = M.varGain(40, [10], 0.7, 2, 1);
  near('ch4 one obs: gain at the point = σb²/(σb²+σo²)', K[10][0], 0.49 / 1.49, 1e-12);
  near('ch4 one obs: gain one cell away × exp(−1/(2L²))', K[11][0], 0.49 / 1.49 * Math.exp(-1 / 8), 1e-12);
  // EnKF on a large Gaussian ensemble reproduces the scalar Kalman update
  const R = M.rng(99), Mm = 4000, E = []; for (let m = 0; m < Mm; m++) E.push([0.7 * R.n(), 0]);
  const pm = M.ensMean(E)[0], pv = E.reduce((s, e) => s + (e[0] - pm) ** 2, 0) / (Mm - 1);
  M.enkfUpdate(E, [1.5], [0], 1, 100, 2);
  const am = M.ensMean(E)[0], av = E.reduce((s, e) => s + (e[0] - am) ** 2, 0) / (Mm - 1), Kk = pv / (pv + 1);
  near('ch4 EnSRF mean = Kalman mean', am, pm + Kk * (1.5 - pm), 1e-9);
  near('ch4 EnSRF variance = (1 − K)·σb²', av, (1 - Kk) * pv, 1e-9);
  ok('ch4 Gaspari–Cohn: 1 at 0, 0 beyond 2c, continuous at c', M.gaspariCohn(0, 5) === 1 && M.gaspariCohn(10, 5) === 0 && Math.abs(M.gaspariCohn(5 - 1e-9, 5) - M.gaspariCohn(5 + 1e-9, 5)) < 1e-6);
  const run = (m, e) => M.assimilate({ method: m, every: e }).mean;
  const h = { none: run('none', 2), var: run('var', 2), enkf: run('enkf', 2) };
  ok('ch4 half observed: none > 3D-Var > EnKF, EnKF better than the observations', h.none > h.var && h.var > h.enkf && h.enkf < 1, JSON.stringify(h));
  ok('ch4 free run sits at the saturation error √2·sd', Math.abs(h.none - Math.SQRT2 * M.climate().sd) < 0.4);
  ok('ch4 the conclusions hold for five other seeds', [1, 2, 3, 4, 5].every(seed => { const v = M.assimilate({ method: 'var', every: 2, seed }).mean, en = M.assimilate({ method: 'enkf', every: 2, seed }).mean; return en < 0.5 && v > 0.8 && v < 1.3; }));
  ok('ch4 prose numbers are the model runs', bind('ch4.none') === f(h.none, 1) && bind('ch4.var') === f(h.var, 2) && bind('ch4.enkf') === f(h.enkf, 2)
    && bind('ch4.varAll') === f(run('var', 1), 2) && bind('ch4.enkfAll') === f(run('enkf', 1), 2) && bind('ch4.varQ') === f(run('var', 4), 1) && bind('ch4.enkfQ') === f(run('enkf', 4), 1));
  ok('ch4 prose: "three times better than the observations" holds', 1 / h.enkf > 2.5 && 1 / h.enkf < 3.5);
  ok('ch4 prose: state and covariance sizes', bind('ch4.dim') === '8.6 × 10⁸' && bind('ch4.n2') === '7.4 × 10¹⁷');
}

/* ch5: predictability */
{
  const lam = M.lyapunov(100), dbl = Math.LN2 / lam;
  const t01 = M.twin(0.01), t1 = M.twin(0.1), t5 = M.twin(0.5);
  near('ch5 twin doubling time agrees with the Lyapunov exponent', t01.doubling, dbl, 0.15 * dbl);
  ok('ch5 horizon shrinks as the initial error grows', t01.horizon > t1.horizon && t1.horizon > t5.horizon);
  near('ch5 tenfold smaller error gains ≈ ln10/λ days', t01.horizon - t1.horizon, Math.log(10) / lam, 0.25 * Math.log(10) / lam);
  ok('ch5 saturation = √2 × climatological sd', Math.abs(t01.sat - Math.SQRT2 * M.climate().sd) < 1e-12);
  ok('ch5 prose: doubling, horizons, gain', bind('ch5.dbl') === f(dbl, 1) && bind('ch5.h05') === f(t5.horizon, 0) && bind('ch5.h01') === f(t1.horizon, 0) && bind('ch5.h001') === f(t01.horizon, 0) && bind('ch5.gain') === f(t01.horizon - t1.horizon, 0));
  const fld = M.twinField(0.01, 'one', 20);
  ok('ch5 one-point error starts at one point and spreads', fld.rows[0].filter(v => v > 0).length === 1 && fld.reach[fld.reach.length - 1] > 20);
  ok('ch5 prose: half the circle reached on the bound day', bind('ch5.half') === f(fld.days[fld.reach.findIndex(r => r >= 20)], 0));
  ok('ch5 prose: "about two days" and Zhang et al. "up to 5 days" sit around the toy number', Number(bind('ch5.dbl')) > 1.7 && Number(bind('ch5.dbl')) < 2.5 && Number(bind('ch5.gain')) > 5);
}

/* ch6: ensembles */
{
  const e1 = M.ensemble(), lo = M.ensemble({ spread: 0.5 }), hi = M.ensemble({ spread: 2 }), i4 = M.ENS.leadDays.indexOf(4);
  const relErr = s => { let w = 0, d = 0; for (const b of s.rel) if (b.n) { w += b.n; d += b.n * Math.abs(b.p - b.f); } return d / w; };
  ok('ch6 calibrated ensemble is reliable at day 4 (mean |p − f| < 0.03)', relErr(e1.scores[i4]) < 0.03, relErr(e1.scores[i4]));
  ok('ch6 the 70% bin verifies near 70% when calibrated, lower when over-confident, higher when under-confident', Math.abs(e1.scores[i4].f70 - 0.7) < 0.08 && lo.scores[i4].f70 < e1.scores[i4].f70 && hi.scores[i4].f70 > e1.scores[i4].f70);
  ok('ch6 skill falls with lead time', e1.scores.every((s, i) => i === 0 || s.bss <= e1.scores[i - 1].bss + 0.03) && e1.scores[0].bss > 0.7);
  // Brier score by hand on a tiny example
  const sc = M.scoreProb([0.7, 0.2, 1], [1, 0, 1], 0.5);
  near('ch6 Brier score by hand', sc.bs, (0.09 + 0.04 + 0) / 3, 1e-12);
  near('ch6 Brier skill by hand', sc.bss, 1 - ((0.09 + 0.04) / 3) / (0.25), 1e-12);
  near('ch6 base rate equals the observed frequency in the cases', e1.base, e1.scores[i4].obsFreq, 0.04);
  ok('ch6 prose numbers', bind('ch6.base') === f(e1.base * 100, 0) && bind('ch6.n70') === f(e1.scores[i4].n70, 0) && bind('ch6.f70') === f(e1.scores[i4].f70 * 100, 0)
    && bind('ch6.f70lo') === f(lo.scores[i4].f70 * 100, 0) && bind('ch6.f70hi') === f(hi.scores[i4].f70 * 100, 0) && bind('ch6.bss4') === f(e1.scores[i4].bss, 2) && bind('ch6.bss8') === f(e1.scores[M.ENS.leadDays.indexOf(8)].bss, 2));
  ok('ch6 prose inputs: 50 members, 200 forecasts, 40 points, threshold 6', M.ENS.M === 50 && M.ENS.cases === 200 && M.L96.n === 40 && M.ENS.thr === 6 && /超过 6/.test(zh));
}

/* ch7: potential intensity */
{
  const es = 6.112 * Math.exp(17.67 * 28 / (28 + 243.5)), q = 0.622 * es / (1015 - 0.378 * es);
  near('ch7 saturation specific humidity at 28 °C', M.qsat(28, 1015), q, 1e-12);
  near('ch7 q* at 28 °C ≈ 23.5 g/kg', q * 1000, 23.5, 0.1);
  const Ts = 301.15, dk = 2.5e6 * q * 0.2, V = Math.sqrt(0.9 * (Ts - 200) / 200 * dk), V86 = Math.sqrt(0.9 * (Ts - 200) / Ts * dk);
  const p = M.potInt({ sst: 28 });
  near('ch7 V by hand', p.V, V, 1e-9); near('ch7 V (1986 form) by hand', p.V86, V86, 1e-9);
  near('ch7 V86/V = √(To/Ts)', p.V86 / p.V, Math.sqrt(200 / Ts), 1e-12);
  ok('ch7 V grows with SST and with a colder outflow, falls with humidity', M.potInt({ sst: 29 }).V > p.V && M.potInt({ sst: 28, To: 190 }).V > p.V && M.potInt({ sst: 28, RH: 0.9 }).V < p.V);
  ok('ch7 Saffir–Simpson thresholds', M.ssCat(32.9) === 0 && M.ssCat(33) === 1 && M.ssCat(50) === 3 && M.ssCat(69.9) === 4 && M.ssCat(70) === 5);
  ok('ch7 prose numbers', bind('ch7.eff') === f((Ts - 200) / Ts * 100, 0) && bind('ch7.dk') === f(dk / 1000, 1) && bind('ch7.V') === f(V, 0) && bind('ch7.kmh') === f(Math.round(V * 3.6 / 5) * 5, 0)
    && bind('ch7.V86') === f(V86, 0) && bind('ch7.V26') === f(M.potInt({ sst: 26 }).V, 0) && bind('ch7.dV') === f((M.potInt({ sst: 29 }).V - M.potInt({ sst: 27 }).V) / 2, 1));
  ok('ch7 prose: 28 °C is category 5 in the model', p.cat === 5 && /5 级/.test(zh));
}

/* copy, keys and registry */
{
  const zk = Object.keys(Z).filter(k => !k.startsWith('site.')), ek = Object.keys(E).filter(k => !k.startsWith('site.'));
  ok('copy: zh and en have the same keys', zk.length === ek.length && zk.every(k => k in E));
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8');
  const lit = [...app.matchAll(/\bt\('([a-z0-9]+(?:\.[A-Za-z0-9]+)+)'/g)].map(m => m[1]);
  const missing = lit.filter(k => !(k in Z));
  ok('app.js: every literal key exists', missing.length === 0, missing.join(', '));
  const page = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
  ok('page.json: registered (status live)', page.status === 'live');
  for (const [pre, vals] of Object.entries(page.dynamicKeys || {})) for (const v of vals) ok(`dynamic key ${pre}.${v} exists`, (pre + '.' + v) in Z);
  const reg = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8'));
  ok('registry: 8 concepts, one per chapter, anchors exist', reg.concepts.length === 8 && reg.concepts.every((c, i) => c.anchor === '#ch' + (i + 1) && new RegExp(`\\{#ch${i + 1}\\}`).test(zh)));
  const al = reg.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(a => a.toLowerCase()));
  for (const L of ['zh', 'en']) { const a = reg.concepts.flatMap(c => c.aliases[L].map(s => s.toLowerCase())); ok(`registry: ${L} aliases unique`, new Set(a).size === a.length); }
  ok('registry: does not take 蝴蝶效应, 混沌 or 季风 alone', !al.includes('蝴蝶效应') && !al.includes('混沌') && !al.includes('季风'));
  const ids = new Set(reg.concepts.map(c => c.id));
  ok('registry: the frontier concept has an application edge from this essay', reg.proposedEdges.some(e => /^(.+)>weather-forecast-frontier:application$/.test(e) && ids.has(e.split('>')[0])));
  ok('every binding is used in the Chinese text', Object.keys(B).every(k => zh.includes(`{=${k}}`)));
}

console.log(`${n - fails}/${n} model checks passed`);
if (fails) process.exit(1);
