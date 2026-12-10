'use strict';
// Pins every number the prose states and checks the model logic. Formula values are re-derived here with independent
// code (Marsaglia's normal CDF, a separate Black–Scholes, the closed-form variance ratio, ζ(3) by its series, a
// separate VIX strip, the term-structure forecast written out); simulated values are checked against their theoretical
// targets (1/√(2(n−1)), the Parkinson efficiency, the GARCH kurtosis and autocorrelation, a fair straddle averaging
// zero, the drag formula path by path). Every binding must appear in the built prose (copy.zh.js). Also: slider
// defaults against M.DEFAULTS, reachable live-sentence branches, no Chinese in models.js / app.js, the disclaimer and
// the required links.
// Run: node investment/derivatives/what-volatility-is/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const dir = path.join(__dirname, '..');
const M = require(path.join(dir, 'models.js'));
const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(dir, 'copy.zh.js'), 'utf8'), ctx);
const Z = ctx.window.ESSAY_COPY.zh;
const ctxE = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(dir, 'copy.en.js'), 'utf8'), ctxE);
const E = ctxE.window.ESSAY_COPY.en;
const { unprefill } = require(path.join(dir, '../../../scripts/lib/prefill.cjs'));
const html = unprefill(fs.readFileSync(path.join(dir, 'index.html'), 'utf8'), Z);
const B = require(path.join(dir, 'bindings.cjs'))(M);

let n = 0, fails = 0;
function check(name, got, want) { n++; if (got !== want) { fails++; console.error(`FAIL ${name}: got ${got}, expected ${want}`); } }
function ok(name, cond) { n++; if (!cond) { fails++; console.error('FAIL ' + name); } }
function close(name, a, b, tol) { n++; if (!(Math.abs(a - b) <= tol)) { fails++; console.error(`FAIL ${name}: ${a} vs ${b} (tol ${tol})`); } }
const f = (x, d) => M.fmt(x, d), P = (x, d) => f(x * 100, d == null ? 1 : d) + '%';
const used = new Set();
const inProse = want => Object.values(Z).some(s => s.includes(want)) && Object.values(E).some(s => s.includes(want));
const bound = (name, want) => { used.add(name); check(name, B[name], want); n++; if (!inProse(want)) { fails++; console.error(`FAIL binding ${name}=${want} not found in both proses`); } };
const slider = id => { const m = html.match(new RegExp(`id="${id}" min="([^"]+)" max="([^"]+)" step="([^"]+)" value="([^"]+)"`)); if (!m) throw new Error('no slider ' + id); return { min: +m[1], max: +m[2], step: +m[3], value: +m[4] }; };

/* ── independent tools ── */
function N(x) { // Marsaglia (2004) Taylor series
  if (x < -9) return 0; if (x > 9) return 1;
  let s = x, t = x; const q = x * x;
  for (let i = 3; i < 400; i += 2) { t *= q / i; s += t; if (Math.abs(t) < 1e-18 * Math.abs(s)) break; }
  return 0.5 + s * Math.exp(-0.5 * q - 0.91893853320467274178);
}
function bsx(S, K, T, s, right) { // zero rate
  const d1 = (Math.log(S / K) + s * s * T / 2) / (s * Math.sqrt(T)), d2 = d1 - s * Math.sqrt(T);
  return right === 'C' ? S * N(d1) - K * N(d2) : K * N(-d2) - S * N(-d1);
}
const D = M.DEFAULTS, s252 = Math.sqrt(252);
for (const x of [-4, -1.3, 0, 0.7, 3.2]) close('ncdf vs Marsaglia ' + x, M.ncdf(x), N(x), 1e-12);
for (const [S, K, T, s] of [[100, 90, 0.1, 0.3], [100, 100, 1 / 12, 0.18], [100, 130, 0.08, 0.5]]) for (const r of ['C', 'P'])
  close(`bs ${S}/${K}/${r}`, M.bs({ S, K, T, r: 0, sigma: s, right: r }), bsx(S, K, T, s, r), 1e-9);

