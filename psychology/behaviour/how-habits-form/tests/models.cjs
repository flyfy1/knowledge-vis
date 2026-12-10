'use strict';
// Pins the page's models against closed forms, brute force and Monte Carlo, and the prose numbers ({=…} bindings) against
// independent recomputation. Also: copy parity, dynamic keys exist, registry anchors exist, reserved aliases not taken.
// Run: node psychology/behaviour/how-habits-form/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
const PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
const REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8'));
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const eq = (name, key, want) => ok(name, B[key] === want, `${key} = ${B[key]}, expected ${want}`);
const r0 = x => String(Math.round(x));

/* helpers */
near('Phi(1.96)', M.Phi(1.96), 0.9750021, 2e-7);
near('PhiInv(0.9)', M.PhiInv(0.9), 1.2815516, 1e-6);

/* ch1: devaluation, recomputed from the formulas in the header comment */
{
  const P = M.CH1, sig = x => 1 / (1 + Math.exp(-x));
  const indep = N => {
    const w = P.sMB / (P.sMB + P.s0 / (1 + P.kappa * N)), q = 1 - Math.pow(1 - P.alpha, N);
    const rc = sig((w * q + (1 - w) - P.theta) / P.tau), rd = sig((w * q - P.theta) / P.tau);
    return { w, ratio: rd / rc };
  };
  for (const N of [10, 30, 100, 500, 3000]) near(`ch1 ratio N=${N}`, M.devalue(N).ratio, indep(N).ratio, 1e-12);
  // the cached value converges to v = 1 by direct iteration of Q += α(1 − Q)
  { let q = 0; for (let i = 0; i < 30; i++) q += P.alpha * (1 - q); near('ch1 cached value by iteration', M.cached(30), q, 1e-12); }
  // monotone: more training, less sensitivity to devaluation
  ok('ch1 ratio rises with training', [10, 30, 100, 300, 1000].every((N, i, a) => i === 0 || M.devalue(N).ratio > M.devalue(a[i - 1]).ratio));
  // half point by scanning integers
  { let N = 1; while (indep(N).ratio < 0.5) N++; ok('ch1 half point by scan', Math.abs(M.halfPoint() - N) < 1, `${M.halfPoint()} vs ${N}`); }
  eq('ch1 wS', 'ch1.wS', indep(30).w.toFixed(2)); eq('ch1 rS', 'ch1.rS', r0(indep(30).ratio * 100));
  eq('ch1 wL', 'ch1.wL', indep(500).w.toFixed(2)); eq('ch1 rL', 'ch1.rL', r0(indep(500).ratio * 100));
  ok('ch1 short training: devalued group presses under a tenth of control', indep(30).ratio < 0.1);
  ok('ch1 long training: devalued group presses over four-fifths of control', indep(500).ratio > 0.8);
}

/* ch2: TD, against a separate implementation with an explicit state loop */
{
  const run = (n, alpha, omit) => {
    const K = M.CH2.K, V = Array(K + 1).fill(0); let cue = 0, rew = 0;
    for (let tr = 1; tr <= n; tr++) {
      cue = V[0];
      for (let k = 0; k <= K; k++) { const next = k < K ? V[k + 1] : 0, r = k === K && !(omit && tr === n) ? 1 : 0, d = r + next - V[k]; V[k] += alpha * d; if (k === K) rew = d; }
    }
    return { cue, rew };
  };
  for (const nn of [1, 5, 12, 40]) { const a = M.td(nn), b = run(nn, 0.3, false); near(`ch2 cue δ trial ${nn}`, a.cue, b.cue, 1e-12); near(`ch2 reward δ trial ${nn}`, a.reward, b.rew, 1e-12); }
  ok('ch2 trial 1: all error at the reward', M.td(1).reward === 1 && M.td(1).cue === 0);
  ok('ch2 trial 60: error moved to the cue', M.td(60).cue > 0.99 && M.td(60).reward < 0.01);
  { let k = 1; while (!(run(k, 0.3).cue > run(k, 0.3).rew)) k++; eq('ch2 cross', 'ch2.cross', String(k)); }
  { const o = run(60, 0.3, true).rew; eq('ch2 omit', 'ch2.omit', (o < 0 ? '−' : '') + Math.abs(o).toFixed(2)); }
}

