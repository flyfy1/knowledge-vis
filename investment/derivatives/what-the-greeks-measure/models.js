/* What the option Greeks measure: pure models (UMD: page and node).
   - Black–Scholes–Merton prices and Greeks for European calls and puts with a continuous dividend yield q
     (Black and Scholes 1973, Merton 1973). Units: T in years; theta per year (thetaDay = per calendar day);
     vega and rho per 1.00 change (vegaPt, rhoPt = per percentage point). At T <= 0 the option is worth its
     intrinsic value.
   - The risk-neutral log-normal density of the price at expiry (the "cloud" of ch2).
   - A Taylor decomposition of one option's P&L into delta, gamma, theta and vega parts against full repricing (ch4).
   - The theta–gamma identity from the Black–Scholes equation and the break-even daily move (ch5).
   - An event-variance model of implied volatility around an earnings date: total variance = base variance × T plus
     one event variance e², which disappears after the event (ch6).
   - Position Greeks for common strategies, as a broker would show them: per contract of 100 shares, signed (ch8).
   Every number the essay states is produced here (through bindings.cjs) and re-derived by tests/models.cjs. */
(function (root, factory) {
  const M = factory();
  if (typeof module === 'object' && module.exports) module.exports = M; else root.GreeksModels = M;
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

  const DEFAULTS = {
    bs: { S: 500, K: 500, T: 30 / 365, r: 0.03, q: 0, sigma: 0.2, right: 'C' },
    event: { S: 100, K: 100, sigB: 0.3, e: 0.06, dte: 7, r: 0.03 },
    book: { S: 500, T: 30 / 365, r: 0.03, sigma: 0.2 }
  };

  /* Black–Scholes–Merton. Returns price and Greeks for ONE option on ONE share. */
  function bs(o) {
    const { S, K, T, r = 0.03, q = 0, sigma, right = 'C' } = o, C = right === 'C';
    if (!(T > 1e-10)) {
      const itm = C ? S > K : S < K, intr = Math.max(C ? S - K : K - S, 0);
      return { price: intr, intrinsic: intr, delta: itm ? (C ? 1 : -1) : 0, gamma: 0, vega: 0, theta: 0, rho: 0, pItm: itm ? 1 : 0, d1: NaN, d2: NaN, thetaDay: 0, vegaPt: 0, rhoPt: 0 };
    }
    const v = sigma * sqrt(T), d1 = (ln(S / K) + (r - q + sigma * sigma / 2) * T) / v, d2 = d1 - v;
    const dq = exp(-q * T), dr = exp(-r * T), nd1 = npdf(d1);
    const gamma = dq * nd1 / (S * v), vega = S * dq * nd1 * sqrt(T);
    let price, delta, theta, rho, pItm;
    if (C) {
      price = S * dq * ncdf(d1) - K * dr * ncdf(d2); delta = dq * ncdf(d1); pItm = ncdf(d2);
      theta = -S * dq * nd1 * sigma / (2 * sqrt(T)) - r * K * dr * ncdf(d2) + q * S * dq * ncdf(d1);
      rho = K * T * dr * ncdf(d2);
    } else {
      price = K * dr * ncdf(-d2) - S * dq * ncdf(-d1); delta = -dq * ncdf(-d1); pItm = ncdf(-d2);
      theta = -S * dq * nd1 * sigma / (2 * sqrt(T)) + r * K * dr * ncdf(-d2) - q * S * dq * ncdf(-d1);
      rho = -K * T * dr * ncdf(-d2);
    }
    const intrinsic = Math.max(C ? S - K : K - S, 0);
    return { price, intrinsic, delta, gamma, vega, theta, rho, pItm, d1, d2, thetaDay: theta / 365, vegaPt: vega / 100, rhoPt: rho / 100 };
  }
  function impliedVol(o, price) {
    let lo = 1e-4, hi = 5;
    for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (bs({ ...o, sigma: m }).price > price) hi = m; else lo = m; }
    return (lo + hi) / 2;
  }
  /* the Black–Scholes equation as an identity: theta + ½σ²S²Γ + (r − q)SΔ − rV = 0 */
  function pdeResidual(o) { const b = bs(o); return b.theta + 0.5 * o.sigma * o.sigma * o.S * o.S * b.gamma + (o.r - (o.q || 0)) * o.S * b.delta - o.r * b.price; }

  /* the cloud: risk-neutral density of S_T (log-normal), its median, mean (the forward) and P(S_T > K) */
  function cloud(o) {
    const { S, T, r = 0.03, q = 0, sigma } = o, m = ln(S) + (r - q - sigma * sigma / 2) * T, s = sigma * sqrt(T);
    return {
      pdf: x => x <= 0 ? 0 : npdf((ln(x) - m) / s) / (x * s),
      median: exp(m), mean: S * exp((r - q) * T),
      pAbove: K => ncdf((m - ln(K)) / s),
      quantile: p => exp(m + s * probit(p))
    };
  }
  function probit(p) { let lo = -10, hi = 10; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (ncdf(m) < p) lo = m; else hi = m; } return (lo + hi) / 2; }

  /* ch4: P&L of holding one option (qty = +1 long, −1 short) after the price moves dS, `days` pass and vol moves dSig.
     Parts: Δ·dS, ½Γ·dS², Θ·dt, vega·dσ; full = repriced − now. Per share. */
  function explain(o, dS, days, dSig, qty) {
    qty = qty == null ? 1 : qty;
    const a = bs(o), dt = days / 365, b = bs({ ...o, S: o.S + dS, T: Math.max(o.T - dt, 0), sigma: o.sigma + dSig });
    const parts = { delta: a.delta * dS, gamma: 0.5 * a.gamma * dS * dS, theta: a.theta * dt, vega: a.vega * dSig };
    const approx = parts.delta + parts.gamma + parts.theta + parts.vega, full = b.price - a.price;
    const k = x => qty * x;
    return { now: a, then: b, delta: k(parts.delta), gamma: k(parts.gamma), theta: k(parts.theta), vega: k(parts.vega), approx: k(approx), full: k(full), resid: k(full - approx) };
  }
  /* ch5: break-even daily move of a delta-hedged long option: ½Γm² = −Θ·(1/365) */
  function breakeven(o) { const b = bs(o); return b.gamma > 0 ? sqrt(2 * Math.max(-b.thetaDay, 0) / b.gamma) : NaN; }
  /* expected one-day P&L of a delta-hedged LONG option when the stock actually moves with volatility sigR (per share):
     ½ΓS²σR²/365 + Θ/365. Ignores financing (the rV and rSΔ terms), which is small over a day. */
  function hedgedDay(o, sigR) { const b = bs(o); return 0.5 * b.gamma * o.S * o.S * sigR * sigR / 365 + b.thetaDay; }

  /* ch6: event volatility. Before the event the implied vol of an expiry T years away is √(σB² + e²/T). */
  const eventIV = (sigB, e, T) => sqrt(sigB * sigB + e * e / T);
  function earnings(o) {
    const { S, K, sigB, e, dte, r = 0.03, move = 0 } = o, T = dte / 365, T1 = Math.max(dte - 1, 0) / 365;
    const ivPre = eventIV(sigB, e, T), pre = { S, K, T, r, sigma: ivPre };
    const c0 = bs({ ...pre, right: 'C' }), p0 = bs({ ...pre, right: 'P' }), strad0 = c0.price + p0.price;
    const S1 = S * (1 + move), post = { S: S1, K, T: T1, r, sigma: sigB };
    const c1 = bs({ ...post, right: 'C' }), p1 = bs({ ...post, right: 'P' }), strad1 = c1.price + p1.price;
    // the same straddle on the day after with no move: the "crush" alone
    const c1n = bs({ ...post, S, right: 'C' }), p1n = bs({ ...post, S, right: 'P' });
    // the move a straddle buyer needs for the straddle to be worth what was paid, one day after the event
    let lo = 0, hi = 1;
    const val = m => bs({ ...post, S: S * (1 + m), right: 'C' }).price + bs({ ...post, S: S * (1 + m), right: 'P' }).price;
    for (let i = 0; i < 80; i++) { const mid = (lo + hi) / 2; if (val(mid) < strad0) lo = mid; else hi = mid; }
    return { ivPre, ivPost: sigB, strad0, strad1, crush: c1n.price + p1n.price - strad0, pnl: strad1 - strad0, implied: strad0 / S, need: (lo + hi) / 2, vegaPre: c0.vega + p0.vega };
  }

  /* ch8: strategies. A leg is { kind: 'C' | 'P' | 'S' (stock), K, qty }. qty is in contracts (stock: 1 = 100 shares). */
  const STRATS = {
    stock: [{ kind: 'S', qty: 1 }],
    longcall: [{ kind: 'C', K: 500, qty: 1 }],
    csp: [{ kind: 'P', K: 490, qty: -1 }],
    cc: [{ kind: 'S', qty: 1 }, { kind: 'C', K: 510, qty: -1 }],
    bullput: [{ kind: 'P', K: 490, qty: -1 }, { kind: 'P', K: 480, qty: 1 }],
    straddle: [{ kind: 'C', K: 500, qty: 1 }, { kind: 'P', K: 500, qty: 1 }],
    shortstrad: [{ kind: 'C', K: 500, qty: -1 }, { kind: 'P', K: 500, qty: -1 }],
    condor: [{ kind: 'P', K: 470, qty: 1 }, { kind: 'P', K: 480, qty: -1 }, { kind: 'C', K: 520, qty: -1 }, { kind: 'C', K: 530, qty: 1 }]
  };
  /* Position Greeks per the whole position (× 100 shares per contract), with the cost of opening it at S0 */
  function book(legs, o, S0) {
    const out = { value: 0, delta: 0, gamma: 0, thetaDay: 0, vegaPt: 0, rhoPt: 0 };
    for (const L of legs) {
      if (L.kind === 'S') { out.value += 100 * L.qty * o.S; out.delta += 100 * L.qty; continue; }
      const b = bs({ ...o, K: L.K, right: L.kind }), m = 100 * L.qty;
      out.value += m * b.price; out.delta += m * b.delta; out.gamma += m * b.gamma; out.thetaDay += m * b.thetaDay; out.vegaPt += m * b.vegaPt; out.rhoPt += m * b.rhoPt;
    }
    return out;
  }
  /* P&L of a strategy at price S and time left T, opened at o (S0, T0) */
  function bookPnl(legs, o0, S, T) { const a = book(legs, o0), b = book(legs, { ...o0, S, T }); return b.value - a.value; }

  /* ch9: an overnight gap against a delta-hedged short option (per contract). The hedge is set at S0; the price opens
     at S0·(1+g). Loss = option change − hedge gain, and the gamma-only estimate ½Γ(ΔS)². */
  function gap(o, g) {
    const a = bs(o), S1 = o.S * (1 + g), b = bs({ ...o, S: S1, T: Math.max(o.T - 1 / 365, 0) }), dS = S1 - o.S;
    const loss = 100 * ((b.price - a.price) - a.delta * dS); // short option + long delta shares: P&L = −loss
    return { loss, gammaEst: 100 * 0.5 * a.gamma * dS * dS, dS };
  }

  return { fmt, ncdf, npdf, probit, DEFAULTS, bs, impliedVol, pdeResidual, cloud, explain, breakeven, hedgedDay, eventIV, earnings, STRATS, book, bookPnl, gap };
}));
