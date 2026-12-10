'use strict';
// Pins every number the prose states and checks the Black–Scholes implementation. Every binding is re-derived here with
// an independent Black–Scholes (Marsaglia's series for the normal CDF, Greeks by finite differences of the price) and
// must appear in the built prose (copy.zh.js). Also: textbook values (Hull), put–call parity for prices and Greeks,
// finite-difference checks of every analytic Greek, the Black–Scholes equation as an identity, the covered call / cash-
// secured put equivalence, the log-normal cloud, slider defaults against the prose, reachable live-sentence branches,
// no Chinese in models.js / app.js, the disclaimer and the required links.
// Run: node investment/derivatives/what-the-greeks-measure/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const dir = path.join(__dirname, '..');
const M = require(path.join(dir, 'models.js'));
const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(dir, 'copy.zh.js'), 'utf8'), ctx);
const Z = ctx.window.ESSAY_COPY.zh;
const { unprefill } = require(path.join(dir, '../../../scripts/lib/prefill.cjs'));
const html = unprefill(fs.readFileSync(path.join(dir, 'index.html'), 'utf8'), Z);
const B = require(path.join(dir, 'bindings.cjs'))(M);

let n = 0, fails = 0;
function check(name, got, want) { n++; if (got !== want) { fails++; console.error(`FAIL ${name}: got ${got}, expected ${want}`); } }
function ok(name, cond) { n++; if (!cond) { fails++; console.error('FAIL ' + name); } }
function close(name, a, b, tol) { n++; if (!(Math.abs(a - b) <= tol)) { fails++; console.error(`FAIL ${name}: ${a} vs ${b} (tol ${tol})`); } }
const f = (x, d) => M.fmt(x, d), P = (x, d) => f(x * 100, d == null ? 1 : d) + '%', A = (x, d) => f(Math.abs(x), d);
const used = new Set();
const bound = (name, want) => { used.add(name); check(name, B[name], want); n++; if (!Object.values(Z).some(s => s.includes(want))) { fails++; console.error(`FAIL binding ${name}=${want} not found in prose`); } };
const slider = id => { const m = html.match(new RegExp(`id="${id}" min="([^"]+)" max="([^"]+)" step="([^"]+)" value="([^"]+)"`)); if (!m) throw new Error('no slider ' + id); return { min: +m[1], max: +m[2], step: +m[3], value: +m[4] }; };

/* ── independent Black–Scholes ── */
// Marsaglia's (2004) Taylor series for the normal CDF, a different algorithm from the Hart / West one in models.js
function N(x) {
  if (x < -9) return 0; if (x > 9) return 1;
  let s = x, t = x; const q = x * x;
  for (let i = 3; i < 400; i += 2) { t *= q / i; s += t; if (Math.abs(t) < 1e-18 * Math.abs(s)) break; }
  return 0.5 + s * Math.exp(-0.5 * q - 0.91893853320467274178);
}
function px(S, K, T, r, q, s, right) {
  if (T <= 0) return Math.max(right === 'C' ? S - K : K - S, 0);
  const d1 = (Math.log(S / K) + (r - q + s * s / 2) * T) / (s * Math.sqrt(T)), d2 = d1 - s * Math.sqrt(T);
  return right === 'C' ? S * Math.exp(-q * T) * N(d1) - K * Math.exp(-r * T) * N(d2) : K * Math.exp(-r * T) * N(-d2) - S * Math.exp(-q * T) * N(-d1);
}
const pitm = (S, K, T, r, q, s, right) => { const d2 = (Math.log(S / K) + (r - q - s * s / 2) * T) / (s * Math.sqrt(T)); return right === 'C' ? N(d2) : N(-d2); };
// Greeks by central finite differences of the independent price
function fd(S, K, T, r, q, s, right) {
  const p = (a, b, c, d) => px(a, K, b, c, q, d, right), h = S * 1e-4;
  return {
    price: p(S, T, r, s),
    delta: (p(S + h, T, r, s) - p(S - h, T, r, s)) / (2 * h),
    gamma: (p(S + h, T, r, s) - 2 * p(S, T, r, s) + p(S - h, T, r, s)) / (h * h),
    theta: -(p(S, T + 1e-5, r, s) - p(S, T - 1e-5, r, s)) / 2e-5,
    vega: (p(S, T, r, s + 1e-5) - p(S, T, r, s - 1e-5)) / 2e-5,
    rho: (p(S, T, r + 1e-5, s) - p(S, T, r - 1e-5, s)) / 2e-5
  };
}
const D = M.DEFAULTS.bs; check('defaults S/K/T/r/q/sigma', [D.S, D.K, D.T * 365, D.r, D.q, D.sigma].join(), '500,500,30,0.03,0,0.2');
const G = (o) => fd(o.S ?? 500, o.K ?? 500, o.T ?? 30 / 365, o.r ?? 0.03, o.q ?? 0, o.sigma ?? 0.2, o.right ?? 'C');

