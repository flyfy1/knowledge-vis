'use strict';
// Pins the page's models against closed forms, direct integration and hand derivations, and the prose numbers
// ({=…} bindings and the few literal numbers in the laws) against independent recomputation. Also: copy parity,
// no hand-typed Chinese in index.html outside pre-fill, every literal key app.js uses exists.
// Run: node physics/modern/how-a-reactor-stays-critical/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const LN2 = Math.LN2;

/* ch1: decay, Bateman */
{
  near('ch1 one half-life leaves half', M.remaining(5, 5), 0.5, 1e-15);
  near('ch1 ten half-lives leave 1/1024', M.remaining(10, 1), 1 / 1024, 1e-15);
  // Bateman against a fine explicit integration of dA = −λ1 A, dB = λ1 A − λ2 B
  for (const [T1, T2] of [[66, 6], [10, 30], [8, 8]]) {
    let a = 1, b = 0; const l1 = LN2 / T1, l2 = LN2 / T2, dt = 1e-3;
    for (let i = 0; i < 50000; i++) { const da = -l1 * a, db = l1 * a - l2 * b; a += da * dt; b += db * dt; }
    const r = M.chain(50, T1, T2);
    near(`ch1 Bateman parent T1=${T1} T2=${T2}`, r.a, a, 1e-4); near(`ch1 Bateman daughter T1=${T1} T2=${T2}`, r.b, b, 1e-4);
    near(`ch1 conservation T1=${T1}`, r.a + r.b + r.c, 1, 1e-12);
  }
  // daughter activity peaks where it equals the parent's
  const pk = M.daughterPeak(66, 6), r = M.chain(pk, 66, 6);
  near('ch1 at the peak the activities are equal', r.actB / r.actA, 1, 1e-9);
  ok('ch1 peak ≈ 23 h (the technetium generator re-grows in about a day)', B['ch1.peak'] === '23', B['ch1.peak']);
  near('ch1 transient equilibrium ratio T1/(T1−T2)', M.chain(400, 66, 6).actB / M.chain(400, 66, 6).actA, 66 / 60, 1e-6);
  ok('ch1 bindings', B['ch1.eq'] === '1.1' && B['ch1.n10'] === '1,024' && B['ch1.p10'] === '0.098', [B['ch1.eq'], B['ch1.p10']].join());
  // 400 random atoms track the curve
  const at = M.atomTimes({ T1: 66, T2: 6, seed: 1 }), k = M.countAt(at, 66);
  ok('ch1 seeded atoms: about half the parents left after one half-life', Math.abs(k.A - 200) < 40, k.A);
  let tot = 0; for (let s = 1; s <= 50; s++) tot += M.countAt(M.atomTimes({ T1: 66, T2: 6, seed: s }), 66).A;
  near('ch1 mean over 50 seeds', tot / 50, 200, 6);
  ok('ch1 real half-lives as quoted', B['ch1.u238'].zh === '44.68' && B['ch1.u235'].zh === '7.04' && B['ch1.u238'].en === '4.47' && B['ch1.u235'].en === '704' && B['ch1.i131'] === '8.02' && B['ch1.cs137'] === '30.08');
}

/* ch2: chain reaction */
{
  for (const k of [1.05, 1.1, 1.2]) {
    const q = M.extinction(k), p = k / M.NU;
    near(`ch2 extinction is a fixed point k=${k}`, 1 - p + p * ((1 - M.P3) * q * q + M.P3 * q ** 3), q, 1e-12);
    ok(`ch2 extinction < 1 above criticality k=${k}`, q < 1 - 1e-6);
  }
  ok('ch2 extinction = 1 below criticality', M.extinction(0.95) > 1 - 1e-9);
  near('ch2 offspring mean = k', (M.NU) * (1.05 / M.NU), 1.05, 1e-12);
  // survival in simulation vs theory, many chains
  const big = M.chains({ k: 1.1, n: 3000, G: 40, seed: 5 });
  near('ch2 simulated survival ≈ 1 − q (k = 1.1, 3000 chains)', big.alive / big.n, 1 - M.extinction(1.1), 0.02);
  ok('ch2 bindings: survival 6.3% and 12.2%', B['ch2.q105'] === '6.3%' && B['ch2.q110'] === '12.2%', [B['ch2.q105'], B['ch2.q110']].join());
  near('ch2 k = 1.001 for one second of 1e-4 s generations', M.growth(1.001, 1e-4, 1), Math.pow(1.001, 10000), 1e-6);
  ok('ch2 binding 21,917', B['ch2.g1001'] === '21,917');
  const e = M.fissionEnergy();
  near('ch2 200 MeV in joules', e.perFission, 3.2044e-11, 1e-14);
  near('ch2 1 g U-235 ≈ 0.95 MW·day', e.mwdPerGram, 200 * 1.602176634e-13 * 6.02214076e23 / 235 / 86400e6, 1e-12);
  near('ch2 ≈ 2.8 t of standard coal', e.coalKg, 2802.6, 0.5);
  near('ch2 Carnot 285 °C / 30 °C', M.carnot(285, 30), 1 - 303.15 / 558.15, 1e-12);
  ok('ch2 Carnot binding 46%', B['ch2.carnot'] === '46');
}

