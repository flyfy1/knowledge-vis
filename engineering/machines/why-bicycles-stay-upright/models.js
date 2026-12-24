/* Why bicycles stay upright: the page's models. SI units inside; angles in radians unless a name says deg.
   - ch1, ch2  the Whipple bicycle, linearised, with no hands on the bars: M q'' + v C1 q' + (g K0 + v^2 K2) q = 0, q = (lean, steer).
          Every matrix entry follows appendix A of J. P. Meijaard, J. M. Papadopoulos, A. Ruina and A. L. Schwab,
          Proc. R. Soc. A 463, 1955-1982 (2007). BENCH holds the 25 numbers of its table 1; TMS those of table 8.1 in the
          supporting text of J. D. G. Kooijman and others, Science 332, 339-342 (2011).
   - ch4  a turn: one point mass on a height h, wheels that do not slip; the path is planned from the lean.
   - ch7  gears: distance per pedal turn, cadence and mean pedal force for one speed and slope.
   - ch8  power: air, tyres, slope, and the drive train.
   - ch9  braking: loads on two wheels of a rigid bicycle and rider.
   UMD: window.BikeModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.BikeModels = factory();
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
  const G = 9.81, DEG = Math.PI / 180;      // the benchmark paper uses 9.81

  /* ───────── the bicycle: 25 numbers in, four 2 x 2 matrices out ───────── */
  const BENCH = { w: 1.02, c: 0.08, lam: Math.PI / 10, g: G,
    rR: 0.3, mR: 2, IRxx: 0.0603, IRyy: 0.12,
    xB: 0.3, zB: -0.9, mB: 85, IBxx: 9.2, IBxz: 2.4, IBzz: 2.8,
    xH: 0.9, zH: -0.7, mH: 4, IHxx: 0.05892, IHxz: -0.00756, IHzz: 0.00708,
    rF: 0.35, mF: 3, IFxx: 0.1405, IFyy: 0.28 };
  const TMS = { w: 0.75, c: -0.004, lam: 7 * DEG, g: G,
    rR: 0.05, mR: 0, IRxx: 0, IRyy: 1.8e-5,
    xB: 0.5044, zB: -0.4279, mB: 6.425, IBxx: 0.875295, IBxz: 1.18665, IBzz: 1.73573,
    xH: 0.7338, zH: -0.3022, mH: 2.412, IHxx: 0.038384, IHxz: -0.00055657, IHzz: 0.00143206,
    rF: 0.05, mF: 0, IFxx: 0, IFyy: 1.8e-5 };

  // the same machine as printed there (equation 10.1): the authors' own matrices, from unrounded numbers. The lab uses these.
  const TMSM = { p: { g: G, w: 0.75, c: -0.004, lam: 7 * DEG }, M: [[2.310172, 0.006029], [0.006029, 0.002974]], C1: [[0, 4.093917], [0, 0.027376]],
    K0: [[-3.477968, -0.033536], [-0.033536, -0.004099]], K2: [[0, 4.602036], [0, 0.044374]] };

  function matrices(P) {
    const p = Object.assign({}, BENCH, P || {}), { w, c, lam } = p, sl = Math.sin(lam), cl = Math.cos(lam), sq = x => x * x;
    const mT = p.mR + p.mB + p.mH + p.mF, xT = (p.xB * p.mB + p.xH * p.mH + w * p.mF) / mT, zT = (-p.rR * p.mR + p.zB * p.mB + p.zH * p.mH - p.rF * p.mF) / mT;
    const ITxx = p.IRxx + p.IBxx + p.IHxx + p.IFxx + p.mR * sq(p.rR) + p.mB * sq(p.zB) + p.mH * sq(p.zH) + p.mF * sq(p.rF);
    const ITxz = p.IBxz + p.IHxz - p.mB * p.xB * p.zB - p.mH * p.xH * p.zH + p.mF * w * p.rF;
    const ITzz = p.IRxx + p.IBzz + p.IHzz + p.IFxx + p.mB * sq(p.xB) + p.mH * sq(p.xH) + p.mF * sq(w);
    const mA = p.mH + p.mF, xA = (p.xH * p.mH + w * p.mF) / mA, zA = (p.zH * p.mH - p.rF * p.mF) / mA;
    const IAxx = p.IHxx + p.IFxx + p.mH * sq(p.zH - zA) + p.mF * sq(p.rF + zA);
    const IAxz = p.IHxz - p.mH * (p.xH - xA) * (p.zH - zA) + p.mF * (w - xA) * (p.rF + zA);
    const IAzz = p.IHzz + p.IFxx + p.mH * sq(p.xH - xA) + p.mF * sq(w - xA);
    const uA = (xA - w - c) * cl - zA * sl;
    const IAll = mA * sq(uA) + IAxx * sl * sl + 2 * IAxz * sl * cl + IAzz * cl * cl;
    const IAlx = -mA * uA * zA + IAxx * sl + IAxz * cl, IAlz = mA * uA * xA + IAxz * sl + IAzz * cl;
    const mu = c / w * cl, SR = p.IRyy / p.rR, SF = p.IFyy / p.rF, ST = SR + SF, SA = mA * uA + mu * mT * xT, k = cl / w;
    const M12 = IAlx + mu * ITxz;
    return { p, mT, xT, zT, uA,
      M: [[ITxx, M12], [M12, IAll + 2 * mu * IAlz + mu * mu * ITzz]],
      K0: [[mT * zT, -SA], [-SA, -SA * sl]],
      K2: [[0, (ST - mT * zT) * k], [0, (SA + SF * sl) * k]],
      C1: [[0, mu * ST + SF * cl + ITxz * k - mu * mT * zT], [-(mu * ST + SF * cl), IAlz * k + mu * (SA + ITzz * k)]] };
  }
  // det(M s^2 + v C1 s + g K0 + v^2 K2) as a polynomial in s, highest power first
  function quartic(m, v) {
    const { M, C1, K0, K2, p } = m, K = [0, 1].map(i => [0, 1].map(j => p.g * K0[i][j] + v * v * K2[i][j])), C = C1.map(r => r.map(x => v * x));
    const e = (i, j) => [M[i][j], C[i][j], K[i][j]], mul = (a, b) => { const o = [0, 0, 0, 0, 0]; a.forEach((x, i) => b.forEach((y, j) => { o[i + j] += x * y; })); return o; };
    const A = mul(e(0, 0), e(1, 1)), B = mul(e(0, 1), e(1, 0));
    return A.map((x, i) => x - B[i]);
  }
  // all four roots by simultaneous iteration (Durand-Kerner) after scaling
  function roots4(a) {
    a = a.map(x => x / a[0]);
    const s = Math.max(1e-9, ...a.map((x, i) => (i ? Math.pow(Math.abs(x), 1 / i) : 0))), b = a.map((x, i) => x / Math.pow(s, i));
    const mul = (x, y) => [x[0] * y[0] - x[1] * y[1], x[0] * y[1] + x[1] * y[0]], sub = (x, y) => [x[0] - y[0], x[1] - y[1]];
    const div = (x, y) => { const d = y[0] * y[0] + y[1] * y[1] || 1e-300; return [(x[0] * y[0] + x[1] * y[1]) / d, (x[1] * y[0] - x[0] * y[1]) / d]; };
    const z = [[0.4, 0.9]]; for (let i = 1; i < 4; i++) z.push(mul(z[i - 1], [0.4, 0.9]));
    for (let n = 0; n < 600; n++) {
      let move = 0;
      for (let i = 0; i < 4; i++) {
        let f = [1, 0]; for (let j = 1; j < 5; j++) { f = mul(f, z[i]); f = [f[0] + b[j], f[1]]; }
        let d = [1, 0]; for (let j = 0; j < 4; j++) if (j !== i) d = mul(d, sub(z[i], z[j]));
        const q = div(f, d); z[i] = sub(z[i], q); move = Math.max(move, Math.abs(q[0]) + Math.abs(q[1]));
      }
      if (move < 1e-14) break;
    }
    return z.map(x => [x[0] * s, x[1] * s]);
  }
  // Routh's test: exact, no root finding
  function stable(m, v) {
    const q = quartic(m, v), [A, B, C, D, E] = q[0] > 0 ? q : q.map(x => -x);
    return A > 0 && B > 0 && C > 0 && D > 0 && E > 0 && (B * C - A * D) * D - B * B * E > 0;
  }
  // the fastest-growing motion at speed v: rate > 0 grows, < 0 fades; wave = it swings from side to side
  function mode(m, v) { const z = roots4(quartic(m, v)), top = z.reduce((a, b) => (b[0] > a[0] ? b : a)); return { rate: top[0], omega: Math.abs(top[1]), wave: Math.abs(top[1]) > 1e-6, z }; }
  // speed ranges (up to vmax) in which it steadies itself, edges by bisection
  function ranges(m, vmax) {
    vmax = vmax || 10; const out = [], h = 0.02; let on = false, a = 0;
    const edge = (lo, hi) => { const s = stable(m, lo); for (let i = 0; i < 40; i++) { const c = (lo + hi) / 2; if (stable(m, c) === s) lo = c; else hi = c; } return (lo + hi) / 2; };
    for (let i = 1; i <= Math.round(vmax / h); i++) { const v = i * h, s = stable(m, v); if (s && !on) { a = i === 1 ? 0 : edge(v - h, v); on = true; } if (!s && on) { out.push([a, edge(v - h, v)]); on = false; } }
    if (on) out.push([a, null]);              // still steady at vmax
    return out;
  }
  // the sliders of lab 2: spin of the wheels (1 = ordinary), trail and the place of the handlebar-and-fork mass, all else unchanged
  const altered = q => matrices(Object.assign({}, BENCH, { IRyy: BENCH.IRyy * q.spin, IFyy: BENCH.IFyy * q.spin, c: q.c, xH: q.xH }));

  /* ───────── roll it, push it, watch it ───────── */
  const LIMIT = 20 * DEG;                    // small-angle equations: the page stops here and calls it a fall
  // lean rate dphi0 at t = 0; dec = steady loss of speed, m/s^2 (treated as slow: the equations are used with the speed of the moment)
  function roll(P) {
    const o = Object.assign({ v: 5, dphi0: 0.3, dec: 0, T: 10, dt: 0.002, bike: BENCH }, P || {}), m = matrices(o.bike), { M, C1, K0, K2, p } = m;
    const D = M[0][0] * M[1][1] - M[0][1] * M[1][0], k = Math.cos(p.lam) / p.w, vAt = t => Math.max(0.3, o.v - o.dec * t);
    const f = (t, s) => { const v = vAt(t), r = [0, 1].map(i => -v * (C1[i][0] * s[2] + C1[i][1] * s[3]) - (p.g * K0[i][0]) * s[0] - (p.g * K0[i][1] + v * v * K2[i][1]) * s[1]);
      const yaw = (v * s[1] + p.c * s[3]) * k; return [s[2], s[3], (M[1][1] * r[0] - M[0][1] * r[1]) / D, (M[0][0] * r[1] - M[1][0] * r[0]) / D, yaw, v * Math.cos(s[4]), v * Math.sin(s[4])]; };
    const add = (s, q, h) => s.map((x, i) => x + h * q[i]);
    let s = [0, 0, o.dphi0, 0, 0, 0, 0], fell = null, peak = 0; const pts = [[0, ...s, o.v]], N = Math.round(o.T / o.dt), h = o.dt;
    for (let n = 1; n <= N; n++) {
      const t = (n - 1) * h, a = f(t, s), b = f(t + h / 2, add(s, a, h / 2)), c = f(t + h / 2, add(s, b, h / 2)), d = f(t + h, add(s, c, h));
      s = s.map((x, i) => x + h / 6 * (a[i] + 2 * b[i] + 2 * c[i] + d[i])); peak = Math.max(peak, Math.abs(s[0]));
      const out = Math.abs(s[0]) >= LIMIT || Math.abs(s[1]) >= 60 * DEG;
      if (n % 10 === 0 || out) pts.push([n * h, ...s, vAt(n * h)]);
      if (out) { fell = n * h; break; }
    }
    const last = pts[pts.length - 1];
    let swings = 0, side = 0; for (const q of pts) { const z = Math.abs(q[1]) < 0.2 * DEG ? 0 : Math.sign(q[1]); if (z && z !== side) { if (side) swings++; side = z; } }
    return { o, pts, fell, swings, vEnd: last[8], vFell: fell == null ? null : last[8], heading: last[5], peak };
  }

  // which result sentence is true for a run
  function told(o, X, g) {
    if (o.dec > 0) return X.fell != null ? 'coastfell' : 'coaston';
    if (X.fell != null) return X.swings >= 2 ? 'weave' : X.swings ? 'over' : 'topple';
    if (Math.abs(g.rate) < 0.03) return 'edge';
    return g.rate < 0 ? 'settle' : g.wave ? 'growing' : 'capsize';
  }

  /* ───────── a turn to the right ───────── */
  const RIDER = { h: 1.25, b: 0.33, L: 1 };  // Fajans's bicycle example (Am. J. Phys. 68, 654, 2000)
  const leanFor = (v, R) => Math.atan(v * v / (9.81 * R));
  // plan: lean goes smoothly from 0 to its final value in time T; the path that makes this happen is solved for
  // straight: the front wheel is turned to the final curve at once (in ramp seconds) and held
  function turn(P) {
    const o = Object.assign({ v: 7, R: 25, T: 2, way: 'plan', total: 5, dt: 0.001, ramp: 0.3 }, RIDER, P || {}), { v, R, h, b, L } = o, F = leanFor(v, R), g = G;
    const lean = t => { const x = Math.min(1, Math.max(0, t / o.T)); const s = x * x * x * (10 - 15 * x + 6 * x * x), dd = (60 * x - 180 * x * x + 120 * x * x * x) / (o.T * o.T); return [F * s, x >= 1 ? 0 : F * dd]; };
    let K = 0, th = 0, x = 0, y = 0, phi = 0, dphi = 0, fell = null, wrong = 0, wrongSteer = 0, gone = false; const pts = [], N = Math.round(o.total / o.dt), dt = o.dt;
    const kap = t => 1 / R * Math.min(1, t / o.ramp);
    for (let n = 0; n <= N; n++) {
      const t = n * dt;
      if (o.way === 'plan') phi = lean(t)[0]; else K = kap(t);
      const fy = y + L * Math.sin(th), st = Math.atan(L * K);
      if (n % 10 === 0) pts.push([t, phi, st, x, y, x + L * Math.cos(th), fy]);
      gone = gone || fy > 0.2; if (!gone) wrong = Math.max(wrong, -fy); wrongSteer = Math.max(wrongSteer, -st);
      if (fell != null) break;
      if (o.way === 'plan') {                // v^2 K + b v K' = g tan(lean) - h lean''/cos(lean), exponential step for K
        const a = lean(t + dt / 2), rhs = g * Math.tan(a[0]) - h * a[1] / Math.cos(a[0]), q = Math.exp(-v * dt / b);
        const K1 = rhs / (v * v) + (K - rhs / (v * v)) * q, Km = (K + K1) / 2;
        const tm = th + v * Km * dt / 2; x += v * Math.cos(tm) * dt; y += v * Math.sin(tm) * dt; th += v * Km * dt; K = K1;
      } else {
        const Km = kap(t + dt / 2), dK = t < o.ramp ? 1 / R / o.ramp : 0, acc = p => (g * Math.sin(p) - Math.cos(p) * (v * v * Km + b * v * dK)) / h;
        const p2 = phi + dphi * dt / 2, d2 = dphi + acc(phi) * dt / 2; phi += d2 * dt; dphi += acc(p2) * dt;
        const tm = th + v * Km * dt / 2; x += v * Math.cos(tm) * dt; y += v * Math.sin(tm) * dt; th += v * Km * dt;
        if (Math.abs(phi) >= 45 * DEG) fell = t + dt;
      }
    }
    return { o, pts, lean: F, grip: Math.tan(F), wrong, wrongSteer, fell, end: { phi, K, th } };
  }

  /* ───────── gears ───────── */
  const AIR = 1.2, DRIVE = 0.98;             // air density, share of pedal power that reaches the wheel: this page's settings
  const CITY = { CdA: 0.559, Crr: 0.0077, bike: 18.3 }, SPORT = { CdA: 0.21, Crr: 0.004, bike: 8 };   // Tengattini and Bigazzi 2018; triathlon example
  const PERSON = 70, WHEEL = 2.1, CRANK = 0.17;
  function resist(v, slope, wind, who) {     // forces against the bicycle, N; slope as a fraction (rise over distance along the ground)
    const W = who || CITY, m = PERSON + W.bike, a = Math.atan(slope), u = v + (wind || 0);
    return { air: 0.5 * AIR * W.CdA * u * Math.abs(u), tyre: m * G * Math.cos(a) * W.Crr, hill: m * G * Math.sin(a) };
  }
  function gear(P) {
    const o = Object.assign({ ring: 38, cog: 18, v: 15 / 3.6, slope: 0 }, P || {}), ratio = o.ring / o.cog, dev = ratio * WHEEL;
    const r = resist(o.v, o.slope, 0, CITY), F = r.air + r.tyre + r.hill, wheelP = F * o.v, power = wheelP / DRIVE, turns = o.v / dev;
    return { o, ratio, dev, F, power, rpm: turns * 60, pedal: F * dev / DRIVE / (2 * Math.PI * CRANK) };
  }

  /* ───────── where the power goes ───────── */
  function speedFor(P) {                     // steady speed for a given pedal power
    const o = Object.assign({ P: 100, slope: 0, wind: 0, who: CITY }, P || {}), need = v => { const r = resist(v, o.slope, o.wind, o.who); return (r.air + r.tyre + r.hill) * v; }, goal = o.P * DRIVE;
    let lo = 0, hi = 40; for (let i = 0; i < 80; i++) { const c = (lo + hi) / 2; if (need(c) < goal) lo = c; else hi = c; }
    const v = (lo + hi) / 2, r = resist(v, o.slope, o.wind, o.who);
    return { o, v, air: r.air * v, tyre: r.tyre * v, hill: r.hill * v, drive: o.P * (1 - DRIVE) };
  }

  /* ───────── braking ───────── */
  const TYPICAL = { l: 0.60, H: 0.85 };      // centre of gravity over the wheelbase, NBSIR 75-786 table 1 (68.1 kg rider)
  // front, rear: braking forces asked for, as a share of the total weight; mu: grip of the tyres
  function brake(P) {
    const o = Object.assign({ front: 0.3, rear: 0.2, mu: 0.8 }, TYPICAL, P || {}), over = o.l / o.H;
    const nr = a => Math.max(0, o.l - a * o.H), ff = a => Math.min(o.front, o.mu * (1 - nr(a))), fr = a => Math.min(o.rear, o.mu * nr(a)), d = a => ff(a) + fr(a) - a;
    if (d(over) >= 0) return { o, over, a: over, flips: true, Nr: 0, Nf: 1, skidF: false, skidR: false };
    let lo = 0, hi = over; for (let i = 0; i < 60; i++) { const c = (lo + hi) / 2; if (d(c) > 0) lo = c; else hi = c; }
    const a = (lo + hi) / 2, Nr = nr(a);
    return { o, over, a, flips: false, Nr, Nf: 1 - Nr, skidF: o.front > o.mu * (1 - Nr) + 1e-9, skidR: o.rear > o.mu * Nr + 1e-9 };
  }
  const rearOnly = P => { const o = Object.assign({ mu: 0.8 }, TYPICAL, P || {}); return o.mu * o.l / (1 + o.mu * o.H); };

  const PEDAL = { spin: 100, slow: 50, heavy: 200 };   // turns a minute and newtons: this page's own marks for comfort
  const gearTold = X => (X.rpm > PEDAL.spin ? 'spin' : X.rpm < PEDAL.slow ? 'slow' : X.pedal > PEDAL.heavy ? 'heavy' : 'ok');
  const powerTold = X => (X.hill >= X.air && X.hill >= X.tyre ? 'hill' : X.air >= X.tyre ? 'air' : 'tyre');
  const turnTold = X => (X.o.way === 'straight' ? (X.fell != null ? 'fall' : 'nofall') : X.grip > 1 ? 'far' : X.grip > 0.7 ? 'slip' : X.wrong < 0.005 ? 'tiny' : 'plan');
  const brakeTold = X => (X.flips ? 'flip' : X.a < 0.005 ? 'none' : X.skidF && X.skidR ? 'both' : X.skidF ? 'front' : X.skidR ? 'rear' : 'grip');

  return { TMSM, told, PEDAL, gearTold, powerTold, turnTold, brakeTold, fmt, G, DEG, BENCH, TMS, LIMIT, RIDER, CITY, SPORT, PERSON, WHEEL, CRANK, DRIVE, AIR, TYPICAL, matrices, quartic, roots4, stable, mode, ranges, altered, roll, leanFor, turn, resist, gear, speedFor, brake, rearOnly };
});