/* ── textbook values: Hull, the Black–Scholes chapter (S 42, K 40, r 10%, sigma 20%, 6 months) ── */
check('Hull call 4.76', f(px(42, 40, 0.5, 0.1, 0, 0.2, 'C'), 2), '4.76'); check('Hull put 0.81', f(px(42, 40, 0.5, 0.1, 0, 0.2, 'P'), 2), '0.81');
bound('hull.c', '4.76'); bound('hull.p', '0.81');
/* Hull, the Greek letters chapter (S 49, K 50, r 5%, sigma 20%, 20 weeks): 2.40, 0.522, 0.066, −4.31, 12.1, 8.91 */
{ const g = fd(49, 50, 20 / 52, 0.05, 0, 0.2, 'C');
  bound('hullg.c', f(g.price, 2)); check('Hull price 2.40', B['hullg.c'], '2.40');
  bound('hullg.d', f(g.delta, 3)); check('Hull delta 0.522', B['hullg.d'], '0.522');
  bound('hullg.g', f(g.gamma, 3)); check('Hull gamma 0.066', B['hullg.g'], '0.066');
  bound('hullg.th', f(g.theta, 2)); check('Hull theta −4.31', B['hullg.th'], '−4.31');
  bound('hullg.v', f(g.vega, 1)); check('Hull vega 12.1', B['hullg.v'], '12.1');
  bound('hullg.rho', f(g.rho, 2)); check('Hull rho 8.91', B['hullg.rho'], '8.91');
  bound('hullg.sh', f(Math.round(g.delta * 100000 / 100) * 100, 0));
  const tot = Math.round(g.price * 1e5 / 1000) * 1000; bound('hullg.tot', f(tot, 0)); bound('hullg.edge', f(3e5 - tot, 0)); }

/* ── models.js against the independent implementation: prices, analytic Greeks against finite differences ── */
for (const S of [420, 480, 500, 530, 590]) for (const T of [3 / 365, 30 / 365, 1, 2]) for (const sigma of [0.1, 0.2, 0.5]) for (const q of [0, 0.02]) for (const right of ['C', 'P']) {
  const o = { S, K: 500, T, r: 0.03, q, sigma, right }, a = M.bs(o), g = fd(S, 500, T, 0.03, q, sigma, right), tag = `${right} S${S} T${T.toFixed(3)} s${sigma} q${q}`;
  close('price ' + tag, a.price, g.price, 1e-6 * Math.max(1, g.price));
  close('delta ' + tag, a.delta, g.delta, 2e-5);
  close('gamma ' + tag, a.gamma, g.gamma, 2e-4 * Math.max(1e-3, a.gamma) + 1e-6);
  close('theta ' + tag, a.theta, g.theta, 1e-3 * Math.max(1, Math.abs(a.theta)));
  close('vega ' + tag, a.vega, g.vega, 1e-4 * Math.max(1, a.vega));
  close('rho ' + tag, a.rho, g.rho, 1e-4 * Math.max(1, Math.abs(a.rho)));
  close('pItm ' + tag, a.pItm, pitm(S, 500, T, 0.03, q, sigma, right), 1e-6);
  close('PDE identity ' + tag, M.pdeResidual(o), 0, 1e-9 * Math.max(1, S));
  if (right === 'C') {
    const p = M.bs({ ...o, right: 'P' });
    close('parity price ' + tag, a.price - p.price, S * Math.exp(-q * T) - 500 * Math.exp(-0.03 * T), 1e-9 * S);
    close('parity delta ' + tag, a.delta - p.delta, Math.exp(-q * T), 1e-12);
    close('parity gamma ' + tag, a.gamma, p.gamma, 1e-15); close('parity vega ' + tag, a.vega, p.vega, 1e-12);
    ok('call above intrinsic (q = 0) ' + tag, q > 0 || a.price >= Math.max(S - 500, 0) - 1e-12);
  }
}
check('T = 0 gives intrinsic', M.bs({ S: 520, K: 500, T: 0, sigma: 0.2, right: 'C' }).price, 20);
close('implied vol round trip', M.impliedVol({ S: 500, K: 480, T: 0.1, r: 0.03, right: 'P' }, M.bs({ S: 500, K: 480, T: 0.1, r: 0.03, sigma: 0.37, right: 'P' }).price), 0.37, 1e-9);

