'use strict';
// Pins the models against closed forms and independent re-derivations, plus the numbers written directly into the
// prose (laws). Run: node investment/portfolio/how-much-risk-is-worth-taking/tests/models.cjs
const path = require('path'), fs = require('fs');
const DIR = path.join(__dirname, '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const md = fs.readFileSync(path.join(DIR, 'content.zh.md'), 'utf8');
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error('FAIL ' + name + (info != null ? ': ' + info : '')); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const A = M.ASSETS, S = M.covFrom(A.sig, A.rho);

/* ch1: risk floor, closed form against a brute-force wᵀΣw */
for (const [N, r] of [[1, 0.3], [10, 0.3], [50, 0.1]]) {
  const Sg = Array.from({ length: N }, (_, i) => Array.from({ length: N }, (_, j) => (i === j ? 0.04 : r * 0.04))), w = Array(N).fill(1 / N);
  near(`floor N=${N}`, M.floor1(N, 0.2, r).var, M.quad(w, Sg), 1e-12);
}
near('floor value', M.floor1(1e6, 0.2, 0.3).vol, Math.sqrt(0.3) * 0.2, 1e-6);

/* ch2: frontier closed form = constrained minimum; no-short solution feasible and never below unconstrained */
const U = M.frontierU(A.mu, S);
for (const m of [0.05, 0.06, 0.07]) {
  const w = U.w(m); near('sum w ' + m, M.sum(w), 1, 1e-12); near('mean ' + m, M.dot(w, A.mu), m, 1e-12);
  near('vol ' + m, Math.sqrt(M.quad(w, S)), U.vol(m), 1e-12);
  const ns = M.minVarNS(A.mu, S, m); ok('ns feasible ' + m, ns.w.every(x => x >= 0) && Math.abs(M.sum(ns.w) - 1) < 1e-9);
  ok('ns >= u ' + m, ns.vol >= U.vol(m) - 1e-12);
  // random feasible portfolios with the same mean never beat it
  const R = M.rng(9); for (let k = 0; k < 2000; k++) { const v = A.mu.map(() => R()), t = M.sum(v), q = v.map(x => x / t); if (Math.abs(M.dot(q, A.mu) - m) < 1e-3) { const at = M.minVarNS(A.mu, S, M.dot(q, A.mu)); ok('ns optimal ' + m, Math.sqrt(M.quad(q, S)) >= at.vol - 1e-12); } }
}

/* ch3: tangency maximises Sharpe; CML; ch5: CAPM identity inside the model */
const T = M.tangencyU(A.mu, S, A.rf);
near('tangency Sharpe = sqrt(ex Σ⁻¹ ex)', T.sr, T.srMax, 1e-12);
{ const R = M.rng(3); for (let k = 0; k < 3000; k++) { const w = A.mu.map(() => R() * 2 - 0.5), t = M.sum(w); if (Math.abs(t) < 0.1) continue; const q = w.map(x => x / t), sr = (M.dot(q, A.mu) - A.rf) / Math.sqrt(M.quad(q, S)); ok('no portfolio beats tangency', sr <= T.sr + 1e-9); } }
const be = M.betas(A.mu, S, T.w); be.forEach((b, i) => near('SML ' + i, A.mu[i] - A.rf, b * (T.m - A.rf), 1e-12));
near('beta of tangency = 1', M.dot(be, T.w), 1, 1e-12);

/* ch4: Lo SE (monthly data, annualised) and the law's numbers (−0.12, 1.12, 0.59) */
near('Lo SE', M.sharpeSE(0.5, 10), Math.sqrt((1 + 0.25 / 24) / 10), 1e-12);
ok('law −0.12', B['ch4.lo'] === '−0.12'); ok('law 1.12', B['ch4.hi'] === '1.12'); ok('law 0.58 (theory median)', B['ch4.k20'] === '0.58' && md.includes('中位数约 0.58')); ok('sim median 0.59', B['ch4.k20sim'] === '0.59');
{ const R = M.rng(5), K = 20, v = []; for (let i = 0; i < 20000; i++) { let b = -Infinity; for (let j = 0; j < K; j++) b = Math.max(b, M.gauss(R)); v.push(b); } near('median max of 20 normals', M.median(v), M.medMaxNormal(20), 0.02); }
near('E max of 2 normals = 1/√π', M.expMaxNormal(2), 1 / Math.sqrt(Math.PI), 1e-4);
// the monthly form, not the annual-observation form √((1 + S²/2)/T): at S = 2 they differ by 0.2
for (const Sx of [0.5, 2]) { const r = M.sharpeTrials(Sx, 10, 1, 20000, 21), m = M.sum(r) / r.length, sd = Math.sqrt(M.sum(r.map(x => (x - m) ** 2)) / r.length); near('sim SE ≈ Lo monthly, S=' + Sx, sd, M.sharpeSE(Sx, 10), 0.008); near('sim mean ≈ S, S=' + Sx, m, Sx, 0.02); }

/* ch6: SE of the mean (law: about ±5 points for σ = 16 %, 10 years) */
near('se 16%/√10', 0.16 / Math.sqrt(10), 0.0506, 1e-4);
{ const e = M.resample(A, 10, 200, 7, false); ok('estimated < optimal', e.srMean < e.srOpt); ok('1/N close to optimal', e.srEq > e.srMean); }

/* ch7: ±50 % = 75; drag formula; sim agrees with theory */
near('updown', M.updown(0.5, -0.5), 0.75, 1e-12);
near('g1', M.growthL(0.07, 0.18, 0.03, 1), 0.07 - 0.0162, 1e-12);
{ const p = M.pathsL(0.07, 0.18, 0.03, 1, 10, 3000, 1); near('sim median ≈ e^{gT}', Math.log(p.med) / 10, M.growthL(0.07, 0.18, 0.03, 1), 0.006); near('sim mean ≈ e^{μT}', Math.log(p.mean) / 10, 0.07, 0.004); }

/* ch8: diversification return; law numbers 5 %, 6 % */
near('div return ρ=0', M.divReturn([0.5, 0.5], [0.2, 0.2], 0).dr, 0.01, 1e-12);
near('single growth 5%', 0.07 - 0.02, 0.05, 1e-12);

/* ch9: Kelly vertex, g(2f*) = r, half Kelly gets 75 %; coin f* = 2p − 1 */
const fs_ = M.kellyF(0.07, 0.03, 0.18);
near('f* ≈ 123 %', fs_, 1.2346, 1e-4); near('g(2f*) = r', M.gK(2 * fs_, 0.07, 0.03, 0.18), 0.03, 1e-12);
near('half Kelly 75 %', (M.gK(fs_ / 2, 0.07, 0.03, 0.18) - 0.03) / (M.gK(fs_, 0.07, 0.03, 0.18) - 0.03), 0.75, 1e-12);
{ let best = 0, bg = -1; for (let f = 0; f <= 0.99; f += 0.001) { const g = M.coinG(f, 0.6); if (g > bg) { bg = g; best = f; } } near('coin f*', best, 0.2, 0.0015); }
ok('coin 2f* negative', M.coinG(0.4, 0.6) < 0);

/* ch7: P(3× below start after 10 years) = Φ(−g₃T/(3σ√T)), against a large simulation */
{ const g3 = M.growthL(0.07, 0.18, 0.03, 3), th = M.ncdf(-g3 * 10 / (3 * 0.18 * Math.sqrt(10))), p = M.pathsL(0.07, 0.18, 0.03, 3, 10, 4000, 12);
  near('P(below) theory vs sim', p.below, th, 0.03); ok('binding below3t', B['ch7.below3t'] === M.fmt(th * 100, 0) + '%'); }

/* ch8: when one asset grows faster, buy-and-hold catches up (prose: 3 % and 6 %) */
{ const d8 = M.DEFAULTS.ch8, rb = dd => M.rebalSim([d8.mu, d8.mu + dd], [d8.sig, d8.sig], d8.rho, d8.years, d8.paths, d8.seed);
  const r0 = rb(0), r3 = rb(0.03), r6 = rb(0.06);
  ok('d=0: rebalancing beats buy-and-hold (median)', r0.gRB > r0.gBH); ok('d=3%: buy-and-hold median overtakes', r3.gBH > r3.gRB);
  ok('d=6%: under half the paths', r6.winRB < 0.5); ok('d=0: majority', r0.winRB > 0.5);
  // the theory tick for the rebalanced bar: continuous rebalancing grows at μ̄ − σp²/2
  near('rebal sim ≈ theory (ρ=0)', r0.gRB, 0.07 - M.divReturn([0.5, 0.5], [0.2, 0.2], 0).volP ** 2 / 2, 0.006); }

/* ch9: full Kelly halves with probability 1/2, half Kelly with 1/8 (closed form against a simulation) */
near('kellyHit full', M.kellyHit(1, 0.5), 0.5, 1e-12); near('kellyHit half', M.kellyHit(0.5, 0.5), 0.125, 1e-12);
{ const R = M.rng(17), Sh = (0.07 - 0.03) / 0.18, dt = 1 / 52, years = 150;
  for (const c of [1, 0.5]) { const nu = c * (1 - c / 2) * Sh * Sh, sd = c * Sh; let hit = 0; const P = 3000;
    for (let p = 0; p < P; p++) { let x = 0; for (let k = 0; k < years / dt; k++) { x += nu * dt + sd * Math.sqrt(dt) * M.gauss(R); if (x <= Math.log(0.5)) { hit++; break; } } }
    near('sim P(halve), c=' + c, hit / P, M.kellyHit(c, 0.5), 0.035); } }
ok('12 % estimate overshoots 2f*', M.kellyF(0.12, 0.03, 0.18) > 2 * M.kellyF(0.07, 0.03, 0.18) && M.gK(M.kellyF(0.12, 0.03, 0.18), 0.07, 0.03, 0.18) < 0.03);

/* literal numbers written into the prose, captions and lab texts: [text that must appear, model value, as written] */
const D = M.DEFAULTS, pc = (x, d) => M.fmt(x * 100, d) + '%';
const LIT = [
  ['组合波动降到约 14%', pc(M.floor1(2, 0.2, 0).vol, 0), '14%'],
  ['甲乙 0.2、甲丙 0.3、甲丁 0.1、乙丙 0.6、乙丁 0.3、丙丁 0.4', [A.rho[0][1], A.rho[0][2], A.rho[0][3], A.rho[1][2], A.rho[1][3], A.rho[2][3]].join(','), '0.2,0.3,0.1,0.6,0.3,0.4'],
  ['波动最小的甲（波动 8%）', pc(Math.min(...A.sig), 0), '8%'],
  ['只买乙的 16%', pc(A.sig[1], 0), '16%'],
  ['比乙本身的 7% 高', pc(A.mu[1], 0), '7%'],
  ['高 6%，波动 12%，夏普比率 0.5', M.fmt(0.06 / 0.12, 1), '0.5'],
  ['丙的超额回报 6%', pc(A.mu[2] - A.rf, 0), '6%'],
  ['从 9% 改成 10%', pc(A.mu[2], 0), '9%'],
  ['正负 5 个百分点左右', M.fmt(A.sig[1] / Math.sqrt(10) * 100, 0), '5'],
  ['剩 75%', pc(M.updown(0.5, -0.5), 0), '75%'],
  ['几何平均是每期 −13.4%', M.fmt((Math.sqrt(M.updown(0.5, -0.5)) - 1) * 100, 1), '−13.4'],
  ['3 倍时是 33%', pc(1 / 3, 0), '33%'],
  ['7% − 2% = 5%', pc(0.07 - 0.2 * 0.2 / 2, 0), '5%'],
  ['波动却只有 14.1%', pc(M.divReturn([0.5, 0.5], [0.2, 0.2], 0).volP, 1), '14.1%'],
  ['7% − 1% = 6%', pc(0.07 - M.divReturn([0.5, 0.5], [0.2, 0.2], 0).volP ** 2 / 2, 0), '6%'],
  ['p − q = 20%', pc(2 * D.coin.p - 1, 0), '20%'],
  ['f* ≈ 123%', pc(M.kellyF(D.ch9.mu, D.ch9.r, D.ch9.sig), 0), '123%'],
  ['也就是 1/8', String(1 / M.kellyHit(0.5, 0.5)), '8'],
  ['其余 30 格', String(6 * 6 - 6), '30'],
  ['400 次重复实验', String(D.ch4.trials), '400'],
  ['200 次实验', String(D.ch6.trials), '200'],
  ['每次模拟 500 条', String(D.ch7.paths), '500'],
  ['融资利率固定 3%', pc(D.ch7.r, 0), '3%'],
  ['1,000 条模拟路径', M.fmt(D.ch8.paths, 0), '1,000'],
  ['每年再平衡和买入持有，30 年', String(D.ch8.years), '30'],
  ['甲的平均回报 7%，两只的波动都是 20%', pc(D.ch8.mu, 0) + pc(D.ch8.sig, 0), '7%20%'],
  ['μ = 7%、σ = 18%、r = 3%', pc(D.ch9.mu, 0) + pc(D.ch9.sig, 0) + pc(D.ch9.r, 0), '7%18%3%'],
  ['1,000 个玩家', M.fmt(D.coin.players, 0), '1,000'],
  ['60% 正面的硬币', pc(D.coin.p, 0), '60%'],
  ['（r<sub>f</sub> = 3%）', pc(A.rf, 0), '3%'],
];
for (const [txt, got, want] of LIT) { ok('prose has: ' + txt, md.includes(txt)); ok('literal ' + txt, got === want, `model ${got}, prose ${want}`); }
// the scaled diagrams carry the model's numbers
{ const h = fs.readFileSync(path.join(DIR, 'figures', 'dg-halves.html'), 'utf8'); ok('dg-halves 150/50/75', />150</.test(h) && />50</.test(h) && />75</.test(h)); }
// app.js reads the same defaults as the bindings (no second copy of a seed)
{ const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8'); ok('app uses DEFAULTS', /M\.DEFAULTS/.test(app) && !/seed:\s*\d/.test(app)); }

/* every {=binding} in the prose is defined */
for (const m of md.matchAll(/\{=([\w.]+)\}/g)) ok('binding ' + m[1], B[m[1]] != null);

console.log(`${n - fails}/${n} checks passed`);
process.exit(fails ? 1 : 0);