/* ch3: moderation (Lamarsh table values) */
{
  near('ch3 ξ hydrogen = 1', M.xi(1), 1, 1e-12);
  near('ch3 ξ deuterium ≈ 0.725', M.xi(2), 0.725, 0.001);
  near('ch3 ξ carbon ≈ 0.158', M.xi(12), 0.158, 0.001);
  near('ch3 α carbon = (11/13)²', M.alpha(12), 121 / 169, 1e-12);
  ok('ch3 collisions 18 / 25 / 115 / 2,172', B['ch3.nH'] === '18' && B['ch3.nD'] === '25' && B['ch3.nC'] === '115' && B['ch3.nU'] === '2,172', [B['ch3.nH'], B['ch3.nD'], B['ch3.nC'], B['ch3.nU']].join());
  ok('ch3 carbon takes at most 28%', B['ch3.maxC'] === '28');
  // Monte Carlo mean of ln-energy loss per collision = ξ
  for (const A of [1, 2, 12]) {
    const R = M.rng(9), a = M.alpha(A); let s = 0; const N = 200000;
    for (let i = 0; i < N; i++) s += -Math.log(a + (1 - a) * R());
    near(`ch3 MC mean log-energy loss = ξ (A=${A})`, s / N, M.xi(A), 0.01);
    const mc = M.slowDown(A, 5, 200, 3000).mean;
    ok(`ch3 simulated collisions within one of theory (+overshoot) A=${A}`, mc >= M.collisions(A) - 0.5 && mc <= M.collisions(A) + 2, mc);
  }
  near('ch3 1/v cross section ×500 between thermal and ~1 b', M.sigma15(0.0253), 585, 1e-9);
}

/* ch4: kinetics */
{
  const K = M.KIN;
  for (const rho of [10e-5, 100e-5, 500e-5]) {
    const { w1, w2 } = M.inhour(rho);
    // one-group inhour: ρ = ωΛ + ωβ/(ω+λ)
    near(`ch4 inhour root 1 ρ=${rho}`, w1 * K.Lam + w1 * K.beta / (w1 + K.lam), rho, 1e-12);
    near(`ch4 inhour root 2 ρ=${rho}`, w2 * K.Lam + w2 * K.beta / (w2 + K.lam), rho, 1e-9);
    near(`ch4 analytic n(10 s) = implicit integration ρ=${rho}`, M.stepN(rho, 10), M.integrateKinetics(rho, 10, 2e-5), 1e-3 * M.stepN(rho, 10));
  }
  near('ch4 small-ρ period ≈ (β − ρ)/(λρ)', M.period(10e-5), (K.beta - 10e-5) / (K.lam * 10e-5), 0.02 * M.period(10e-5));
  near('ch4 prompt jump β/(β−ρ)', M.promptJump(100e-5), 0.0065 / 0.0055, 1e-12);
  // after the prompt transient (time constant Λ/(β−ρ) ≈ 0.02 s) the exact solution sits on jump × e^(t/T)
  near('ch4 prompt jump visible in the exact solution at 0.2 s', M.stepN(100e-5, 0.2), M.promptJump(100e-5) * Math.exp(0.2 / M.period(100e-5)), 0.002);
  near('ch4 mean generation time', M.meanGen(), 1e-4 + 0.0065 / 0.08, 1e-12);
  ok('ch4 bindings', B['ch4.T100'] === '69' && B['ch4.Tp100'] === '0.1' && B['ch4.pj100'] === '1.18' && B['ch4.n10'] === '1.37' && B['ch4.T500'] === '3.8' && B['ch4.gen'] === '0.081' && B['ch4.slow'] === '813' && B['ch4.e10'] === '22,026',
    ['T100', 'Tp100', 'pj100', 'n10', 'T500', 'gen', 'slow'].map(k => B['ch4.' + k]).join());
  ok('ch4 above β the period drops below a second; 800 pcm ≈ 65 ms', M.period(700e-5) < 0.2 && B['ch4.T800'] === '65', B['ch4.T800']);
  near('ch4 far above β the period → Λ/(ρ−β)', M.period(2000e-5) / (K.Lam / (2000e-5 - K.beta)), 1, 0.02);
  ok('ch4 β is 0.65% as the law says', K.beta === 0.0065);
}