/* ── ch1 ── */
const c = G({}), p = G({ right: 'P' });
bound('ch1.c', f(c.price, 2)); bound('ch1.p', f(p.price, 2)); bound('ch1.cp', f(c.price - p.price, 2));
close('ch1 parity c − p = S − K e^−rT', c.price - p.price, 500 - 500 * Math.exp(-0.03 * 30 / 365), 1e-6);
bound('ch1.c520', f(G({ S: 520 }).price, 2)); bound('ch1.tv520', f(G({ S: 520 }).price - 20, 2));
bound('ch1.c40', f(G({ sigma: 0.4 }).price, 2)); ok('σ 20→40 roughly doubles (1.9–2.0×)', G({ sigma: 0.4 }).price / c.price > 1.9 && G({ sigma: 0.4 }).price / c.price < 2);
const rt = G({ T: 120 / 365 }).price / c.price; bound('ch1.rt', f(rt, 2)); ok('4× time ≈ 2× price', rt > 1.9 && rt < 2.2);

/* ── ch2: the cloud by numerical integration ── */
{
  const S0 = 500, T = 1, r = 0.03, s = 0.2, m = Math.log(S0) + (r - s * s / 2) * T, sd = s * Math.sqrt(T);
  const pdf = x => Math.exp(-((Math.log(x) - m) ** 2) / (2 * sd * sd)) / (x * sd * Math.sqrt(2 * Math.PI));
  let mass = 0, mean = 0, above = 0, dx = 0.05; for (let x = dx / 2; x < 3000; x += dx) { const w = pdf(x) * dx; mass += w; mean += x * w; if (x > 550) above += w; }
  close('cloud mass 1', mass, 1, 1e-6); close('cloud mean = forward', mean, S0 * Math.exp(r * T), 1e-3);
  bound('ch2.med', f(Math.exp(m), 0)); bound('ch2.mean', f(mean, 0)); bound('ch2.p550', P(above));
  close('area above K = N(d2)', above, M.bs({ S: 500, K: 550, T: 1, r: 0.03, sigma: 0.2 }).pItm, 1e-4);
  ok('median < mean', Math.exp(m) < mean);
  const g = G({ K: 550, T: 1 }); bound('ch2.d550', P(g.delta)); bound('ch2.gap', f((g.delta - pitm(500, 550, 1, 0.03, 0, 0.2, 'C')) * 100, 1));
  const sd30 = 500 * 0.2 * Math.sqrt(30 / 365); bound('ch2.sd30', f(sd30, 1)); bound('ch2.approx', f(0.4 * sd30, 2));
  ok('0.4σ√T·S within 5% of ATM price', Math.abs(0.4 * sd30 / c.price - 1) < 0.05);
}

/* ── ch3 ── */
bound('ch3.dC', f(c.delta, 3)); bound('ch3.pC', f(pitm(500, 500, 30 / 365, 0.03, 0, 0.2, 'C'), 3)); bound('ch3.dP', f(p.delta, 3));
close('Δc − Δp = 1', c.delta - p.delta, 1, 1e-5);
bound('ch3.d520', f(G({ K: 520 }).delta, 3)); bound('ch3.p520', f(pitm(500, 520, 30 / 365, 0.03, 0, 0.2, 'C'), 3));
ok('N(d1) > N(d2)', G({ K: 520 }).delta > pitm(500, 520, 30 / 365, 0.03, 0, 0.2, 'C'));

