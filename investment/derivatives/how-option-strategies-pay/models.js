/* What an option strategy is really betting on: pure models (UMD: page and node).
   - Black–Scholes–Merton prices (European, continuous dividend yield q) for every option leg (Black and Scholes 1973,
     Merton 1973). Units: T in years, sigma per year, prices per share; a contract is 100 shares.
   - A position is a list of legs { kind: 'C' | 'P' | 'S' (stock) | 'B' (a zero-coupon bond paying K at expiry), K, qty,
     dte (days to that leg's expiry), iv (optional: that leg's own implied vol) }. qty is in contracts (stock: 1 = 100).
   - value(): the position marked by Black–Scholes at a price S after `elapsed` days; a leg past its expiry is worth
     its intrinsic value. The "expiry" curve of a position is its value at the FIRST expiry (calendars keep the back
     leg priced by Black–Scholes).
   - For single-expiry positions the expiry payoff is piecewise linear in S; segments() returns its pieces. Under a
     log-normal price (drift mu, volatility s) the probability of profit, the mean win and loss and the expected P&L
     are then exact (no simulation): E[S·1{a<S<b}] has a closed form. P&L carries the opening cost to expiry at the
     risk-free rate (cost × e^{rT}), so that with mu = r and s = implied vol every position's expected P&L is zero.
   - margin(): buying power under two simple account rules: cash-secured / defined risk (the maximum loss is set aside)
     and a Reg T style margin account (50% of stock; the common naked-option percentage rule). Broker rules differ.
   - earlyCall(): the night before an ex-dividend date, is an in-the-money call worth exercising? Exercise gives S − K;
     holding gives a call on the ex-dividend stock (S − D). With no further dividend before expiry the American call
     after the ex-date is worth its European value, so the comparison is exact within Black–Scholes. The call's time
     value splits by put–call parity into the same-strike put plus the interest on K.
   Every number the essay states is produced here (through bindings.cjs) and re-derived by tests/models.cjs. */