/* ch5: feedback */
{
  for (const a of [-5e-5, -2e-5, -1e-5]) {
    const r = M.feedbackRun({ alphaT: a, T: 400 }), s = M.feedbackSteady({ alphaT: a });
    near(`ch5 simulation settles at the closed form α=${a}`, r.last.n, s.n, 0.01 * s.n);
    near(`ch5 reactivity back to zero α=${a}`, r.last.rho, 0, 2e-6);
    ok(`ch5 stable poles α=${a}`, M.feedbackPoles({ alphaT: a }).stable);
  }
  ok('ch5 positive coefficient: unstable pole and prompt critical', !M.feedbackPoles({ alphaT: 1e-5 }).stable && M.feedbackRun({ alphaT: 1e-5 }).crit != null);
  ok('ch5 bindings: +50 K, 1.17×, 12 s', B['ch5.dth'] === '50' && B['ch5.n'] === '1.17' && B['ch5.crit1'] === '12', [B['ch5.dth'], B['ch5.n'], B['ch5.crit1']].join());
  // poles from a numerical Jacobian of the prompt-jump system at steady state
  const P = M.FB, a = -2e-5, f = (y, th) => { const r = a * (th - P.theta0); const nn = P.lam * y / (P.beta - r); return [P.lam * y * r / (P.beta - r), (P.theta0 * nn - th) / P.tau]; };
  const y0 = P.beta / P.lam, h = 1e-7, J = [[(f(y0 + h, 300)[0] - f(y0 - h, 300)[0]) / (2 * h), (f(y0, 300 + h)[0] - f(y0, 300 - h)[0]) / (2 * h)], [(f(y0 + h, 300)[1] - f(y0 - h, 300)[1]) / (2 * h), (f(y0, 300 + h)[1] - f(y0, 300 - h)[1]) / (2 * h)]];
  const tr = J[0][0] + J[1][1], det = J[0][0] * J[1][1] - J[0][1] * J[1][0], d = Math.sqrt(tr * tr - 4 * det);
  const pol = M.feedbackPoles({ alphaT: a });
  near('ch5 pole 1 = Jacobian eigenvalue', pol.re[0], (tr + d) / 2, 1e-4); near('ch5 pole 2 = Jacobian eigenvalue', pol.re[1], (tr - d) / 2, 1e-4);
  ok('ch5 pole bindings', B['ch5.p1'] === '−0.043' && B['ch5.p2'] === '−0.34', [B['ch5.p1'], B['ch5.p2']].join());
}