/* ch3: habit curve, Lally 2010 */
{
  const sigma = Math.log(254 / 18) / (2 * 1.959964);
  near('ch3 sigma from the range', M.CH3.sigma, sigma, 1e-12);
  ok('ch3 range nearly log-symmetric about 66 (so the median fits it)', Math.abs(Math.log(66 / 18) - Math.log(254 / 66)) < 0.06);
  eq('ch3 sigma', 'ch3.sigma', sigma.toFixed(2));
  // Monte Carlo of the share done by day 21
  { const r = M.rng(5), N = 200000; let k = 0; for (let i = 0; i < N; i++) if (66 * Math.exp(sigma * M.gauss(r)) <= 21) k++; near('ch3 share by 21 by Monte Carlo', M.shareBy(21), k / N, 0.003); }
  eq('ch3 by21', 'ch3.by21', r0(M.Phi(Math.log(21 / 66) / sigma) * 100));
  eq('ch3 s21', 'ch3.s21', r0((1 - Math.pow(20, -21 / 66)) * 100)); // 1 − e^(−ln20·t/66) = 1 − 20^(−t/66)
  near('ch3 median person reaches 95% at day 66', M.medianStrength(66), 0.95, 1e-12);
  { const d = M.dayFor(0.9); near('ch3 d90 inverts shareBy', M.shareBy(d), 0.9, 1e-6); eq('ch3 d90', 'ch3.d90', r0(66 * Math.exp(sigma * 1.2815516))); }
  eq('ch3 by100', 'ch3.by100', r0(M.Phi(Math.log(100 / 66) / sigma) * 100));
  ok('ch3 a missed day only delays: strength(t − 1) is the curve shifted', Math.abs(M.strength(39, 66) - (1 - Math.exp(-M.rate(66) * 39))) < 1e-12);
}

/* ch4: schedules */
{
  // VR: smallest k with (1 − 1/n)^k < α, by the closed form
  for (const nn of [2, 5, 10, 30]) { const want = Math.floor(Math.log(0.05) / Math.log(1 - 1 / nn)) + 1; ok(`ch4 VR quit point n=${nn}`, M.quitAt('vr', { n: nn }) === want, `${M.quitAt('vr', { n: nn })} vs ${want}`); }
  // FR: smallest k with k > (n − 1)(1 + z_{0.95}·W)
  for (const nn of [2, 5, 10, 30]) { const want = Math.floor((nn - 1) * (1 + 1.6448536 * 0.25)) + 1; ok(`ch4 FR quit point n=${nn}`, M.quitAt('fr', { n: nn }) === want, `${M.quitAt('fr', { n: nn })} vs ${want}`); }
  ok('ch4 continuous reward: both quit after one miss', M.quitAt('fr', { n: 1 }) === 1 && M.quitAt('vr', { n: 1 }) === 1);
  // Monte Carlo: in VR-10 training, a run of ≥ 29 misses is rarer than 5%, a run of ≥ 28 is not
  { const r = M.rng(3); let k28 = 0, k29 = 0, runs = 0, cur = 0; for (let i = 0; i < 3e6; i++) { if (r() < 0.1) { runs++; if (cur >= 28) k28++; if (cur >= 29) k29++; cur = 0; } else cur++; } ok('ch4 VR-10 by simulation', k29 / runs < 0.05 && k28 / runs > 0.05, `${k28 / runs} ${k29 / runs}`); }
  eq('ch4 fr', 'ch4.fr', '13'); eq('ch4 vr', 'ch4.vr', '29'); eq('ch4 ratio', 'ch4.ratio', (29 / 13).toFixed(1)); eq('ch4 fr2', 'ch4.fr2', '2'); eq('ch4 vr2', 'ch4.vr2', '5');
  ok('ch4 lower threshold widens the gap', M.schedules({ alpha: 0.01 }).vr - M.schedules({ alpha: 0.01 }).fr > M.schedules({}).vr - M.schedules({}).fr);
}

/* ch5: context */
{
  const act = (h, m, g) => 1 - (1 - h * m) * (1 - g);
  eq('ch5 old', 'ch5.old', r0(act(0.8, 1, 0.1) * 100)); eq('ch5 sOld', 'ch5.sOld', r0((1 - 0.8) * 100));
  eq('ch5 new', 'ch5.new', r0(act(0.8, 0.2, 0.1) * 100)); eq('ch5 sNew', 'ch5.sNew', r0((1 - 0.8 * 0.2) * 100));
  // ∂P/∂g = 1 − h·m by finite difference
  near('ch5 intention share is the derivative', (act(0.8, 0.5, 0.3 + 1e-6) - act(0.8, 0.5, 0.3)) / 1e-6, 1 - 0.8 * 0.5, 1e-6);
  // independent day loop
  const traj = (g, days) => { const c = Math.log(20) / 66; let m = 0.2; for (let d = 0; d < days; d++) m += c * act(0.8, m, g) * (1 - m); return m; };
  eq('ch5 d30', 'ch5.d30', r0(act(0.8, traj(0.1, 30), 0.1) * 100)); eq('ch5 d90', 'ch5.d90', r0(act(0.8, traj(0.1, 90), 0.1) * 100));
  { let d = 0; while (traj(0.1, d) < 0.5) d++; eq('ch5 half1', 'ch5.half1', String(d)); }
  { let d = 0; while (traj(0.9, d) < 0.5) d++; eq('ch5 half9', 'ch5.half9', String(d)); }
  // acting every day (g = 1) reproduces the ch3 curve from m0
  { const c = Math.log(20) / 66, T = M.trajectory({ g: 1, horizon: 66 }); near('ch5 g = 1: daily steps of the ch3 rate', T.m[66], 0.2 + 0.8 * (1 - Math.pow(1 - c, 66)), 1e-9); near('ch5 g = 1 stays close to the continuous ch3 curve', T.m[66], 0.2 + 0.8 * (1 - Math.exp(-c * 66)), 0.005); }
}

