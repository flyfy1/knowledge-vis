/* What couples' arguments predict: models. No DOM, no language. Browser: window.CoupleModels; node: require. */
(function (root, make) { const M = make(); if (typeof module === 'object' && module.exports) module.exports = M; else root.CoupleModels = M; })(typeof self !== 'undefined' ? self : this, () => {
  'use strict';
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const fmt = (x, d) => { const s = (Math.round((x + Number.EPSILON) * Math.pow(10, d || 0)) / Math.pow(10, d || 0)).toFixed(d || 0); return /^-0(\.0*)?$/.test(s) ? s.slice(1) : s.replace('-', '\u2212'); };
  const rng = seed => { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  // standard normals, Box-Muller
  const gauss = seed => { const u = rng(seed); let s = null; return () => { if (s != null) { const v = s; s = null; return v; } const r = Math.sqrt(-2 * Math.log(1 - u())), a = 2 * Math.PI * u(); s = r * Math.sin(a); return r * Math.cos(a); }; };
  // normal distribution function (Marsaglia's series; far tails cut off)
  const Phi = z => { if (z < -8) return 0; if (z > 8) return 1; let s = z, t = z; for (let i = 3; s + t !== s; i += 2) { t *= z * z / i; s += t; } return 0.5 + s * Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI); };
  const pdf = z => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI);
  const PhiInv = p => { let a = -8, b = 8; for (let i = 0; i < 80; i++) { const m = (a + b) / 2; if (Phi(m) < p) a = m; else b = m; } return (a + b) / 2; };

  /* published figures used on the page (sources in BRIEF.md) */
  const DATA = {
    hs: { fit: { tp: 34, fp: 18, fn: 3, tn: 149 }, cv: { tp: 17, fp: 42, fn: 20, tn: 123 }, at16: { tp: 17, fp: 64, fn: 20, tn: 130 } },
    ratio: { stable: 5, unstable: 0.8 },
    joel: { rel0: 45, rel1: 18, ind0: 21, ind1: 12, change: 5 },
    shm: { d: 0.13, trouble: 42.8, troubleC: 47.3 }, bsf: { on: 57, onC: 60 },
    lavner: { n: 431, nToS: 0.06, sToN: 0.09, hitN: 4, hitS: 5, lags: 12 },
    effects: { edu: 0.10, shm: 0.13, online: 0.46, our: 0.69, therapy: 1.12 },
    trust: [0, 0, 9, 9, 9, 9, 9]
  };
  const table = q => { const n = q.tp + q.fp + q.fn + q.tn; return { n, acc: (q.tp + q.tn) / n, sens: q.tp / (q.tp + q.fn), spec: q.tn / (q.tn + q.fp), ppv: q.tp / (q.tp + q.fp), base: (q.tp + q.fn) / n, none: (q.fp + q.tn) / n }; };

  /* ch3: a two-group discriminant built on n couples from p measurements. True distance between the groups: d (all other measurements are noise). The cut is halfway between the groups; aware: moved to suit the share who divorce. SIZE01: p and d were tuned to the 2001 fall. */
  const FIT = { n: 60, p: 20, b: 0.3, d: 0 }, SIZE01 = { n: 204, p: 86, b: 0.18, d: 1.05 };
  const capP = (n, p) => Math.min(p, n - 15);
  function solveSym(A, y, p) { // Cholesky, in place
    for (let j = 0; j < p; j++) { for (let k = 0; k < j; k++) { const f = A[j * p + k]; for (let i = j; i < p; i++) A[i * p + j] -= A[i * p + k] * f; } const q = Math.sqrt(A[j * p + j]); for (let i = j; i < p; i++) A[i * p + j] /= q; }
    const x = Float64Array.from(y); for (let i = 0; i < p; i++) { for (let k = 0; k < i; k++) x[i] -= A[i * p + k] * x[k]; x[i] /= A[i * p + i]; }
    for (let i = p - 1; i >= 0; i--) { for (let k = i + 1; k < p; k++) x[i] -= A[k * p + i] * x[k]; x[i] /= A[i * p + i]; } return x;
  }
  function fitOnce(P, seed, people) {
    const { n, b, d } = P, p = capP(n, P.p), g = gauss(seed), n1 = Math.round(n * b), n0 = n - n1, X = new Float64Array(n * p), m1 = new Float64Array(p), m0 = new Float64Array(p);
    for (let i = 0; i < n; i++) for (let j = 0; j < p; j++) { const v = g() + (j === 0 && i < n1 ? d : 0); X[i * p + j] = v; if (i < n1) m1[j] += v / n1; else m0[j] += v / n0; }
    const W = new Float64Array(p * p), r = new Float64Array(p);
    for (let i = 0; i < n; i++) { const m = i < n1 ? m1 : m0; for (let j = 0; j < p; j++) r[j] = X[i * p + j] - m[j]; for (let j = 0; j < p; j++) { const a = r[j]; for (let k = 0; k <= j; k++) W[j * p + k] += a * r[k]; } }
    for (let i = 0; i < p * p; i++) W[i] /= n - 2;
    const df = m1.map((v, j) => v - m0[j]), w = solveSym(W, df, p), dot = (o, v) => { let s = 0; for (let j = 0; j < p; j++) s += w[j] * v[o + j]; return s; };
    let len = 0; for (const v of w) len += v * v; len = Math.sqrt(len); const cut = (dot(0, m1) + dot(0, m0)) / 2 + (P.aware ? Math.log(n0 / n1) : 0), D2 = dot(0, df);
    let tp = 0, fp = 0; const past = []; for (let i = 0; i < n; i++) { const z = (dot(i * p, X) - cut) / len; if (z > 0) { if (i < n1) tp++; else fp++; } if (people) past.push([z, i < n1]); }
    // for new couples the share on each side of the cut is exact, given these weights
    const sens = Phi((w[0] * d - cut) / len), spec = Phi(cut / len), next = [];
    if (people) for (let i = 0; i < n; i++) next.push([(w[0] * (i < n1 ? d : 0) - cut) / len + g(), i < n1]);
    return { tp, fp, n1, n0, D2, sens, spec, past, next };
  }
  function fit(o, seed) {
    const P = Object.assign({}, FIT, o), p = capP(P.n, P.p), reps = Math.round(clamp(2.4e7 / (P.n * p * p), 40, 300)); let tp = 0, fp = 0, se = 0, sp = 0, D2 = 0, n1, n0;
    for (let i = 0; i < reps; i++) { const f = fitOnce(P, 1000 + i, false); tp += f.tp / reps; fp += f.fp / reps; se += f.sens / reps; sp += f.spec / reps; D2 += f.D2 / reps; n1 = f.n1; n0 = f.n0; }
    const b = n1 / P.n, one = fitOnce(P, seed || 1, true), q = n1 * n0 / (P.n * (P.n - 2));
    return { P: Object.assign({}, P, { p }), reps, base: b, none: 1 - b, D2, r2: D2 * q / (1 + D2 * q), old: { acc: (tp + n0 - fp) / P.n, sens: tp / n1, spec: 1 - fp / n0, ppv: tp / (tp + fp) }, fresh: { acc: b * se + (1 - b) * sp, sens: se, spec: sp, ppv: b * se / (b * se + (1 - b) * (1 - sp)) }, one };
  }

  /* ch4: base rate arithmetic for 1,000 couples */
  const BASE = { b: 0.16, sens: 0.9, spec: 0.9 };
  function base(o) { const P = Object.assign({}, BASE, o), N = 1000, tp = N * P.b * P.sens, fn = N * P.b - tp, tn = N * (1 - P.b) * P.spec, fp = N * (1 - P.b) - tn; return { P, tp, fn, tn, fp, acc: (tp + tn) / N, none: 1 - P.b, ppv: tp + fp > 0 ? tp / (tp + fp) : 0 }; }

  /* ch6: satisfaction S and harsh arguing H at four visits. Every setting gives the same correlation (-0.25) at any single visit. */
  const PANEL = { mode: 'both', n: 430, g: 0.08 }, KEEP = { S: 0.6, H: 0.45 }, RHO = -0.25, MODES = ['hToS', 'sToH', 'both', 'third'];
  function lagCov(P) { // covariance of (S', H') with (S, H); arrows are the partial slopes a study would estimate in an endless sample
    if (P.mode === 'third') return { SS: 0.25 + 0.75 * 0.5, HH: 0.25 + 0.75 * 0.3, SH: RHO, HS: RHO };
    const a = P.mode === 'sToH' ? 0 : -P.g, h = P.mode === 'hToS' ? 0 : -P.g; return { SS: KEEP.S + a * RHO, SH: KEEP.S * RHO + a, HH: KEEP.H + h * RHO, HS: KEEP.H * RHO + h };
  }
  const slopes = P => { const c = lagCov(P), D = 1 - RHO * RHO; return { hToS: (c.SH - c.SS * RHO) / D, sToH: (c.HS - c.HH * RHO) / D }; };
  function panel(o, reps, seed) {
    const P = Object.assign({}, PANEL, o), N = reps || 200, g = gauss(seed || 77), est = { hToS: [], sToH: [] }, hit = { hToS: 0, sToH: 0 }; let cs = 0;
    const a = P.mode === 'sToH' ? 0 : -P.g, h = P.mode === 'hToS' ? 0 : -P.g, C = lagCov(P), third = P.mode === 'third';
    const vS = 1 - (KEEP.S * C.SS + a * C.SH), vH = 1 - (KEEP.H * C.HH + h * C.HS), cQ = RHO - (KEEP.S * C.HS + a * C.HH), l1 = Math.sqrt(vS), l2 = cQ / l1, l3 = Math.sqrt(vH - l2 * l2), rr = Math.sqrt(1 - RHO * RHO);
    for (let r = 0; r < N; r++) {
      const S = new Float64Array(P.n), H = new Float64Array(P.n), U = new Float64Array(P.n), s = new Float64Array(P.n), k = new Float64Array(P.n), q3 = Math.sqrt(0.75);
      for (let i = 0; i < P.n; i++) if (third) { U[i] = g(); s[i] = g(); k[i] = g(); S[i] = -0.5 * U[i] + q3 * s[i]; H[i] = 0.5 * U[i] + q3 * k[i]; } else { S[i] = g(); H[i] = RHO * S[i] + rr * g(); }
      for (let t = 0; t < 3; t++) {
        let xS = 0, xH = 0, yS = 0, yH = 0, ss = 0, hh = 0, sh = 0, Ss = 0, Sh = 0, Hs = 0, Hh = 0, SS = 0, HH = 0;
        for (let i = 0; i < P.n; i++) {
          let u, v; if (third) { s[i] = 0.5 * s[i] + Math.sqrt(0.75) * g(); k[i] = 0.3 * k[i] + Math.sqrt(0.91) * g(); u = -0.5 * U[i] + q3 * s[i]; v = 0.5 * U[i] + q3 * k[i]; }
          else { const e = g(); u = KEEP.S * S[i] + a * H[i] + l1 * e; v = KEEP.H * H[i] + h * S[i] + l2 * e + l3 * g(); }
          const x = S[i], y = H[i]; xS += x; xH += y; yS += u; yH += v; ss += x * x; hh += y * y; sh += x * y; Ss += u * x; Sh += u * y; Hs += v * x; Hh += v * y; SS += u * u; HH += v * v; S[i] = u; H[i] = v;
        }
        const n = P.n, c = (z, p, q) => z - p * q / n; ss = c(ss, xS, xS); hh = c(hh, xH, xH); sh = c(sh, xS, xH); Ss = c(Ss, yS, xS); Sh = c(Sh, yS, xH); Hs = c(Hs, yH, xS); Hh = c(Hh, yH, xH); SS = c(SS, yS, yS); HH = c(HH, yH, yH);
        const D = ss * hh - sh * sh, one = (own, cross, vo, vc, vy) => { const be = (cross * vo - own * sh) / D, bo = (own * vc - cross * sh) / D, rss = vy - bo * own - be * cross; return [be, be / Math.sqrt(rss / (n - 3) * vo / D)]; };
        const A = one(Ss, Sh, ss, hh, SS), B = one(Hh, Hs, hh, ss, HH); est.hToS.push(A[0]); est.sToH.push(B[0]); if (A[1] < -1.96) hit.hToS++; if (B[1] < -1.96) hit.sToH++; cs += sh / Math.sqrt(ss * hh);
      }
    }
    const T = 3 * N; return { P, est, found: { hToS: hit.hToS / T, sToH: hit.sToH / T }, corr: cs / T, truth: third ? { hToS: 0, sToH: 0 } : { hToS: a, sToH: h }, limit: slopes(P) };
  }

  /* ch7: who presses harder. k: how strongly wanting change turns into pressing; lean: partner A's own habit; v: share of topics mislabelled; side: b = "B's topics" that matter more to A, a = the reverse, both; q: share of recorded topics that are A's */
  const PRESS = { q: 0.7, v: 0.33, k: 1, lean: 0, side: 'b' };
  function press(o) { const P = Object.assign({}, PRESS, o), own = Phi(P.k + P.lean), pure = Phi(P.lean - P.k), va = P.side === 'b' ? 0 : P.v, vb = P.side === 'a' ? 0 : P.v, onA = (1 - va) * own + va * pure, onB = (1 - vb) * pure + vb * own; return { P, onA, onB, pure, all: P.q * onA + (1 - P.q) * onB }; }

  /* ch9: an average difference of d standard deviations between two groups of couples */
  function effect(o) { const P = Object.assign({ d: DATA.shm.d, bad: DATA.shm.troubleC / 100 }, o), after = Phi(PhiInv(P.bad) - P.d); return { P, beats: Phi(P.d / Math.SQRT2), overlap: 2 * Phi(-P.d / 2), after, fewer: P.bad - after }; }

  return { clamp, fmt, rng, gauss, Phi, PhiInv, pdf, DATA, table, FIT, SIZE01, capP, fitOnce, fit, BASE, base, PANEL, MODES, RHO, slopes, panel, PRESS, press, effect };
});