/* ── ch1: estimators ── */
bound('ch1.d1', f(20 / s252, 2));
const ccT = n => 1 / Math.sqrt(2 * (n - 1));
bound('ch1.cct', P(ccT(21))); bound('ch1.lo', P(0.2 * (1 - ccT(21)))); bound('ch1.hi', P(0.2 * (1 + ccT(21))));
let z3 = 0; for (let k = 1; k < 200000; k++) z3 += 1 / (k * k * k);
const pkVar = 9 * z3 / (16 * Math.LN2 * Math.LN2) - 1, eff = 2 / pkVar;
close('zeta(3)', z3, M.ZETA3, 1e-9); close('efficiency', M.theory.pkEfficiency, eff, 1e-9);
bound('ch1.eff', f(eff, 1)); bound('ch1.pkt', P(0.5 * Math.sqrt(pkVar / 21)));
bound('ch1.n5', String(Math.ceil(1 + 1 / (2 * 0.0025)))); bound('ch1.pk5', String(Math.ceil(pkVar / (4 * 0.0025))));
ok('201 days gives at most 5%', ccT(201) <= 0.05 && ccT(200) > 0.05);
bound('ch1.gapb', P(1 - Math.sqrt(0.7)));
{ const e = M.estimators(D.est);
  bound('ch1.cc', P(e.ccMean)); bound('ch1.ccs', '±' + P(e.ccSpread)); bound('ch1.pk', P(e.pkMean)); bound('ch1.pks', '±' + P(e.pkSpread));
  ok('cc spread near 1/sqrt(2(n-1))', Math.abs(e.ccSpread / ccT(21) - 1) < 0.25);
  ok('pk spread near theory', Math.abs(e.pkSpread / M.theory.pkSpread(21) - 1) < 0.3);
  ok('pk spread well below cc', e.pkSpread < 0.5 * e.ccSpread);
  ok('cc mean within 10% of sigma', Math.abs(e.ccMean / 0.2 - 1) < 0.1);
  const g = M.estimators({ ...D.est, gap: 0.3 }); ok('gap lowers the range estimate by roughly 1 - sqrt(0.7)', g.pkMean / 0.2 < 0.88 && g.pkMean / 0.2 > 0.76 && Math.abs(g.ccMean / 0.2 - 1) < 0.1); }
{ const L = M.simDays({ ...D.est, days: 4000 }), b = 1 - M.pkVol(L.H, L.L, 4000, 4000) / 0.2;
  bound('ch1.bias', P(b)); ok('discreteness bias 1-6% low', b > 0.01 && b < 0.06);
  // the range estimator is unbiased for a finer walk: 4,000 steps a day over 600 days
  const F = M.simDays({ sigma: 0.2, days: 600, steps: 4000, gap: 0, seed: 3 }); ok('finer steps shrink the bias', Math.abs(M.pkVol(F.H, F.L, 600, 600) / 0.2 - 1) < 0.04); }

/* ── ch2: square-root rule ── */
bound('ch2.k', f(s252, 2)); bound('ch2.vm', f(20 * Math.sqrt(21 / 252), 2)); bound('ch2.a1', f(s252, 1));
const VR = (h, r) => 1 + 2 * r / (1 - r) * (1 - (1 - Math.pow(r, h)) / (h * (1 - r)));
for (const h of [2, 5, 20, 60]) for (const r of [-0.1, 0.1, 0.3]) close(`variance ratio h${h} r${r}`, M.varianceRatio(h, r), VR(h, r), 1e-12);
bound('ch2.vrp', P(Math.sqrt(VR(20, 0.1)) - 1, 0)); bound('ch2.vrn', P(1 - Math.sqrt(VR(20, -0.1)), 0));