/* ── ch4 ── */
{ const g1 = G({ T: 1 / 365 });
  bound('ch4.g30', f(c.gamma, 4)); bound('ch4.dd10', f(c.gamma * 10, 2)); bound('ch4.g1', f(g1.gamma, 4)); bound('ch4.gratio', f(g1.gamma / c.gamma, 1));
  close('ATM gamma ∝ 1/√T', g1.gamma / c.gamma, Math.sqrt(30), 0.1);
  // long one call, +10, one day, vol unchanged: full repricing and the four Taylor terms
  const full = px(510, 500, 29 / 365, 0.03, 0, 0.2, 'C') - c.price, dl = c.delta * 10, gm = 0.5 * c.gamma * 100, th = c.theta / 365;
  bound('ch4.full', f(full * 100, 0)); bound('ch4.dl', f(dl * 100, 0)); bound('ch4.gm', f(gm * 100, 0)); bound('ch4.th', f(th * 100, 0)); bound('ch4.res', f((full - dl - gm - th) * 100, 1));
  const e = M.explain(D, 10, 1, 0, -1); close('short flips every term', e.full, -full, 1e-9);
  ok('big move breaks the approximation', Math.abs(M.explain(D, -50, 20, 0, 1).resid) > 0.05 * Math.abs(M.explain(D, -50, 20, 0, 1).full)); }

/* ── ch5 ── */
for (const d of [90, 30, 7, 1]) bound('ch5.th' + d, A(G({ T: d / 365 }).theta / 365 * 100, 1));
for (const d of [30, 7, 1]) bound('ch5.o' + d, A(G({ K: 520, T: d / 365 }).theta / 365 * 100, 1));
ok('ATM theta grows toward expiry', [90, 30, 7, 1].map(d => -G({ T: d / 365 }).theta).every((v, i, a) => i === 0 || v > a[i - 1]));
ok('OTM theta shrinks in the last week', -G({ K: 520, T: 1 / 365 }).theta < -G({ K: 520, T: 7 / 365 }).theta && -G({ K: 520, T: 7 / 365 }).theta < -G({ K: 520, T: 30 / 365 }).theta);
bound('ch5.rent30', f(0.5 * 0.04 * 250000 * c.gamma / 365 * 100, 1));
{ const be = Math.sqrt(2 * (-c.theta / 365) / c.gamma); bound('ch5.be30', f(be, 2)); bound('ch5.bep30', P(be / 500, 2)); close('break-even ≈ Sσ/√365', be, 500 * 0.2 / Math.sqrt(365), 0.4);
  close('hedgedDay at sigma = interest term', M.hedgedDay(D, 0.2), 0.03 * (c.price - 500 * c.delta) / 365, 1e-6); }

/* ── ch6: vega and the event model ── */
bound('ch6.v30', f(c.vega / 100 * 100, 1)); bound('ch6.vrel', P(c.vega / 100 / c.price)); bound('ch6.v90', f(G({ T: 90 / 365 }).vega, 1)); bound('ch6.v7', f(G({ T: 7 / 365 }).vega, 1));
close('vega ∝ √T (ATM, roughly)', G({ T: 90 / 365 }).vega / c.vega, Math.sqrt(3), 0.05);
{
  const sB = 0.3, e = 0.06, iv = T => Math.sqrt(sB * sB + e * e / T), T7 = 7 / 365, T6 = 6 / 365;
  const strad = (S, T, s) => px(S, 100, T, 0.03, 0, s, 'C') + px(S, 100, T, 0.03, 0, s, 'P');
  const s0 = strad(100, T7, iv(T7)), pnl = m => strad(100 * (1 + m), T6, sB) - s0;
  bound('ch6.ivpre', P(iv(T7))); bound('ch6.iv30', P(iv(30 / 365))); bound('ch6.iv60', P(iv(60 / 365)));
  const tsd = Math.sqrt(sB * sB * T7 + e * e); bound('ch6.totsd', P(tsd)); ok('implied move < total sd', s0 / 100 < tsd);
  bound('ch6.strad', f(s0 * 100, 0)); bound('ch6.imp', P(s0 / 100)); bound('ch6.crush', A(pnl(0) * 100, 0)); bound('ch6.crushp', P(-pnl(0) / s0, 0));
  let lo = 0, hi = 0.5; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (pnl(m) < 0) lo = m; else hi = m; } bound('ch6.need', P(lo));
  bound('ch6.pnl4', A(pnl(0.04) * 100, 0)); ok('4% loses', pnl(0.04) < 0); bound('ch6.pnl8', f(pnl(0.08) * 100, 0)); ok('8% wins', pnl(0.08) > 0);
  // the straddle implies about 0.8 × the total standard deviation (√(2/π))
  close('implied move ≈ 0.8 × total sd', s0 / 100, Math.sqrt(2 / Math.PI) * Math.sqrt(sB * sB * T7 + e * e), 0.004);
  ok('implied move below e', s0 / 100 < e);
}

