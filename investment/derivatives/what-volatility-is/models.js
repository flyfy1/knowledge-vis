/* What volatility is: pure models (UMD: page and node). Every number the essay states is produced here (through
   bindings.cjs) and re-derived by tests/models.cjs. All random paths come from a seeded generator, so a lab that has not
   been touched shows the numbers in the prose.
   - ch1  A day built from 390 one-minute log-normal steps plus an optional overnight gap; close-to-close and Parkinson
          (1980) range estimators of volatility, rolling over a window of n days.
   - ch2  The variance ratio of AR(1) daily returns: how far h-day volatility drifts from the square-root-of-time rule.
   - ch3  GARCH(1,1) (Bollerslev 1986) with normal shocks: persistence, half-life, the theoretical kurtosis and the
          lag-1 autocorrelation of squared returns; the variance forecast used again in ch6.
   - ch4  The Cboe VIX formula applied to a strip of out-of-the-money options priced by Black–Scholes on a smile
          sigma(k) = atm − skew·k + curv·k², k = ln(K/F).
   - ch5  A monthly short-straddle book: realised monthly volatility follows a log AR(1); the option is priced at the
          conditional expected volatility plus a premium (jumps are not priced); rare crash months add a jump.
   - ch6  A term structure of implied variance from the GARCH forecast under a risk-neutral long-run level (physical
          level plus a premium); VIX futures as the 21-day implied volatility starting at each expiry (convexity
          ignored); the roll of a one-month position; a one-day shock and a daily-rebalanced −1x product.
   - ch8  Daily-rebalanced leverage on constant-volatility or GARCH returns, against r + L(mu − r) − L²sigma²/2. */
