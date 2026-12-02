/* How do we know what causes what: the page's models.
   - ch1  a three-variable linear Gaussian causal model (Z, X, Y). The reader wires X–Y (none, X→Y, Y→X) and the role of
          Z (none, common cause, mediator, common effect). Population covariances come from Σ = (I − B)⁻¹(I − B)⁻ᵀ with
          unit noises; the slope of Y on X, the slope holding Z fixed (the partial regression coefficient, which for
          Gaussians equals the slope inside a thin slice of Z) and the true effect of setting X (do(X): cut X's parents).
   - ch2  randomised against self-selected treatment: outcome Y = τ·T + β·H + e with health H ~ N(0,1). Self-selection:
          treated when H + u > 0. Closed forms: SE of the randomised estimate = √((β² + 1)·4/n); self-selection bias
          = β·2φ(0)/√2 (E[H | H + u > 0] = φ(0)/(√2·Φ(0))).
   - ch3  two groups, five periods (three before, the switch between 0 and 1): exact means, no noise. Difference in
          differences = τ + δ, where δ is how much faster the treated group trends.
   - ch4  instrumental variables: Z ~ N(0,1), X = πZ + U + v, Y = βX + γU + e. OLS → β + γ/(π² + 2); IV = Wald ratio per
          sample. A seeded set of samples gives the sampling distribution; the IV estimator has no finite mean when
          just-identified, so the page reports medians and quantiles only.
   - ch5  regression discontinuity: score r uniform on [20, 100], cutoff 60, outcome 50 + 4x + k·x³ + τ·D + e,
          x = (r − 60)/20. Local linear fits on each side within a bandwidth. Closed form for the expected bias with a
          cubic term: −0.4·k·(h/20)³. Optional manipulation: some of those just below the line push themselves over.
   - ch6  power and replication: two-sided z test, PPV = π·power/(π·power + (1 − π)·α), exaggeration ratio of the
          significant estimates (type M), and the expected share that comes out significant again on a same-size redo.
   Every parameter is chosen for the model (TUNED) unless a comment names a source; BRIEF.md lists the sources.
   UMD: window.CausalModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CausalModels = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* ───────── helpers ───────── */
  function rng(seed) { // mulberry32
    let a = seed >>> 0;
    return function () { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function gauss(r) { let u = 0; while (u === 0) u = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r()); }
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
  // standard normal pdf and cdf
  const phi = x => Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI);
  function Phi(x) { // erfc by the Numerical Recipes Chebyshev fit (fractional error < 1.2e-7)
    const z = Math.abs(x) / Math.SQRT2, t = 1 / (1 + 0.5 * z);
    const r = t * Math.exp(-z * z - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277)))))))));
    return x >= 0 ? 1 - r / 2 : r / 2;
  }
  function quantile(sorted, q) { const i = (sorted.length - 1) * q, lo = Math.floor(i), hi = Math.ceil(i); return sorted[lo] + (sorted[hi] - sorted[lo]) * (i - lo); }
  function sd(a) { const m = a.reduce((s, x) => s + x, 0) / a.length; return Math.sqrt(a.reduce((s, x) => s + (x - m) * (x - m), 0) / (a.length - 1)); }
  const mean = a => a.reduce((s, x) => s + x, 0) / a.length;

  /* ───────── ch1: three-node causal diagrams ───────── */
  // variables: 0 = Z, 1 = X, 2 = Y. B[i][j] = coefficient of variable j in the equation of variable i.
  const CH1 = { xy: 'none', z: 'conf', s: 1, c: 0.5 };
  function ch1B(P) {
    const B = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], s = P.s, c = P.c;
    if (P.xy === 'xy') B[2][1] = c;
    if (P.xy === 'yx') B[1][2] = c;
    if (P.z === 'conf') { B[1][0] = s; B[2][0] = s; }
    if (P.z === 'med') { B[0][1] = s; B[2][0] = s; }
    if (P.z === 'coll') { B[0][1] = s; B[0][2] = s; }
    return B;
  }
  const cyclic = P => P.xy === 'yx' && P.z === 'med';
  function inv3(m) {
    const [a, b, c] = m[0], [d, e, f] = m[1], [g, h, i] = m[2];
    const A = e * i - f * h, Bc = -(d * i - f * g), Cc = d * h - e * g, det = a * A + b * Bc + c * Cc;
    return [[A / det, -(b * i - c * h) / det, (b * f - c * e) / det],
            [Bc / det, (a * i - c * g) / det, -(a * f - c * d) / det],
            [Cc / det, -(a * h - b * g) / det, (a * e - b * d) / det]];
  }
  function reduced(B) { return inv3(B.map((r, i) => r.map((v, j) => (i === j ? 1 : 0) - v))); }
  function dag(P) {
    P = Object.assign({}, CH1, P);
    if (cyclic(P)) return { cyclic: true };
    const B = ch1B(P), A = reduced(B);
    const S = [0, 1, 2].map(i => [0, 1, 2].map(j => A[i][0] * A[j][0] + A[i][1] * A[j][1] + A[i][2] * A[j][2]));
    const vX = S[1][1], vY = S[2][2], cXY = S[1][2], cXZ = S[1][0], cZY = S[0][2], vZ = S[0][0];
    const naive = cXY / vX, r = cXY / Math.sqrt(vX * vY);
    const adj = P.z === 'none' ? null : (vZ * cXY - cXZ * cZY) / (vX * vZ - cXZ * cXZ);
    // do(X): remove X's own equation, then the total effect is the X column of the reduced form for Y
    const Bd = B.map((row, i) => (i === 1 ? [0, 0, 0] : row.slice())), Ad = reduced(Bd);
    return { cyclic: false, B, A, S, naive, adj, r, truth: Ad[2][1] };
  }
  function dagSample(P, n, seed) {
    const d = dag(P); if (d.cyclic) return [];
    const r = rng(seed == null ? 11 : seed), out = [];
    for (let k = 0; k < n; k++) {
      const e = [gauss(r), gauss(r), gauss(r)];
      const v = d.A.map(row => row[0] * e[0] + row[1] * e[1] + row[2] * e[2]);
      out.push({ z: v[0], x: v[1], y: v[2] });
    }
    return out;
  }

  /* ───────── ch2: randomise or let people choose ───────── */
  const CH2 = { tau: 1, beta: 2, ns: [20, 50, 100, 200, 500, 1000, 2000], reps: 200 };
  const rctSE = (n, beta) => Math.sqrt(((beta == null ? CH2.beta : beta) ** 2 + 1) * 4 / n);
  // E[H | H + u > 0] = Cov(H, H + u)/sd(H + u) · φ(0)/Φ(0) = (1/√2)·φ(0)/0.5; the treated and untreated means are ± that.
  const selfHGap = () => 2 * (1 / Math.SQRT2) * phi(0) / 0.5;
  const selfBias = beta => (beta == null ? CH2.beta : beta) * selfHGap();
  function rctDraw(n, mode, seed, P) {
    P = Object.assign({}, CH2, P);
    const r = rng(seed);
    let s1 = 0, s0 = 0, h1 = 0, h0 = 0, n1 = 0, n0 = 0;
    const people = [];
    // randomised: exactly n/2 treated (shuffle of labels), as in a two-arm trial
    const labels = [];
    for (let i = 0; i < n; i++) labels.push(i < n / 2 ? 1 : 0);
    for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); const t = labels[i]; labels[i] = labels[j]; labels[j] = t; }
    for (let i = 0; i < n; i++) {
      const H = gauss(r), u = gauss(r), e = gauss(r);
      const T = mode === 'self' ? (H + u > 0 ? 1 : 0) : labels[i];
      const Y = P.tau * T + P.beta * H + e;
      people.push({ H, T, Y });
      if (T) { n1++; s1 += Y; h1 += H; } else { n0++; s0 += Y; h0 += H; }
    }
    if (!n1 || !n0) return { est: NaN, hGap: NaN, people, n1, n0 };
    return { est: s1 / n1 - s0 / n0, hGap: h1 / n1 - h0 / n0, people, n1, n0 };
  }
  function rctMany(n, mode, reps, P) {
    reps = reps || CH2.reps;
    const est = [], gap = [];
    for (let k = 1; k <= reps; k++) { const d = rctDraw(n, mode, 1000 * n + k, P); if (isFinite(d.est)) { est.push(d.est); gap.push(d.hGap); } }
    return { est, gap, mean: mean(est), sd: sd(est), gapSd: sd(gap), gapMean: mean(gap) };
  }

  /* ───────── ch3: difference in differences ───────── */
  const CH3 = { c0: 20, g: -1, t0: 16, tau: 1, delta: 0, periods: [-3, -2, -1, 0, 1] };
  function did(P) {
    P = Object.assign({}, CH3, P);
    const C = P.periods.map(t => P.c0 + P.g * t);
    const T = P.periods.map(t => P.t0 + (P.g + P.delta) * t + (t >= 1 ? P.tau : 0));
    const i0 = P.periods.indexOf(0), i1 = P.periods.indexOf(1);
    const before = T[i1] - T[i0], cross = T[i1] - C[i1], dd = (T[i1] - T[i0]) - (C[i1] - C[i0]);
    const preGapChange = (T[i0] - C[i0]) - (T[0] - C[0]); // change in the gap over the pre-periods
    const cf = P.t0 + P.g * 1; // where the treated group would have been with the control group's trend
    return { C, T, before, cross, did: dd, bias: dd - P.tau, preGapChange, perPeriod: preGapChange / (P.periods[i0] - P.periods[0]), cf, P };
  }
  // Card and Krueger (1994), Table 3, average full-time-equivalent employment per store (source in BRIEF.md)
  const CK = { pa0: 23.33, pa1: 21.17, nj0: 20.44, nj1: 21.03 };
  const ckDid = (trendGap) => (CK.nj1 - CK.nj0) - (CK.pa1 - CK.pa0) - (trendGap || 0);

  /* ───────── ch4: instrumental variables ───────── */
  const CH4 = { beta: 0.5, gamma: 1, n: 500, reps: 400, pis: [0.02, 0.03, 0.05, 0.07, 0.1, 0.15, 0.2, 0.3, 0.5, 0.7, 1] };
  const olsLimit = (pi, P) => { P = Object.assign({}, CH4, P); return P.beta + P.gamma / (pi * pi + 2); };
  const expectedF = (pi, n) => 1 + (n || CH4.n) * pi * pi / 2; // E[F] ≈ 1 + n·π²·Var(Z)/Var(X | Z), Var(X | Z) = 2
  function ivSample(pi, seed, P) {
    P = Object.assign({}, CH4, P);
    const r = rng(seed), n = P.n, Z = new Float64Array(n), X = new Float64Array(n), Y = new Float64Array(n);
    let mz = 0, mx = 0, my = 0;
    for (let i = 0; i < n; i++) {
      const z = gauss(r), u = gauss(r), v = gauss(r), e = gauss(r);
      const x = pi * z + u + v, y = P.beta * x + P.gamma * u + e;
      Z[i] = z; X[i] = x; Y[i] = y; mz += z; mx += x; my += y;
    }
    mz /= n; mx /= n; my /= n;
    let szy = 0, szx = 0, sxy = 0, sxx = 0, szz = 0;
    for (let i = 0; i < n; i++) { const dz = Z[i] - mz, dx = X[i] - mx, dy = Y[i] - my; szy += dz * dy; szx += dz * dx; sxy += dx * dy; sxx += dx * dx; szz += dz * dz; }
    const piHat = szx / szz, res = sxx - piHat * szx; // first stage residual sum of squares
    const F = (piHat * szx) / (res / (n - 2));
    return { iv: szy / szx, ols: sxy / sxx, F };
  }
  function ivMany(pi, P) {
    P = Object.assign({}, CH4, P);
    const iv = [], ols = [], F = [];
    for (let k = 1; k <= P.reps; k++) { const s = ivSample(pi, 7000 + k, P); iv.push(s.iv); ols.push(s.ols); F.push(s.F); }
    const sIv = iv.slice().sort((a, b) => a - b), sOls = ols.slice().sort((a, b) => a - b), sF = F.slice().sort((a, b) => a - b);
    const far = iv.filter(v => Math.abs(v - P.beta) > 1).length;
    return { iv, sIv, med: quantile(sIv, 0.5), q05: quantile(sIv, 0.05), q25: quantile(sIv, 0.25), q75: quantile(sIv, 0.75), q95: quantile(sIv, 0.95),
      olsMed: quantile(sOls, 0.5), fMed: quantile(sF, 0.5), far, farShare: far / P.reps };
  }

  /* ───────── ch5: regression discontinuity ───────── */
  const CH5 = { N: 2000, cut: 60, lo: 20, hi: 100, a: 50, b: 4, k: 1, tau: 3, sigma: 3, h: 10, manip: false, reps: 200 };
  const rdF = (x, P) => P.a + P.b * x + P.k * x * x * x;
  function rdData(P, seed) {
    P = Object.assign({}, CH5, P);
    const r = rng(seed), pts = [];
    for (let i = 0; i < P.N; i++) {
      let s = P.lo + (P.hi - P.lo) * r();
      const x0 = (s - P.cut) / 20, e = gauss(r) * P.sigma, push = r();
      // manipulation: among those 3 points or less below the line, the more motivated half (e > 0) get re-marked up
      if (P.manip && s < P.cut && s >= P.cut - 3 && e > 0 && push < 0.8) s = P.cut + (s - (P.cut - 3));
      const D = s >= P.cut ? 1 : 0;
      pts.push({ s, y: rdF(x0, P) + P.tau * D + e, D });
    }
    return pts;
  }
  function linfit(xs, ys) {
    const n = xs.length; if (n < 3) return null;
    let mx = 0, my = 0; for (let i = 0; i < n; i++) { mx += xs[i]; my += ys[i]; } mx /= n; my /= n;
    let sxx = 0, sxy = 0; for (let i = 0; i < n; i++) { sxx += (xs[i] - mx) ** 2; sxy += (xs[i] - mx) * (ys[i] - my); }
    const b = sxy / sxx; return { a: my - b * mx, b, n }; // a = value at x = 0 (the cutoff)
  }
  function rdEstimate(pts, P) {
    P = Object.assign({}, CH5, P);
    const L = { x: [], y: [] }, R = { x: [], y: [] };
    for (const p of pts) { const d = p.s - P.cut; if (Math.abs(d) > P.h) continue; const side = d >= 0 ? R : L; side.x.push(d); side.y.push(p.y); }
    const fl = linfit(L.x, L.y), fr = linfit(R.x, R.y);
    if (!fl || !fr) return { est: NaN, fl, fr };
    return { est: fr.a - fl.a, fl, fr, nL: fl.n, nR: fr.n };
  }
  const rdBiasCubic = (P) => { P = Object.assign({}, CH5, P); return -0.4 * P.k * Math.pow(P.h / 20, 3); };
  function rdMany(P) {
    P = Object.assign({}, CH5, P);
    const est = [];
    for (let k = 1; k <= P.reps; k++) { const e = rdEstimate(rdData(P, 300 + k), P).est; if (isFinite(e)) est.push(e); }
    return { est, mean: mean(est), bias: mean(est) - P.tau, sd: sd(est), rmse: Math.sqrt(mean(est.map(e => (e - P.tau) ** 2))) };
  }
  function rdBins(pts, P, w) { // counts and mean outcome per bin of width w score points
    P = Object.assign({}, CH5, P); w = w || 2;
    const nb = Math.round((P.hi - P.lo) / w), c = new Array(nb).fill(0), s = new Array(nb).fill(0);
    for (const p of pts) { const i = Math.min(nb - 1, Math.floor((p.s - P.lo) / w)); c[i]++; s[i] += p.y; }
    return c.map((n, i) => ({ s0: P.lo + i * w, s1: P.lo + (i + 1) * w, n, y: n ? s[i] / n : NaN }));
  }

  /* ───────── ch6: power, PPV and replication ───────── */
  const CH6 = { d: 0.3, n: 30, pTrue: 0.2, alpha: 0.05, ns: [10, 15, 20, 30, 50, 75, 100, 150, 200, 300, 500] };
  const zCrit = a => { // two-sided critical value by bisection on Phi
    let lo = 0, hi = 10; for (let k = 0; k < 80; k++) { const m = (lo + hi) / 2; if (2 * (1 - Phi(m)) > a) lo = m; else hi = m; } return (lo + hi) / 2;
  };
  const seOf = n => Math.sqrt(2 / n); // difference of two group means, unit SD, n per group
  function power(d, n, alpha) { const c = zCrit(alpha == null ? 0.05 : alpha), k = d / seOf(n); return Phi(k - c) + Phi(-k - c); }
  function nFor(d, target, alpha) { for (let n = 2; n < 1e6; n++) if (power(d, n, alpha) >= target) return n; return NaN; }
  function study(P) {
    P = Object.assign({}, CH6, P);
    const pw = power(P.d, P.n, P.alpha), ppv = P.pTrue * pw / (P.pTrue * pw + (1 - P.pTrue) * P.alpha);
    // type M: E[|estimate| | significant, effect real] / d
    const se = seOf(P.n), c = zCrit(P.alpha) * se, mu = P.d;
    const a1 = (c - mu) / se, b1 = (-c - mu) / se;
    const eAbs = (mu * (1 - Phi(a1)) + se * phi(a1)) + (-mu * Phi(b1) + se * phi(b1));
    const exag = P.d > 0 ? eAbs / pw / P.d : NaN;
    // a same-size redo, same direction required: real effects replicate with probability ≈ Phi(k − c) (one tail), false ones with α/2
    const k = P.d / se, zc = zCrit(P.alpha), pRep1 = Phi(k - zc);
    const rep = ppv * pRep1 + (1 - ppv) * P.alpha / 2;
    return { power: pw, ppv, exag, rep, se, per100: { trueSig: 100 * P.pTrue * pw, falseSig: 100 * (1 - P.pTrue) * P.alpha, trueMiss: 100 * P.pTrue * (1 - pw) } };
  }
  function runStudies(P, seed, count) {
    P = Object.assign({}, CH6, P); count = count || 100;
    const r = rng(seed), se = seOf(P.n), c = zCrit(P.alpha) * se, out = [];
    for (let i = 0; i < count; i++) {
      const real = r() < P.pTrue, est = (real ? P.d : 0) + gauss(r) * se;
      out.push({ real, est, sig: Math.abs(est) > c });
    }
    const sig = out.filter(s => s.sig), tp = sig.filter(s => s.real).length;
    const sigReal = sig.filter(s => s.real && s.est > 0);
    return { out, nSig: sig.length, tp, fp: sig.length - tp, nReal: out.filter(s => s.real).length, meanSigReal: sigReal.length ? mean(sigReal.map(s => s.est)) : NaN };
  }
  // the 1,000-hypothesis funnel of the diagram (Ioannidis-style bookkeeping)
  function funnel(pTrue, pw, alpha, N) { N = N || 1000; const t = N * pTrue, f = N - t; return { t, f, tSig: t * pw, fSig: f * alpha, ppv: t * pw / (t * pw + f * alpha) }; }

  return { rng, gauss, fmt, clamp, phi, Phi, quantile, sd, mean,
    CH1, dag, dagSample, cyclic,
    CH2, rctSE, selfHGap, selfBias, rctDraw, rctMany,
    CH3, did, CK, ckDid,
    CH4, olsLimit, expectedF, ivSample, ivMany,
    CH5, rdData, rdEstimate, rdBiasCubic, rdMany, rdBins, linfit,
    CH6, zCrit, seOf, power, nFor, study, runStudies, funnel };
});