/* ── ch3: GARCH ── */
{ const a = 0.09, b = 0.89, p = a + b;
  bound('g.p', f(p, 2)); bound('g.hl', f(Math.log(2) / -Math.log(p), 0));
  const kt = 3 * (1 - p * p) / (1 - p * p - 2 * a * a); bound('g.kt', f(kt, 1));
  const ac = a * (1 - a * b - b * b) / (1 - 2 * a * b - b * b); bound('g.ac', f(ac, 2));
  const g = M.garchSample(D.garch);
  bound('g.ks', f(g.kurt, 1)); bound('g.acs', f(g.acf1, 2)); bound('g.acr', f(g.acfR, 2)); bound('g.n4', String(g.n4)); bound('g.e4', f(2520 * 2 * N(-4), 2));
  bound('g.max', P(g.maxVol, 0)); bound('g.min', P(g.minVol, 0));
  ok('sample kurtosis within 1.5 of theory', Math.abs(g.kurt - kt) < 1.5); ok('sample acf of r² near theory', Math.abs(g.acf1 - ac) < 0.12); ok('returns nearly uncorrelated', Math.abs(g.acfR) < 0.08);
  // long-run variance omega/(1-alpha-beta): a 40-decade average of realised variance
  let sv = 0, cnt = 0; for (let s = 0; s < 10; s++) for (const x of M.simGarch({ ...D.garch, seed: 500 + s }).r) { sv += x * x; cnt++; }
  close('long-run vol', Math.sqrt(sv / cnt * 252), 0.16, 0.012);
  // kurtosis by an independent GARCH with its own generator over 50 decades
  let u = 12345; const rnd = () => { u = (u * 1103515245 + 12345) % 2147483648; return (u + 0.5) / 2147483648; };
  const gn = () => Math.sqrt(-2 * Math.log(rnd())) * Math.cos(2 * Math.PI * rnd());
  let h = 0.0256 / 252; const om = h * (1 - p); let m2 = 0, m4 = 0, k = 0;
  for (let i = 0; i < 126000; i++) { const x = Math.sqrt(h) * gn(); m2 += x * x; m4 += x ** 4; k++; h = om + a * x * x + b * h; }
  const kIndep = (m4 / k) / ((m2 / k) ** 2); ok('independent GARCH kurtosis near theory (±1.2)', Math.abs(kIndep - kt) < 1.2);
  ok('calm: alpha 0 means constant vol', M.simGarch({ ...D.garch, alpha: 0, beta: 0.5 }).vol.every(v => Math.abs(v - 0.16) < 1e-9));
  ok('inf branch reachable', !isFinite(M.garchTheory({ alpha: 0.2, beta: 0.79 }).kurt)); }
{ const T = M.tailCounts(40), tl = v => (v >= 10 ? f(v, 0) : v >= 1 ? f(v, 1) : v >= 0.1 ? f(v, 2) : f(v, 4));
  [3, 4, 5].forEach((m, i) => close('normal tail ' + m, T.normal[i], 2520 * 2 * N(-m), 1e-9));
  bound('t.3n', tl(2520 * 2 * N(-3))); bound('t.4n', tl(2520 * 2 * N(-4))); bound('t.5n', tl(2520 * 2 * N(-5)));
  bound('t.3g', tl(T.garch[0])); bound('t.4g', tl(T.garch[1])); bound('t.5g', tl(T.garch[2])); bound('t.4r', f(T.garch[1] / T.normal[1], 0));
  ok('GARCH tails heavier, more so further out', T.garch[0] / T.normal[0] < T.garch[1] / T.normal[1] && T.garch[1] / T.normal[1] < T.garch[2] / T.normal[2]); }
bound('t.s87', f(20.5 / (16 / s252), 0));

