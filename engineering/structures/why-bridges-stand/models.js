/* Why bridges stand: the page's models as pure functions (UMD: page + node tests).
   No visible text here; every label lives in content.<lang>.md.
   Units: SI throughout unless a name says otherwise (N, m, Pa); sections in mm and MPa where noted.
   All inputs are round numbers chosen for the models, not the data of any real bridge (see BRIEF.md). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.BridgeModels = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const G = 9.81;

  /* number formatting shared by page and bindings: thousands separators, fixed decimals, true minus sign */
  function fmt(x, d) {
    d = d == null ? 0 : d;
    if (!isFinite(x)) return String(x);
    const s = Math.abs(x).toFixed(d), parts = s.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    const out = parts.join('.');
    return (x < 0 && Number(s) !== 0 ? '−' : '') + out;
  }

  /* dense Gaussian elimination with partial pivoting; returns null when singular */
  function solve(A, b) {
    const n = b.length, M = A.map((r, i) => r.slice().concat([b[i]]));
    for (let c = 0; c < n; c++) {
      let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
      if (Math.abs(M[p][c]) < 1e-12) return null;
      [M[c], M[p]] = [M[p], M[c]];
      for (let r = 0; r < n; r++) if (r !== c) { const f = M[r][c] / M[c][c]; if (f) for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k]; }
    }
    return M.map((r, i) => r[n] / r[i]);
  }

  /* ───────── ch1: a statically determinate truss, solved by the method of joints ─────────
     N panels of length a, height h. Bottom joints 0..N at y = 0, top joints 1..N−1 at y = h.
     type 'pratt': diagonals slope down towards midspan (tension under gravity); 'howe': the other way.
     Supports: pin at bottom 0 (Rx, Ry), roller at bottom N (Ry). Loads act on bottom joints only (the deck
     hangs from the joints). Member force > 0 is tension. */
  const TRUSS = { N: 6, a: 10, h: 8 };
  function trussGeom(o) {
    const P = Object.assign({}, TRUSS, o || {}), N = P.N;
    const J = [];
    for (let i = 0; i <= N; i++) J.push({ x: i * P.a, y: 0, bot: i });
    const top = {}; for (let i = 1; i < N; i++) { top[i] = J.length; J.push({ x: i * P.a, y: P.h, top: i }); }
    const B = i => i, T = i => top[i];
    const mem = [];
    for (let i = 0; i < N; i++) mem.push({ a: B(i), b: B(i + 1), kind: 'bot' });
    for (let i = 1; i < N - 1; i++) mem.push({ a: T(i), b: T(i + 1), kind: 'top' });
    for (let i = 1; i < N; i++) mem.push({ a: B(i), b: T(i), kind: 'vert' });
    mem.push({ a: B(0), b: T(1), kind: 'end' }); mem.push({ a: B(N), b: T(N - 1), kind: 'end' });
    const howe = P.type === 'howe';
    for (let i = 1; i < N - 1; i++) {
      const left = i < N / 2;
      // Pratt: in the left half top i → bottom i+1; Howe mirrors each panel's diagonal
      if (left !== howe) mem.push({ a: T(i), b: B(i + 1), kind: 'diag' });
      else mem.push({ a: B(i), b: T(i + 1), kind: 'diag' });
    }
    return { P, J, mem, nb: N + 1 };
  }
  /* loads: array of { joint, fy } (fy negative = downward), forces in kN */
  function trussSolve(o, loads) {
    const g = trussGeom(o), { J, mem } = g, nJ = J.length, nU = mem.length + 3;
    const A = [], b = [];
    for (let j = 0; j < nJ; j++) { A.push(new Array(nU).fill(0), new Array(nU).fill(0)); b.push(0, 0); }
    mem.forEach((m, k) => {
      const dx = J[m.b].x - J[m.a].x, dy = J[m.b].y - J[m.a].y, L = Math.hypot(dx, dy), c = dx / L, s = dy / L;
      m.L = L;
      // a tension force pulls joint a towards b
      A[2 * m.a][k] += c; A[2 * m.a + 1][k] += s;
      A[2 * m.b][k] -= c; A[2 * m.b + 1][k] -= s;
    });
    const nm = mem.length, N = g.P.N;
    A[0][nm] = 1; A[1][nm + 1] = 1; A[2 * N + 1][nm + 2] = 1; // Rx0, Ry0, RyN
    for (const L of loads || []) { b[2 * L.joint] -= (L.fx || 0); b[2 * L.joint + 1] -= L.fy; }
    const x = solve(A, b);
    if (!x) return null;
    mem.forEach((m, k) => { m.F = Math.abs(x[k]) < 1e-9 ? 0 : x[k]; });
    // residual of every joint equation, for tests
    let res = 0; for (let r = 0; r < A.length; r++) { let s = -b[r]; for (let k = 0; k < nU; k++) s += A[r][k] * x[k]; res = Math.max(res, Math.abs(s)); }
    return { g, mem, R: { x0: x[nm], y0: x[nm + 1], yN: x[nm + 2] }, eqs: A.length, unknowns: nU, residual: res };
  }
  /* the loads the lab applies: dead load d (kN per bottom joint, interior joints) plus a truck P at joint k */
  function trussLoads(o, d, P, k) {
    const N = Object.assign({}, TRUSS, o || {}).N, L = [];
    for (let i = 1; i < N; i++) L.push({ joint: i, fy: -(d + (i === k ? P : 0)) });
    return L;
  }

  /* ───────── ch2: a simply supported beam with one point load; sections of equal area ─────────
     Sections in mm; E in MPa (N/mm²). Moments in kN·m, loads in kN, lengths in m. */
  const STEEL = { E: 200000, fy: 355, rho: 7850 };
  const SECTIONS = {
    sq: { kind: 'rect', b: 100, h: 100 },
    tall: { kind: 'rect', b: 50, h: 200 },
    ibeam: { kind: 'I', H: 400, bf: 200, tf: 12.5, tw: 5000 / 375 }
  };
  function section(s) {
    if (s.kind === 'rect') { const A = s.b * s.h, I = s.b * Math.pow(s.h, 3) / 12; return { A, I, S: I / (s.h / 2), H: s.h }; }
    const hw = s.H - 2 * s.tf, A = 2 * s.bf * s.tf + hw * s.tw;
    const I = (s.bf * Math.pow(s.H, 3) - (s.bf - s.tw) * Math.pow(hw, 3)) / 12;
    return { A, I, S: I / (s.H / 2), H: s.H };
  }
  const BEAM = { L: 6, P: 50, a: 3 };
  function moment(x, o) { const P = Object.assign({}, BEAM, o || {}), b = P.L - P.a; return x <= P.a ? P.P * b * x / P.L : P.P * P.a * (P.L - x) / P.L; }
  function shear(x, o) { const P = Object.assign({}, BEAM, o || {}); return x < P.a ? P.P * (P.L - P.a) / P.L : -P.P * P.a / P.L; }
  function mMax(o) { const P = Object.assign({}, BEAM, o || {}); return P.P * P.a * (P.L - P.a) / P.L; }
  /* deflection (mm, positive down) of the simply supported beam: closed form for one point load */
  function deflect(x, o, I) {
    const P = Object.assign({}, BEAM, o || {});
    const L = P.L * 1000, a = P.a * 1000, b = L - a, X = x * 1000, F = P.P * 1000, E = STEEL.E;
    if (X <= a) return F * b * X * (L * L - b * b - X * X) / (6 * E * I * L);
    const Xr = L - X; return F * a * Xr * (L * L - a * a - Xr * Xr) / (6 * E * I * L);
  }
  function maxDeflect(o, I) { const P = Object.assign({}, BEAM, o || {}); let m = 0; for (let i = 0; i <= 600; i++) m = Math.max(m, deflect(P.L * i / 600, o, I)); return m; }
  /* bending stress at the extreme fibre, MPa */
  function stress(Mkn, S) { return Mkn * 1e6 / S; }

  /* ───────── ch3: a column; Euler load, squash load, and an imperfect column (Perry) ─────────
     solid round steel bar of diameter d (mm), length L (m), effective-length factor K */
  const COL = { d: 50, L: 3, K: 1, imp: 1 / 1000 };
  function column(o) {
    const P = Object.assign({}, COL, o || {}), A = Math.PI * P.d * P.d / 4, I = Math.PI * Math.pow(P.d, 4) / 64, r = P.d / 4;
    const Le = P.K * P.L * 1000, lam = Le / r;
    const Pcr = Math.PI * Math.PI * STEEL.E * I / (Le * Le) / 1000; // kN
    const Py = STEEL.fy * A / 1000; // kN
    // Perry: a bow of e0 = imp × L grows as e0 / (1 − P/Pcr); first yield where P/A + P·e/S = fy
    const S = I / (P.d / 2), e0 = P.imp * P.L * 1000;
    const eta = e0 * A / S; // σ = (P/A)(1 + η/(1 − P/Pcr))
    const sy = STEEL.fy, se = Pcr * 1000 / A;
    const bq = sy + (1 + eta) * se, sf = (bq - Math.sqrt(bq * bq - 4 * sy * se)) / 2; // smaller root of the Perry quadratic
    return { A, I, r, Le, lam, Pcr, Py, Pfail: sf * A / 1000, eta, mode: Pcr < Py ? 'buckle' : 'crush' };
  }
  function lamC() { return Math.PI * Math.sqrt(STEEL.E / STEEL.fy); }
  /* midheight bow (mm) of the imperfect column under P (kN): e0 / (1 − P/Pcr) */
  function bow(o, P) { const c = column(o), e0 = Object.assign({}, COL, o || {}).imp * Object.assign({}, COL, o || {}).L * 1000; return P >= c.Pcr ? Infinity : e0 / (1 - P / c.Pcr); }
  /* smallest eigenvalue of −y'' = μ y on (0, 1), y(0) = y(1) = 0, by inverse iteration on n interior points (tests) */
  function fdEigen(n) {
    const h = 1 / (n + 1); let v = new Array(n).fill(1), mu = 0;
    for (let it = 0; it < 200; it++) {
      // solve T w = v with T = tridiag(−1, 2, −1)/h² (Thomas algorithm)
      const a = -1 / (h * h), d = 2 / (h * h), cp = new Array(n), dp = new Array(n);
      cp[0] = a / d; dp[0] = v[0] / d;
      for (let i = 1; i < n; i++) { const m = d - a * cp[i - 1]; cp[i] = a / m; dp[i] = (v[i] - a * dp[i - 1]) / m; }
      const w = new Array(n); w[n - 1] = dp[n - 1]; for (let i = n - 2; i >= 0; i--) w[i] = dp[i] - cp[i] * w[i + 1];
      const nv = Math.hypot(...v), dot = w.reduce((s, x, i) => s + x * v[i], 0) / nv;
      mu = nv / dot; // Rayleigh quotient of T⁻¹ inverted
      const nw = Math.hypot(...w); v = w.map(x => x / nw);
    }
    return mu;
  }

  /* ───────── ch4: cables and arches ─────────
     span L = 1, sag (or rise) f as a fraction n of the span; load w per unit length = 1.
     'deck': load uniform along the span → parabola; 'self': load uniform along the cable → catenary */
  function parabolaY(x, n) { return 4 * n * x * (1 - x); }
  /* catenary through (0,0), (1,0) with sag n: y = n − (a cosh((x − ½)/a) − a); solve a from n = a(cosh(1/(2a)) − 1) */
  function catA(n) { let lo = 1e-4, hi = 1e4; for (let i = 0; i < 200; i++) { const m = Math.sqrt(lo * hi); if (m * (Math.cosh(0.5 / m) - 1) > n) lo = m; else hi = m; } return Math.sqrt(lo * hi); }
  function catenaryY(x, n) { const a = catA(n); return n - a * (Math.cosh((x - 0.5) / a) - 1); }
  /* forces per (w·L): H horizontal pull (or arch thrust), T max tension at the supports, cable length */
  function cable(n, load) {
    if (load === 'self') {
      const a = catA(n), len = 2 * a * Math.sinh(0.5 / a); // w per unit cable length; H = w·a
      const W = len; // total weight with w = 1
      return { H: a, V: W / 2, T: Math.hypot(a, W / 2), len, W };
    }
    const H = 1 / (8 * n), len = (() => { let s = 0; const N = 2000; for (let i = 0; i < N; i++) { const x = (i + 0.5) / N; s += Math.sqrt(1 + Math.pow(4 * n * (1 - 2 * x), 2)) / N; } return s; })();
    return { H, V: 0.5, T: Math.hypot(H, 0.5), len, W: 1 };
  }
  /* largest gap between catenary and parabola of the same sag, as a fraction of the sag */
  function catParGap(n) { let m = 0; for (let i = 0; i <= 200; i++) { const x = i / 200; m = Math.max(m, Math.abs(catenaryY(x, n) - parabolaY(x, n))); } return m / n; }
  /* three-hinged arch of rise n under a uniform deck load w = 1 on span 1: thrust H = M_beam(½)/n,
     bending moment M(x) = M_beam(x) − H·y(x). Shapes: parabola (funicular), semicircle-like circular segment, pointed. */
  function archY(x, n, shape) {
    if (shape === 'circle') { const R = (0.25 + n * n) / (2 * n); return Math.sqrt(Math.max(0, R * R - (x - 0.5) * (x - 0.5))) - (R - n); }
    if (shape === 'pointed') { return 2 * n * Math.min(x, 1 - x); }
    return parabolaY(x, n);
  }
  function archMoment(x, n, shape) { const H = 0.125 / n; return 0.5 * x * (1 - x) - H * archY(x, n, shape); }
  function archMaxM(n, shape) { let m = 0; for (let i = 0; i <= 400; i++) m = Math.max(m, Math.abs(archMoment(i / 400, n, shape))); return m; }
  /* a hanging chain of k equal links found by relaxation (tests: it converges onto the catenary) */
  function chainRelax(k, n) {
    // shoot on the horizontal pull H so that the chain of k links of length len/k spans 1 with ends level
    // k weightless links of equal length; each of the k − 1 inner joints carries the weight of one link
    const len = cable(n, 'self').len, l = len / k, w = l;
    function endX(H) { let x = 0, y = 0, V = (k - 1) * w / 2; const pts = [[0, 0]]; for (let i = 0; i < k; i++) { const T = Math.hypot(H, V); x += l * H / T; y -= l * V / T; V -= w; pts.push([x, y]); } return { x, pts }; }
    let lo = 1e-6, hi = 1e3; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (endX(m).x < 1) lo = m; else hi = m; }
    return endX((lo + hi) / 2).pts;
  }

  /* ───────── ch5: square–cube: self-weight stress grows with size ─────────
     beam: solid rectangle, depth = span/k: σ = (3/4)·ρ·g·k·L. cable of sag ratio n: σ = ρ·g·L·√(1/(64n²) + ¼).
     Materials: steel (beam: fy/1.5; wire: 1,770 MPa / 2.2), CFRP (chosen: 2,500 MPa / 2.2, ρ = 1,600). */
  const MAT = {
    steel: { rho: 7850, beam: 355 / 1.5, wire: 1770 / 2.2, ult: 1770 },
    cfrp: { rho: 1600, beam: 600 / 1.5, wire: 2500 / 2.2, ult: 2500 }
  };
  const SC = { k: 20, n: 0.1 };
  function beamSelfStress(L, mat) { return 0.75 * MAT[mat || 'steel'].rho * G * SC.k * L / 1e6; } // MPa
  function cableSelfStress(L, mat) { return MAT[mat || 'steel'].rho * G * L * Math.sqrt(1 / (64 * SC.n * SC.n) + 0.25) / 1e6; } // MPa (parabola approximation)
  function beamMaxSpan(mat) { return MAT[mat || 'steel'].beam / beamSelfStress(1, mat); }
  function cableMaxSpan(mat) { return MAT[mat || 'steel'].wire / cableSelfStress(1, mat); }
  function breakingLength(mat) { const M = MAT[mat || 'steel']; return M.ult * 1e6 / (M.rho * G); } // m
  /* how much of the allowable stress is left for traffic at span L */
  function leftForTraffic(L, kind, mat) { const s = kind === 'cable' ? cableSelfStress(L, mat) : beamSelfStress(L, mat); const al = kind === 'cable' ? MAT[mat || 'steel'].wire : MAT[mat || 'steel'].beam; return Math.max(0, 1 - s / al); }
  /* a numerical check of the beam formula: integrate the self-weight moment of a discretised beam (tests) */
  function beamSelfStressNumeric(L, mat) {
    const h = L / SC.k, b = 1, w = MAT[mat || 'steel'].rho * G * b * h, N = 2000; // N/m
    // moment at midspan from the left reaction and the weight to the left
    let M = w * L / 2 * (L / 2); for (let i = 0; i < N; i++) { const x = (i + 0.5) / N * (L / 2); M -= w * (L / 2 / N) * (L / 2 - x); }
    const S = b * h * h / 6; return M / S / 1e6;
  }

  /* ───────── ch6: a footbridge mode, walkers, a tuned mass damper, and negative damping ─────────
     one vertical mode: modal mass M (kg), frequency f (Hz), damping ratio ζ. A walker pushes with a sinusoid of
     amplitude F1 (N) at the step frequency fs. */
  const FOOT = { M: 60000, f: 2.0, z: 0.01, F1: 280, mu: 0.02 };
  /* steady amplitude (m) of the bare mode under force amplitude F at frequency fs */
  function sdofAmp(fs, F, o) { const P = Object.assign({}, FOOT, o || {}), w = 2 * Math.PI * P.f, r = fs / P.f, K = P.M * w * w; return F / K / Math.sqrt(Math.pow(1 - r * r, 2) + Math.pow(2 * P.z * r, 2)); }
  /* Den Hartog tuning of a damper of mass ratio μ */
  function denHartog(mu) { return { fr: 1 / (1 + mu), z: Math.sqrt(3 * mu / (8 * Math.pow(1 + mu, 3))) }; }
  /* steady amplitude (m) of the main mass with a tuned mass damper: two-degree-of-freedom complex solve */
  function tmdAmp(fs, F, o) {
    const P = Object.assign({}, FOOT, o || {}), w = 2 * Math.PI * fs, w1 = 2 * Math.PI * P.f, K1 = P.M * w1 * w1, C1 = 2 * P.z * P.M * w1;
    const dh = denHartog(P.mu), m2 = P.mu * P.M, w2 = w1 * dh.fr, K2 = m2 * w2 * w2, C2 = 2 * dh.z * m2 * w2;
    // [K1+K2 − M w² + i w (C1+C2),  −K2 − i w C2; −K2 − i w C2, K2 − m2 w² + i w C2] x = [F, 0]
    const a = [K1 + K2 - P.M * w * w, w * (C1 + C2)], b = [-K2, -w * C2], d = [K2 - m2 * w * w, w * C2];
    const mul = (p, q) => [p[0] * q[0] - p[1] * q[1], p[0] * q[1] + p[1] * q[0]];
    const det = [mul(a, d)[0] - mul(b, b)[0], mul(a, d)[1] - mul(b, b)[1]];
    const x1 = [F * d[0], F * d[1]]; // F·d / det
    const dd = det[0] * det[0] + det[1] * det[1];
    return Math.hypot((x1[0] * det[0] + x1[1] * det[1]) / dd, (x1[1] * det[0] - x1[0] * det[1]) / dd);
  }
  /* peak acceleration (m/s²) for N walkers at the mode's frequency: in step (N·F1) or at random phases (√N·F1) */
  function walkersAcc(N, sync, o, withTmd) {
    const P = Object.assign({}, FOOT, o || {}), F = (sync ? N : Math.sqrt(N)) * P.F1, w = 2 * Math.PI * P.f;
    const X = withTmd ? tmdAmp(P.f, F, P) : sdofAmp(P.f, F, P);
    return X * w * w;
  }
  /* peak of the frequency-response curve (m per N) with the damper, by a scan */
  function tmdPeak(o) { const P = Object.assign({}, FOOT, o || {}); let m = 0; for (let i = 0; i <= 4000; i++) { const fs = P.f * (0.6 + 0.8 * i / 4000); m = Math.max(m, tmdAmp(fs, 1, P)); } return m; }
  /* lateral: each walker adds a force k·v in phase with the deck's velocity, averaged over a sine mode (½);
     the mode's damping becomes ζ − N·k/(8π f M); it turns negative above N = 8π ζ f M / k */
  const LAT = { M: 200000, f: 1.0, z: 0.01, k: 300 };
  function latCritical(o) { const P = Object.assign({}, LAT, o || {}); return 8 * Math.PI * P.z * P.f * P.M / P.k; }
  function latDamping(N, o) { const P = Object.assign({}, LAT, o || {}); return P.z - N * P.k / (8 * Math.PI * P.f * P.M); }
  /* time history of the lateral mode under N walkers, started from a 1 mm nudge (RK4); returns sampled x (mm) */
  function latRun(N, T, o) {
    const P = Object.assign({}, LAT, o || {}), w = 2 * Math.PI * P.f, ze = latDamping(N, P), dt = 0.01;
    let x = 1, v = 0; const out = [[0, x]];
    const f = (x, v) => [v, -2 * ze * w * v - w * w * x];
    for (let i = 1; i * dt <= T + 1e-9; i++) {
      const k1 = f(x, v), k2 = f(x + dt / 2 * k1[0], v + dt / 2 * k1[1]), k3 = f(x + dt / 2 * k2[0], v + dt / 2 * k2[1]), k4 = f(x + dt * k3[0], v + dt * k3[1]);
      x += dt / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]); v += dt / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]);
      if (i % 5 === 0) out.push([i * dt, x]);
    }
    return { pts: out, ze, env: t => Math.exp(-ze * w * t) };
  }

  /* ───────── ch7: safety factor as a probability; fatigue ─────────
     resistance R lognormal (mean 1 after scaling by the central safety factor γ, CoV vR);
     load effect S either lognormal (CoV vS) or Gumbel (same mean and CoV: a heavier upper tail). */
  function erfc(x) { // Numerical Recipes erfcc, |error| < 1.2e-7 relative
    const z = Math.abs(x), t = 1 / (1 + 0.5 * z);
    const r = t * Math.exp(-z * z - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277)))))))));
    return x >= 0 ? r : 2 - r;
  }
  const Phi = x => 0.5 * erfc(-x / Math.SQRT2);
  function lnParams(mean, cov) { const s2 = Math.log(1 + cov * cov); return { m: Math.log(mean) - s2 / 2, s: Math.sqrt(s2) }; }
  function lnPdf(x, p) { return x <= 0 ? 0 : Math.exp(-Math.pow(Math.log(x) - p.m, 2) / (2 * p.s * p.s)) / (x * p.s * Math.sqrt(2 * Math.PI)); }
  function lnCdf(x, p) { return x <= 0 ? 0 : Phi((Math.log(x) - p.m) / p.s); }
  const EULER = 0.5772156649;
  function gumParams(mean, cov) { const beta = cov * mean * Math.sqrt(6) / Math.PI; return { u: mean - EULER * beta, b: beta }; }
  function gumPdf(x, p) { const z = (x - p.u) / p.b; return Math.exp(-z - Math.exp(-z)) / p.b; }
  function gumCdf(x, p) { return Math.exp(-Math.exp(-(x - p.u) / p.b)); }
  const REL = { gamma: 2.0, vR: 0.10, vS: 0.25, tail: 'ln' };
  /* failure probability P(R < S) for one load event (the design-life maximum) */
  function pFail(o) {
    const P = Object.assign({}, REL, o || {}), R = lnParams(P.gamma, P.vR);
    if (P.tail === 'ln') { const S = lnParams(1, P.vS); const beta = (R.m - S.m) / Math.hypot(R.s, S.s); return { pf: Phi(-beta), beta }; }
    const S = gumParams(1, P.vS); // P(R < S) = ∫ f_S(s) F_R(s) ds
    let pf = 0; const a = S.u - 6 * S.b, b = S.u + 60 * S.b, N = 60000, h = (b - a) / N;
    for (let i = 0; i < N; i++) { const s = a + (i + 0.5) * h; pf += gumPdf(s, S) * lnCdf(s, R) * h; }
    return { pf, beta: -invPhi(pf) };
  }
  function invPhi(p) { let lo = -40, hi = 40; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (Phi(m) < p) lo = m; else hi = m; } return (lo + hi) / 2; }
  /* chance that the T-year event is exceeded at least once in n years (Poisson arrivals at rate 1/T, or yearly Bernoulli) */
  function exceedOnce(T, n, poisson) { return poisson ? 1 - Math.exp(-n / T) : 1 - Math.pow(1 - 1 / T, n); }
  /* fatigue: the two-slope S–N curve of EN 1993-1-9 for detail category C (MPa at 2 million cycles) */
  function snCycles(ds, C) {
    const D = 0.737 * C, Lc = 0.549 * D; // constant-amplitude limit (5e6) and cut-off (1e8)
    if (ds >= D) return 2e6 * Math.pow(C / ds, 3);
    if (ds >= Lc) return 5e6 * Math.pow(D / ds, 5);
    return Infinity;
  }
  /* Miner's sum for a daily truck spectrum: trucks per day, the heaviest truck's stress range, a fixed mix */
  const MIX = [[0.5, 0.4], [0.3, 0.7], [0.2, 1.0]]; // share of trucks, fraction of the heaviest stress range
  const FAT = { C: 71, ds: 60, perDay: 2000 };
  function fatigueLife(o) {
    const P = Object.assign({}, FAT, o || {}); let dmg = 0;
    for (const [share, frac] of MIX) { const n = snCycles(P.ds * frac, P.C); if (isFinite(n)) dmg += P.perDay * 365 * share / n; }
    return dmg > 0 ? 1 / dmg : Infinity; // years
  }

  return {
    G, fmt, solve,
    TRUSS, trussGeom, trussSolve, trussLoads,
    STEEL, SECTIONS, section, BEAM, moment, shear, mMax, deflect, maxDeflect, stress,
    COL, column, lamC, bow, fdEigen,
    parabolaY, catA, catenaryY, cable, catParGap, archY, archMoment, archMaxM, chainRelax,
    MAT, SC, beamSelfStress, cableSelfStress, beamMaxSpan, cableMaxSpan, breakingLength, leftForTraffic, beamSelfStressNumeric,
    FOOT, sdofAmp, denHartog, tmdAmp, walkersAcc, tmdPeak, LAT, latCritical, latDamping, latRun,
    Phi, invPhi, lnParams, lnPdf, lnCdf, gumParams, gumPdf, gumCdf, REL, pFail, exceedOnce, snCycles, MIX, FAT, fatigueLife
  };
});
