/* How long will the money last: pure models (UMD: page and node). Money is in units of one year's spending (or one
   year's income, where said); returns and rates are real (after inflation), decimals a year, unless a name says
   nominal. Every parameter here is a labelled assumption chosen to show a mechanism, not an estimate of any market,
   country or product. Standard results used: the life-cycle budget constraint (Modigliani and Brumberg 1954); the
   annuity formula run forwards and backwards; deterministic depletion n = −ln(1 − rW/c)/ln(1 + r); lognormal Monte
   Carlo for withdrawals (as in Bengen 1994 / Cooley–Hubbard–Walz 1998, but simulated, not historical); the
   Gompertz law of mortality (Gompertz 1825; parameterised by modal age m and dispersion b as in Milevsky's
   textbooks); actuarial annuity factor a_x = Σ v^t·tp_x and money's worth (Mitchell, Poterba, Warshawsky and
   Brown 1999); Yaari (1965) full annuitisation; exponential spell lengths for an emergency buffer; lump sum against
   equal instalments on the same lognormal paths. */
(function (root, factory) {
  const M = factory();
  if (typeof module === 'object' && module.exports) module.exports = M; else root.MoneyLastModels = M;
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const sqrt = Math.sqrt, ln = Math.log, exp = Math.exp, pow = Math.pow;

  /* ───── helpers ───── */
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function gauss(R) { let u = 0, v = 0; while (u === 0) u = R(); while (v === 0) v = R(); return sqrt(-2 * ln(u)) * Math.cos(2 * Math.PI * v); }
  function fmt(x, d) {
    if (!isFinite(x)) return x > 0 ? '∞' : x < 0 ? '−∞' : '—';
    d = d == null ? 0 : d; let s = Math.abs(x).toFixed(d);
    if (+s === 0) return s;
    const [i, f] = s.split('.'); s = i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : '');
    return (x < 0 ? '−' : '') + s;
  }
  const sum = a => a.reduce((s, v) => s + v, 0);
  const mean = a => sum(a) / a.length;
  const sd = a => { const m = mean(a); return sqrt(sum(a.map(x => (x - m) * (x - m))) / (a.length - 1)); };
  const quant = (arr, q) => { const a = arr.slice().sort((x, y) => x - y), i = (a.length - 1) * q, lo = Math.floor(i), hi = Math.ceil(i); return a[lo] + (a[hi] - a[lo]) * (i - lo); };
  const median = a => quant(a, 0.5);
  const geo = a => exp(mean(a.map(r => ln(1 + r)))) - 1;           // geometric mean of simple returns
  /* lognormal annual return with arithmetic mean m and standard deviation s of the simple return */
  function lnParams(m, s) { const v = ln(1 + (s * s) / ((1 + m) * (1 + m))); return { mu: ln(1 + m) - v / 2, sig: sqrt(v) }; }

  /* ───── ch1 and ch8: the lifetime budget ─────
     FV of a level saving at the end of each of Nw working years; PV at retirement of a level spending over Nr
     years. Budget: s·FV(Nw) = (1 − s − p)·PV(Nr), with income 1 a year, spending (1 − s) before and after retirement,
     and a pension p (share of income) paid from outside. → s = (1 − p)·PV/(FV + PV). */
  const fvA = (r, n) => Math.abs(r) < 1e-12 ? n : (pow(1 + r, n) - 1) / r;
  const pvA = (r, n) => Math.abs(r) < 1e-12 ? n : (1 - pow(1 + r, -n)) / r;
  function lifetime(o) {
    const Nw = o.Nw, Nr = o.Nr, r = o.r, p = o.p || 0, FV = fvA(r, Nw), PV = pvA(r, Nr);
    const s = Math.max(0, (1 - p) * PV / (FV + PV));
    return { s, FV, PV, pot: s * FV, spend: 1 - s, gap: Math.max(0, 1 - s - p) };
  }
  /* the same identity at age 0 of working life: PV(income) = PV(consumption), both discounted to the start */
  function lifetimePV(o) {
    const L = lifetime(o), r = o.r, d = n => pow(1 + r, -n);
    const pvInc = pvA(r, o.Nw) + (o.p || 0) * pvA(r, o.Nr) * d(o.Nw);
    const pvCon = (1 - L.s) * (pvA(r, o.Nw) + pvA(r, o.Nr) * d(o.Nw));
    return { pvInc, pvCon, s: L.s };
  }

  /* ───── ch2: years to a target ─────
     W_t = W_{t−1}(1 + r) + s, starting at 0, income 1 a year; target = (1 − s)/w (spending over a withdrawal rate).
     n = ln(1 + r(1 − s)/(s·w))/ln(1 + r); at r = 0, n = (1 − s)/(s·w). */
  function yearsToTarget(s, r, w) {
    if (s <= 0) return Infinity; if (s >= 1) return 0;
    const T = (1 - s) / w;
    return Math.abs(r) < 1e-12 ? T / s : ln(1 + r * T / s) / ln(1 + r);
  }

  /* ───── ch3: real against nominal ───── */
  const realRate = (i, pi) => (1 + i) / (1 + pi) - 1;                 // Fisher, exact
  const purchasing = (pi, n) => pow(1 + pi, -n);                       // real value of 1 nominal after n years
  const nominalNeeded = (pi, n) => pow(1 + pi, n);                     // nominal amount with the same real value

  /* ───── ch4: the withdrawal problem ─────
     W_t = W_{t−1}(1 + r) − c, spending c at the end of each year. With W0 = K·c (K years of spending):
     n = −ln(1 − rK)/ln(1 + r) if rK < 1, else ∞ (the interest pays the spending). Run backwards (the annuity
     formula): the level spending that lasts exactly n years is c/W0 = r/(1 − (1 + r)^−n). */
  function depleteYears(K, r) {
    if (Math.abs(r) < 1e-12) return K;
    if (r * K >= 1) return Infinity;
    return -ln(1 - r * K) / ln(1 + r);
  }
  const rateFor = (r, n) => 1 / pvA(r, n);                             // withdrawal rate that lasts n years exactly
  function pathFixed(K, r, years) { const o = [K]; let W = K; for (let t = 1; t <= years; t++) { W = W * (1 + r) - 1; o.push(W); if (W <= 0) break; } return o; }
  /* random returns: lognormal with arithmetic mean m and sd s; trials paths of up to Hmax years.
     Returns depletion years (Infinity if never within Hmax), and the 10/50/90 % wealth fan per year. */
  function withdrawSim(o) {
    const { K, m, s, trials, seed } = o, Hmax = o.Hmax || 60, P = lnParams(m, s), R = rng(seed), dep = [], W = [];
    for (let k = 0; k < trials; k++) {
      let w = K, d = Infinity; const row = [w];
      for (let t = 1; t <= Hmax; t++) { if (w > 0) { w = w * exp(P.mu + P.sig * gauss(R)) - 1; if (w <= 0) { w = 0; if (d === Infinity) d = t; } } row.push(w); }
      dep.push(d); W.push(row);
    }
    const fan = []; for (let t = 0; t <= Hmax; t++) { const col = W.map(r => r[t]); fan.push([quant(col, 0.1), quant(col, 0.5), quant(col, 0.9)]); }
    const pRun = H => dep.filter(d => d <= H).length / trials;
    return { dep, fan, pRun, show: W.slice(0, 40) };
  }

  /* ───── ch5: sequence risk ─────
     One fixed set of 30 annual real returns: 30 seeded normal draws, standardised to an exact arithmetic mean of
     5 % and standard deviation of 12 % (a labelled assumption, not a market history). */
  const SEQ = (() => {
    const R = rng(20261202), z = []; for (let i = 0; i < 30; i++) z.push(gauss(R));
    const zm = mean(z), zs = sd(z);
    return z.map(x => +(0.05 + 0.12 * (x - zm) / zs).toFixed(4));
  })();
  function runSeq(rets, K, withdraw) {           // returns wealth path and depletion year (Infinity if it lasts)
    let W = K; const path = [W]; let d = Infinity;
    for (let t = 0; t < rets.length; t++) { W = W * (1 + rets[t]) - (withdraw ? 1 : 0); if (W <= 0 && d === Infinity) { d = t + 1; W = 0; } path.push(Math.max(0, W)); if (W <= 0) W = 0; }
    return { path, end: path[path.length - 1], dep: d };
  }
  /* after the 30 years run out the returns repeat their geometric mean, so "how many years it lasts" is defined;
     capped at LAST_CAP (shown as "never runs out") */
  const LAST_CAP = 100;
  function lastsYears(rets, K) {
    const r = runSeq(rets, K, true); if (r.dep !== Infinity) return r.dep;
    const more = depleteYears(r.end, geo(rets));
    return Math.min(LAST_CAP, rets.length + more);
  }
  function shuffle(a, R) { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); const t = b[i]; b[i] = b[j]; b[j] = t; } return b; }
  function seqShuffles(rets, K, trials, seed) {
    const R = rng(seed), years = [], ends = [];
    for (let k = 0; k < trials; k++) { const s = shuffle(rets, R), r = runSeq(s, K, true); ends.push(r.end); years.push(lastsYears(s, K)); }
    return { years, ends, pOut30: years.filter(y => y <= 30).length / trials };
  }
  const worstFirst = rets => rets.slice().sort((a, b) => a - b);
  const bestFirst = rets => rets.slice().sort((a, b) => b - a);

  /* ───── ch6: longevity, Gompertz ─────
     tp_x = exp(e^{(x−m)/b}·(1 − e^{t/b})): the chance someone aged x is alive t years later. m = modal age at death,
     b = dispersion (years). Median remaining life: b·ln(1 + ln2·e^{(m−x)/b}). */
  const GOMP = { m: 88, b: 10 };
  const surv = (x, t, m, b) => exp(exp((x - m) / b) * (1 - exp(t / b)));
  const medianLife = (x, m, b) => b * ln(1 + Math.LN2 * exp((m - x) / b));
  function expLife(x, m, b) { let e = 0; const h = 0.05; for (let t = 0; t < 80; t += h) e += h * (surv(x, t, m, b) + surv(x, t + h, m, b)) / 2; return e; }
  const ageAtSurv = (x, p, m, b) => x + b * ln(1 - ln(p) * exp((m - x) / b));   // age by which the survivors are p

  /* ───── ch7: annuities as pooling ─────
     a_x = Σ_{t≥1} (1 + r)^−t·tp_x: the price of 1 a year for life, paid at the end of each year survived.
     Fair life annuity: W0/a_x a year. Self-insuring to age A: W0·r/(1 − (1 + r)^−(A − x)). */
  function annuityFactor(x, r, m, b) { let a = 0; for (let t = 1; t <= 130 - x; t++) a += pow(1 + r, -t) * surv(x, t, m, b); return a; }
  function annuity(o) {
    const { x, r, m, b } = o, A = o.toAge || 100, dm = o.dm || 0, load = o.load || 0;
    const aPop = annuityFactor(x, r, m, b), aIns = annuityFactor(x, r, m + dm, b);
    const self = rateFor(r, A - x), fair = 1 / aPop, priced = (1 - load) / aIns;
    return { aPop, aIns, self, fair, priced, credit: fair - self, mwr: priced * aPop, pOutlive: surv(x, A - x, m, b) };
  }
  /* a pool of N annuity buyers aged x, each paying 1. The buyers live on the annuitants' curve (modal age m + dm)
     and are priced on it, so each survivor gets c = (1 − load)/a_x(m + dm) at each year end — the "priced" rate of
     annuity(). The fund earns r. Shortfall = the fund goes below zero before the last member dies. */
  function poolSim(o) {
    const { N, x, r, b, load, trials, seed } = o, mm = o.m + (o.dm || 0), a = annuityFactor(x, r, mm, b), c = (1 - load) / a, R = rng(seed);
    const q = []; for (let t = 0; t < 130 - x; t++) q.push(1 - surv(x, t + 1, mm, b) / surv(x, t, mm, b));
    let short = 0; const ends = [];
    for (let k = 0; k < trials; k++) {
      let alive = N, F = N, t = 0, neg = false;
      while (alive > 0 && t < q.length) { let d = 0; for (let i = 0; i < alive; i++) if (R() < q[t]) d++; alive -= d; F = F * (1 + r) - c * alive; if (F < 0) neg = true; t++; }
      if (neg) short++; ends.push(F / N);
    }
    return { pShort: short / trials, ends, c };
  }

  /* ───── ch9: the emergency fund ─────
     A job loss arrives with probability q a year; its length in months is exponential with mean mu. A buffer of B
     months covers the first B months. P(spell > B) = e^{−B/mu}; expected uncovered months per year = q·mu·e^{−B/mu}.
     Holding B months in cash costs B·delta a year (delta = the return given up). With a cost k per uncovered month
     (expensive borrowing, forced sales, cut essentials; in months of spending), total = B·delta + k·q·mu·e^{−B/mu},
     minimised at B* = mu·ln(k·q/delta) when that is positive. */
  function buffer(o) {
    const { B, mu, q, delta, k } = o, pOut = exp(-B / mu), unc = q * mu * pOut, hold = B * delta, cost = hold + k * unc;
    const Bstar = Math.max(0, mu * ln(k * q / delta));
    return { pOut, unc, hold, cost, Bstar };
  }

  /* ───── ch10: regular investing ─────
     Same random monthly paths for both: lump sum invests 1 at once; instalments invest 1/n at the start of each of n
     months and keep the rest in cash at rf. Compare the two after n months (when both are fully invested). */
  function lumpVsDca(o) {
    const { mu, sig, rf, n, trials, seed } = o, R = rng(seed), P = lnParams(mu, sig), dm = P.mu / 12, ds = P.sig / sqrt(12), cf = pow(1 + rf, 1 / 12) - 1;
    const ratio = [];
    for (let k = 0; k < trials; k++) {
      let L = 1, shares = 0, cash = 1, price = 1;
      for (let t = 0; t < n; t++) { const buy = 1 / n; shares += buy / price; cash -= buy; const g = exp(dm + ds * gauss(R)); price *= g; L *= g; cash *= 1 + cf; }
      ratio.push(L / (shares * price + cash));
    }
    return { ratio, pLump: ratio.filter(v => v > 1).length / trials, med: median(ratio), lo: quant(ratio, 0.05), hi: quant(ratio, 0.95) };
  }
  /* equal money each period buys more when the price is low: the average cost is the harmonic mean of the prices */
  function avgCost(prices) { const sh = prices.map(p => 1 / p), cost = prices.length / sum(sh); return { shares: sh, cost, avgPrice: mean(prices) }; }

  /* the states the labs start in and the prose describes (bindings.cjs and app.js read these) */
  const DEFAULTS = {
    ch1: { Nw: 40, Nr: 30, r: 0.02, p: 0 },
    ch2: { s: 0.2, r: 0.03, w: 0.04 },
    ch3: { i: 0.03, pi: 0.03, n: 30 },
    ch4: { K: 25, m: 0.04, s: 0.12, trials: 2000, seed: 4, H: 30 },
    ch5: { K: 20, trials: 2000, seed: 5 },
    ch6: { x: 65, m: 88, b: 10 },
    ch7: { x: 65, r: 0.02, m: 88, b: 10, toAge: 100, dm: 3, load: 0.05, N: 1000, trials: 400, seed: 7 },
    ch8: { Nw: 40, Nr: 30, r: 0.02, p: 0.4 },
    ch9: { B: 3, mu: 4, q: 0.1, delta: 0.03, k: 1 },
    ch10: { mu: 0.06, sig: 0.16, rf: 0.02, n: 12, trials: 4000, seed: 10 }
  };

  return { rng, gauss, fmt, sum, mean, sd, quant, median, geo, lnParams,
    fvA, pvA, lifetime, lifetimePV, yearsToTarget, realRate, purchasing, nominalNeeded,
    depleteYears, rateFor, pathFixed, withdrawSim, SEQ, runSeq, LAST_CAP, lastsYears, shuffle, seqShuffles, worstFirst, bestFirst,
    GOMP, surv, medianLife, expLife, ageAtSurv, annuityFactor, annuity, poolSim, buffer, lumpVsDca, avgCost, DEFAULTS };
}));