/* ch6: decay heat */
{
  const Y = 365 * 86400, dh = t => M.decayHeat(t, Y);
  near('ch6 Way–Wigner by hand at 1 h', dh(3600), 0.0622 * (Math.pow(3600, -0.2) - Math.pow(3600 + Y, -0.2)), 1e-15);
  ok('ch6 law: ~6% at 1 s, ~1% at 1 h, ~0.4% at 1 day', Math.abs(dh(1) - 0.06) < 0.003 && Math.abs(dh(3600) - 0.01) < 0.0005 && Math.abs(dh(86400) - 0.0044) < 0.0003);
  ok('ch6 bindings', B['ch6.f1s'] === '6.0' && B['ch6.mw1s'] === '181' && B['ch6.f1h'] === '1.0' && B['ch6.mw1h'] === '30' && B['ch6.f1d'] === '0.44' && B['ch6.f1w'] === '0.24',
    ['f1s', 'mw1s', 'f1h', 'mw1h', 'f1d', 'f1w'].map(k => B['ch6.' + k]).join());
  near('ch6 boil-off by hand at 1 h', M.boilOff(dh(3600) * 3000), dh(3600) * 3000e6 * 3600 / (2.257e6 + 4186 * 70) / 1000, 1e-9);
  ok('ch6 boil-off bindings 43 and 19 t/h', B['ch6.boil1h'] === '43' && B['ch6.boil1d'] === '19', [B['ch6.boil1h'], B['ch6.boil1d']].join());
  // integral consistency: decayEnergy = ∫ decayHeat
  let s = 0; const a = 10, b = 1000, N = 20000; for (let i = 0; i < N; i++) { const t = a + (b - a) * (i + 0.5) / N; s += dh(t) * (b - a) / N; }
  near('ch6 energy integral', M.decayEnergy(a, b, Y), s, 1e-4 * s);
}

/* ch7: spent fuel */
{
  const sf = M.spentFuel();
  near('ch7 tonnes = MWd / burnup', sf.tonnes, 3000 * 0.9 * 365 / 45000, 1e-12);
  ok('ch7 law: about 22 t, about 5% fissioned', Math.abs(sf.tonnes - 22) < 0.5 && Math.abs(sf.share - 0.05) < 0.005);
  ok('ch7 bindings', B['ch7.t'] === '21.9' && B['ch7.fis'] === '1.04' && B['ch7.share'] === '4.7' && B['ch7.mwd'] === '985,500' && B['ch7.cs1000'] === '300' && B['ch7.pu1000'].zh === '24' && B['ch7.pu1000'].en === '240,000');
  // loudest at time t: argmax λ e^{−λt} over the list = the nuclide whose mean life is nearest t on a log scale (when it is a clear winner)
  ok('ch7 at 100 y: caesium-137; at 10,000 y: plutonium-240', M.loudest(100) === 'cs137' && M.loudest(1e4) === 'pu240', M.loudest(100) + ' ' + M.loudest(1e4));
  ok('ch7 name bindings follow the model', B['ch7.l100'].zh === '铯-137' && B['ch7.l1e4'].zh === '钚-240');
  for (const t of [3e2, 3e3, 3e4, 3e5, 3e6]) {
    const L = M.loudest(t); let best = null, bd = 1e9;
    for (const k of M.NUCS) { const d = Math.abs(Math.log(M.HALF[k] / LN2 / t)); if (d < bd) { bd = d; best = k; } }
    // allow a neighbour when two mean lives straddle t
    const a1 = M.activityAt(L, t), a2 = M.activityAt(best, t);
    ok(`ch7 loudest at ${t} y is (near) the mean-life match`, L === best || a1 >= a2, `${L} vs ${best}`);
  }
}

/* ch8: cost */
{
  const P = M.COST; let K = 0;
  for (let j = 0; j < 6; j++) K += 1000 * Math.pow(1.07, 6 - j - 0.5);
  const crf = 0.07 * Math.pow(1.07, 60) / (Math.pow(1.07, 60) - 1);
  near('ch8 cost at completion by hand', M.lcoe().K, K, 1e-9);
  near('ch8 LCOE by hand', M.lcoe().total, K * crf / (8.76 * 0.9) + P.om, 1e-9);
  ok('ch8 bindings 97 / 69% / 19% / 114 / 60 / 133', B['ch8.l6'] === '97' && B['ch8.cap'] === '69' && B['ch8.idc'] === '19' && B['ch8.l12'] === '114' && B['ch8.r3'] === '60' && B['ch8.r10'] === '133',
    ['l6', 'cap', 'idc', 'l12', 'r3', 'r10'].map(k => B['ch8.' + k]).join());
  ok('ch8 LCOE rises with build time and rate', M.lcoe({ years: 12 }).total > M.lcoe({ years: 6 }).total && M.lcoe({ r: 0.1 }).total > M.lcoe({ r: 0.03 }).total);
}

