/* How a reactor stays critical: the page's models as pure functions (UMD: page + node tests).
   No visible text here; every label lives in content.<lang>.md.
   Units: time in hours (ch1), generations (ch2), seconds (ch4–ch6), years (ch7); reactivity as a plain fraction
   (1 pcm = 1e-5). Sources for constants are listed in BRIEF.md. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.ReactorModels = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const LN2 = Math.LN2;

  /* number formatting shared by page and bindings: thousands separators, fixed decimals */
  function fmt(x, d) {
    d = d == null ? 0 : d;
    if (!isFinite(x)) return String(x);
    const s = Math.abs(x).toFixed(d), parts = s.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    const out = parts.join('.');
    return (x < 0 && Number(s) !== 0 ? '−' : '') + out;
  }
  /* a × 10^b split for very large or very small numbers */
  function sci(x) { if (x === 0) return { m: 0, e: 0 }; const e = Math.floor(Math.log10(Math.abs(x))); return { m: x / Math.pow(10, e), e }; }

  /* seeded RNG (mulberry32) */
  function rng(seed) {
    let a = seed >>> 0;
    return function () { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }

  /* ───────── ch1: decay and half-life; a two-step chain (Bateman) ───────── */
  const CH1 = { T1: 66, T2: 6, N0: 400, tMax: 120 };   // Mo-99 (65.9 h) → Tc-99m (6.0 h), rounded
  function remaining(t, T) { return Math.pow(2, -t / T); }
  // parent A (half-life T1) → daughter B (T2) → stable C, starting from pure A (fractions of N0)
  function chain(t, T1, T2) {
    const l1 = LN2 / T1, l2 = LN2 / T2;
    const a = Math.exp(-l1 * t);
    let b;
    if (Math.abs(l2 - l1) < 1e-12) b = l1 * t * Math.exp(-l1 * t);
    else b = l1 / (l2 - l1) * (Math.exp(-l1 * t) - Math.exp(-l2 * t));
    const c = Math.max(0, 1 - a - b);
    return { a, b, c, actA: l1 * a, actB: l2 * b };
  }
  // when the daughter's activity peaks (and equals the parent's): t = ln(l2/l1)/(l2 − l1)
  function daughterPeak(T1, T2) {
    const l1 = LN2 / T1, l2 = LN2 / T2;
    if (Math.abs(l2 - l1) < 1e-12) return 1 / l1;
    return Math.log(l2 / l1) / (l2 - l1);
  }
  // long-run activity ratio daughter/parent when the parent lives longer (transient equilibrium)
  function eqRatio(T1, T2) { return T1 > T2 ? T1 / (T1 - T2) : Infinity; }
  // N0 atoms, each with its own random moments of decay (seeded): tA = when it turns into the daughter,
  // tB = when the daughter decays. Exponential waiting times: −ln(u)·T/ln2.
  function atomTimes(o) {
    const N0 = o.N0 || CH1.N0, R = rng(o.seed || 1), tA = new Float64Array(N0), tB = new Float64Array(N0);
    for (let i = 0; i < N0; i++) {
      const a = -Math.log(1 - R()) * o.T1 / LN2, b = -Math.log(1 - R()) * o.T2 / LN2;
      tA[i] = a; tB[i] = a + b;
    }
    return { tA, tB, N0 };
  }
  function countAt(at, t) { let A = 0, B = 0; for (let i = 0; i < at.N0; i++) { if (at.tA[i] > t) A++; else if (at.tB[i] > t) B++; } return { A, B, C: at.N0 - A - B }; }

  /* real half-lives quoted in the prose (years unless noted); NNDC / NUBASE values, rounded */
  const HALF = { u238: 4.468e9, u235: 7.04e8, pu239: 24110, cs137: 30.08, sr90: 28.8, i131d: 8.02, am241: 432.6, pu240: 6561, tc99: 2.111e5, np237: 2.144e6, i129: 1.57e7, c14: 5730 };

  /* ───────── ch2: neutrons per neutron (k) as a branching process ───────── */
  const NU = 2.43;            // mean neutrons per thermal fission of U-235
  const P3 = NU - 2;          // two or three neutrons per fission, mean 2.43
  const MEV = 1.602176634e-13, NA = 6.02214076e23;
  // probability that one neutron's chain dies out: smallest root of q = 1 − p + p(P2 q² + P3 q³)
  function extinction(k) {
    const p = Math.min(1, k / NU);
    let q = 0;
    for (let i = 0; i < 20000; i++) { const nq = 1 - p + p * ((1 - P3) * q * q + P3 * q * q * q); if (Math.abs(nq - q) < 1e-15) { q = nq; break; } q = nq; }
    return q;
  }
  // many single-neutron chains followed for G generations (seeded); population capped to keep it cheap
  function chains(o) {
    const k = o.k, n = o.n || 20, G = o.G || 40, R = rng(o.seed || 7), cap = o.cap || 1e6;
    const p = Math.min(1, k / NU), runs = [];
    for (let r = 0; r < n; r++) {
      const pop = [1]; let x = 1;
      for (let g = 1; g <= G; g++) {
        if (x === 0) { pop.push(0); continue; }
        if (x > 2000) { x = x * k; if (x > cap) x = cap; pop.push(x); continue; } // large: mean field
        let y = 0;
        for (let i = 0; i < x; i++) if (R() < p) y += R() < P3 ? 3 : 2;
        x = y; pop.push(x);
      }
      runs.push(pop);
    }
    const alive = runs.filter(p => p[G] > 0).length;
    return { runs, alive, n, G };
  }
  // growth over real time with generation time ell (s): k^(t/ell)
  function growth(k, ell, t) { return Math.exp(t / ell * Math.log(k)); }
  // energy: 200 MeV per fission
  function fissionEnergy() {
    const perFission = 200 * MEV;                 // J
    const perGram = perFission * NA / 235;        // J per gram of U-235 fissioned
    const mwdPerGram = perGram / 8.64e10;          // MW·day
    const gPerMWd = 1 / mwdPerGram;
    const coalKg = perGram / 29.3e6;               // standard coal 29.3 MJ/kg
    return { perFission, perGram, mwdPerGram, gPerMWd, coalKg };
  }
  function carnot(thC, tcC) { return 1 - (tcC + 273.15) / (thC + 273.15); }

  /* ───────── ch3: slowing neutrons down by elastic collisions ───────── */
  const MODS = { H: 1, D: 2, C: 12, U: 238 };
  const E0 = 2e6, ETH = 0.025;                     // eV: a fission neutron, a thermal neutron at room temperature
  function alpha(A) { return Math.pow((A - 1) / (A + 1), 2); }
  function xi(A) { if (A === 1) return 1; const a = alpha(A); return 1 + a * Math.log(a) / (1 - a); }
  function collisions(A, e0, e1) { return Math.log((e0 || E0) / (e1 || ETH)) / xi(A); }
  // seeded Monte Carlo: isotropic scattering in the centre-of-mass frame ⇒ E' uniform on [αE, E]
  function slowDown(A, seed, nNeutrons, maxColl) {
    const R = rng(seed || 3), a = alpha(A), n = nNeutrons || 6, mx = maxColl || 4000, paths = [];
    let sum = 0;
    for (let j = 0; j < n; j++) {
      let E = E0; const path = [E]; let c = 0;
      while (E > ETH && c < mx) { E = E * (a + (1 - a) * R()); c++; path.push(E); }
      paths.push(path); sum += c;
    }
    return { paths, mean: sum / n };
  }
  // most energy one collision can take: 1 − α
  function maxLoss(A) { return 1 - alpha(A); }
  // 1/v fission cross section of U-235 below the resonances (585 b at 0.0253 eV)
  function sigma15(E) { return 585 * Math.sqrt(0.0253 / E); }

  /* ───────── ch4: point kinetics, one delayed group ───────── */
  const KIN = { beta: 0.0065, lam: 0.08, Lam: 1e-4 };
  // roots of Λω² + (Λλ + β − ρ)ω − ρλ = 0 (one-group inhour equation); w1 is the slow (stable-period) root
  function inhour(rho, P) {
    P = P || KIN; const a = P.Lam, b = P.Lam * P.lam + P.beta - rho, c = -rho * P.lam;
    const d = Math.sqrt(b * b - 4 * a * c);
    const r1 = (-b + d) / (2 * a), r2 = (-b - d) / (2 * a);
    return { w1: r1, w2: r2 };
  }
  // n(t)/n(0) after a step of reactivity rho from steady state; delayed=false removes delayed neutrons (β = 0)
  function stepN(rho, t, P, delayed) {
    P = P || KIN;
    if (delayed === false) return Math.exp(rho / P.Lam * t);
    const { w1, w2 } = inhour(rho, P);
    // n(0) = 1, n'(0) = ρ/Λ
    const A2 = (rho / P.Lam - w1) / (w2 - w1), A1 = 1 - A2;
    return A1 * Math.exp(w1 * t) + A2 * Math.exp(w2 * t);
  }
  function period(rho, P, delayed) {
    P = P || KIN;
    if (rho <= 0) return Infinity;
    if (delayed === false) return P.Lam / rho;
    return 1 / inhour(rho, P).w1;
  }
  function promptJump(rho, P) { P = P || KIN; return P.beta / (P.beta - rho); }
  // mean time between generations once the delayed neutrons are counted: (1−β)Λ + β(Λ + 1/λ)
  function meanGen(P) { P = P || KIN; return P.Lam + P.beta / P.lam; }
  // direct integration (implicit Euler on the two equations) for the tests
  function integrateKinetics(rho, T, dt, P) {
    P = P || KIN; let n = 1, C = P.beta / (P.Lam * P.lam);
    const steps = Math.round(T / dt);
    for (let i = 0; i < steps; i++) {
      // solve [1 − dt(ρ−β)/Λ, −dtλ; −dtβ/Λ, 1 + dtλ] [n;C] = [n;C]_old
      const a11 = 1 - dt * (rho - P.beta) / P.Lam, a12 = -dt * P.lam, a21 = -dt * P.beta / P.Lam, a22 = 1 + dt * P.lam;
      const det = a11 * a22 - a12 * a21;
      const nn = (n * a22 - a12 * C) / det, nC = (a11 * C - a21 * n) / det;
      n = nn; C = nC;
    }
    return n;
  }

  /* ───────── ch5: temperature feedback (prompt-jump approximation) ───────── */
  const FB = { beta: 0.0065, lam: 0.08, theta0: 300, tau: 5, rhoExt: 100e-5, alphaT: -2e-5 };
  // state: y = Λ·C in power units (β/λ at steady state), θ = fuel temperature above coolant (K)
  function feedbackRun(o) {
    const P = Object.assign({}, FB, o || {}), dt = P.dt || 0.01, T = P.T || 120;
    let y = P.beta / P.lam, th = P.theta0;
    const out = []; let crit = null;
    const rhoOf = th2 => P.rhoExt + P.alphaT * (th2 - P.theta0);
    const f = (yy, tt) => { const r = rhoOf(tt); const n = P.lam * yy / (P.beta - r); return [P.lam * yy * r / (P.beta - r), (P.theta0 * n - tt) / P.tau, n, r]; };
    const N = Math.round(T / dt), every = Math.max(1, Math.round(0.25 / dt));
    for (let i = 0; i <= N; i++) {
      const s = f(y, th);
      if (i % every === 0) out.push({ t: i * dt, n: s[2], th, rho: s[3] });
      // RK4
      const k1 = f(y, th), k2 = f(y + dt / 2 * k1[0], th + dt / 2 * k1[1]), k3 = f(y + dt / 2 * k2[0], th + dt / 2 * k2[1]), k4 = f(y + dt * k3[0], th + dt * k3[1]);
      const ny = y + dt / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]);
      const nth = th + dt / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]);
      // stop where the prompt-jump model ends: reactivity close to β (prompt critical)
      if (rhoOf(nth) >= P.beta * 0.95 || !(ny > 0)) { crit = (i + 1) * dt; const r = rhoOf(nth); out.push({ t: crit, n: P.lam * ny / (P.beta - r), th: nth, rho: r }); break; }
      y = ny; th = nth;
    }
    const last = out[out.length - 1];
    return { out, crit, last };
  }
  // closed-form new steady state when alphaT < 0: reactivity back to zero
  function feedbackSteady(o) {
    const P = Object.assign({}, FB, o || {});
    if (P.alphaT >= 0) return null;
    const dth = -P.rhoExt / P.alphaT, th = P.theta0 + dth;
    return { dth, th, n: th / P.theta0 };
  }
  // poles of the linearised system around the steady state (rhoExt = 0)
  function feedbackPoles(o) {
    const P = Object.assign({}, FB, o || {});
    const a = P.alphaT, tr = (P.theta0 * a / P.beta - 1) / P.tau, det = -a * P.theta0 * P.lam / (P.beta * P.tau);
    const disc = tr * tr - 4 * det;
    if (disc >= 0) { const s = Math.sqrt(disc); return { re: [(tr + s) / 2, (tr - s) / 2], im: 0, stable: (tr + s) / 2 < 0 }; }
    return { re: [tr / 2, tr / 2], im: Math.sqrt(-disc) / 2, stable: tr < 0 };
  }

  /* ───────── ch6: decay heat after shutdown (Way–Wigner) ───────── */
  const DH = { P: 3000, Tdays: 365 };
  function decayHeat(tSec, TopSec) { return 0.0622 * (Math.pow(tSec, -0.2) - Math.pow(tSec + TopSec, -0.2)); }
  const H2O = { latent: 2.257e6, sensible: 4186 * 70 };   // J/kg: boil at 100 °C, heat from 30 °C
  // water that must be boiled off per hour to carry away a power (MW) → tonnes per hour
  function boilOff(MW) { return MW * 1e6 * 3600 / (H2O.latent + H2O.sensible) / 1000; }
  // energy released between t1 and t2 after shutdown (∫ fraction dt, in full-power seconds)
  function decayEnergy(t1, t2, TopSec) {
    const F = t => 0.0622 / 0.8 * (Math.pow(t, 0.8) - Math.pow(t + TopSec, 0.8));
    return F(t2) - F(t1);
  }

  /* ───────── ch7: spent fuel ───────── */
  const FUEL = { Pth: 3000, cf: 0.9, burnup: 45 };    // MW thermal, capacity factor, GWd per tonne
  function spentFuel(o) {
    const P = Object.assign({}, FUEL, o || {});
    const mwd = P.Pth * P.cf * 365;                     // MW·day per year
    const tonnes = mwd / (P.burnup * 1000);
    const fissioned = mwd * fissionEnergy().gPerMWd / 1e6;   // tonnes of heavy metal fissioned
    return { mwd, tonnes, fissioned, share: fissioned / tonnes };
  }
  // nuclides in the ch7 model: equal numbers of atoms at t = 0 (a toy assumption)
  const NUCS = ['sr90', 'cs137', 'am241', 'pu240', 'pu239', 'tc99', 'np237', 'i129'];
  function activityAt(key, tYears) { const l = LN2 / HALF[key]; return l * Math.exp(-l * tYears); }
  function loudest(tYears) { let best = null, v = -1; for (const k of NUCS) { const a = activityAt(k, tYears); if (a > v) { v = a; best = k; } } return best; }
  function yearsToFraction(key, f) { return HALF[key] * Math.log2(1 / f); }

  /* ───────── ch8: what a reactor's electricity costs (LCOE with interest during construction) ───────── */
  const COST = { overnight: 6000, years: 6, r: 0.07, life: 60, cf: 0.9, om: 30 };   // $/kW, yr, —, yr, —, $/MWh
  function crf(r, n) { return r === 0 ? 1 / n : r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1); }
  function lcoe(o) {
    const P = Object.assign({}, COST, o || {});
    let K = 0;
    for (let j = 0; j < P.years; j++) K += P.overnight / P.years * Math.pow(1 + P.r, P.years - j - 0.5);
    const capPerMWh = K * crf(P.r, P.life) / (8.76 * P.cf);
    return { K, idc: K - P.overnight, cap: capPerMWh, total: capPerMWh + P.om, capShare: capPerMWh / (capPerMWh + P.om) };
  }

  return {
    LN2, fmt, sci, rng, CH1, remaining, chain, daughterPeak, eqRatio, atomTimes, countAt, HALF,
    NU, P3, extinction, chains, growth, fissionEnergy, carnot,
    MODS, E0, ETH, alpha, xi, collisions, slowDown, maxLoss, sigma15,
    KIN, inhour, stepN, period, promptJump, meanGen, integrateKinetics,
    FB, feedbackRun, feedbackSteady, feedbackPoles,
    DH, decayHeat, boilOff, decayEnergy, H2O,
    FUEL, spentFuel, NUCS, activityAt, loudest, yearsToFraction,
    COST, crf, lcoe
  };
});
