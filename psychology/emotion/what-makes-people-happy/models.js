/* How much happiness money buys: the page's models.
   - ch2  log income. Life evaluation (0–10 ladder) L(y) = a + b·log₂(y / y₀): every doubling of income adds b steps.
          b = 0.5 steps per doubling and a = 6 at y₀ = US$50,000 are TUNED (the order of magnitude seen in cross-section
          data, not a fitted estimate). A raise Δ at income y adds b·log₂(1 + Δ/y); the same gain at income y′ needs y′Δ/y.
          An income ratio r is worth b·log₂ r steps; a loss of d steps is offset by the ratio 2^(d/b).
   - ch3  the plateau dispute. Experienced well-being H (in standard-deviation units) for the person at happiness quantile
          q and income y: H = Φ⁻¹(q) + s·x for q ≥ q_U, and Φ⁻¹(q) + s·min(x, 0) for q < q_U, with x = log₂(y / k).
          k = US$100,000 and q_U ≈ 0.2 follow Killingsworth, Kahneman and Mellers 2023 (the least happy ~20% stop
          rising near $100k); s = 0.25 SD per doubling is TUNED. Exact closed forms: mean H = s·x for x < 0 and
          s·x·(1 − q_U) above; the share below a "bad day" line u = Φ⁻¹(u_q) is
          min(q_U, Φ(u − s·min(x, 0))) + max(0, Φ(u − s·x) − q_U).
   - ch4  relative income. U = b·log₂(y) − g·b·log₂(ȳ) + const, ȳ the reference group's average income, g the
          comparison weight (TUNED). Own income alone doubling adds b; everyone's doubling adds b(1 − g); the slope across
          countries is b(1 − g) when people compare within their country and b when they compare with the world.
   - ch5  adaptation. A reference point R follows circumstances x with time constant τ: R ← R + (x − R)(1 − e^(−1/τ)).
          Felt well-being H = ρ·x + (1 − ρ)·D(x − R), D(d) = d for gains and λ·d for losses. For a step of size A > 0 at
          t = 0 (λ = 1): H(t) = A(ρ + (1 − ρ)e^(−t/τ)) exactly at integer t. ρ, τ and λ are TUNED.
   - ch6  the same model in days with an intermittent burden (a share d of days, spread evenly with period 10) against a
          constant one of the same average. With λ = 1 the average deviation over a full period in steady state is exactly
          zero; with λ > 1 the intermittent burden keeps a lasting negative average.
   - ch8  peak–end. A pain profile, piecewise linear in minutes, with an optional mild tail; total = exact area (trapezoids
          on the knots); remembered = w·(peak + end)/2 + (1 − w)·(time-average). The profile is TUNED, shaped like the
          colonoscopy records in Redelmeier and Kahneman 1996.
   Every parameter is chosen for the model (TUNED) unless a comment names a source; BRIEF.md lists the sources.
   UMD: window.HappyModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.HappyModels = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* ───────── helpers ───────── */
  function fmt(x, d) {
    if (!isFinite(x)) return '—';
    d = d == null ? 0 : d;
    let s = Math.abs(x).toFixed(d);
    if (Number(s) === 0) s = (0).toFixed(d);
    const [i, f] = s.split('.');
    const ii = i.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (x < 0 && Number(s) !== 0 ? '−' : '') + ii + (f ? '.' + f : '');
  }
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const log2 = x => Math.log(x) / Math.LN2;
  function Phi(x) { // erfc by the Numerical Recipes Chebyshev fit (fractional error < 1.2e-7)
    const z = Math.abs(x) / Math.SQRT2, t = 1 / (1 + 0.5 * z);
    const r = t * Math.exp(-z * z - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277)))))))));
    return x >= 0 ? 1 - r / 2 : r / 2;
  }
  function PhiInv(p) { // bisection on Phi; |error| < 1e-9 for p in (1e-9, 1 − 1e-9)
    let lo = -9, hi = 9;
    for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (Phi(m) < p) lo = m; else hi = m; }
    return (lo + hi) / 2;
  }

  /* ───────── ch2: the log curve ───────── */
  const CH2 = { a: 6, b: 0.5, y0: 50000, lo: 10000, hi: 500000 }; // TUNED
  const ladder = (y, P) => { P = Object.assign({}, CH2, P); return clamp(P.a + P.b * log2(y / P.y0), 0, 10); };
  const raiseGain = (y, dy, P) => { P = Object.assign({}, CH2, P); return P.b * log2((y + dy) / y); };
  const sameGainRaise = (y, dy, y2) => y2 * dy / y;
  const ratioWorth = (r, P) => Object.assign({}, CH2, P).b * log2(r);
  const offsetRatio = (d, P) => Math.pow(2, d / Object.assign({}, CH2, P).b);
  // Stutzer and Frey 2008: a one-hour (round-trip) commute would need roughly 40% more income to leave life satisfaction unchanged
  const SF = { ratio: 1.4 };
  // Gallup–Healthways (Kahneman and Deaton 2010): emotional measures flatten near US$75,000 a year
  const KD = { plateau: 75000 };

  /* ───────── ch3: the plateau and its resolution ───────── */
  const CH3 = { s: 0.25, qU: 0.2, k: 100000, uq: 0.1 }; // k and qU: Killingsworth, Kahneman and Mellers 2023; s, uq TUNED
  const xOf = (y, P) => log2(y / P.k);
  function hAt(q, y, P) { P = Object.assign({}, CH3, P); const x = xOf(y, P); return PhiInv(q) + P.s * (q < P.qU ? Math.min(x, 0) : x); }
  function meanH(y, P) { P = Object.assign({}, CH3, P); const x = xOf(y, P); return x < 0 ? P.s * x : P.s * x * (1 - P.qU); }
  function badShare(y, P) {
    P = Object.assign({}, CH3, P); const x = xOf(y, P), u = PhiInv(P.uq);
    return Math.min(P.qU, Phi(u - P.s * Math.min(x, 0))) + Math.max(0, Phi(u - P.s * x) - P.qU);
  }

  /* ───────── ch4: relative income ───────── */
  const CH4 = { b: CH2.b, g: 0.5, ref: 'country', growth: 4 }; // g TUNED; growth: a fourfold rise over the period
  function relSlopes(P) {
    P = Object.assign({}, CH4, P);
    const own = P.b, all = P.b * (1 - P.g), across = P.ref === 'world' ? P.b : P.b * (1 - P.g);
    return { own, all, across, period: all * log2(P.growth) };
  }
  // the felt level (relative to start) of a person at income y when the reference average is ybar (both relative to start)
  const relU = (y, ybar, P) => { P = Object.assign({}, CH4, P); return P.b * log2(y) - P.g * P.b * log2(ybar); };

  /* ───────── ch5 and ch6: adaptation to a reference point ───────── */
  const CH5 = { rho: 0.3, tau: 12, lam: 1, A: 1, T: 60, pattern: 'up' }; // months; TUNED
  function series(P) {
    P = Object.assign({}, CH5, P); const x = [];
    for (let t = 0; t <= P.T; t++) {
      let v = 0;
      if (P.pattern === 'up') v = P.A;
      else if (P.pattern === 'down') v = -P.A;
      else if (P.pattern === 'raises') v = P.A / 4 * Math.min(4, Math.floor(t / 12) + 1);
      x.push(v);
    }
    return x;
  }
  function adapt(x, P) {
    P = Object.assign({}, CH5, P);
    const a = 1 - Math.exp(-1 / P.tau), H = [], R = [];
    let r = 0;
    for (let t = 0; t < x.length; t++) {
      const d = x[t] - r;
      R.push(r); H.push(P.rho * x[t] + (1 - P.rho) * (d >= 0 ? d : P.lam * d));
      r += (x[t] - r) * a;
    }
    return { H, R };
  }
  function adaptStats(P) {
    P = Object.assign({}, CH5, P); const x = series(P), { H } = adapt(x, P), A = Math.abs(x[0]) || 1;
    return { x, H, now: H[0], y1: H[12], y2: H[24], left2: H[24] / H[0], half: P.tau * Math.LN2, mean: H.reduce((s, v) => s + v, 0) / H.length, A };
  }
  const CH6 = { rho: 0.3, tau: 30, lam: 2, d: 0.3, A: 1, T: 730 }; // days; TUNED
  const isOn = (t, d) => Math.floor(((t % 10) + 1) * d + 1e-9) > Math.floor((t % 10) * d + 1e-9);
  function burden(P) {
    P = Object.assign({}, CH6, P);
    const xi = [], xc = [];
    for (let t = 0; t <= P.T; t++) { xi.push(isOn(t, P.d) ? -P.A : 0); xc.push(-P.A * P.d); }
    const I = adapt(xi, P), C = adapt(xc, P);
    const last = 100, n = xi.length, avg = a => a.slice(n - last).reduce((s, v) => s + v, 0) / last;
    let bad = 0, nb = 0; for (let t = n - last; t < n; t++) if (xi[t] < 0) { bad += I.H[t]; nb++; }
    return { xi, xc, Hi: I.H, Hc: C.H, avgI: avg(I.H), avgC: avg(C.H), badDay: nb ? bad / nb : 0, mean: -P.A * P.d };
  }

  /* ───────── ch8: peak–end ───────── */
  const CH8 = { knots: [[0, 2], [3, 5], [6, 8], [8, 7]], tail: 0, m: 2, w: 1 }; // TUNED
  function profile(P) {
    P = Object.assign({}, CH8, P); const k = P.knots.slice();
    if (P.tail > 0) { const e = k[k.length - 1]; k.push([e[0] + P.tail, P.m]); }
    return k;
  }
  function peakEnd(P) {
    P = Object.assign({}, CH8, P); const k = profile(P);
    let area = 0, peak = -Infinity;
    for (let i = 0; i < k.length; i++) { peak = Math.max(peak, k[i][1]); if (i) area += (k[i][1] + k[i - 1][1]) / 2 * (k[i][0] - k[i - 1][0]); }
    const dur = k[k.length - 1][0], end = k[k.length - 1][1], avg = area / dur, pe = (peak + end) / 2;
    return { k, area, peak, end, dur, avg, pe, mem: P.w * pe + (1 - P.w) * avg };
  }
  // Kahneman, Fredrickson, Schreiber and Redelmeier 1993: 60 s at 14 °C versus the same 60 s plus 30 s at 15 °C
  const COLD = { short: 60, long: 90, cold: 14, warm: 15 };
  // Brickman, Coates and Janoff-Bulman 1978: present happiness on a 0–5 scale
  const BCJ = { winners: 4.0, controls: 3.82, victims: 2.96, nW: 22, nV: 29 };

  return {
    fmt, clamp, log2, Phi, PhiInv,
    CH2, ladder, raiseGain, sameGainRaise, ratioWorth, offsetRatio, SF, KD,
    CH3, hAt, meanH, badShare,
    CH4, relSlopes, relU,
    CH5, series, adapt, adaptStats, CH6, isOn, burden,
    CH8, profile, peakEnd, COLD, BCJ,
  };
});