/* ── ch4: VIX strip ── */
function vixIndep(o) { // separate implementation of the Cboe sum on the same smile
  const iv = K => Math.max(0.05, o.atm - o.skew * Math.log(K / o.F) + o.curv * Math.log(K / o.F) ** 2), Ks = [];
  for (let i = Math.round(o.F * (1 - o.range) / o.dK); i * o.dK <= o.F * (1 + o.range) + 1e-9; i++) if (i * o.dK >= o.F * (1 - o.range) - 1e-9) Ks.push(i * o.dK);
  const K0 = Math.max(...Ks.filter(K => K <= o.F)); let s = 0;
  Ks.forEach((K, i) => { const dk = i === 0 ? Ks[1] - K : i === Ks.length - 1 ? K - Ks[i - 1] : (Ks[i + 1] - Ks[i - 1]) / 2;
    const q = K < K0 ? bsx(o.F, K, o.T, iv(K), 'P') : K > K0 ? bsx(o.F, K, o.T, iv(K), 'C') : (bsx(o.F, K, o.T, iv(K), 'P') + bsx(o.F, K, o.T, iv(K), 'C')) / 2; s += dk / (K * K) * q; });
  return Math.sqrt(2 / o.T * s - (o.F / K0 - 1) ** 2 / o.T);
}
{ const s = M.strip(D.strip); close('strip vs independent', s.index, vixIndep(D.strip), 1e-9);
  bound('s.ix', P(s.index)); bound('s.gap', f((s.index - 0.18) * 100, 1)); bound('s.ps', P(s.putShare, 0)); bound('s.far', P(s.farShare, 0));
  const flat = { ...D.strip, skew: 0, curv: 0, range: 0.6, dK: 0.5 }; bound('s.flat', P(vixIndep(flat), 2)); close('flat strip recovers sigma', vixIndep(flat), 0.18, 0.0005);
  bound('s.r10', P(vixIndep({ ...D.strip, range: 0.1 })));
  ok('skew lifts the index', s.index > s.atmIv + 0.01 && M.strip({ ...D.strip, skew: 0 }).index < s.index);
  ok('flat branch: skew 0 index within 1 pt of ATM', Math.abs(M.strip({ ...D.strip, skew: 0 }).index - 0.18) < 0.01); }

/* ── ch5: variance risk premium ── */
bound('ins.max', '10'); bound('ins.loss40', f((1600 - 400) / 40, 0));
{ const v = M.vrpBook(D.vrp), v0 = M.vrpBook({ ...D.vrp, premium: 0 });
  bound('v.imp', P(v.avgImp)); bound('v.rv', P(v.avgSig)); bound('v.win', P(v.wins, 0)); bound('v.avg', f(v.avg, 2)); bound('v.prem', f(v.avgPrem, 2));
  bound('v.tot', f(v.total, 0)); bound('v.worst', f(-v.worst, 2)); bound('v.k', f(v.worstInWins, 1)); bound('v.dd', f(-v.maxDD, 0)); bound('v.n', String(v.crashCount));
  bound('v.zero', f(v0.avg, 2)); bound('v.zwin', P(v0.wins, 0));
  close('book rows reproduce: premium is the BS straddle', v.rows[0].prem, bsx(100, 100, 1 / 12, v.rows[0].imp, 'C') + bsx(100, 100, 1 / 12, v.rows[0].imp, 'P'), 1e-9);
  close('sum of monthly P&L is the total', v.rows.reduce((s, q) => s + q.pnl, 0), v.total, 1e-9);
  ok('high win rate', v.wins > 0.6 && v0.wins > 0.6); ok('premium 0 loses on this path', v0.avg < 0);
  const fair = M.vrpBook({ ...D.vrp, premium: 0, crashes: 0, months: 20000 }).avg; bound('v.fair', f(fair, 2)); ok('fair pricing averages about zero', Math.abs(fair) < 0.1);
  const be = +B['v.be'] / 100; bound('v.be', f(be * 100, 1));
  ok('break-even premium brackets zero', M.vrpBook({ ...D.vrp, premium: be + 0.002, months: 20000 }).avg > 0 && M.vrpBook({ ...D.vrp, premium: Math.max(0, be - 0.002), months: 20000 }).avg < 0); }

