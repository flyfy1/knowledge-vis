/* How rockets reach orbit: the page's models.
   - ch1, ch2  throwing mass backwards in n equal steps (momentum conservation, exact for each throw) and its limit, the
          rocket equation dv = c·ln(m0/m1).
   - ch3  circular speed, the straight-up hop, and gravity at height, on a spherical Earth.
   - ch4  n similar stages: every stage has the same structure share e = structure/(structure + propellant) and the same
          exhaust speed, and the speed change is split equally. Payload share of the whole rocket = (stage payload share)^n.
   - ch5  ascent: a point mass in a plane through the Earth's centre, turning atmosphere, US Standard Atmosphere 1976 to
          86 km. Masses, flows, exhaust speeds and engine times are Apollo 11's, from the flight evaluation report. The
          drag curve and the three steering numbers are this page's own. Losses are accounted in the frame that turns
          with the Earth, where the bookkeeping closes exactly: ideal = gained + gravity + steering + drag + pressure.
   - ch6  ideal nozzle: one-dimensional isentropic flow of a perfect gas, choked throat.
   - ch7  two-burn (Hohmann) transfer between circular orbits.
   - ch8  kinetic energy at entry.
   - ch9  cost of a kilogram against the number of flights of a first stage.
   BRIEF.md lists the source of every measured number.
   UMD: window.RocketModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.RocketModels = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function fmt(x, d) {
    if (!isFinite(x)) return '—';
    d = d == null ? 0 : d;
    let s = Math.abs(x).toFixed(d);
    if (Number(s) === 0) s = (0).toFixed(d);
    const [i, f] = s.split('.');
    const ii = i.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (x < 0 && Number(s) !== 0 ? '−' : '') + ii + (f ? '.' + f : '');
  }
  const G0 = 9.80665, MU = 3.986004e14, RE = 6371000;   // mean radius
  const DEG = Math.PI / 180;

  /* ───────── ch1, ch2: throwing mass ───────── */
  // m0 = 1. The mass thrown, 1 − 1/R, leaves in n equal lumps, each and moves off at c as seen from the craft just after
  // that throw. In the frame where the craft was at rest: (m − dm)·dv + dm·(dv − c) = 0, so dv = c·dm/m.
  function throws(P) {
    const p = Object.assign({ R: 3, n: 5, c: 3000 }, P || {});
    const dm = (1 - 1 / p.R) / p.n; let m = 1, v = 0; const steps = [[1, 0]];
    for (let i = 0; i < p.n; i++) { v += p.c * dm / m; m -= dm; steps.push([m, v]); }
    return { p, steps, v, m, ideal: p.c * Math.log(p.R) };
  }
  const dv = (c, R) => c * Math.log(R);
  const ratio = (v, c) => Math.exp(v / c);

  /* ───────── ch3: orbit speed and height ───────── */
  const vCirc = h => Math.sqrt(MU / (RE + h));
  const vEsc = h => Math.sqrt(2 * MU / (RE + h));
  const period = h => 2 * Math.PI * Math.sqrt(Math.pow(RE + h, 3) / MU);
  const gAt = h => MU / Math.pow(RE + h, 2);
  // speed needed at the ground to coast straight up to height h, no air, no rotation
  const vHop = h => Math.sqrt(2 * MU * (1 / RE - 1 / (RE + h)));
  const drop = (h, x) => (RE + h) - Math.sqrt(Math.pow(RE + h, 2) - x * x); // fall of the ground away from a straight line

  /* ───────── ch4: staging ───────── */
  function stages(P) {
    const p = Object.assign({ n: 2, v: 9300, c: 3300, e: 0.08 }, P || {});
    const r = Math.exp(-p.v / p.n / p.c);          // mass left after each stage's burn, as a share of the mass before it
    const f = (r - p.e) / (1 - p.e);               // what each stage can carry above it, as a share of its loaded mass
    const pay = f > 0 ? Math.pow(f, p.n) : 0;
    const bars = [];                               // each stage: propellant and structure as shares of the whole rocket
    let top = 1; for (let i = 0; i < p.n; i++) { const own = top * (1 - Math.max(f, 0)); bars.push({ prop: own * (1 - p.e), dry: own * p.e }); top *= Math.max(f, 0); }
    return { p, r, f, pay, bars, prop: bars.reduce((s, b) => s + b.prop, 0), dry: bars.reduce((s, b) => s + b.dry, 0), per: pay > 0 ? 1 / pay : Infinity };
  }
  const stageLimit = (n, c, e) => n * c * Math.log(1 / e); // speed at which the payload falls to zero

  /* ───────── atmosphere: US Standard Atmosphere 1976, to 86 km ───────── */
  const LAY = [[0, 288.15, -0.0065, 101325], [11000, 216.65, 0, 22632.06], [20000, 216.65, 0.001, 5474.889], [32000, 228.65, 0.0028, 868.0187], [47000, 270.65, 0, 110.9063], [51000, 270.65, -0.0028, 66.93887], [71000, 214.65, -0.002, 3.95642]];
  function air(z) {
    if (z > 86000) return { p: 0, rho: 0, a: 275 };
    const h = Math.max(0, z) * 6356766 / (6356766 + Math.max(0, z));
    let L = LAY[0]; for (const l of LAY) if (h >= l[0]) L = l;
    const T = L[1] + L[2] * (h - L[0]);
    const p = L[2] ? L[3] * Math.pow(L[1] / T, 0.0341632 / L[2]) : L[3] * Math.exp(-0.0341632 * (h - L[0]) / L[1]);
    return { p, rho: p / (287.053 * T), a: Math.sqrt(1.4 * 287.053 * T) };
  }

  /* ───────── ch5: ascent ───────── */
  const SV = {
    area: Math.PI * 5.03 * 5.03,         // 10.06 m body
    boost: 388.7,                        // m/s: 408.6 m/s at the pad (measured) × sin(72.058°), the flight direction
    // phases: from, to (s), flow (kg/s), exhaust speed in vacuum (m/s), exit area (m²)
    // Stage 2: the report's flow (1,239 kg/s at 4,150 m/s) counts gas that is only passed back to pressurise the tanks. Here
    // the flow is what leaves the rocket: 0.8% less, so that the stage uses the 435.5 t its weighings show, at the same thrust.
    burn: [
      { s: 1, t0: 0, t1: 134.9, flow: 13260, c: 2980, ae: 50.5 },
      { s: 1, t0: 134.9, t1: 161.3, flow: 10704, c: 2980, ae: 40.4 },
      { s: 2, t0: 165.9, t1: 460.3, flow: 1229, c: 4183.7, ae: 0 },
      { s: 2, t0: 460.3, t1: 498, flow: 978.1, c: 4183.7, ae: 0 },
      { s: 2, t0: 498, t1: 548, flow: 737, c: 4183.7, ae: 0 },
      { s: 3, t0: 554.4, t1: 1080, flow: 214.4, c: 4204, ae: 0 },
    ],
    m0: 2899008,
    set: [[165.9, 657459], [554.4, 166396]],   // weighed masses at the start of stages 2 and 3
    drop: [[192, 3982], [197.6, 4042]],        // interstage ring, escape tower
    dry3: 59693,                                // mass at the real cutoff, 135,182 kg, minus the 61,120 + 14,369 kg still in the two tanks
  };
  // drag coefficient on the body's cross-section against Mach number: this page's own rough curve
  const CD = [[0, 0.3], [0.7, 0.3], [1.1, 0.55], [1.6, 0.45], [2.5, 0.3], [5, 0.2], [30, 0.2]];
  function cd(M) { for (let i = 1; i < CD.length; i++) if (M <= CD[i][0]) { const [a, x] = CD[i - 1], [b, y] = CD[i]; return x + (y - x) * (M - a) / (b - a); } return 0.2; }

  // The steering is chosen, not measured: these three angles, and the straight-line ramps in force() (12 s to first-stage
  // cut-off; second-stage ignition to 699 s, about when the real rocket reached orbit). tilt: so that the first stage stops at the height it really did
  // (66 km). up and end: so that the craft arrives in a nearly circular orbit about 190 km up. Everything else is output.
  const FLY = { tilt: 14, up: 33.5, end: 0, cdk: 1 };
  function ascent(P) {
    const p = Object.assign({}, FLY, P || {}), W = SV.boost / RE, dt = p.dt || 0.25;
    // state: r, angle, radial speed, sideways speed (both seen from outside), mass
    let r = RE, th = 0, vr = 0, vt = SV.boost, m = SV.m0, t = 0;
    const L = { ideal: 0, grav: 0, drag: 0, steer: 0, press: 0 };
    const tr = [], ev = []; let qMax = 0, tq = 0, state = null, gMax = 0;
    const phase = q => { for (const b of SV.burn) if (q >= b.t0 - 1e-9 && q < b.t1 - 1e-9) return b; return null; };
    const stage = q => (q < 163 ? 1 : q < 550 ? 2 : 3);
    function force(q, y) { // y = [r, th, vr, vt, m]
      const b = phase(q), z = y[0] - RE, A = air(z), ur = y[2], ut = y[3] - W * y[0], u = Math.hypot(ur, ut) || 1e-9;
      const F = b ? b.flow * b.c - b.ae * A.p : 0, full = b ? b.flow * b.c : 0;
      let ar, at; // thrust direction (up, sideways)
      if (stage(q) === 1) {
        const a = (90 + (p.tilt - 90) * Math.min(1, Math.max(0, (q - 12) / 149.3))) * DEG; ar = Math.sin(a); at = Math.cos(a);
      } else { const k = Math.min(1, Math.max(0, (q - 165.9) / 533)), a = (p.up + (p.end - p.up) * k) * DEG; ar = Math.sin(a); at = Math.cos(a); }
      const M = u / A.a, D = 0.5 * A.rho * u * u * SV.area * cd(M) * p.cdk;
      const cosA = (ar * ur + at * ut) / u;
      const g = MU / (y[0] * y[0]);
      return { F, full, D, u, ur, ut, A, ar, at, cosA, g, b, z,
        d: [y[2], y[3] / y[0], (F * ar - D * ur / u) / y[4] - g + y[3] * y[3] / y[0], (F * at - D * ut / u) / y[4] - y[2] * y[3] / y[0], b ? -b.flow : 0],
        l: [full / y[4], (g - W * W * y[0]) * ur / u, D / y[4], F * (1 - cosA) / y[4], (full - F) / y[4]] };
    }
    let y = [r, th, vr, vt, m];
    const rec = () => { const f = force(t, y); tr.push({ t, z: y[0] - RE, x: y[1] * RE - W * RE * t, v: f.u, vi: Math.hypot(y[2], y[3]), gam: Math.atan2(y[2], y[3]) / DEG, m: y[4], q: 0.5 * f.A.rho * f.u * f.u, L: Object.assign({}, L) }); };
    let nextRec = 0; const marks = SV.burn.map(b => b.t1).concat(SV.burn.map(b => b.t0), SV.drop.map(d => d[0]), 12).sort((a, b) => a - b);
    const T_END = 1080;
    while (t < T_END) {
      if (t >= nextRec - 1e-9) { rec(); nextRec += 2; }
      let h = dt; for (const k of marks) if (k > t + 1e-9 && k < t + h) h = k - t;
      for (const [q, w] of SV.set) if (Math.abs(t - q) < 1e-6) y[4] = w;
      for (const [q, w] of SV.drop) if (Math.abs(t - q) < 1e-6) y[4] -= w;
      const add = (a, k, s) => a.map((v, i) => v + k[i] * s);
      const k1 = force(t, y), k2 = force(t + h / 2, add(y, k1.d, h / 2)), k3 = force(t + h / 2, add(y, k2.d, h / 2)), k4 = force(t + h - 1e-7, add(y, k3.d, h));
      const comb = q => i => (k1[q][i] + 2 * k2[q][i] + 2 * k3[q][i] + k4[q][i]) / 6 * h;
      const dy = comb('d'), dl = comb('l');
      y = y.map((v, i) => v + dy(i));
      L.ideal += dl(0); L.grav += dl(1); L.drag += dl(2); L.steer += dl(3); L.press += dl(4);
      t = Math.round((t + h) * 1e7) / 1e7;
      const q = 0.5 * k4.A.rho * k4.u * k4.u; if (q > qMax) { qMax = q; tq = t; }
      const acc = Math.max(0, (k4.F * k4.cosA - k4.D)) / y[4]; if (acc > gMax && k4.b) gMax = acc;
      for (const b of SV.burn) if (Math.abs(t - b.t1) < 1e-6 && b.t1 < 1000) { rec(); ev.push(Object.assign({ s: b.s }, tr[tr.length - 1])); }
      if (y[0] < RE - 1 || (t > 163 && y[2] < 0 && y[0] - RE < 60000)) { state = 'fell'; break; } // back in thick air with no hope
      const v2 = y[2] * y[2] + y[3] * y[3];
      if (t > 554.4 && v2 * y[0] >= MU) { state = 'cut'; break; }
      if (t > 554.4 && y[4] <= SV.dry3) { state = 'empty'; break; }
    }
    rec(); const f = force(t, y), v2 = y[2] * y[2] + y[3] * y[3], E = v2 / 2 - MU / y[0], H = y[0] * y[3], ecc = Math.sqrt(Math.max(0, 1 + 2 * E * H * H / (MU * MU))), a = -MU / (2 * E);
    const peri = a * (1 - ecc) - RE, apo = a * (1 + ecc) - RE;
    const out = state === 'fell' ? 'fell' : state === 'cut' ? (peri >= 120000 ? 'orbit' : 'low') : 'short';
    return { p, tr, ev, L, t, z: y[0] - RE, v: f.u, vi: Math.sqrt(v2), gam: Math.atan2(y[2], y[3]) / DEG, m: y[4], left: Math.max(0, y[4] - SV.dry3), peri, apo, qMax, tq, gMax, state, out, x: y[1] * RE - W * RE * t };
  }

  /* ───────── ch6: ideal nozzle ───────── */
  // perfect gas with one gamma, no friction, throat choked; e = exit area / throat area, pc and pa in pascals
  const NOZ = { g: 1.2, pc: 7e6, e: 16, h: 0 };
  function nozzle(P) {
    const p = Object.assign({}, NOZ, P || {}), g = p.g;
    const area = M => Math.pow(2 / (g + 1) * (1 + (g - 1) / 2 * M * M), (g + 1) / (2 * (g - 1))) / M;
    let lo = 1, hi = 50; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (area(m) < p.e) lo = m; else hi = m; }
    const M = (lo + hi) / 2, x = Math.pow(1 + (g - 1) / 2 * M * M, -g / (g - 1));   // exit pressure / chamber pressure
    const jet = Math.sqrt(2 * g * g / (g - 1) * Math.pow(2 / (g + 1), (g + 1) / (g - 1)) * (1 - Math.pow(x, (g - 1) / g)));
    const pa = p.pa != null ? p.pa : air(p.h).p, vac = jet + x * p.e, cf = vac - p.e * pa / p.pc;
    return { p, M, x, pe: x * p.pc, pa, vac, cf, jet };
  }
  // the best an ideal nozzle could do at this outside pressure: the bell that brings the gas exactly down to it
  function bestBell(P) {
    const p = Object.assign({}, NOZ, P || {}), pa = p.pa != null ? p.pa : air(p.h).p;
    let lo = Math.log(1.01), hi = Math.log(2000); for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (nozzle(Object.assign({}, p, { e: Math.exp(m) })).pe > pa) lo = m; else hi = m; }
    return Math.exp((lo + hi) / 2);
  }

  /* ───────── ch7: two-burn transfer ───────── */
  function transfer(P) {
    const p = Object.assign({ h1: 190e3, h2: 35786e3, c: 4204 }, P || {}), a = RE + p.h1, b = RE + p.h2, s = (a + b) / 2;
    const vp = Math.sqrt(MU * (2 / a - 1 / s)), va = Math.sqrt(MU * (2 / b - 1 / s)), v1 = Math.sqrt(MU / a), v2 = Math.sqrt(MU / b);
    const d1 = vp - v1, d2 = v2 - va;
    return { p, a, b, vp, va, v1, v2, d1, d2, sum: d1 + d2, half: Math.PI * Math.sqrt(s * s * s / MU), fuel: 1 - Math.exp(-(d1 + d2) / p.c) };
  }

  // speed at distance r on an orbit whose lowest and highest distances are a and b
  const vOn = (r, a, b) => Math.sqrt(MU * (2 / r - 2 / (a + b)));
  // braking needed on a circular orbit at h so that the other side of the orbit dips to height low
  const deorbit = (h, low) => vCirc(h) - vOn(RE + h, RE + low, RE + h);

  /* ───────── ch8: energy at entry ───────── */
  const kePerKg = v => v * v / 2;
  const CM = { v: 36194.4 * 0.3048 };   // Apollo 11's command module at entry, 36,194.4 ft/s

  /* ───────── ch9: reuse ───────── */
  // An expendable launch costs 100 and lifts 1. share = first stage's part of that cost; fix = recovery and repair per
  // reflight, as a part of a new first stage; loss = payload given up; n = flights per first stage.
  const RE_USE = { share: 0.6, loss: 0.24, fix: 0.1, n: 10 };
  function reuse(P) {
    const p = Object.assign({}, RE_USE, P || {});
    const launch = n => 100 * (p.share / n + p.share * p.fix * (n - 1) / n + 1 - p.share);
    const kg = n => launch(n) / (1 - p.loss);
    const floor = 100 * (p.share * p.fix + 1 - p.share) / (1 - p.loss);
    // smallest whole number of flights at which a kilogram is cheaper than with a rocket that is thrown away
    let even = null; if (floor < 100) for (let n = 1; n <= 1000; n++) if (kg(n) < 100) { even = n; break; }
    const exact = floor < 100 ? p.share * (1 - p.fix) / (1 - p.loss - p.share * p.fix - 1 + p.share) : Infinity;
    return { p, launch, kg, now: kg(p.n), per: launch(p.n), floor, even, exact };
  }

  return { NOZ, nozzle, bestBell, transfer, vOn, deorbit, kePerKg, CM, RE_USE, reuse, fmt, G0, MU, RE, DEG, throws, dv, ratio, vCirc, vEsc, period, gAt, vHop, drop, stages, stageLimit, air, SV, cd, FLY, ascent };
});
