/* What exercise changes in the body: the page's models.
   - ch1  critical speed. Over efforts of roughly 2 to 30 minutes, distance covered is close to a straight line in time:
          d = CS·t + D′ (the running form of P = CP + W′/t). Fitted by least squares to four men's track world records
          (1500 m to 10,000 m, as the author knew them in 2026; BRIEF.md lists them); the 800 m and the marathon are
          shown but not fitted, and the model misses both. A reader's two times give CS and D′ exactly.
   - ch2  Fick. VO₂ = HR × SV × (a − v)O₂ difference; arterial O₂ content = 1.34 mL/g × Hb × saturation; the a − v
          difference = extraction × arterial content. HRmax = 208 − 0.7·age (Tanaka 2001, as body-in-balance ch7).
          Bottleneck: blood the heart can send to working muscle (a share of cardiac output) against what the active
          muscle could take (kg × peak flow per kg, order of magnitude from Andersen and Saltin 1985).
   - ch3  fitness–fatigue impulse response (Banister 1975 form). Each day's load w adds to a fitness trace and a fatigue
          trace that decay with time constants τ1 and τ2: g(t) = e^(−1/τ)·(g(t−1) + w(t−1)); performance change
          = k1·fitness − k2·fatigue. One session: net zero at ln(k2/k1)/(1/τ2 − 1/τ1), peak at
          ln(k2τ1/(k1τ2))/(1/τ2 − 1/τ1). Parameters are the common illustrative set (τ1 = 42, τ2 = 7, k1 = 1, k2 = 2).
   - ch6  W′ balance (Skiba et al. 2012). Above CP, W′ drains at (P − CP) joules per second; below CP the deficit
          recovers exponentially with τ = 546·e^(−0.01·DCP) + 316 s, DCP = CP − recovery power.
   - ch8  confounding by hidden illness. A share f of people are ill; the ill are less active and die r times as
          often; activity multiplies the risk by h (the true effect). Observed risk ratio active ÷ inactive is exact;
          within each stratum it is h.
   - ch9  exercise and weight. A daily deficit D (running costs about 1 kcal per kg per km, minus compensation) moves
          weight toward a new level D/ε along e^(−εt/ρ): ε = 22 kcal/kg/day and ρ = 7700 kcal/kg (Hall's rule of thumb).
   Every parameter is chosen for the model unless a comment names a source; BRIEF.md lists the sources.
   UMD: window.ExerciseModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.ExerciseModels = factory();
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
  // seconds as m:ss or h:mm:ss
  function clock(s) {
    if (!isFinite(s) || s < 0) return '—';
    const r = Math.round(s), h = Math.floor(r / 3600), m = Math.floor((r % 3600) / 60), x = r % 60;
    const p = v => String(v).padStart(2, '0');
    return h ? `${h}:${p(m)}:${p(x)}` : `${m}:${p(x)}`;
  }

  /* ───────── ch1: critical speed ───────── */
  // men's outdoor world records, distance in m and time in s (author's knowledge, 2026; see BRIEF.md)
  const REC = [
    { id: 'r800', d: 800, t: 100.91, fit: false },     // D. Rudisha 2012, 1:40.91
    { id: 'r1500', d: 1500, t: 206.00, fit: true },    // H. El Guerrouj 1998, 3:26.00
    { id: 'r3000', d: 3000, t: 437.55, fit: true },    // J. Ingebrigtsen 2024, 7:17.55
    { id: 'r5000', d: 5000, t: 755.36, fit: true },    // J. Cheptegei 2020, 12:35.36
    { id: 'r10000', d: 10000, t: 1571.00, fit: true }, // J. Cheptegei 2020, 26:11.00
    { id: 'mar', d: 42195, t: 7235, fit: false },      // K. Kiptum 2023, 2:00:35
  ];
  function lsFit(pts) { // least squares d = cs·t + dp
    const n = pts.length, mt = pts.reduce((a, p) => a + p.t, 0) / n, md = pts.reduce((a, p) => a + p.d, 0) / n;
    let sxy = 0, sxx = 0;
    for (const p of pts) { sxy += (p.t - mt) * (p.d - md); sxx += (p.t - mt) ** 2; }
    const cs = sxy / sxx, dp = md - cs * mt;
    return { cs, dp };
  }
  const recFit = () => lsFit(REC.filter(r => r.fit));
  const timeFor = (F, d) => (d - F.dp) / F.cs;          // predicted time for a distance
  const holdFor = (F, v) => (v > F.cs ? F.dp / (v - F.cs) : Infinity); // how long a speed above CS lasts
  const speedAt = (F, t) => F.cs + F.dp / t;            // the hyperbola v = CS + D′/t
  function twoPoint(d1, t1, d2, t2) { const cs = (d2 - d1) / (t2 - t1); return { cs, dp: d1 - cs * t1 }; }
  const CH1 = { d1: 1500, t1: 390, d2: 5000, t2: 1500 }; // the reader's default: 1500 m in 6:30, 5 km in 25:00
  function mine(P) {
    const p = Object.assign({}, CH1, P || {}), F = twoPoint(p.d1, p.t1, p.d2, p.t2);
    return { F, ok: F.cs > 0 && F.dp > 0, t10: timeFor(F, 10000), thalf: timeFor(F, 21097.5), tmar: timeFor(F, 42195) };
  }

  /* ───────── ch2: Fick ───────── */
  const FICK = { age: 30, sv: 110, hb: 14.5, sat: 0.97, ext: 0.80, mass: 75, kg: 20, perKg: 2.5, share: 0.85 };
  const TRAINED = { sv: 170, ext: 0.85, mass: 70 };
  const hrMax = age => 208 - 0.7 * age;
  function fick(P) {
    const p = Object.assign({}, FICK, P || {});
    const hr = p.hr != null ? p.hr : hrMax(p.age);
    const q = hr * p.sv / 1000;                 // L/min
    const cao2 = 1.34 * p.hb * 10 * p.sat;      // mL O2 per L blood
    const avd = p.ext * cao2;                   // mL/L
    const vo2 = q * avd / 1000;                 // L/min, whole body at max
    const rel = vo2 * 1000 / p.mass;            // mL/kg/min
    const supply = q * p.share, demand = p.kg * p.perKg; // L/min of blood to working muscle
    const flow = Math.min(supply, demand);
    return { hr, q, cao2, avd, vo2, rel, supply, demand, flow, limit: demand > supply ? 'heart' : 'muscle',
      cross: supply / p.perKg, muscleVo2: flow * avd / 1000 };
  }

  /* ───────── ch3: fitness–fatigue ───────── */
  const BAN = { k1: 1, k2: 2, t1: 42, t2: 7 };
  const CH3 = { mode: 'plan', perWeek: 4, load: 50, taper: 0, frac: 0.4, race: 84, stopAt: 56, days: 140 };
  const zeroDay = (B) => { B = B || BAN; return Math.log(B.k2 / B.k1) / (1 / B.t2 - 1 / B.t1); };
  const peakDay = (B) => { B = B || BAN; return Math.log(B.k2 * B.t1 / (B.k1 * B.t2)) / (1 / B.t2 - 1 / B.t1); };
  const trainDays = n => { const s = new Set(); for (let i = 0; i < n; i++) s.add(Math.floor(i * 7 / n)); return s; };
  function schedule(P) {
    const p = Object.assign({}, CH3, P || {}), w = new Array(p.days).fill(0);
    if (p.mode === 'one') { w[0] = p.load; return w; }
    const on = trainDays(p.perWeek);
    const end = p.mode === 'stop' ? p.stopAt : p.race;
    for (let d = 0; d < end; d++) {
      if (!on.has(d % 7)) continue;
      w[d] = p.mode === 'plan' && d >= p.race - p.taper ? p.load * p.frac : p.load;
    }
    return w;
  }
  function banister(w, B) {
    B = B || BAN;
    const e1 = Math.exp(-1 / B.t1), e2 = Math.exp(-1 / B.t2), n = w.length;
    const fit = new Array(n).fill(0), fat = new Array(n).fill(0), perf = new Array(n).fill(0);
    for (let t = 1; t < n; t++) {
      fit[t] = e1 * (fit[t - 1] + w[t - 1]); fat[t] = e2 * (fat[t - 1] + w[t - 1]);
      perf[t] = B.k1 * fit[t] - B.k2 * fat[t];
    }
    return { fit: fit.map(x => B.k1 * x), fat: fat.map(x => B.k2 * x), perf };
  }
  function run3(P) {
    const p = Object.assign({}, CH3, P || {}), w = schedule(p), R = banister(w);
    let best = 0;
    for (let t = 1; t < p.days; t++) if (R.perf[t] > R.perf[best]) best = t;
    let low = 0;
    for (let t = 1; t < p.days; t++) if (R.perf[t] < R.perf[low]) low = t;
    return Object.assign(R, { w, best, low, race: R.perf[p.race], raceFat: R.fat[p.race], p });
  }
  function bestTaper(P) { // scan taper length 0..35 days at the given fraction
    let bd = 0, bv = -Infinity;
    for (let d = 0; d <= 35; d++) { const v = run3(Object.assign({}, P, { mode: 'plan', taper: d })).race; if (v > bv + 1e-9) { bv = v; bd = d; } }
    return { days: bd, perf: bv };
  }
  const halfLife = tau => tau * Math.LN2;

  /* ───────── ch6: W′ balance ───────── */
  const WB = { cp: 250, wp: 20000, work: 300, workS: 180, rest: 100, restS: 120, reps: 6 };
  const tauW = dcp => 546 * Math.exp(-0.01 * dcp) + 316;
  const tlim = (P, p) => { p = Object.assign({}, WB, p || {}); return P > p.cp ? p.wp / (P - p.cp) : Infinity; };
  function wbal(P) {
    const p = Object.assign({}, WB, P || {});
    const tr = [], tau = tauW(Math.max(0, p.cp - p.rest));
    let w = p.wp, t = 0, fail = null, min = p.wp, done = 0;
    tr.push([0, w]);
    for (let r = 0; r < p.reps && fail == null; r++) {
      for (let s = 0; s < p.workS; s++) {
        if (p.work > p.cp) w -= (p.work - p.cp); else w = p.wp - (p.wp - w) * Math.exp(-1 / tauW(p.cp - p.work));
        t++; if (w <= 0) { fail = { rep: r + 1, t, into: s + 1 }; w = 0; tr.push([t, 0]); break; }
        if (w < min) min = w; tr.push([t, w]);
      }
      if (fail) break;
      done = r + 1;
      if (r < p.reps - 1) for (let s = 0; s < p.restS; s++) { w = p.rest < p.cp ? p.wp - (p.wp - w) * Math.exp(-1 / tau) : w - (p.rest - p.cp); t++; tr.push([t, w]); }
    }
    return { tr, fail, min: fail ? 0 : min, done, tau, total: p.reps * p.workS + (p.reps - 1) * p.restS, p };
  }

  /* ───────── ch8: confounding by hidden illness ───────── */
  const CO = { f: 0.10, ph: 0.50, pi: 0.20, m: 0.05, r: 4, h: 0.8 };
  function cohort(P) {
    const p = Object.assign({}, CO, P || {});
    const aH = (1 - p.f) * p.ph, aI = p.f * p.pi, iH = (1 - p.f) * (1 - p.ph), iI = p.f * (1 - p.pi);
    const mA = (aH * p.m * p.h + aI * p.m * p.r * p.h) / (aH + aI);
    const mI = (iH * p.m + iI * p.m * p.r) / (iH + iI);
    const illA = aI / (aH + aI), illI = iI / (iH + iI);
    const rr = mA / mI;
    return { mA, mI, rr, h: p.h, illA, illI, active: aH + aI, strat: p.h, bias: rr / p.h };
  }

  /* ───────── ch9: exercise and weight ───────── */
  const WT = { mass: 75, km: 15, comp: 0, perKgKm: 1.0, eps: 22, rho: 7700 };
  function weight(P) {
    const p = Object.assign({}, WT, P || {});
    const burn = p.km / 7 * p.mass * p.perKgKm, D = burn * (1 - p.comp);
    const tau = p.rho / p.eps, eq = D / p.eps;
    const at = days => eq * (1 - Math.exp(-days / tau));
    return { burn, D, tau, eq, at, y1: at(365), y3: at(3 * 365), naive1: D * 365 / p.rho };
  }

  return {
    fmt, clamp, clock,
    REC, lsFit, recFit, timeFor, holdFor, speedAt, twoPoint, CH1, mine,
    FICK, TRAINED, hrMax, fick,
    BAN, CH3, zeroDay, peakDay, trainDays, schedule, banister, run3, bestTaper, halfLife,
    WB, tauW, tlim, wbal,
    CO, cohort,
    WT, weight,
  };
});