/* ch6: friction */
{
  const L = x => 1 / (1 + Math.exp(-x));
  eq('ch6 before', 'ch6.before', r0(L(1) * 100)); eq('ch6 after', 'ch6.after', r0(L(0.5) * 100)); eq('ch6 drop', 'ch6.drop', r0((L(1) - L(0.5)) * 100));
  eq('ch6 before3', 'ch6.before3', r0(L(3) * 100)); eq('ch6 after3', 'ch6.after3', r0(L(2.5) * 100)); eq('ch6 drop3', 'ch6.drop3', r0((L(3) - L(2.5)) * 100));
  eq('ch6 back', 'ch6.back', r0(L(1) * 100));
  near('ch6 adding friction to A equals removing it from B', M.pick({ fA: 0.7 }), M.pick({ fA: 0, fB: -0.7 }), 1e-12);
  near('ch6 slope is P(1 − P)', M.friction({ fA: 0.5 }).slope, (M.pick({ fA: 0.5 + 1e-6 }) - M.pick({ fA: 0.5 })) / -1e-6, 1e-6);
}

/* copy and registry */
{
  const zk = Object.keys(Z).filter(k => !k.startsWith('site.')), ek = Object.keys(E).filter(k => !k.startsWith('site.'));
  ok('copy parity: same keys', zk.length === ek.length && zk.every(k => k in E), zk.filter(k => !(k in E)).slice(0, 5).join(','));
  for (const [pre, vals] of Object.entries(PJ.dynamicKeys || {})) for (const v of vals) ok(`dynamic key ${pre}.${v}`, Z[`${pre}.${v}`] != null && E[`${pre}.${v}`] != null);
  for (const k of ['u.pct', 'u.pp', 'u.d', 'u.n', 'u.x', 'na', 'ch3.say', 'ch5.say', 'ch6.say']) ok(`literal key ${k}`, Z[k] != null);
  const html = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  for (const c of REG.concepts) ok(`anchor ${c.anchor} exists`, html.includes(`id="${c.anchor.slice(1)}"`));
  ok('at most 6 concepts plus the frontier', REG.concepts.length <= 7);
  if (!PJ.languages) ok('no CJK in English copy', !Object.entries(E).some(([k, v]) => !k.startsWith('site.') && /[一-鿿]/.test(v)), Object.entries(E).filter(([k, v]) => /[一-鿿]/.test(v)).map(([k]) => k).slice(0, 5).join(','));
  // aliases owned elsewhere (bandit-arms, why-we-choose-badly, the childhood drafts)
  const squash = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-·'’]/g, '');
  const reserved = ['强化学习', 'reinforcement learning', '自我损耗', 'ego depletion', '强化', '消退', 'reinforcement', 'extinction burst', '部分强化', 'partial reinforcement', '意志力', '自控力', 'self-control', '奖励', '内在动机', '拖延', '默认选项', '助推', '激励', '老虎机'];
  const mine = REG.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en]).map(squash);
  for (const r of reserved) ok(`reserved alias not taken: ${r}`, !mine.includes(squash(r)));
  // and none collides with a live concept
  const SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8'));
  const live = new Map();
  for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== REG.slug) for (const a of [...((c.aliases || {}).zh || []), ...((c.aliases || {}).en || [])]) live.set(squash(a), id);
  for (const a of mine) ok(`alias free: ${a}`, !live.has(a), live.get(a));
  ok('concept ids not live elsewhere', REG.concepts.every(c => !(c.id in SR.concepts) || SR.concepts[c.id].page === REG.slug));
}

console.log(`${n - fails}/${n} model checks passed`);
process.exit(fails ? 1 : 0);