/* ── ch6: term structure ── */
function curveIndep(o, v0) {
  const p = Math.pow(0.5, 1 / o.halfLife), q2 = (o.volL + o.premium) ** 2, W = o.window;
  const avg = (s, T) => { let a = 0; for (let t = s; t < s + T; t++) a += q2 + (v0 * v0 - q2) * Math.pow(p, t); return a / T; };
  return { vix: Math.sqrt(avg(0, W)), f1: Math.sqrt(avg(W, W)), f2: Math.sqrt(avg(2 * W, W)) };
}
{ const C = D.curve, a = curveIndep(C, C.v0), b = curveIndep(C, C.v0 * C.shock), h = curveIndep(C, 0.4), m = M.termModel(C);
  close('vix vs independent', m.a.vix, a.vix, 1e-12); close('f1 vs independent', m.a.f1, a.f1, 1e-12);
  bound('c.vix', P(a.vix)); bound('c.f1', P(a.f1)); bound('c.f2', P(a.f2)); bound('c.roll', P(1 - a.vix / a.f1)); bound('c.ry', P(1 - (a.vix / a.f1) ** 12, 0));
  bound('c.vb', P(b.vix)); bound('c.vm', P(b.vix / a.vix - 1, 0)); bound('c.fm', P(b.f1 / a.f1 - 1, 0));
  bound('c.hvix', P(h.vix)); bound('c.hf1', P(h.f1)); bound('c.hroll', P(h.vix / h.f1 - 1));
  const w = +B['c.wipe']; bound('c.wipe', f(w, 1));
  ok('wipe multiple: futures +100% at about that shock', curveIndep(C, C.v0 * (w + 0.05)).f1 / a.f1 >= 2 && curveIndep(C, C.v0 * (w - 0.05)).f1 / a.f1 < 2);
  ok('branches: contango, backwardation, wiped', m.roll > 0 && M.termModel({ ...C, v0: 0.4 }).roll < 0 && M.termModel({ ...C, shock: 4 }).inverse <= -1); }

/* ── ch7: daily −1x arithmetic ── */
bound('x.two', P(0.5 * (1 + 1 / 3))); bound('x.drop', P(1 - 0.5 * (1 + 1 / 3)));
ok('−1x goes to zero at +100%', M.inversePath([1])[1] === 0 && M.inversePath([1, -0.5])[2] === 0);

/* ── ch8: drag ── */
{ const o = D.drag, g = L => o.r + L * (o.mu - o.r) - L * L * o.vol * o.vol / 2;
  bound('d.f1', P(g(1), 2)); bound('d.f3', P(g(3), 2)); bound('d.ar3', P(o.r + 3 * (o.mu - o.r), 0));
  const Ls = (o.mu - o.r) / o.vol ** 2; bound('d.best', f(Ls, 1)); bound('d.gbest', P(g(Ls), 1));
  ok('best L maximises g', g(Ls) > g(Ls - 0.1) && g(Ls) > g(Ls + 0.1));
  const d = M.dragRun(o);
  bound('d.c1', P(d.cagr1)); bound('d.c3', P(d.cagrL)); bound('d.w', P(d.wL, 0)); bound('d.mu', P(d.muHat)); bound('d.rv', P(d.realised));
  const pl = o.r + 3 * (d.muHat - o.r) - 9 * d.realised ** 2 / 2; bound('d.pl3', P(pl, 2)); bound('d.log3', P(d.logL, 2));
  close('drag formula holds path by path (3x)', d.logL, pl, 0.004); close('drag formula holds path by path (1x)', d.log1, d.muHat - d.realised ** 2 / 2, 0.003);
  for (const L of [-1, 2]) { const r = M.dragRun({ ...o, L, cluster: 'const' }); close('path identity, constant vol, L ' + L, r.logL, o.r + L * (r.muHat - o.r) - L * L * r.realised ** 2 / 2, 0.006); }
  // ch8.say.dead is a guard: with normal daily shocks no slider setting loses 100% in a day; check the guard holds
  ok('dead guard keeps value at or above zero', M.dragRun({ ...o, L: 4, vol: 0.6 }).wL >= 0);
  ok('neg branch at defaults', d.cagrL < 0); ok('pos branch at 1x', M.dragRun({ ...o, L: 1 }).cagrL > 0); }

