/* How weather is forecast: the page's models as pure functions (UMD: page + node tests).
   No visible text here; every label lives in content.<lang>.md.
   SI units unless a name says otherwise. Every random draw comes from a seeded generator (mulberry32), so the page,
   the bindings and the tests see the same numbers.
   The toy atmosphere of ch4–ch6 is Lorenz (1996): 40 values on a latitude circle, F = 8, one model time unit taken
   as 5 days (Lorenz's own calibration from the error-doubling time), so one step of 0.05 is 6 hours. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.WeatherModels = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const G = 9.81, OMEGA = 7.2921e-5, DEG = Math.PI / 180;

  function fmt(x, d) {
    d = d == null ? 0 : d;
    if (!isFinite(x)) return String(x);
    const s = Math.abs(x).toFixed(d), parts = s.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (x < 0 && Number(s) !== 0 ? '−' : '') + parts.join('.');
  }

  /* seeded uniform and normal draws. The normal draw is the sum of twelve uniforms minus six (mean 0, variance 1):
     plain arithmetic, no Math.log, so every JavaScript engine produces bit-identical chaotic runs and the page shows
     exactly the numbers the bindings and tests computed in node. */
  function rng(seed) {
    let a = seed >>> 0;
    const u = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const n = () => { let s = -6; for (let i = 0; i < 12; i++) s += u(); return s; };
    return { u, n };
  }

  /* ───────── ch1: a parcel on a rotating plane ─────────
     Low pressure lies to the north (+y). Pressure-gradient acceleration Gp = (1/ρ)·dp/dn, Coriolis parameter
     f = 2Ω sin φ, linear surface drag r. du/dt = f v − r u, dv/dt = −f u + Gp − r v. Starts at rest. */
  const AIR = { rho: 1.2 };
  const fcor = latDeg => 2 * OMEGA * Math.sin(latDeg * DEG);
  const pgf = hPaPer100km => hPaPer100km * 100 / 1e5 / AIR.rho; // m/s²
  const DRAG = { none: 0, sea: 4e-5, land: 9e-5 };
  function geo(o) { // steady wind
    const f = fcor(o.lat), Gp = pgf(o.dp), r = o.r || 0, d = f * f + r * r;
    return { f, Gp, u: Gp * f / d, v: Gp * r / d, speed: Gp / Math.sqrt(d), cross: Math.atan2(r, f) / DEG, vg: Gp / f, period: 2 * Math.PI / f / 3600, radius: Gp / f / f / 1000 };
  }
  function parcel(o, hours, dt) { // RK4; returns [{t, x, y, u, v}] with x, y in km
    const f = fcor(o.lat), Gp = pgf(o.dp), r = o.r || 0; dt = dt || 60;
    const F = s => [s[2], s[3], f * s[3] - r * s[2], -f * s[2] + Gp - r * s[3]];
    let s = [0, 0, 0, 0]; const out = [{ t: 0, x: 0, y: 0, u: 0, v: 0 }];
    const n = Math.round(hours * 3600 / dt), every = Math.max(1, Math.round(n / 400));
    for (let i = 1; i <= n; i++) {
      const k1 = F(s), k2 = F(s.map((v, j) => v + dt / 2 * k1[j])), k3 = F(s.map((v, j) => v + dt / 2 * k2[j])), k4 = F(s.map((v, j) => v + dt * k3[j]));
      s = s.map((v, j) => v + dt / 6 * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j]));
      if (i % every === 0 || i === n) out.push({ t: i * dt / 3600, x: s[0] / 1000, y: s[1] / 1000, u: s[2], v: s[3] });
    }
    return out;
  }
  const rossby = (U, L, latDeg) => U / (fcor(latDeg) * L);

  /* ───────── ch2: thermal wind and the Eady model of baroclinic instability ─────────
     A north–south temperature difference dT over Ly gives vertical wind shear Λ = g/(f T0)·dT/Ly (thermal wind).
     Eady (1949): growth rate σ(μ) = (fΛ/N)·sqrt((coth(μ/2) − μ/2)(μ/2 − tanh(μ/2))), μ = k·NH/f; unstable for μ < 2.3994. */
  const EADY = { T0: 280, Ly: 1e6, H: 1e4, N: 0.01 };
  function eadyGrowth(mu) { const h = mu / 2, a = 1 / Math.tanh(h) - h, b = h - Math.tanh(h); return a > 0 && b > 0 ? Math.sqrt(a * b) : 0; }
  function eadyMax() { // golden-section search for the fastest-growing μ
    let lo = 0.5, hi = 2.3, g = (Math.sqrt(5) - 1) / 2;
    for (let i = 0; i < 100; i++) { const m1 = hi - g * (hi - lo), m2 = lo + g * (hi - lo); if (eadyGrowth(m1) > eadyGrowth(m2)) hi = m2; else lo = m1; }
    const mu = (lo + hi) / 2; return { mu, s: eadyGrowth(mu) };
  }
  const EMAX = eadyMax();
  function eady(o) {
    const P = Object.assign({}, EADY, o), f = fcor(P.lat), lam = G / (f * P.T0) * P.dT / P.Ly;
    const LR = P.N * P.H / f, sigma = EMAX.s * f * lam / P.N;
    return { f, lam, dU: lam * P.H, LR: LR / 1000, sigma, efold: sigma > 0 ? 1 / sigma / 86400 : Infinity, doubling: sigma > 0 ? Math.LN2 / sigma / 86400 : Infinity, wavelength: 2 * Math.PI * LR / EMAX.mu / 1000, cutoff: 2 * Math.PI * LR / 2.3994 / 1000 };
  }
  // growth rate (1/day) at wavelength (km)
  function eadyCurve(o, wlKm) { const e = eady(o), mu = 2 * Math.PI / (wlKm * 1000) * e.LR * 1000; return eadyGrowth(mu) * e.f * e.lam / EADY.N * 86400; }

  /* ───────── ch3: a one-dimensional advection grid ─────────
     ∂q/∂t + u ∂q/∂x = 0 on a periodic grid of n cells. Courant number C = uΔt/Δx.
     'upwind': q_i ← q_i − C (q_i − q_{i−1}); stable for 0 ≤ C ≤ 1.
     'semilag': semi-Lagrangian, linear interpolation at the departure point; stable for any C. */
  const ADV = { n: 60, width: 4 };
  function advInit(n, w) { n = n || ADV.n; w = w || ADV.width; const q = []; for (let i = 0; i < n; i++) { const d = Math.min(Math.abs(i - n / 4), n - Math.abs(i - n / 4)); q.push(Math.exp(-d * d / (2 * w * w))); } return q; }
  function advStep(q, C, scheme) {
    const n = q.length, out = new Array(n);
    if (scheme === 'semilag') {
      for (let i = 0; i < n; i++) { const xd = i - C, j = Math.floor(xd), a = xd - j; const j0 = ((j % n) + n) % n, j1 = (j0 + 1) % n; out[i] = (1 - a) * q[j0] + a * q[j1]; }
    } else for (let i = 0; i < n; i++) out[i] = q[i] - C * (q[i] - q[(i - 1 + n) % n]);
    return out;
  }
  // run until the blob has travelled `laps` times round the grid (steps rounded); peak and error vs exact solution
  function advRun(C, scheme, laps, n) {
    n = n || ADV.n; laps = laps == null ? 1 : laps; let q = advInit(n);
    const steps = Math.max(1, Math.round(laps * n / C)), dist = steps * C;
    for (let s = 0; s < steps; s++) q = advStep(q, C, scheme);
    const ex = []; for (let i = 0; i < n; i++) { let d = Math.abs(((i - n / 4 - dist) % n + n) % n); d = Math.min(d, n - d); ex.push(Math.exp(-d * d / (2 * ADV.width * ADV.width))); }
    const peak = Math.max(...q.map(Math.abs));
    return { q, steps, peak, blown: !isFinite(peak) || peak > 1e6, rms: Math.sqrt(q.reduce((s, v, i) => s + (v - ex[i]) ** 2, 0) / n) };
  }
  // von Neumann amplification of the upwind scheme for a wave of k·Δx = θ
  const upwindAmp = (C, th) => Math.sqrt(1 - 2 * C * (1 - C) * (1 - Math.cos(th)));
  // the global grid: columns at a given spacing (km), levels
  const EARTH_R = 6371;
  function globalGrid(dxKm, levels) { const area = 4 * Math.PI * EARTH_R * EARTH_R, cols = area / (dxKm * dxKm); return { area, cols, points: cols * levels }; }
  const maxStep = (dxKm, speed) => dxKm * 1000 / speed; // s

  /* ───────── Lorenz-96 toy atmosphere (ch4–ch6) ─────────
     dX_k/dt = (X_{k+1} − X_{k−2}) X_{k−1} − X_k + F, k on a ring of n. RK4 with dt = 0.05 (6 hours). */
  const L96 = { n: 40, F: 8, dt: 0.05, dayPerUnit: 5 };
  function l96Tend(x, F, out) {
    const n = x.length;
    for (let k = 0; k < n; k++) out[k] = (x[(k + 1) % n] - x[(k - 2 + n) % n]) * x[(k - 1 + n) % n] - x[k] + F;
    return out;
  }
  function l96Step(x, F, dt) {
    F = F == null ? L96.F : F; dt = dt || L96.dt;
    const n = x.length, k1 = l96Tend(x, F, new Array(n)), t = new Array(n);
    for (let i = 0; i < n; i++) t[i] = x[i] + dt / 2 * k1[i];
    const k2 = l96Tend(t, F, new Array(n)); for (let i = 0; i < n; i++) t[i] = x[i] + dt / 2 * k2[i];
    const k3 = l96Tend(t, F, new Array(n)); for (let i = 0; i < n; i++) t[i] = x[i] + dt * k3[i];
    const k4 = l96Tend(t, F, new Array(n)), out = new Array(n);
    for (let i = 0; i < n; i++) out[i] = x[i] + dt / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]);
    return out;
  }
  const l96Run = (x, steps, F) => { for (let s = 0; s < steps; s++) x = l96Step(x, F); return x; };
  // a state on the attractor: start from rest plus one nudge, spin up 50 time units (1,000 steps)
  let attractorCache = null;
  function attractor() {
    if (attractorCache) return attractorCache.slice();
    const x = new Array(L96.n).fill(L96.F); x[19] += 0.01;
    attractorCache = l96Run(x, 1000); return attractorCache.slice();
  }
  const rmse = (a, b) => { let s = 0; for (let i = 0; i < a.length; i++) { const d = a[i] - b[i]; s += d * d; } return Math.sqrt(s / a.length); };
  // climatology of one grid value: mean and standard deviation over a long run
  let climCache = null;
  function climate() {
    if (climCache) return climCache;
    let x = attractor(), s = 0, s2 = 0, n = 0; const vals = [];
    for (let t = 0; t < 4000; t++) { x = l96Step(x); if (t % 4 === 0) for (const v of x) { s += v; s2 += v * v; n++; vals.push(v); } }
    vals.sort((a, b) => a - b); const mean = s / n;
    climCache = { mean, sd: Math.sqrt(s2 / n - mean * mean), q: p => vals[Math.min(vals.length - 1, Math.floor(p * vals.length))], frac: thr => { let c = 0; for (const v of vals) if (v > thr) c++; return c / vals.length; } };
    return climCache;
  }

  /* ───────── ch4: cycled data assimilation ─────────
     Truth runs on; every 6 hours each observed grid point gets an observation y = truth + N(0, σo²).
     'none': a forecast started once from a noisy guess and never corrected.
     'var': optimal interpolation / 3D-Var with a fixed background covariance B = σb² exp(−d²/2L²) (d along the ring).
     'enkf': a serial ensemble square-root filter (Whitaker & Hamill 2002) with M members, Gaspari–Cohn
             localisation and multiplicative inflation; the ensemble supplies a covariance that changes with the flow. */
  // σb, Lb, inflation and localisation were tuned once by a grid search on this toy (BRIEF.md) and are then fixed
  const DA = { sigO: 1, every: 2, cycles: 400, burn: 100, sigB: 0.7, Lb: 0.5, M: 20, loc: 5, infl: 1.03, seed: 7 };
  const ringDist = (i, j, n) => { const d = Math.abs(i - j); return Math.min(d, n - d); };
  function gaspariCohn(d, c) {
    const z = d / c, z2 = z * z, z3 = z2 * z, z4 = z3 * z, z5 = z4 * z; // products, not Math.pow (engine-independent)
    if (z >= 2) return 0;
    if (z <= 1) return -0.25 * z5 + 0.5 * z4 + 0.625 * z3 - 5 / 3 * z2 + 1;
    return z5 / 12 - 0.5 * z4 + 0.625 * z3 + 5 / 3 * z2 - 5 * z + 4 - 2 / (3 * z);
  }
  function solve(A, b) { // Gaussian elimination, partial pivoting
    const n = b.length, M = A.map((r, i) => r.slice().concat([b[i]]));
    for (let c = 0; c < n; c++) {
      let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
      [M[c], M[p]] = [M[p], M[c]];
      for (let r = 0; r < n; r++) if (r !== c) { const f = M[r][c] / M[c][c]; if (f) for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k]; }
    }
    return M.map((r, i) => r[n] / r[i]);
  }
  const obsIdx = (n, every) => { const o = []; for (let i = 0; i < n; i += every) o.push(i); return o; };
  // static gain K = B Hᵀ (H B Hᵀ + R)⁻¹ as columns: K[i][j] weight of observation j on grid point i
  function varGain(n, obs, sigB, Lb, sigO) {
    const Bf = (i, j) => sigB * sigB * Math.exp(-(ringDist(i, j, n) ** 2) / (2 * Lb * Lb));
    const p = obs.length, S = []; for (let a = 0; a < p; a++) { S.push([]); for (let b = 0; b < p; b++) S[a].push(Bf(obs[a], obs[b]) + (a === b ? sigO * sigO : 0)); }
    // K = B Hᵀ S⁻¹ ; compute S⁻¹ column by column
    const Sinv = []; for (let a = 0; a < p; a++) { const e = new Array(p).fill(0); e[a] = 1; Sinv.push(solve(S, e)); } // Sinv[a] is column a
    const K = []; for (let i = 0; i < n; i++) { K.push([]); for (let b = 0; b < p; b++) { let s = 0; for (let a = 0; a < p; a++) s += Bf(i, obs[a]) * Sinv[b][a]; K[i].push(s); } }
    return K;
  }
  // one single analysis step on a field (used by the lab's snapshot): returns analysis
  const varAnalysis = (xb, y, obs, K) => { const d = obs.map((k, j) => y[j] - xb[k]); return xb.map((v, i) => v + K[i].reduce((s, w, j) => s + w * d[j], 0)); };
  function enkfUpdate(E, y, obs, sigO, loc, n) {
    const M = E.length, R = sigO * sigO;
    for (let j = 0; j < obs.length; j++) {
      const k = obs[j];
      const mean = new Array(n).fill(0); for (const e of E) for (let i = 0; i < n; i++) mean[i] += e[i] / M;
      const hx = E.map(e => e[k] - mean[k]); let hph = 0; for (const v of hx) hph += v * v; hph /= M - 1;
      const alpha = 1 / (1 + Math.sqrt(R / (hph + R))), innov = y[j] - mean[k];
      for (let i = 0; i < n; i++) {
        const w = gaspariCohn(ringDist(i, k, n), loc); if (!w) continue;
        let cov = 0; for (let m = 0; m < M; m++) cov += (E[m][i] - mean[i]) * hx[m]; cov /= M - 1;
        const K = w * cov / (hph + R), dm = K * innov;
        for (let m = 0; m < M; m++) E[m][i] = E[m][i] - mean[i] + dm + mean[i] - alpha * K * hx[m];
      }
    }
    return E;
  }
  const ensMean = E => { const n = E[0].length, m = new Array(n).fill(0); for (const e of E) for (let i = 0; i < n; i++) m[i] += e[i] / E.length; return m; };
  function inflate(E, a) { const m = ensMean(E); for (const e of E) for (let i = 0; i < e.length; i++) e[i] = m[i] + a * (e[i] - m[i]); return E; }
  /* cycled experiment; returns per-cycle analysis RMSE, the mean after burn-in, and a snapshot of the last cycle */
  function assimilate(o) {
    const P = Object.assign({}, DA, o || {}), n = L96.n, R = rng(P.seed), obs = obsIdx(n, P.every);
    let truth = attractor();
    const guess = truth.map(v => v + 2 * R.n()); // the first guess is wrong by about two units everywhere
    let x = guess.slice(), E = null, K = null;
    if (P.method === 'var') K = varGain(n, obs, P.sigB, P.Lb, P.sigO);
    if (P.method === 'enkf') { const R2 = rng(P.seed + 1); E = []; for (let m = 0; m < P.M; m++) E.push(guess.map(v => v + 2 * R2.n())); }
    const err = [], bgErr = []; let snap = null;
    for (let c = 0; c < P.cycles; c++) {
      truth = l96Step(truth);
      if (P.method === 'enkf') E = E.map(e => l96Step(e)); else x = l96Step(x);
      const y = obs.map(k => truth[k] + P.sigO * R.n());
      const xb = P.method === 'enkf' ? ensMean(E) : x.slice();
      bgErr.push(rmse(xb, truth));
      if (P.method === 'var') x = varAnalysis(x, y, obs, K);
      if (P.method === 'enkf') { inflate(E, P.infl); enkfUpdate(E, y, obs, P.sigO, P.loc, n); }
      const xa = P.method === 'enkf' ? ensMean(E) : x;
      err.push(rmse(xa, truth));
      if (c === P.cycles - 1) snap = { truth: truth.slice(), xb, xa: xa.slice(), y, obs };
    }
    const tail = err.slice(P.burn), mean = tail.reduce((s, v) => s + v, 0) / tail.length;
    const btail = bgErr.slice(P.burn), bmean = btail.reduce((s, v) => s + v, 0) / btail.length;
    return { err, mean, bmean, snap, obs };
  }

  /* ───────── ch5: twin experiment, error growth and the predictability horizon ─────────
     For `cases` start states on the attractor (5 time units = 25 days apart), add a random error of RMS eps and run
     both copies. Return the mean of log error at each step (geometric-mean error), the doubling time from the
     exponential phase, and the lead at which the geometric-mean error reaches half the saturation level. */
  const TWIN = { cases: 40, days: 40, seed: 11 };
  function twin(eps, o) {
    const P = Object.assign({}, TWIN, o || {}), R = rng(P.seed), steps = Math.round(P.days / L96.dayPerUnit / L96.dt);
    const logSum = new Array(steps + 1).fill(0);
    let base = attractor();
    for (let c = 0; c < P.cases; c++) {
      base = l96Run(base, 100);
      let a = base.slice(), b = base.map(v => v + eps * R.n());
      logSum[0] += Math.log(rmse(a, b));
      for (let s = 1; s <= steps; s++) { a = l96Step(a); b = l96Step(b); logSum[s] += Math.log(rmse(a, b)); }
    }
    const g = logSum.map(v => Math.exp(v / P.cases)), sat = Math.SQRT2 * climate().sd;
    const day = s => s * L96.dt * L96.dayPerUnit;
    let hit = null; for (let s = 1; s <= steps; s++) if (g[s] >= sat / 2) { const f = (Math.log(sat / 2) - Math.log(g[s - 1])) / (Math.log(g[s]) - Math.log(g[s - 1])); hit = day(s - 1 + f); break; }
    // doubling time: least-squares slope of log error in its exponential phase, between 3·g0 and a tenth of saturation
    const xs = [], ys = []; for (let s = 0; s <= steps; s++) if (g[s] > 3 * g[0] && g[s] < sat / 10) { xs.push(day(s)); ys.push(Math.log(g[s])); }
    let slope = NaN; if (xs.length > 3) { const mx = xs.reduce((a, b) => a + b) / xs.length, my = ys.reduce((a, b) => a + b) / ys.length; let sxy = 0, sxx = 0; for (let i = 0; i < xs.length; i++) { sxy += (xs[i] - mx) * (ys[i] - my); sxx += (xs[i] - mx) ** 2; } slope = sxy / sxx; }
    return { g, days: g.map((_, s) => day(s)), sat, horizon: hit, doubling: Math.LN2 / slope, rate: slope };
  }
  /* one case, error map: |a − b| at every grid point and step. mode 'one': the error starts at grid point 0 only
     (a single bad measurement), 'all': everywhere. Returns rows per step and the eastward spread of the error front. */
  function twinField(eps, mode, days, seed) {
    const R = rng(seed || 5), steps = Math.round(days / L96.dayPerUnit / L96.dt), n = L96.n;
    let a = l96Run(attractor(), 200), b = a.map((v, k) => mode === 'one' ? (k === 0 ? v + eps : v) : v + eps * R.n());
    const rows = [a.map((v, k) => Math.abs(v - b[k]))];
    for (let s = 1; s <= steps; s++) { a = l96Step(a); b = l96Step(b); rows.push(a.map((v, k) => Math.abs(v - b[k]))); }
    // how far the error has reached: grid points whose error is already larger than the initial error
    const reach = rows.map(r => r.filter(v => v >= eps).length);
    return { rows, reach, days: rows.map((_, s) => s * L96.dt * L96.dayPerUnit) };
  }

  // leading Lyapunov exponent (per day) by the renormalisation method, for the test and the prose
  function lyapunov(units, seed) {
    const R = rng(seed || 3); let a = attractor(), b = a.map(v => v + 1e-8 * R.n()); let d0 = rmse(a, b), s = 0;
    const steps = Math.round(units / L96.dt);
    for (let i = 1; i <= steps; i++) { a = l96Step(a); b = l96Step(b); if (i % 5 === 0) { const d = rmse(a, b); s += Math.log(d / d0); b = a.map((v, k) => v + (b[k] - v) * d0 / d); } }
    return s / (units * L96.dayPerUnit);
  }

  /* ───────── ch6: ensembles, probabilities and the reliability diagram ─────────
     For each case, the analysis differs from the truth by N(0, σa²) at each grid point; each of M members adds its own
     perturbation of N(0, (s·σa)²). s = 1 makes the truth statistically one more member (a calibrated ensemble);
     s < 1 is an over-confident ensemble. Event: a grid value above THR (the toy's "rain"). */
  const ENS = { M: 50, cases: 200, sigA: 0.4, spread: 1, thr: 6, leadDays: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], seed: 23 };
  function ensemble(o) {
    const P = Object.assign({}, ENS, o || {}), R = rng(P.seed), n = L96.n, perDay = 1 / (L96.dt * L96.dayPerUnit);
    const maxStep = Math.round(Math.max(...P.leadDays) * perDay);
    const rec = P.leadDays.map(() => ({ p: [], o: [] })); let plume = null;
    let base = attractor();
    for (let c = 0; c < P.cases; c++) {
      base = l96Run(base, 50);
      let truth = base.slice();
      const an = truth.map(v => v + P.sigA * R.n());
      let E = []; for (let m = 0; m < P.M; m++) E.push(an.map(v => v + P.spread * P.sigA * R.n()));
      const tr = c === 0 ? { truth: [truth[0]], mem: E.map(e => [e[0]]) } : null;
      for (let s = 1; s <= maxStep; s++) {
        truth = l96Step(truth); E = E.map(e => l96Step(e));
        if (tr) { tr.truth.push(truth[0]); E.forEach((e, m) => tr.mem[m].push(e[0])); }
        const li = P.leadDays.findIndex(d => Math.round(d * perDay) === s);
        if (li >= 0) for (let k = 0; k < n; k++) { let c2 = 0; for (const e of E) if (e[k] > P.thr) c2++; rec[li].p.push(c2 / P.M); rec[li].o.push(truth[k] > P.thr ? 1 : 0); }
      }
      if (tr) plume = tr;
    }
    const base0 = climate().frac(P.thr);
    const scores = rec.map(r => scoreProb(r.p, r.o, base0));
    return { P, rec, scores, plume, perDay, base: base0 };
  }
  // Brier score, skill against always forecasting the base rate, and a 10-bin reliability table
  function scoreProb(p, o, base) {
    let bs = 0, bc = 0; const bins = []; for (let i = 0; i < 10; i++) bins.push({ n: 0, sp: 0, so: 0 });
    for (let i = 0; i < p.length; i++) { bs += (p[i] - o[i]) ** 2; bc += (base - o[i]) ** 2; const b = Math.min(9, Math.floor(p[i] * 10)); bins[b].n++; bins[b].sp += p[i]; bins[b].so += o[i]; }
    bs /= p.length; bc /= p.length;
    const rel = bins.map(b => b.n ? { n: b.n, p: b.sp / b.n, f: b.so / b.n } : { n: 0, p: NaN, f: NaN });
    // 70%-bin: forecasts of 65–75% and how often the event happened
    let n70 = 0, h70 = 0; for (let i = 0; i < p.length; i++) if (p[i] >= 0.65 && p[i] <= 0.75) { n70++; h70 += o[i]; }
    return { bs, bss: 1 - bs / bc, rel, n70, f70: n70 ? h70 / n70 : NaN, obsFreq: o.reduce((a, b) => a + b, 0) / o.length };
  }

  /* ───────── ch7: the hurricane as a heat engine (potential intensity) ─────────
     Bister & Emanuel (1998), with dissipative heating: V² = (Ck/Cd)·(Ts − To)/To·(k*s − k), where k*s − k is the
     enthalpy the sea can still give the air: here Lv·q*(Ts)·(1 − RH), air temperature taken equal to the sea's.
     Emanuel (1986) had Ts in the denominator (the plain Carnot efficiency). Saturation vapour pressure: Bolton (1980). */
  const PI = { To: 200, RH: 0.8, CkCd: 0.9, p: 1015, Lv: 2.5e6 };
  const esat = Tc => 6.112 * Math.exp(17.67 * Tc / (Tc + 243.5)); // hPa
  const qsat = (Tc, p) => { const e = esat(Tc); return 0.622 * e / (p - 0.378 * e); };
  function potInt(o) {
    const P = Object.assign({}, PI, o), Ts = P.sst + 273.15;
    const dk = P.Lv * qsat(P.sst, P.p) * (1 - P.RH), eff = (Ts - P.To) / Ts, effD = (Ts - P.To) / P.To;
    const V = Math.sqrt(Math.max(0, P.CkCd * effD * dk)), V86 = Math.sqrt(Math.max(0, P.CkCd * eff * dk));
    return { Ts, dk, eff, effD, V, V86, cat: ssCat(V) };
  }
  const ssCat = V => V >= 70 ? 5 : V >= 58 ? 4 : V >= 50 ? 3 : V >= 43 ? 2 : V >= 33 ? 1 : 0; // m/s, 1-min sustained

  return {
    G, OMEGA, fmt, rng,
    AIR, fcor, pgf, DRAG, geo, parcel, rossby,
    EADY, eadyGrowth, EMAX, eady, eadyCurve,
    ADV, advInit, advStep, advRun, upwindAmp, EARTH_R, globalGrid, maxStep,
    L96, l96Tend, l96Step, l96Run, attractor, rmse, climate,
    DA, ringDist, gaspariCohn, solve, obsIdx, varGain, varAnalysis, enkfUpdate, ensMean, inflate, assimilate,
    TWIN, twin, twinField, lyapunov,
    ENS, ensemble, scoreProb,
    PI, esat, qsat, potInt, ssCat
  };
});