(function (root, factory) {
  const M = factory();
  if (typeof module === 'object' && module.exports) module.exports = M; else root.VolModels = M;
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const sqrt = Math.sqrt, ln = Math.log, exp = Math.exp, abs = Math.abs, PI = Math.PI;
  const DAYS = 252, LN2 = Math.LN2;

  function fmt(x, d) {
    if (!isFinite(x)) return x > 0 ? '∞' : x < 0 ? '−∞' : '—';
    d = d == null ? 0 : d; let s = abs(x).toFixed(d);
    if (+s === 0) return s;
    const [i, f] = s.split('.'); s = i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : '');
    return (x < 0 ? '−' : '') + s;
  }
  /* standard normal CDF (Hart / West double-precision algorithm) and density */
  function ncdf(x) {
    const z = abs(x); let c;
    if (z > 37) c = 0;
    else {
      const e = exp(-z * z / 2);
      if (z < 7.07106781186547) {
        let n = 3.52624965998911e-02 * z + 0.700383064443688; n = n * z + 6.37396220353165; n = n * z + 33.912866078383; n = n * z + 112.079291497871; n = n * z + 221.213596169931; n = n * z + 220.206867912376;
        let d = 8.83883476483184e-02 * z + 1.75566716318264; d = d * z + 16.064177579207; d = d * z + 86.7807322029461; d = d * z + 296.564248779674; d = d * z + 637.333633378831; d = d * z + 793.826512519948; d = d * z + 440.413735824752;
        c = e * n / d;
      } else { let b = z + 0.65; b = z + 4 / b; b = z + 3 / b; b = z + 2 / b; b = z + 1 / b; c = e / b / 2.506628274631; }
    }
    return x > 0 ? 1 - c : c;
  }
  const npdf = x => exp(-x * x / 2) / sqrt(2 * PI);

  /* seeded uniform (mulberry32) and normal (Box–Muller) generators */
  function rng(seed) {
    let a = seed >>> 0;
    return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function gauss(seed) {
    const u = rng(seed); let spare = null;
    return () => {
      if (spare !== null) { const s = spare; spare = null; return s; }
      let u1; do u1 = u(); while (u1 <= 1e-300);
      const r = sqrt(-2 * ln(u1)), th = 2 * PI * u();
      spare = r * Math.sin(th); return r * Math.cos(th);
    };
  }
  const mean = a => { let s = 0; for (const x of a) s += x; return s / a.length; };
  function sd(a) { const m = mean(a); let s = 0; for (const x of a) s += (x - m) * (x - m); return sqrt(s / (a.length - 1)); }
  function kurtosis(a) { const m = mean(a); let s2 = 0, s4 = 0; for (const x of a) { const d = (x - m) * (x - m); s2 += d; s4 += d * d; } s2 /= a.length; s4 /= a.length; return s4 / (s2 * s2); }
  function acf1(a) { const m = mean(a); let num = 0, den = 0; for (let i = 0; i < a.length; i++) { den += (a[i] - m) * (a[i] - m); if (i) num += (a[i] - m) * (a[i - 1] - m); } return num / den; }

  const DEFAULTS = {
    est: { sigma: 0.2, n: 21, gap: 0, days: 750, steps: 390, seed: 7 },
    garch: { volL: 0.16, alpha: 0.09, beta: 0.89, n: 2520, seed: 11 },
    strip: { F: 100, T: 30 / 365, r: 0, atm: 0.18, skew: 0.8, curv: 0.4, range: 0.4, dK: 1 },
    vrp: { volBar: 0.14, phi: 0.6, eta: 0.3, premium: 0.03, crashes: 1, jump: -0.2, months: 240, seed: 5 },
    curve: { v0: 0.13, volL: 0.16, premium: 0.02, halfLife: 40, shock: 2.5, window: 21 },
    drag: { L: 3, mu: 0.08, r: 0.03, vol: 0.25, years: 20, cluster: 'garch', seed: 6 }
  };

  /* ───── ch1: simulated days and two estimators ───── */
  /* Each day: an overnight log return carrying a share `gap` of the daily variance, then `steps` intraday steps carrying
     the rest. Zero drift in log price. Returns open, high, low, close per day (index 0 is the starting close, 100). */
  function simDays(o) {
    const { sigma, days, steps, gap, seed } = o, z = gauss(seed), sd1 = sigma / sqrt(DAYS);
    const sOn = sd1 * sqrt(gap), sIn = sd1 * sqrt((1 - gap) / steps);
    const O = [100], H = [100], L = [100], C = [100];
    let x = ln(100);
    for (let d = 1; d <= days; d++) {
      x += sOn * z(); let hi = x, lo = x; const op = x;
      for (let k = 0; k < steps; k++) { x += sIn * z(); if (x > hi) hi = x; if (x < lo) lo = x; }
      O.push(exp(op)); H.push(exp(hi)); L.push(exp(lo)); C.push(exp(x));
    }
    return { O, H, L, C };
  }
  /* annualised close-to-close volatility over days i−n+1 … i (sample sd of log returns, n − 1 in the denominator) */
  function ccVol(C, i, n) { const r = []; for (let k = i - n + 1; k <= i; k++) r.push(ln(C[k] / C[k - 1])); return sd(r) * sqrt(DAYS); }
  /* Parkinson: sigma² = mean of (ln H/L)² divided by 4 ln 2 (the second moment of a Brownian range) */
  function pkVol(H, L, i, n) { let s = 0; for (let k = i - n + 1; k <= i; k++) { const q = ln(H[k] / L[k]); s += q * q; } return sqrt(s / (4 * LN2 * n) * DAYS); }
  /* rolling estimates and their spread relative to the true sigma */
  function estimators(o) {
    const p = simDays(o), cc = [], pk = [];
    for (let i = o.n; i <= o.days; i++) { cc.push([i, ccVol(p.C, i, o.n)]); pk.push([i, pkVol(p.H, p.L, i, o.n)]); }
    const v = a => a.map(q => q[1]);
    return { path: p, cc, pk, ccMean: mean(v(cc)), pkMean: mean(v(pk)), ccSpread: sd(v(cc)) / o.sigma, pkSpread: sd(v(pk)) / o.sigma };
  }
  /* sampling theory. Close-to-close: relative sd of the vol estimate ≈ 1/√(2(n−1)). Parkinson: one day's (ln H/L)² has
     mean 4 ln2 σ² and second moment 9 ζ(3) σ⁴, so the variance of one day's σ² estimate is (9ζ(3)/(16 ln²2) − 1)σ⁴
     against 2σ⁴ for a squared return; the efficiency is the ratio. */
  const ZETA3 = 1.2020569031595942;
  const pkVarPerDay = 9 * ZETA3 / (16 * LN2 * LN2) - 1;
  const theory = {
    ccSpread: n => 1 / sqrt(2 * (n - 1)),
    pkSpread: n => 0.5 * sqrt(pkVarPerDay / n),
    pkEfficiency: 2 / pkVarPerDay
  };

  /* ───── ch2: variance ratio of AR(1) returns ───── */
  function varianceRatio(h, rho) { let s = 1; for (let k = 1; k < h; k++) s += 2 * (1 - k / h) * Math.pow(rho, k); return s; }
  const dailyFromAnnual = (v, days) => v / sqrt(days || DAYS);

  /* ───── ch3: GARCH(1,1) ───── */
  function garchParams(o) { const p = o.alpha + o.beta, hL = o.volL * o.volL / DAYS; return { p, hL, omega: hL * (1 - p) }; }
  function simGarch(o) {
    const { alpha, beta, n, seed } = o, { omega, hL } = garchParams(o), z = gauss(seed), r = [], vol = [];
    let h = hL;
    for (let t = 0; t < n; t++) { vol.push(sqrt(h * DAYS)); const x = sqrt(h) * z(); r.push(x); h = omega + alpha * x * x + beta * h; }
    return { r, vol };
  }
  function garchTheory(o) {
    const { alpha, beta } = o, p = alpha + beta, den = 1 - p * p - 2 * alpha * alpha;
    return {
      p, halfLife: p > 0 && p < 1 ? ln(0.5) / ln(p) : Infinity,
      kurt: den > 0 ? 3 * (1 - p * p) / den : Infinity,
      acf1: (1 - 2 * alpha * beta - beta * beta) > 0 ? alpha * (1 - alpha * beta - beta * beta) / (1 - 2 * alpha * beta - beta * beta) : NaN
    };
  }
  function garchSample(o) {
    const g = simGarch(o), sdL = o.volL / sqrt(DAYS), sq = g.r.map(x => x * x);
    const beyond = k => g.r.filter(x => abs(x) > k * sdL).length;
    return { ...g, kurt: kurtosis(g.r), acf1: acf1(sq), acfR: acf1(g.r), n4: beyond(4), n5: beyond(5), normal4: o.n * 2 * ncdf(-4), realised: sd(g.r) * sqrt(DAYS), maxVol: Math.max(...g.vol), minVol: Math.min(...g.vol) };
  }
  /* days per ten years (2,520 trading days) beyond 3, 4 and 5 long-run standard deviations: the normal distribution
     against the default GARCH, averaged over `reps` simulated decades (seeds 1000, 1001, …) */
  function tailCounts(reps) {
    const D = DEFAULTS.garch, sdL = D.volL / sqrt(DAYS), cnt = [0, 0, 0];
    for (let s = 0; s < reps; s++) { const g = simGarch({ ...D, seed: 1000 + s }); for (const x of g.r) [3, 4, 5].forEach((m, i) => { if (abs(x) > m * sdL) cnt[i]++; }); }
    return { garch: cnt.map(c => c / reps), normal: [3, 4, 5].map(m => 2520 * 2 * ncdf(-m)) };
  }
  /* average annualised variance over the next T days given today's annualised vol v0 (GARCH forecast), and the
     variance expected on day `start` onwards: sigma²(t) = L + (v0² − L) p^t */
  function avgVarForecast(v0, volL, p, start, T) {
    const L = volL * volL, w = abs(1 - p) < 1e-12 ? 1 : Math.pow(p, start) * (1 - Math.pow(p, T)) / (T * (1 - p));
    return L + (v0 * v0 - L) * w;
  }

  /* ───── Black–Scholes (forward form, for the strip and the straddle) ───── */
  function bs(o) {
    const { S, K, T, r = 0, sigma, right = 'C' } = o;
    if (!(T > 1e-10) || !(sigma > 0)) return Math.max(right === 'C' ? S - K : K - S, 0);
    const v = sigma * sqrt(T), d1 = (ln(S / K) + (r + sigma * sigma / 2) * T) / v, d2 = d1 - v;
    return right === 'C' ? S * ncdf(d1) - K * exp(-r * T) * ncdf(d2) : K * exp(-r * T) * ncdf(-d2) - S * ncdf(-d1);
  }
  const straddle = (S, sigma, T, r) => bs({ S, K: S, T, r, sigma, right: 'C' }) + bs({ S, K: S, T, r, sigma, right: 'P' });

  /* ───── ch4: the VIX formula on a strip ───── */
  const smile = (o, K) => Math.max(0.05, o.atm - o.skew * ln(K / o.F) + o.curv * Math.pow(ln(K / o.F), 2));
  function strip(o) {
    const { F, T, r, range, dK } = o, Ks = [];
    for (let K = Math.ceil(F * (1 - range) / dK) * dK; K <= F * (1 + range) + 1e-9; K += dK) Ks.push(+K.toFixed(6));
    let K0 = Ks[0]; for (const K of Ks) if (K <= F) K0 = K;
    const S = F * exp(-r * T), er = exp(r * T), rows = [];
    let sum = 0;
    Ks.forEach((K, i) => {
      const iv = smile(o, K), put = bs({ S, K, T, r, sigma: iv, right: 'P' }), call = bs({ S, K, T, r, sigma: iv, right: 'C' });
      const Q = K < K0 ? put : K > K0 ? call : (put + call) / 2;
      const dk = i === 0 ? Ks[1] - K : i === Ks.length - 1 ? K - Ks[i - 1] : (Ks[i + 1] - Ks[i - 1]) / 2;
      const c = dk / (K * K) * er * Q; sum += c; rows.push({ K, iv, Q, c });
    });
    const v2 = 2 / T * sum - 1 / T * Math.pow(F / K0 - 1, 2);
    const part = f => rows.filter(f).reduce((s, q) => s + q.c, 0) / sum;
    return { rows, K0, index: sqrt(Math.max(v2, 0)), atmIv: smile(o, F), putShare: part(q => q.K < F), farShare: part(q => q.K < 0.9 * F) };
  }

  /* ───── ch5: a monthly short-straddle book ───── */
  /* realised monthly vol sigma_t = volBar·exp(x_t), x_t = phi·x_{t−1} + eta·eps. The straddle is struck at the money and
     priced at E[sigma_t | x_{t−1}] + premium (Black–Scholes, one month, zero rate); the jump is not in the price. In a
     crash month (probability crashes/120) the month's return also gets the jump. P&L per 100 of underlying. */
  function vrpBook(o) {
    const { volBar, phi, eta, premium, crashes, jump, months, seed } = o, z = gauss(seed), u = rng(seed * 7 + 1), T = 1 / 12;
    let x = 0; const rows = [];
    for (let t = 0; t < months; t++) {
      const fair = volBar * exp(phi * x + eta * eta / 2), imp = fair + premium;
      x = phi * x + eta * z(); const sig = volBar * exp(x);
      const crash = u() < crashes / 120;
      const ret = sig * sqrt(T) * z() - sig * sig * T / 2 + (crash ? ln(1 + jump) : 0);
      const prem = straddle(100, imp, T, 0), ST = 100 * exp(ret), pnl = prem - abs(ST - 100);
      rows.push({ imp, sig, crash, ret, prem, pnl });
    }
    const pn = rows.map(q => q.pnl), cum = []; let c = 0; for (const p of pn) { c += p; cum.push(c); }
    let peak = 0, dd = 0; for (const v of cum) { peak = Math.max(peak, v); dd = Math.min(dd, v - peak); }
    const worst = Math.min(...pn), avg = mean(pn), wins = pn.filter(p => p > 0).length / pn.length;
    const avgPos = mean(pn.filter(p => p > 0));
    return { rows, cum, avg, wins, worst, total: c, maxDD: dd, avgImp: mean(rows.map(q => q.imp)), avgSig: mean(rows.map(q => q.sig)), crashCount: rows.filter(q => q.crash).length, worstInWins: avgPos > 0 ? -worst / avgPos : NaN, avgPrem: mean(rows.map(q => q.prem)) };
  }

  /* ───── ch6: term structure, VIX futures, roll and a shock ───── */
  /* half-life h days → daily persistence p = 0.5^(1/h). Implied variance mean-reverts to (volL + premium)². */
  function curve(o, v0) {
    const v = v0 == null ? o.v0 : v0, p = Math.pow(0.5, 1 / o.halfLife), q = o.volL + o.premium, W = o.window;
    const ivT = T => sqrt(avgVarForecast(v, q, p, 0, T));
    const fut = tau => sqrt(avgVarForecast(v, q, p, tau, W));
    return { p, q, vix: ivT(W), ivT, fut, f1: fut(W), f2: fut(2 * W) };
  }
  function termModel(o) {
    const a = curve(o), roll = 1 - a.vix / a.f1, rollYear = 1 - Math.pow(1 - roll, 12);
    const b = curve(o, o.v0 * o.shock), futMove = b.f1 / a.f1 - 1;
    return { a, b, roll, rollYear, futMove, vixMove: b.vix / a.vix - 1, inverse: Math.max(-1, -futMove), slope: a.f2 - a.vix };
  }
  /* a daily-rebalanced −1x product over a sequence of daily futures moves */
  function inversePath(moves) { let v = 1; const out = [v]; for (const m of moves) { v = Math.max(0, v * (1 - m)); out.push(v); } return out; }

  /* ───── ch8: leverage and volatility drag ───── */
  function dragRun(o) {
    const n = o.years * DAYS, dr = o.r / DAYS, dmu = o.mu / DAYS;
    const shocks = o.cluster === 'garch' ? simGarch({ volL: o.vol, alpha: 0.09, beta: 0.89, n, seed: o.seed }).r : (() => { const z = gauss(o.seed), a = []; const s = o.vol / sqrt(DAYS); for (let i = 0; i < n; i++) a.push(s * z()); return a; })();
    let w1 = 1, wL = 1; const P1 = [[0, 0]], PL = [[0, 0]]; let dead = false;
    for (let i = 0; i < n; i++) {
      const R = dmu + shocks[i], RL = dr + o.L * (R - dr);
      w1 *= 1 + R; if (!dead) { wL *= 1 + RL; if (wL <= 0) { wL = 0; dead = true; } }
      if ((i + 1) % 5 === 0) { P1.push([(i + 1) / DAYS, ln(w1)]); PL.push([(i + 1) / DAYS, wL > 0 ? ln(wL) : null]); }
    }
    const g = w => (w > 0 ? Math.pow(w, 1 / o.years) - 1 : -1);
    /* the same formula fed with this path's own annualised mean and volatility (log growth per year) */
    const realised = sd(shocks) * sqrt(DAYS), muHat = o.mu + mean(shocks) * DAYS, path = { ...o, mu: muHat, vol: realised };
    return { P1, PL, w1, wL, cagr1: g(w1), cagrL: g(wL), log1: ln(w1) / o.years, logL: wL > 0 ? ln(wL) / o.years : -Infinity,
      formula1: logGrowth(o, 1), formulaL: logGrowth(o, o.L), path1: logGrowth(path, 1), pathL: logGrowth(path, o.L), realised, muHat, dead };
  }
  /* continuous-time growth rate of a daily-rebalanced L× position: r + L(mu − r) − L²sigma²/2 (log growth) */
  const logGrowth = (o, L) => o.r + L * (o.mu - o.r) - L * L * o.vol * o.vol / 2;
  const bestL = o => (o.mu - o.r) / (o.vol * o.vol);

  return { fmt, ncdf, npdf, rng, gauss, mean, sd, kurtosis, acf1, DAYS, DEFAULTS, simDays, ccVol, pkVol, estimators, theory, ZETA3,
    varianceRatio, dailyFromAnnual, garchParams, simGarch, garchTheory, garchSample, tailCounts, avgVarForecast, bs, straddle, smile, strip,
    vrpBook, curve, termModel, inversePath, dragRun, logGrowth, bestL };
}));