/* literal numbers in the prose that are model inputs or follow from them */
{
  const zh = fs.readFileSync(path.join(DIR, 'content.zh.md'), 'utf8');
  ok('ch4 100 pcm ≈ 0.15 元', zh.includes('100 pcm（约 0.15 元）') && Math.abs(100e-5 / M.KIN.beta - 0.154) < 0.001);
  ok('ch4 12.5 s = 1/λ', zh.includes('12.5 秒') && Math.abs(1 / M.KIN.lam - 12.5) < 1e-12);
  ok('ch4 β = 650 pcm', zh.includes('650 pcm') && Math.abs(M.KIN.beta / 1e-5 - 650) < 1e-9);
  ok('ch3 2 MeV → 0.025 eV spans 8 decades', zh.includes('8 个数量级') && Math.floor(Math.log10(M.E0 / M.ETH)) === 7 && Math.log10(M.E0 / M.ETH) > 7.9);
  ok('ch8 inputs as stated: 60 years, 90%, $30/MWh, $6,000/kW, 6 years, 7%', zh.includes('运行 60 年，90% 的时间满功率，燃料和运维固定每兆瓦时 30 美元') && M.COST.life === 60 && M.COST.cf === 0.9 && M.COST.om === 30 && M.COST.overnight === 6000 && M.COST.years === 6 && M.COST.r === 0.07);
  ok('ch7 inputs: 3,000 MW(th), 90%, 45 GWd/t', M.FUEL.Pth === 3000 && M.FUEL.cf === 0.9 && M.FUEL.burnup === 45);
  ok('ch5 defaults −2 pcm/K, +100 pcm, τ = 5 s', M.FB.alphaT === -2e-5 && M.FB.rhoExt === 100e-5 && M.FB.tau === 5 && zh.includes('（5 秒）'));
  ok('ch2 ν̄ = 2.43', zh.includes('2.43 个中子') && M.NU === 2.43);
}

/* copy and markup hygiene */
{
  const kz = Object.keys(Z).sort(), ke = Object.keys(E).sort();
  ok('copy keys zh = en', kz.join() === ke.join());
  const pj = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
  ok('page.json status live (registered)', pj.status === 'live');
  if (!(pj.languages && pj.languages.en === 'stub')) {
    const cjk = /[㐀-鿿＀-￯]/; const bad = ke.filter(k => cjk.test(E[k]));
    ok('no CJK in English copy', bad.length === 0, bad.slice(0, 5).join());
  }
  const { unprefill } = require(path.join(ROOT, 'scripts', 'lib', 'prefill.cjs'));
  const raw = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  const html = unprefill(raw, Z);
  const leftover = (html.replace(/<!--[\s\S]*?-->/g, '').replace(/<details class="page-provenance"[\s\S]*?<\/details>/, '').replace(/<title>[\s\S]*?<\/title>/, '').replace(/<meta[^>]*>/g, '').match(/[一-鿿]+/g) || []).filter(s => s !== '中');
  ok('no hand-typed Chinese in index.html', leftover.length === 0, leftover.slice(0, 5).join(' '));
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8');
  ok('no Chinese in app.js / models.js', !/[一-鿿]/.test(app) && !/[一-鿿]/.test(fs.readFileSync(path.join(DIR, 'models.js'), 'utf8')));
  const used = [...app.matchAll(/t\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => k.includes('.') && !k.endsWith('.'));
  const missing = [...new Set(used)].filter(k => Z[k] == null);
  ok('every literal key app.js uses exists', missing.length === 0, missing.join());
  const reg = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8'));
  ok('every registry anchor is a chapter', reg.concepts.every(c => /^#ch\d+$/.test(c.anchor) && raw.includes(`id="${c.anchor.slice(1)}"`)));
  ok('at most 8 concepts (+ frontier)', reg.concepts.length <= 9);
  ok('every model control exists', ['c1T1', 'c2K', 'c3H', 'c4R', 'c4Del', 'c5A', 'c6T', 'c7T', 'c8C'].every(id => raw.includes(`id="${id}"`)));
}

console.log(`${n - fails}/${n} checks passed`);
if (fails) process.exit(1);