/* ── ch7: rho and dividends ── */
bound('ch7.r30', f(c.rho / 100 * 100, 1)); bound('ch7.rp30', P(c.rho / 100 / c.price));
for (const d of [365, 730]) { const g = G({ T: d / 365 }); bound('ch7.rp' + d, P(g.rho / 100 / g.price)); }
bound('ch7.c0', f(px(500, 500, 1, 0, 0, 0.2, 'C'), 2)); bound('ch7.c5', f(px(500, 500, 1, 0.05, 0, 0.2, 'C'), 2));
bound('ch7.p0', f(px(500, 500, 1, 0, 0, 0.2, 'P'), 2)); bound('ch7.p5', f(px(500, 500, 1, 0.05, 0, 0.2, 'P'), 2));
bound('ch7.cq0', f(px(500, 500, 1, 0.03, 0, 0.2, 'C'), 2)); bound('ch7.cq', f(px(500, 500, 1, 0.03, 0.015, 0.2, 'C'), 2));

/* ── ch8: position Greeks, summed independently (per contract of 100 shares) ── */
{
  const legsG = legs => { const o = { delta: 0, theta: 0, vega: 0 }; for (const L of legs) { if (L.k === 'S') { o.delta += 100 * L.q; continue; } const g = G({ K: L.K, right: L.k }); o.delta += 100 * L.q * g.delta; o.theta += 100 * L.q * g.theta / 365; o.vega += L.q * g.vega; } return o; };
  const csp = legsG([{ k: 'P', K: 490, q: -1 }]), cc = legsG([{ k: 'S', q: 1 }, { k: 'C', K: 510, q: -1 }]), bp = legsG([{ k: 'P', K: 490, q: -1 }, { k: 'P', K: 480, q: 1 }]);
  const st = legsG([{ k: 'C', K: 500, q: 1 }, { k: 'P', K: 500, q: 1 }]), ic = legsG([{ k: 'P', K: 470, q: 1 }, { k: 'P', K: 480, q: -1 }, { k: 'C', K: 520, q: -1 }, { k: 'C', K: 530, q: 1 }]);
  bound('ch8.cspD', f(csp.delta, 0)); bound('ch8.cspT', f(csp.theta, 1)); bound('ch8.cspV', f(csp.vega, 1));
  bound('ch8.ccD', f(cc.delta, 0)); bound('ch8.ccT', f(cc.theta, 1)); bound('ch8.ccV', f(cc.vega, 1));
  bound('ch8.bpD', f(bp.delta, 0)); bound('ch8.bpT', f(bp.theta, 1));
  bound('ch8.stD', f(st.delta, 0)); bound('ch8.stT', A(st.theta, 1)); bound('ch8.stV', f(st.vega, 1));
  bound('ch8.icD', f(ic.delta, 0)); bound('ch8.icT', f(ic.theta, 1)); bound('ch8.icV', f(ic.vega, 1));
  // same strike: covered call = cash-secured put, except the theta a broker shows, which differs by the interest on K
  const cc5 = legsG([{ k: 'S', q: 1 }, { k: 'C', K: 500, q: -1 }]), csp5 = legsG([{ k: 'P', K: 500, q: -1 }]);
  close('CC delta = CSP delta', cc5.delta, csp5.delta, 1e-3); close('CC vega = CSP vega', cc5.vega, csp5.vega, 1e-3);
  const intr = 0.03 * 500 * Math.exp(-0.03 * 30 / 365) / 365 * 100; close('theta gap = interest on the cash', cc5.theta - csp5.theta, intr, 1e-2);
  bound('ch8.int', f(intr, 2)); close('≈ $50,000 × 3% / 365', intr, 50000 * 0.03 / 365, 0.02);
  // the sign table: selling has theta > 0 and gamma, vega < 0; buying the reverse
  for (const id of Object.keys(M.STRATS)) { const g = M.book(M.STRATS[id], M.DEFAULTS.book); if (Math.abs(g.gamma) > 1e-6) ok('theta and gamma opposite signs: ' + id, Math.sign(g.thetaDay) === -Math.sign(g.gamma)); ok('gamma and vega same sign: ' + id, Math.abs(g.gamma) < 1e-6 || Math.sign(g.vegaPt) === Math.sign(g.gamma)); }
}