/* ── every binding is pinned ── */
for (const k of Object.keys(B)) ok('binding pinned: ' + k, used.has(k));

/* ── slider defaults match the model defaults (untouched labs show the prose numbers) ── */
check('v1Sig', slider('v1Sig').value / 100, D.est.sigma); check('v1N', slider('v1N').value, D.est.n); check('v1Gap', slider('v1Gap').value / 100, D.est.gap);
check('v3A', slider('v3A').value, D.garch.alpha); check('v3B', slider('v3B').value, D.garch.beta); check('v3L', slider('v3L').value / 100, D.garch.volL);
check('v4Atm', slider('v4Atm').value / 100, D.strip.atm); check('v4Sk', slider('v4Sk').value, D.strip.skew); check('v4Rng', slider('v4Rng').value / 100, D.strip.range);
check('v5Pr', slider('v5Pr').value / 100, D.vrp.premium); check('v5Cr', slider('v5Cr').value, D.vrp.crashes); check('v5J', slider('v5J').value / 100, D.vrp.jump);
check('v6V0', slider('v6V0').value / 100, D.curve.v0); check('v6L', slider('v6L').value / 100, D.curve.volL); check('v6Pr', slider('v6Pr').value / 100, D.curve.premium);
check('v6Hl', slider('v6Hl').value, D.curve.halfLife); check('v6Sh', slider('v6Sh').value, D.curve.shock);
check('v8L', slider('v8L').value, D.drag.L); check('v8Vol', slider('v8Vol').value / 100, D.drag.vol); check('v8Mu', slider('v8Mu').value / 100, D.drag.mu);
ok('v8Cl default garch', /name="v8Cl" value="garch" checked/.test(html));

/* ── live-sentence keys ── */
for (const k of ['ch1.say.ok', 'ch1.say.gap', 'ch3.say.ok', 'ch3.say.calm', 'ch3.say.inf', 'ch4.say.flat', 'ch4.say.skew', 'ch5.say.pos', 'ch5.say.neg', 'ch6.say.contango', 'ch6.say.back', 'ch6.say.wiped', 'ch8.say.pos', 'ch8.say.neg', 'ch8.say.dead'])
  ok('key exists ' + k, !!Z[k] && !!E[k]);

/* ── hygiene ── */
for (const fn of ['models.js', 'app.js']) ok(fn + ' has no Chinese', !/[一-鿿]/.test(fs.readFileSync(path.join(dir, fn), 'utf8')));
ok('disclaimer in the note', /不构成投资建议/.test(Z['hero.note'] || ''));
ok('disclaimer in the footer', Object.keys(Z).some(k => /^footer/.test(k) && /不构成投资建议/.test(Z[k])));
ok('no backticks in content', !/`/.test(fs.readFileSync(path.join(dir, 'content.zh.md'), 'utf8') + fs.readFileSync(path.join(dir, 'content.en.md'), 'utf8')));
const refs = JSON.parse(fs.readFileSync(path.join(dir, 'refs.json'), 'utf8')).refs.map(r => r.to + '#' + (r.anchor || ''));
for (const want of ['random-walks#ch2', 'random-walks#ch5', 'binomial-normal#', 'a-fair-price-for-a-bet#ch8', 'a-fair-price-for-a-bet#ch9', 'how-much-risk-is-worth-taking#ch7', 'fees-compounding#', 'what-the-wheel-earns#ch11'])
  ok('links ' + want, refs.includes(want));

console.log(`${n} checks, ${fails} failure(s)`);
process.exit(fails ? 1 : 0);