(function (root, factory) {
  const M = factory();
  if (typeof module === 'object' && module.exports) module.exports = M; else root.StrategyModels = M;
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const sqrt = Math.sqrt, ln = Math.log, exp = Math.exp, abs = Math.abs, PI = Math.PI;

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

  /* the running example: the same as the sibling essays (an underlying at 500, 30 days, sigma 20%, r 3%, no dividend) */
  const DEFAULTS = { S: 500, dte: 30, sigma: 0.2, r: 0.03, q: 0 };

  function bs(o) {
    const { S, K, T, r = 0.03, q = 0, sigma, right = 'C' } = o, C = right === 'C';
    if (!(T > 1e-10)) { const v = Math.max(C ? S - K : K - S, 0); return { price: v, delta: C ? (S > K ? 1 : 0) : (S < K ? -1 : 0), pItm: (C ? S > K : S < K) ? 1 : 0 }; }
    const v = sigma * sqrt(T), d1 = (ln(S / K) + (r - q + sigma * sigma / 2) * T) / v, d2 = d1 - v, dq = exp(-q * T), dr = exp(-r * T);
    return C ? { price: S * dq * ncdf(d1) - K * dr * ncdf(d2), delta: dq * ncdf(d1), pItm: ncdf(d2) }
             : { price: K * dr * ncdf(-d2) - S * dq * ncdf(-d1), delta: -dq * ncdf(-d1), pItm: ncdf(-d2) };
  }

  /* ── positions ── */
  const L = (kind, K, qty, dte, extra) => Object.assign({ kind, K, qty, dte: dte == null ? 30 : dte }, extra || {});
  const STRATS = {
    stock: [L('S', 0, 1)],
    longcall: [L('C', 500, 1)],
    longput: [L('P', 500, 1)],
    shortput: [L('P', 490, -1)],
    cc: [L('S', 0, 1), L('C', 520, -1)],
    protput: [L('S', 0, 1), L('P', 480, 1)],
    collar: [L('S', 0, 1), L('P', 480, 1), L('C', 520, -1)],
    synth: [L('C', 500, 1), L('P', 500, -1)],
    bullcall: [L('C', 500, 1), L('C', 520, -1)],
    bullput: [L('P', 490, -1), L('P', 480, 1)],
    straddle: [L('C', 500, 1), L('P', 500, 1)],
    strangle: [L('P', 480, 1), L('C', 520, 1)],
    shortstrangle: [L('P', 480, -1), L('C', 520, -1)],
    condor: [L('P', 470, 1), L('P', 480, -1), L('C', 520, -1), L('C', 530, 1)],
    fly: [L('C', 480, 1), L('C', 500, -2), L('C', 520, 1)],
    ironfly: [L('P', 480, 1), L('P', 500, -1), L('C', 500, -1), L('C', 520, 1)],
    ratio: [L('C', 500, 1), L('C', 520, -2)],
    calendar: [L('C', 500, -1, 30), L('C', 500, 1, 60)],
    diagonal: [L('C', 520, -1, 30), L('C', 500, 1, 60)]
  };
  /* the first expiry in days (a position of stock alone is measured over the example's 30 days) */
  const firstExpiry = legs => { const d = legs.filter(l => l.kind === 'C' || l.kind === 'P' || l.kind === 'B').map(l => l.dte); return d.length ? Math.min(...d) : DEFAULTS.dte; };
  /* value of one leg at price S after `el` days (per share) */
  function legValue(l, o, S, el) {
    if (l.kind === 'S') return S;
    const T = Math.max(l.dte - el, 0) / 365;
    if (l.kind === 'B') return l.K * exp(-o.r * T);
    return bs({ S, K: l.K, T, r: o.r, q: o.q || 0, sigma: l.iv != null ? l.iv : o.sigma, right: l.kind }).price;
  }
  /* whole position in dollars (× 100 per contract) */
  function value(legs, o, S, el) { let v = 0; for (const l of legs) v += 100 * l.qty * legValue(l, o, S, el || 0); return v; }
  const cost = (legs, o) => value(legs, o, o.S, 0);
  /* P&L at price S after `el` days, against the opening cost (no interest: what a broker shows) */
  const pnl = (legs, o, S, el) => value(legs, o, S, el) - cost(legs, o);

  /* expiry payoff of a single-expiry position at S (dollars), its slope, and the pieces between strikes */
  function payoff(legs, S) {
    let v = 0;
    for (const l of legs) {
      const m = 100 * l.qty;
      if (l.kind === 'S') v += m * S; else if (l.kind === 'B') v += m * l.K;
      else v += m * Math.max(l.kind === 'C' ? S - l.K : l.K - S, 0);
    }
    return v;
  }
  function kinks(legs) { return [...new Set(legs.filter(l => l.kind === 'C' || l.kind === 'P').map(l => l.K))].sort((a, b) => a - b); }
  /* segments [a, b) on which payoff = alpha + beta·S */
  function segments(legs) {
    const ks = kinks(legs), pts = [0, ...ks, Infinity], out = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1], x0 = isFinite(b) ? (a + b) / 2 : a + 1, x1 = x0 + 0.5;
      const beta = (payoff(legs, x1) - payoff(legs, x0)) / 0.5, alpha = payoff(legs, x0) - beta * x0;
      out.push({ a, b, alpha, beta });
    }
    return out;
  }
  /* summary of a single-expiry position at expiry: cost, max profit and loss (±Infinity when unbounded), breakevens.
     carry = true measures P&L against cost × e^{rT} (the cost carried to expiry). */
  function summary(legs, o, carry) {
    const T = firstExpiry(legs) / 365, c = cost(legs, o), cT = carry ? c * exp(o.r * T) : c, segs = segments(legs);
    let maxP = -Infinity, maxL = Infinity; const be = [];
    for (const s of segs) {
      const fa = s.alpha + s.beta * s.a - cT, fb = isFinite(s.b) ? s.alpha + s.beta * s.b - cT : (s.beta > 1e-9 ? Infinity : s.beta < -1e-9 ? -Infinity : s.alpha - cT);
      maxP = Math.max(maxP, fa, fb); maxL = Math.min(maxL, fa, fb);
      if (abs(s.beta) > 1e-9) { const x = (cT - s.alpha) / s.beta; if (x > s.a + 1e-9 && x < s.b - 1e-9) be.push(x); }
    }
    return { cost: c, costT: cT, maxProfit: maxP, maxLoss: maxL, breakevens: be, T };
  }

  /* ── a log-normal price at the first expiry: ln S_T ~ N(ln S0 + (mu − s²/2)T, s²T) ── */
  function lognormal(S0, mu, s, T) {
    const m = ln(S0) + (mu - s * s / 2) * T, v = s * sqrt(T), mean = exp(m + v * v / 2);
    const cdf = x => x <= 0 ? 0 : !isFinite(x) ? 1 : ncdf((ln(x) - m) / v);
    const pS = x => x <= 0 ? 0 : !isFinite(x) ? mean : mean * ncdf((ln(x) - m - v * v) / v); // E[S·1{S<x}]
    const pdf = x => x <= 0 ? 0 : npdf((ln(x) - m) / v) / (x * v);
    const quantile = p => { let lo = -12, hi = 12; for (let i = 0; i < 100; i++) { const z = (lo + hi) / 2; if (ncdf(z) < p) lo = z; else hi = z; } return exp(m + v * (lo + hi) / 2); };
    return { m, v, mean, cdf, pS, pdf, quantile, median: exp(m) };
  }
  /* exact probability of profit, mean win, mean loss and expected P&L of a single-expiry position.
     world = { mu, s } is the real-world drift and volatility; options are priced at o.sigma. costLeg = $ per contract
     per leg (half-spread + fee), charged once on opening. */
  function odds(legs, o, world, costLeg) {
    const T = firstExpiry(legs) / 365, D = lognormal(o.S, world.mu, world.s, T);
    const nLeg = legs.filter(l => l.kind === 'C' || l.kind === 'P').reduce((a, l) => a + abs(l.qty), 0);
    const fees = (costLeg || 0) * nLeg, cT = (cost(legs, o) + fees) * exp(o.r * T);
    let pWin = 0, eWin = 0, eLoss = 0;
    for (const s of segments(legs)) {
      // split the segment where the P&L (alpha − cT) + beta·S changes sign
      const cuts = [s.a]; if (abs(s.beta) > 1e-12) { const x = (cT - s.alpha) / s.beta; if (x > s.a && x < s.b) cuts.push(x); } cuts.push(s.b);
      for (let i = 0; i < cuts.length - 1; i++) {
        const a = cuts[i], b = cuts[i + 1], P = D.cdf(b) - D.cdf(a), ES = D.pS(b) - D.pS(a), e = (s.alpha - cT) * P + s.beta * ES;
        const mid = isFinite(b) ? (a + b) / 2 : a * 2 + 1, win = s.alpha - cT + s.beta * mid > 0;
        if (win) { pWin += P; eWin += e; } else eLoss += e;
      }
    }
    return { pop: pWin, ev: eWin + eLoss, avgWin: pWin > 0 ? eWin / pWin : 0, avgLoss: pWin < 1 ? eLoss / (1 - pWin) : 0, fees, costT: cT, T, dist: D };
  }
  /* the broker's "probability of profit": the same calculation under the pricing measure (mu = r, s = implied vol) */
  const brokerPop = (legs, o) => odds(legs, o, { mu: o.r, s: o.sigma }, 0).pop;

  /* ── buying power ── */
  /* Reg T style requirement for ONE uncovered short option contract (dollars): premium + max(20% of the underlying −
     the out-of-the-money amount, 10% of the underlying for a call or of the strike for a put). Typical; brokers vary. */
  function nakedReq(l, o) {
    const p = bs({ S: o.S, K: l.K, T: l.dte / 365, r: o.r, sigma: l.iv != null ? l.iv : o.sigma, right: l.kind }).price;
    const otm = Math.max(l.kind === 'C' ? l.K - o.S : o.S - l.K, 0), floor = 0.1 * (l.kind === 'C' ? o.S : l.K);
    return 100 * (p + Math.max(0.2 * o.S - otm, floor));
  }
  /* buying power used. mode 'cash': the most the position can lose at expiry is set aside (cash-secured puts, covered
     calls paid in full, spreads at their width); unbounded losses fall back to the margin rule. mode 'margin': stock at
     50%; defined-risk option positions at their maximum loss; naked shorts by nakedReq (a strangle: the larger side plus
     the other side's premium). */
  function margin(legs, o, mode) {
    const sm = summary(legs, o, false), stock = legs.filter(l => l.kind === 'S').reduce((a, l) => a + l.qty, 0);
    const optCost = cost(legs.filter(l => l.kind !== 'S'), o);
    if (stock > 0) return mode === 'cash' ? Math.max(-sm.maxLoss, 0) : 0.5 * 100 * stock * o.S + optCost;
    if (isFinite(sm.maxLoss) && mode === 'cash') return Math.max(-sm.maxLoss, 0);
    // margin account: long options are paid in full; a spread (short legs covered by long legs) at its maximum loss;
    // only positions made of naked short options (no long legs) carry the percentage rule
    const opt = l => l.kind === 'C' || l.kind === 'P';
    const shorts = legs.filter(l => opt(l) && l.qty < 0), longs = legs.filter(l => opt(l) && l.qty > 0);
    if (!shorts.length) return Math.max(optCost, 0);
    if (longs.length) return isFinite(sm.maxLoss) ? Math.max(-sm.maxLoss, 0) : NaN; // ratio spreads: not modelled
    const req = shorts.map(l => ({ r: nakedReq(l, o) * abs(l.qty), p: 100 * abs(l.qty) * legValue(l, o, o.S, 0) })).sort((a, b) => b.r - a.r);
    // the requirement is the larger side's plus the other short legs' premiums (a short strangle under the common rule);
    // the premiums received count toward it, so the investor's own money tied up is the requirement less all premiums
    const all = req.reduce((a, x) => a + x.p, 0);
    return req[0].r + req.slice(1).reduce((a, x) => a + x.p, 0) - all;
  }

  /* ── ch2: a synthetic-equivalence check. recipe = { stock, call, put, bond } in units (−1, 0, +1) at one strike K ── */
  const TARGETS = {
    stock: { stock: 1, call: 0, put: 0, bond: 0 },
    call: { stock: 0, call: 1, put: 0, bond: 0 },
    put: { stock: 0, call: 0, put: 1, bond: 0 },
    shortput: { stock: 0, call: 0, put: -1, bond: 0 },
    cc: { stock: 1, call: -1, put: 0, bond: 0 },
    protput: { stock: 1, call: 0, put: 1, bond: 0 }
  };
  const recipeLegs = (r, K) => [L('S', 0, r.stock), L('C', K, r.call), L('P', K, r.put), L('B', K, r.bond)].filter(l => l.qty !== 0);
  /* compare two recipes: the largest payoff gap over S in [0, 3K] and today's prices (dividend yield q lowers the stock
     leg's forward but not its spot price, so a synthetic built from options misses the dividends) */
  function synthCheck(target, recipe, o) {
    const A = recipeLegs(target, o.K), B = recipeLegs(recipe, o.K), oo = { ...o, S: o.S };
    let gap = 0; for (let S = 0; S <= 3 * o.K; S += o.K / 50) gap = Math.max(gap, abs(payoff(A, S) - payoff(B, S)));
    const cA = cost(A, oo), cB = cost(B, oo);
    return { gap, same: gap < 1e-6, costTarget: cA, costRecipe: cB, diff: cB - cA };
  }

  /* ── ch9: the short call of a spread, the night before an ex-dividend date ── */
  function earlyCall(o) {
    const { S, K, dte, sigma, r, D } = o, T = dte / 365, S1 = S - D;
    const hold = bs({ S: S1, K, T, r, sigma, right: 'C' }).price, ex = S - K;
    const put = bs({ S: S1, K, T, r, sigma, right: 'P' }).price, interest = K * (1 - exp(-r * T));
    const tv = hold - Math.max(S1 - K, 0); // time value after the ex-date
    return { ex, hold, tv, put, interest, exercise: ex > hold, D };
  }
  /* the lowest stock price at which exercise before the ex-date pays (bisection; Infinity if none below 3K) */
  function criticalS(o) {
    const f = S => earlyCall({ ...o, S }).ex - earlyCall({ ...o, S }).hold;
    let lo = o.K + o.D, hi = 3 * o.K; if (f(hi) <= 0) return Infinity; if (f(lo) > 0) return lo;
    for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (f(m) > 0) hi = m; else lo = m; }
    return (lo + hi) / 2;
  }

  return { fmt, ncdf, npdf, DEFAULTS, bs, L, STRATS, firstExpiry, legValue, value, cost, pnl, payoff, kinks, segments, summary, lognormal, odds, brokerPop, nakedReq, margin, TARGETS, recipeLegs, synthCheck, earlyCall, criticalS };
}));