/* ── ch9: an 8% gap against a hedged short 7-day ATM call ── */
{
  const T = 7 / 365, g = G({ T }), S1 = 460, loss = (px(S1, 500, 6 / 365, 0.03, 0, 0.2, 'C') - g.price) - g.delta * (S1 - 500);
  bound('ch9.loss8', f(loss * 100, 0)); bound('ch9.prem7', f(g.price * 100, 0)); bound('ch9.gest', f(0.5 * g.gamma * 1600 * 100, 0));
  ok('gap loss exceeds the premium', loss > g.price);
  const quiet = m => -((px(500 * (1 + m), 500, 6 / 365, 0.03, 0, 0.2, 'C') - g.price) - g.delta * 500 * m);
  ok('quiet day inside one daily sd is a gain', [-1, -0.5, 0, 0.5, 1].every(k => quiet(k * 0.2 / Math.sqrt(365)) > 0));
}

/* ── the "drag it and see" claims in the prose ── */
{
  const O = M.DEFAULTS.book, bk = (id, S, d) => M.book(M.STRATS[id], { ...O, S, T: d / 365 });
  // ch1: a deep in-the-money European put can sit below intrinsic value (the "neg" branch), a call (q = 0) never does
  { const b = M.bs({ ...D, S: 400, T: 180 / 365, right: 'P' }); ok('ch1 deep ITM put below intrinsic', b.price < b.intrinsic); ok('ch1 key neg', !!Z['ch1.say.neg']); }
  ok('ch1 1 day: curve ≈ payoff', Math.abs(M.bs({ ...D, S: 540, T: 1 / 365 }).price - 40) < 0.1);
  // ch3: longer expiry flattens delta; higher sigma widens the delta – probability gap
  ok('ch3 180 days flatter than 30', M.bs({ ...D, S: 540, T: 180 / 365 }).delta < M.bs({ ...D, S: 540 }).delta);
  { const g = s => { const b = M.bs({ ...D, sigma: s }); return b.delta - b.pItm; }; ok('ch3 σ 60% widens the gap', g(0.6) > 2.5 * g(0.2)); }
  // ch5: K 540 lines fall in the last week; at and out of the money the lines nearly coincide; K 440 they do not
  { const th = (K, d) => -M.bs({ ...D, K, T: d / 365 }).thetaDay, rent = (K, d) => 0.5 * 0.04 * 250000 * M.bs({ ...D, K, T: d / 365 }).gamma / 365;
    ok('ch5 K540 theta falls in the last week', th(540, 1) < th(540, 7)); ok('ch5 K540 rent falls in the last week', rent(540, 1) < rent(540, 7));
    for (const K of [500, 520, 540, 560]) for (const d of [60, 30, 7, 1]) ok(`ch5 lines close K${K} d${d}`, Math.abs(th(K, d) - rent(K, d)) <= 0.12 * th(K, d) + 0.03);
    ok('ch5 K440 gold clearly above cyan', th(440, 30) > 2 * rent(440, 30));
    ok('ch5 at 7 days, 30% realised: buyer wins; 12%: seller wins', M.hedgedDay({ ...D, T: 7 / 365 }, 0.3) > 0 && M.hedgedDay({ ...D, T: 7 / 365 }, 0.12) < 0); }
  // ch8: short straddle at 505 with 3 days: |gamma| several times the opening; at 520: delta near −100 and gamma falls back
  { const o = bk('shortstrad', 500, 30), a = bk('shortstrad', 505, 3), b = bk('shortstrad', 520, 3);
    ok('ch8 505/3d gamma several times opening', a.gamma < 2 * o.gamma); ok('ch8 505/3d delta swung by dozens', a.delta < -20);
    ok('ch8 520/3d delta near −100', b.delta < -90); ok('ch8 520/3d gamma falls back', Math.abs(b.gamma) < Math.abs(a.gamma) / 3); }
  // ch8: iron condor at 500: theta grows from 30 to 7 days, then nearly vanishes at 1 day
  { const t30 = bk('condor', 500, 30).thetaDay, t7 = bk('condor', 500, 7).thetaDay, t1 = bk('condor', 500, 1).thetaDay;
    ok('ch8 condor theta grows then vanishes', t7 > t30 && t1 < 0.1 * t30); }
  // ch8: the live sentence prints theta with its sign; check the corners where theta or gamma flip
  ok('ch8 short put deep ITM: theta negative', bk('csp', 420, 30).thetaDay < 0);
  ok('ch8 put spread near 478, 5 days: gamma positive', bk('bullput', 478, 5).gamma > 0);
  ok('ch8 say shows signed theta', /\{th\}/.test(Z['ch8.say.short']) && !/每天收 Theta/.test(Z['ch8.say.short']));
}

