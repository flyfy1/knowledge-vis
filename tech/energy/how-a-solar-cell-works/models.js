/* How a solar cell works: the page's models as pure functions (UMD: page + node tests).
   No visible text here; every label lives in content.<lang>.md.
   Units: photon energy in eV; fluxes per m² per second; currents in A/m² for the detailed-balance models (ch1, ch3,
   ch6) and in A/cm² for the one-diode cell (ch2); the module (ch4) in amps and volts; irradiation in kWh/m².
   Sources for constants are listed in BRIEF.md. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.SolarModels = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* number formatting shared by page and bindings: thousands separators, fixed decimals */
  function fmt(x, d) {
    d = d == null ? 0 : d;
    if (!isFinite(x)) return String(x);
    const s = Math.abs(x).toFixed(d), parts = s.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    const out = parts.join('.');
    return (x < 0 && Number(s) !== 0 ? '−' : '') + out;
  }

  /* golden-section search for the maximum of a unimodal f on [a, b] */
  function argmax(f, a, b, tol) {
    tol = tol || 1e-9;
    const g = (Math.sqrt(5) - 1) / 2;
    let x1 = b - g * (b - a), x2 = a + g * (b - a), f1 = f(x1), f2 = f(x2);
    while (b - a > tol) {
      if (f1 < f2) { a = x1; x1 = x2; f1 = f2; x2 = a + g * (b - a); f2 = f(x2); }
      else { b = x2; x2 = x1; f2 = f1; x1 = b - g * (b - a); f1 = f(x1); }
    }
    const x = (a + b) / 2;
    return { x, f: f(x) };
  }
  /* bisection for a decreasing function g with g(lo) > 0 > g(hi) */
  function rootDec(g, lo, hi, it) {
    for (let i = 0; i < (it || 80); i++) { const m = (lo + hi) / 2; if (g(m) > 0) lo = m; else hi = m; }
    return (lo + hi) / 2;
  }

  /* ───────── physical constants ───────── */
  const K = {
    h: 4.135667696e-15,      // eV·s
    c: 2.99792458e8,         // m/s
    k: 8.617333262e-5,       // eV/K
    q: 1.602176634e-19,      // C
    sigma: 5.670374419e-8,   // W/(m²·K⁴)
    Tsun: 5772,              // K, effective temperature of the Sun (IAU 2015 nominal)
    Gsc: 1361,               // W/m², solar constant (same as why-the-planet-warms ch1)
    Pin: 1000,               // W/m², the standard test irradiance ("one sun")
    Tcell: 300               // K
  };
  // 2π/(h³c²): hemispherical photon flux prefactor of a blackbody, per (s·m²·eV³)
  const PREF = 2 * Math.PI / (Math.pow(K.h, 3) * K.c * K.c);

  /* ───────── ch1: the sunlight model and where its energy goes ───────── */
  // The Sun as a 5,772 K blackbody, scaled so that the total is Pin = 1,000 W/m² at the ground (a stand-in for the
  // real AM1.5G spectrum, which has absorption bands; see the ch3 prose for the difference it makes).
  const SUN_SCALE = K.Pin / (K.sigma * Math.pow(K.Tsun, 4));
  function sunFlux(E) { // photons per s·m²·eV
    if (E <= 0) return 0;
    const x = E / (K.k * K.Tsun);
    return SUN_SCALE * PREF * E * E / Math.expm1(x);
  }
  function sunPower(E) { return K.q * E * sunFlux(E); } // W per m²·eV
  // cumulative tables on a fine grid (trapezoid) from 0 to EMAX eV
  const EMAX = 12, DE = 0.0005, NT = Math.round(EMAX / DE);
  let TAB = null;
  function tables() {
    if (TAB) return TAB;
    const N = new Float64Array(NT + 1), P = new Float64Array(NT + 1);
    let pn = 0, pp = 0;
    for (let i = 1; i <= NT; i++) {
      const a = (i - 1) * DE, b = i * DE;
      N[i] = N[i - 1] + (sunFlux(a) + sunFlux(b)) / 2 * DE;
      P[i] = P[i - 1] + (sunPower(a) + sunPower(b)) / 2 * DE;
      pn = N[i]; pp = P[i];
    }
    TAB = { N, P, Ntot: pn, Ptot: pp };
    return TAB;
  }
  function cum(arr, E) { // ∫₀^E by linear interpolation in the table
    if (E <= 0) return 0;
    if (E >= EMAX) return arr[NT];
    const x = E / DE, i = Math.floor(x), f = x - i;
    return arr[i] + (arr[Math.min(NT, i + 1)] - arr[i]) * f;
  }
  // photons per s·m² with energy in [a, b) and the power they carry
  function photonsBetween(a, b) { const T = tables(); return cum(T.N, b) - cum(T.N, a); }
  function powerBetween(a, b) { const T = tables(); return cum(T.P, b) - cum(T.P, a); }
  function photonsAbove(Eg) { return photonsBetween(Eg, EMAX); }
  // ch1: of the incoming power, what falls below the gap, what is lost as heat above it, and what is left at Eg per photon
  function spectrumSplit(Eg) {
    const T = tables();
    const below = cum(T.P, Eg) / T.Ptot;
    const nAbove = photonsAbove(Eg);
    const usable = K.q * Eg * nAbove / T.Ptot;
    return { below, therm: 1 - below - usable, usable, nAbove };
  }
  const nmOf = E => 1239.84198 / E;          // photon energy (eV) → wavelength (nm)
  // the band gaps marked on the page (eV, room temperature, rounded)
  const GAPS = { si: 1.12, gaas: 1.42, cdte: 1.5, pvk: 1.55, pvkWide: 1.68, ge: 0.67 };
  function peakEnergy() { // where the sunlight model's power per eV peaks: x = 3(1 − e^−x) → E = 2.821 kT
    const r = argmax(E => sunPower(E), 0.3, 3, 1e-10); return r.x;
  }

  /* ───────── ch3: Shockley–Queisser detailed balance ───────── */
  // radiative dark current of a cell at temperature T emitting from one face into the hemisphere above it:
  // J0 = q·PREF·∫_Eg^∞ E² e^(−E/kT) dE  (Boltzmann form, closed)
  function j0Rad(Eg, T) {
    T = T || K.Tcell; const kT = K.k * T;
    return K.q * PREF * kT * Math.exp(-Eg / kT) * (Eg * Eg + 2 * Eg * kT + 2 * kT * kT);
  }
  // a band-limited absorber [lo, hi) under X suns: light current, dark current, the J–V law and its maximum-power point
  function dbCell(lo, hi, X, T) {
    X = X || 1; T = T || K.Tcell;
    const vt = K.k * T;                       // thermal voltage, V
    const jl = K.q * X * photonsBetween(lo, hi), j0 = j0Rad(lo, T);
    const voc = vt * Math.log(jl / j0 + 1);
    const vOf = j => vt * Math.log((jl - j) / j0 + 1);
    const m = argmax(v => v * (jl - j0 * Math.expm1(v / vt)), 0, voc, 1e-10);
    const vmp = m.x, jmp = jl - j0 * Math.expm1(vmp / vt);
    return { jl, j0, voc, vmp, jmp, pmp: vmp * jmp, ff: vmp * jmp / (voc * jl), vOf, vt };
  }
  // efficiency and its loss breakdown (fractions of the incoming power; they add to 1)
  function sq(Eg, X, T) {
    X = X || 1;
    const Pin = tables().Ptot * X;
    const c = dbCell(Eg, EMAX, X, T), s = spectrumSplit(Eg);
    const usable = Eg * c.jl / Pin;                      // = s.usable
    const vloss = (Eg - c.voc) * c.jl / Pin;             // photon energy above qVoc: emission and entropy
    const ffloss = c.voc * c.jl * (1 - c.ff) / Pin;      // the maximum-power point sits below Voc and Jsc
    return { eff: c.pmp / Pin, voc: c.voc, jsc: c.jl, ff: c.ff, below: s.below, therm: s.therm, usable, vloss, ffloss, cell: c };
  }
  function sqBest(X) { return argmax(Eg => sq(Eg, X).eff, 0.8, 2.0, 1e-6); }

  /* ───────── ch2: the one-diode cell with series and shunt resistance ───────── */
  // per cm² of a modern silicon cell: light current at 1,000 W/m², saturation current, ideality, temperature, Rs, Rsh
  const CELL = { jl: 0.041, j0: 3e-14, n: 1, T: 298.15, rs: 0.3, rsh: 3000, G: 1000 };
  function cellParams(o) {
    const P = Object.assign({}, CELL, o || {});
    P.vt = P.n * K.k * P.T;
    P.jlG = P.jl * P.G / 1000;
    return P;
  }
  // explicit in the junction voltage vd: J(vd) and the terminal voltage V = vd − J·Rs
  function ivAt(vd, P) {
    const j = P.jlG - P.j0 * Math.expm1(vd / P.vt) - (P.rsh > 0 && isFinite(P.rsh) ? vd / P.rsh : 0);
    return { v: vd - j * P.rs, j };
  }
  function cellIV(o) {
    const P = cellParams(o);
    const gd = vd => ivAt(vd, P).j;                       // decreasing in vd
    const vdOc = rootDec(gd, 0, 1.5);                      // J = 0 → V = vd
    const vdSc = rootDec(vd => -ivAt(vd, P).v, -0.5, vdOc); // V = 0 (V rises with vd)
    const jsc = ivAt(vdSc, P).j, voc = vdOc;
    const m = argmax(vd => { const p = ivAt(vd, P); return p.v * p.j; }, vdSc, vdOc, 1e-10);
    const mp = ivAt(m.x, P);
    const pin = P.G * 1e-4;                                // W/cm²
    return { P, voc, jsc, vmp: mp.v, jmp: mp.j, pmp: mp.v * mp.j, ff: mp.v * mp.j / (voc * jsc), eff: mp.v * mp.j / pin, vdSc, vdOc };
  }
  // a sampled curve from short circuit to open circuit
  function cellCurve(o, n) {
    const r = cellIV(o), out = [];
    n = n || 200;
    for (let i = 0; i <= n; i++) { const vd = r.vdSc + (r.vdOc - r.vdSc) * i / n; out.push(ivAt(vd, r.P)); }
    return out;
  }
  // Voc of the ideal diode (Rs = 0, Rsh = ∞): Vt·ln(JL/J0 + 1)
  function vocIdeal(o) { const P = cellParams(o); return P.vt * Math.log(P.jlG / P.j0 + 1); }

  /* ───────── ch4: a 60-cell module in three bypassed substrings; shading; perturb-and-observe tracking ───────── */
  const MOD = { area: 244, sub: 3, perSub: 20, vbr: -18, vbp: -0.4, G: 1000 };   // cm² per cell; volts
  function modCell(shade, o) {
    const A = MOD.area;
    return cellParams(Object.assign({}, CELL, { jl: CELL.jl * A, j0: CELL.j0 * A, rs: CELL.rs / A, rsh: CELL.rsh / A, G: (o && o.G) || MOD.G * (1 - (shade || 0)) }));
  }
  // terminal voltage of one cell carrying current I (A); reverse breakdown is a clamp at vbr
  function cellV(I, P) {
    const g = vd => ivAt(vd, P).j - I;                    // decreasing in vd
    const vd = rootDec(g, -200, 1.2, 70);
    return Math.max(MOD.vbr, vd - I * P.rs);
  }
  // module voltage at current I with `shade` (0–1) on one cell of the first substring. When the shaded substring's
  // voltage would fall below the bypass diode's −0.4 V, the diode takes the surplus current: the substring sits at
  // −0.4 V and its cells carry only the current Isub at which their voltages add to −0.4 V.
  function moduleV(I, shade, bypass) {
    const Pn = modCell(0), Ps = modCell(shade);
    const vn = cellV(I, Pn);
    const subV = J => (MOD.perSub - 1) * cellV(J, Pn) + cellV(J, Ps);
    let v0 = subV(I), Isub = I;
    if (bypass && v0 < MOD.vbp) { Isub = rootDec(J => subV(J) - MOD.vbp, 0, I, 50); v0 = MOD.vbp; }
    const vs = cellV(Isub, Ps);
    const V = v0 + (MOD.sub - 1) * MOD.perSub * vn;
    return { V, vShaded: vs, Isub, heat: Math.max(0, -vs * Isub) };
  }
  function moduleIsc() { return modCell(0).jlG * 1.0005; }
  // P–V curve, sampled in current from 0 to just under the unshaded short-circuit current
  function moduleCurve(shade, bypass, n) {
    n = n || 240; const Imax = moduleIsc(), out = [];
    for (let i = 0; i <= n; i++) {
      const u = i / n, I = Imax * (1 - (1 - u) * (1 - u)) ; // denser near short circuit, where V falls steeply
      const r = moduleV(I, shade, bypass);
      if (r.V < 0) { const I0 = moduleI(0, shade, bypass); out.push({ I: I0, V: 0, P: 0, vs: moduleV(I0, shade, bypass).vShaded }); break; }
      out.push({ I, V: r.V, P: r.V * I, vs: r.vShaded });
    }
    return out;
  }
  // current at a given module voltage (V decreases with I)
  function moduleI(V, shade, bypass) {
    const Imax = moduleIsc();
    if (moduleV(0, shade, bypass).V <= V) return 0;
    return rootDec(I => moduleV(I, shade, bypass).V - V, 0, Imax, 50);
  }
  // global maximum by a dense scan plus refinement
  function moduleMpp(shade, bypass) {
    const c = moduleCurve(shade, bypass, 600);
    let k = 0; for (let i = 1; i < c.length; i++) if (c[i].P > c[k].P) k = i;
    const lo = c[Math.max(0, k - 1)].I, hi = c[Math.min(c.length - 1, k + 1)].I;
    const r = argmax(I => { const v = moduleV(I, shade, bypass).V; return v * I; }, lo, hi, 1e-6);
    const V = moduleV(r.x, shade, bypass);
    return { I: r.x, V: V.V, P: r.f, vShaded: V.vShaded, heat: V.heat };
  }
  // all local maxima of P(V) on the sampled curve
  function modulePeaks(shade, bypass) {
    const c = moduleCurve(shade, bypass, 600), pk = [];
    for (let i = 1; i < c.length - 1; i++) if (c[i].P > c[i - 1].P && c[i].P >= c[i + 1].P) pk.push(c[i]);
    return pk;
  }
  // perturb and observe: start at 90% of Voc, step dv volts, keep going while power rises, turn back when it falls
  function perturbObserve(shade, bypass, o) {
    o = o || {};
    const dv = o.dv || 0.5, steps = o.steps || 80;
    const voc = moduleV(0, shade, bypass).V;
    let V = 0.9 * voc, dir = -1, P = V * moduleI(V, shade, bypass);
    const path = [{ V, P }];
    for (let s = 0; s < steps; s++) {
      const V2 = Math.max(0, Math.min(voc, V + dir * dv)), P2 = V2 * moduleI(V2, shade, bypass);
      if (P2 < P) dir = -dir;
      V = V2; P = P2; path.push({ V, P });
    }
    // where it settles: the mean of the last ten steps
    const tail = path.slice(-10), Vs = tail.reduce((a, p) => a + p.V, 0) / tail.length;
    return { path, V: Vs, P: Vs * moduleI(Vs, shade, bypass) };
  }

  /* the chain of losses from cell to grid (illustrative factors; temperature from the NOCT rule) */
  const LOSS = { gamma: -0.0035, noct: 45, tamb: 20, g: 800, ctm: 0.92, soil: 0.98, mismatch: 0.98, dcWire: 0.985, inverter: 0.975, ac: 0.98 };
  function cellTemp(o) { const P = Object.assign({}, LOSS, o || {}); return P.tamb + (P.noct - 20) * P.g / 800; }
  function lossChain(o) {
    const P = Object.assign({}, LOSS, o || {});
    const cell = cellIV().eff;
    const temp = 1 + P.gamma * (cellTemp(P) - 25);
    const steps = [['cell', 1], ['ctm', P.ctm], ['temp', temp], ['soil', P.soil], ['mismatch', P.mismatch], ['dcWire', P.dcWire], ['inverter', P.inverter], ['ac', P.ac]];
    let x = cell; const out = [];
    for (const [k, f] of steps) { x *= f; out.push({ k, f, eff: x }); }
    const pr = temp * P.soil * P.mismatch * P.dcWire * P.inverter * P.ac;   // performance ratio: system losses after the module rating
    return { cell, module: cell * P.ctm, ac: x, temp, pr, steps: out };
  }

  /* ───────── ch5: how much a kilowatt of panels makes in a year ───────── */
  const SITE = { lat: 35, tilt: 30, sky: 0.64, albedo: 0.2, diffuse: 0.1, dDay: 3, dMin: 10 };
  const RAD = Math.PI / 180;
  function declination(n) { return 23.44 * RAD * Math.sin(2 * Math.PI * (284 + n) / 365); }
  function eccentricity(n) { return 1 + 0.033 * Math.cos(2 * Math.PI * n / 365); }
  // Kasten–Young air mass
  function airMass(cz) {
    const z = Math.acos(Math.min(1, Math.max(-1, cz))) / RAD;
    return 1 / (cz + 0.50572 * Math.pow(96.07995 - z, -1.6364));
  }
  // clear-sky beam at normal incidence (Meinel: 0.7^(AM^0.678)); `space` = no atmosphere
  function dni(cz, n, space) { return K.Gsc * eccentricity(n) * (space ? 1 : Math.pow(0.7, Math.pow(airMass(cz), 0.678))); }
  // plane-of-array irradiance at hour angle w (radians) on day n for a south-facing (north-hemisphere) tilt
  function poa(n, w, P) {
    const phi = P.lat * RAD, b = P.tilt * RAD, d = declination(n);
    const cz = Math.sin(phi) * Math.sin(d) + Math.cos(phi) * Math.cos(d) * Math.cos(w);
    if (cz <= 0) return 0;
    const ct = Math.sin(phi - b) * Math.sin(d) + Math.cos(phi - b) * Math.cos(d) * Math.cos(w);
    const B = dni(cz, n, P.space);
    if (P.space) return B * Math.max(0, ct);
    const Dh = P.diffuse * B, Gh = B * cz + Dh;
    return B * Math.max(0, ct) + Dh * (1 + Math.cos(b)) / 2 + P.albedo * Gh * (1 - Math.cos(b)) / 2;
  }
  // irradiation on the panel plane over day n, kWh/m² (clear sky, times `sky` unless in space)
  function dayPOA(n, P) {
    const phi = P.lat * RAD, d = declination(n);
    const x = -Math.tan(phi) * Math.tan(d);
    if (x >= 1) return 0;
    const ws = x <= -1 ? Math.PI : Math.acos(x);
    const step = (P.dMin || 10) / 60 * 15 * RAD;   // hour angle step: 15° per hour
    let m = Math.max(2, Math.ceil(2 * ws / step)); if (m % 2) m++;   // Simpson needs an even number of intervals
    const h = 2 * ws / m;
    let s = 0;
    for (let i = 0; i <= m; i++) { const w = -ws + i * h, wt = (i === 0 || i === m) ? 1 : (i % 2 ? 4 : 2); s += wt * poa(n, w, P); }
    const wh = s * h / 3 * (12 / Math.PI);      // ∫ G dt with dt = dω·(12/π) h
    return wh / 1000 * (P.space ? 1 : P.sky);
  }
  const MONTH_DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  function yearPOA(o) {
    const P = Object.assign({}, SITE, o || {});
    const months = new Array(12).fill(0);
    let n = 0, total = 0;
    const dd = P.dDay || 1;
    for (let mo = 0; mo < 12; mo++) {
      let s = 0, cnt = 0;
      for (let d = 0; d < MONTH_DAYS[mo]; d++) { n++; if ((n - 1) % dd === Math.floor(dd / 2) || dd === 1) { s += dayPOA(n, P); cnt++; } }
      if (!cnt) { s = dayPOA(n - Math.floor(MONTH_DAYS[mo] / 2), P); cnt = 1; }
      months[mo] = s / cnt * MONTH_DAYS[mo]; total += months[mo];
    }
    return { total, months };
  }
  // annual yield per kW of panels (kWh/kW) = plane-of-array kWh/m² ÷ 1 kW/m² × performance ratio; capacity factor
  function yieldOf(o) {
    const P = Object.assign({}, SITE, o || {});
    const pr = P.pr != null ? P.pr : lossChain().pr;
    const y = yearPOA(P);
    const kwh = y.total * pr;
    return { poa: y.total, pr, kwh, cf: kwh / 8760, months: y.months.map(v => v * pr), hours: kwh };
  }
  function bestTilt(o) {
    let best = 0, v = -1;
    for (let t = 0; t <= 90; t += 1) { const k = yearPOA(Object.assign({}, o, { tilt: t })).total; if (k > v) { v = k; best = t; } }
    return { tilt: best, poa: v };
  }
  // daily extraterrestrial irradiation on a horizontal plane, closed form (Duffie & Beckman eq. 1.10.3), kWh/m²
  function h0Closed(n, lat) {
    const phi = lat * RAD, d = declination(n), ws = Math.acos(Math.max(-1, Math.min(1, -Math.tan(phi) * Math.tan(d))));
    return 24 / Math.PI * K.Gsc * eccentricity(n) * (Math.cos(phi) * Math.cos(d) * Math.sin(ws) + ws * Math.sin(phi) * Math.sin(d)) / 1000;
  }

  /* ───────── ch6: two junctions, one on top of the other ───────── */
  // top absorbs E ≥ Eg1, the bottom gets what passes through (Eg2 ≤ E < Eg1); each cell emits as in ch3
  function tandem(Eg1, Eg2, o) {
    o = o || {};
    const X = 1, Pin = tables().Ptot;
    const lo1 = Math.max(Eg1, Eg2), t = dbCell(lo1, EMAX, X), b = dbCell(Eg2, lo1, X);
    // four terminals: each at its own maximum-power point
    const p4 = t.pmp + b.pmp;
    // two terminals in series: one current through both
    const jmax = Math.min(t.jl, b.jl) * (1 - 1e-12);
    const m = argmax(j => j * (t.vOf(j) + b.vOf(j)), 0, jmax, 1e-9);
    return { eff2: m.f / Pin, eff4: p4 / Pin, jTop: t.jl, jBot: b.jl, j2: m.x, mismatch: (t.jl - b.jl) / Math.max(t.jl, b.jl), top: t, bot: b, effTop: t.pmp / Pin, effBot: b.pmp / Pin };
  }
  function tandemBestTop(Eg2, mode) {
    const key = mode === 4 ? 'eff4' : 'eff2';
    return argmax(Eg1 => tandem(Eg1, Eg2)[key], Math.max(Eg2 + 0.05, 1.2), 2.6, 1e-5);
  }

  /* ───────── ch7: efficiency against lifetime: what degradation costs ───────── */
  const LIFE = { effSi: 0.22, dSi: 0.004, effT: 0.28, dT: 0.02, years: 30 };
  // energy over the life, in "first-year output × efficiency" units, losing a fraction d each year (output of year t is (1 − d)^t)
  function lifeEnergy(eff, d, years) { let s = 0; for (let t = 0; t < years; t++) s += Math.pow(1 - d, t); return eff * s; }
  function lifeRatio(o) { const P = Object.assign({}, LIFE, o || {}); return lifeEnergy(P.effT, P.dT, P.years) / lifeEnergy(P.effSi, P.dSi, P.years); }
  // the degradation rate at which the new module only matches the old one over the life
  function breakEvenD(o) {
    const P = Object.assign({}, LIFE, o || {});
    const target = lifeEnergy(P.effSi, P.dSi, P.years);
    if (lifeEnergy(P.effT, 0.5, P.years) > target) return 0.5;
    return rootDec(d => lifeEnergy(P.effT, d, P.years) - target, 0, 0.5, 80);
  }
  // years until output falls to 80% of new (the T80 used in perovskite stability papers)
  function t80(d) { return d <= 0 ? Infinity : Math.log(0.8) / Math.log(1 - d); }
  // the year in which the faster-degrading module's output drops below the slower one's
  function crossYear(o) {
    const P = Object.assign({}, LIFE, o || {});
    if (P.dT <= P.dSi) return Infinity;
    return Math.log(P.effSi / P.effT) / Math.log((1 - P.dT) / (1 - P.dSi));
  }

  return {
    fmt, argmax, rootDec, K, PREF, SUN_SCALE, sunFlux, sunPower, tables, photonsBetween, powerBetween, photonsAbove,
    spectrumSplit, nmOf, GAPS, peakEnergy, EMAX,
    j0Rad, dbCell, sq, sqBest,
    CELL, cellParams, ivAt, cellIV, cellCurve, vocIdeal,
    MOD, modCell, cellV, moduleV, moduleIsc, moduleCurve, moduleI, moduleMpp, modulePeaks, perturbObserve,
    LOSS, cellTemp, lossChain,
    SITE, declination, eccentricity, airMass, dni, poa, dayPOA, yearPOA, yieldOf, bestTilt, h0Closed, MONTH_DAYS,
    tandem, tandemBestTop,
    LIFE, lifeEnergy, lifeRatio, breakEvenD, t80, crossYear
  };
});