/* ── every binding is checked above ── */
for (const k of Object.keys(B)) ok('binding has an independent check: ' + k, used.has(k));

/* ── slider defaults match the prose ── */
check('g1 defaults', ['g1S', 'g1D', 'g1Sig'].map(i => slider(i).value).join(), '500,30,20');
check('g3 defaults', ['g3S', 'g3D', 'g3Sig'].map(i => slider(i).value).join(), '500,30,20');
check('g4 defaults (+10, 1 day, vol 0)', ['g4dS', 'g4Days', 'g4dV'].map(i => slider(i).value).join(), '10,1,0');
check('g5 defaults', ['g5K', 'g5D', 'g5R'].map(i => slider(i).value).join(), '500,7,20');
check('g6 defaults (30%, 6%, 7 days, no move)', ['g6Base', 'g6E', 'g6Dte', 'g6Mv'].map(i => slider(i).value).join(), '30,6,7,0');
check('g8 defaults', ['g8S', 'g8D'].map(i => slider(i).value).join(), '500,30');
ok('g8 starts on the cash-secured put', /name="g8Str" value="csp" checked/.test(html));
ok('ch6 event defaults', M.DEFAULTS.event.sigB === 0.3 && M.DEFAULTS.event.e === 0.06 && M.DEFAULTS.event.dte === 7);

/* ── live-sentence branches are reachable ── */
{ const atm = M.bs({ ...D }), itm = M.bs({ ...D, S: 530 }); ok('ch1 branches', atm.intrinsic === 0 && itm.intrinsic > 0);
  ok('ch4 small and big', Math.abs(M.explain(D, 10, 1, 0, 1).resid) < 0.05 * Math.abs(M.explain(D, 10, 1, 0, 1).full));
  ok('ch5 long/short', M.hedgedDay(D, 0.3) > 0 && M.hedgedDay(D, 0.12) < 0);
  ok('ch6 win/lose', M.earnings({ ...M.DEFAULTS.event, move: 0.08 }).pnl > 0 && M.earnings({ ...M.DEFAULTS.event, move: 0 }).pnl < 0);
  ok('ch8 short/long/flat', M.book(M.STRATS.csp, M.DEFAULTS.book).gamma < 0 && M.book(M.STRATS.straddle, M.DEFAULTS.book).gamma > 0 && M.book(M.STRATS.stock, M.DEFAULTS.book).gamma === 0); }
for (const k of ['ch1.say.atm', 'ch1.say.itm', 'ch1.say.otm', 'ch3.say', 'ch4.say.small', 'ch4.say.big', 'ch5.say.long', 'ch5.say.short', 'ch5.say.even', 'ch6.say.win', 'ch6.say.lose', 'ch8.say.short', 'ch8.say.long', 'ch8.say.flat']) ok('key exists ' + k, !!Z[k]);

/* ── reviewer additions (2026-12-10): claims added to the prose in review ── */
{ const B = M.DEFAULTS.bs, f2 = x => x.toFixed(2);
  // a put's |delta| is below its risk-neutral in-the-money probability, a call's delta above (ch2, ch3, ch9 l5)
  for (const K of [440, 470, 490, 500, 510, 530, 560]) for (const d of [1, 7, 30, 180, 365]) for (const s of [0.1, 0.2, 0.6]) {
    const c = M.bs({ ...B, K, T: d / 365, sigma: s }), p = M.bs({ ...B, K, T: d / 365, sigma: s, right: 'P' });
    ok(`call delta >= pItm K${K} d${d} s${s}`, c.delta >= c.pItm); ok(`put |delta| <= pItm K${K} d${d} s${s}`, -p.delta <= p.pItm);
  }
  // "30 delta": the error at about a month is a point or two (ch3)
  const c520 = M.bs({ ...B, K: 520 }), p490 = M.bs({ ...B, K: 490, right: 'P' });
  ok('30-delta call gap 1-2.5 pt', (c520.delta - c520.pItm) * 100 > 1 && (c520.delta - c520.pItm) * 100 < 2.5);
  ok('30-delta put gap 1-2.5 pt', (p490.pItm + p490.delta) * 100 > 1 && (p490.pItm + p490.delta) * 100 < 2.5);
  // ATM delta at 180 days is a little above 0.5 (ch3)
  const d180 = M.bs({ ...B, T: 180 / 365 }).delta; ok('180-day ATM delta a little above 0.5', d180 > 0.52 && d180 < 0.6);
  // break-even move: S·σ/√365 is about 5.2, 1.05% a calendar day, 1.26% a trading day (ch5)
  check('S sigma / sqrt365', (500 * 0.2 / Math.sqrt(365)).toFixed(1), '5.2');
  check('sigma / sqrt365', f2(20 / Math.sqrt(365)), '1.05'); check('sigma / sqrt252', f2(20 / Math.sqrt(252)), '1.26');
  ok('mean |move| about 0.8 sd', Math.abs(Math.sqrt(2 / Math.PI) - 0.8) < 0.01);
  // rho per point is about a third of vega per point at 30 days (ch7)
  const c = M.bs(B); ok('rho about a third of vega', c.rhoPt / c.vegaPt > 0.3 && c.rhoPt / c.vegaPt < 0.4);
  for (const [k, re] of [['zh', /低估了被行权的机会/], ['zh', /1\.26%/], ['en', /understates the chance of assignment/], ['en', /1\.26%/]])
    ok(`reviewer prose present ${k} ${re}`, re.test(fs.readFileSync(path.join(dir, `content.${k}.md`), 'utf8')));
}

/* ── hygiene ── */
for (const fn of ['models.js', 'app.js']) ok(fn + ' has no Chinese', !/[一-鿿]/.test(fs.readFileSync(path.join(dir, fn), 'utf8')));
ok('disclaimer in the note', /不构成投资建议/.test(Z['hero.note'] || '') );
ok('disclaimer in the footer', Object.keys(Z).some(k => /^footer/.test(k) && /不构成投资建议/.test(Z[k])));
const refs = JSON.parse(fs.readFileSync(path.join(dir, 'refs.json'), 'utf8')).refs.map(r => r.to + '#' + (r.anchor || ''));
for (const want of ['a-fair-price-for-a-bet#ch6', 'a-fair-price-for-a-bet#ch7', 'a-fair-price-for-a-bet#ch8', 'what-the-wheel-earns#ch3', 'random-walks#ch4', 'binomial-normal#']) ok('links ' + want, refs.includes(want));

console.log(`${n} checks, ${fails} failure(s)`);
process.exit(fails ? 1 : 0);
