/* Why planes fly: the page's models. SI units unless a name says otherwise.
   - flow   exact potential flow past a Joukowski aerofoil (inviscid, incompressible, two-dimensional). A circle of radius
            R centred at mu = (-eps, kap) that passes through zeta = 1 is mapped by z = zeta + 1/zeta. Circulation G
            (clockwise positive) is a free number in the equations; the trailing-edge (Kutta) condition picks
            G = 4 pi V R sin(alpha + beta), beta = asin(kap/R). Lift per span = rho V G, drag = 0. Speeds are in units
            of V, lengths are divided by the computed chord. The model has no viscosity, so it cannot stall.
            Streamlines and parcels are traced in the zeta-plane, where the motion is d zeta/dt = conj(W)/|z'|^2, and
            mapped forward, so no inverse map (and no branch cut) is needed.
   - box    control volume round a wing section seen from far away (a point vortex in a stream): the share of the lift that
            crosses the box as downward momentum is (2/pi) atan(H/X), the rest is pressure on the top and bottom faces.
   - tube   the momentum account of a finite wing with elliptic loading: a round tube of air of diameter b is turned
            down; L = rho V (pi b^2/4) wFar, induced drag = L (wFar/2) / V.
   - stall  finite-wing lift slope a = 2 pi AR/(AR + 2) times the Kirchhoff factor ((1 + sqrt f)/2)^2, where f is the
            share of the chord that still has attached flow. f(alpha) is a chosen fit that looks like a light-aircraft
            wing: stall is an INPUT here, nothing predicts it.
   - polar  CD = CD0 + CL^2/(pi AR e); level flight at a given speed; best glide.
   - range  Breguet range for a jet (mass falls as fuel burns) and for a battery (mass constant), plus a stepwise flight.
   - jet    momentum thrust F = mdot (Ve - V0), propulsive efficiency 2/(1 + Ve/V0). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.FlightModels = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const G0 = 9.81, RHO0 = 1.225, DEG = Math.PI / 180;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  function fmt(x, d) {
    if (!isFinite(x)) return '∞';
    let s = Math.abs(x).toFixed(d == null ? 0 : d);
    const neg = x < 0 && Number(s) !== 0;
    const p = s.split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (neg ? '−' : '') + p.join('.');
  }
  /* International Standard Atmosphere, 0 to 20 km */
  function air(h) {
    const T = h < 11000 ? 288.15 - 0.0065 * h : 216.65;
    const p = h < 11000 ? 101325 * Math.pow(T / 288.15, 5.25588) : 22632 * Math.exp(-(h - 11000) / 6341.6);
    return { T, p, rho: p / (287.053 * T), a: Math.sqrt(1.4 * 287.053 * T) };
  }

  /* ── Joukowski flow ── */
  const FLOW = { alpha: 5, eps: 0.09, kap: 0.08, gk: 1 };
  function flow(P) {
    const p = Object.assign({}, FLOW, P || {});
    const al = p.alpha * DEG, mx = -p.eps, my = p.kap;
    const R = Math.hypot(1 - mx, my), beta = Math.asin(my / R);
    const GK = 4 * Math.PI * R * Math.sin(al + beta), G = p.gk * GK;
    const ca = Math.cos(al), sa = Math.sin(al);
    const map = (x, y) => { const d = x * x + y * y; return [x + x / d, y - y / d]; };
    const dmap = (x, y) => { const x2 = x * x - y * y, y2 = 2 * x * y, d = x2 * x2 + y2 * y2; return [1 - x2 / d, y2 / d]; };
    // complex velocity W = u - iv in the zeta-plane
    function W(x, y) {
      const a = x - mx, b = y - my, r2 = a * a + b * b;
      // 1/(s) and 1/s^2 with s = a + ib
      const ix = a / r2, iy = -b / r2, i2x = ix * ix - iy * iy, i2y = 2 * ix * iy;
      const R2 = R * R;
      return [ca - R2 * (ca * i2x - sa * i2y) - G / (2 * Math.PI) * iy, -sa - R2 * (sa * i2x + ca * i2y) + G / (2 * Math.PI) * ix];
    }
    function psi(x, y) {
      const a = x - mx, b = y - my, r2 = a * a + b * b;
      // Im[(s) e^-ia + R^2 e^ia / s] + G/2pi ln(|s|/R)
      return (b * ca - a * sa) + R * R * (sa * a - ca * b) / r2 + G / (2 * Math.PI) * 0.5 * Math.log(r2 / (R * R));
    }
    const surf = th => [mx + R * Math.cos(th), my + R * Math.sin(th)];
    // chord: extent of the mapped shape along x; the trailing edge is z = 2
    let xmin = 9, tl = 0;
    const N = 1440, pts = [];
    for (let i = 0; i <= N; i++) { const th = -beta + 2 * Math.PI * i / N, q = surf(th), z = map(q[0], q[1]); pts.push(z); if (z[0] < xmin) { xmin = z[0]; tl = i; } }
    const chord = 2 - xmin, X = x => (x - xmin) / chord, Y = y => y / chord;
    let thick = 0;
    { const up = pts.slice(0, tl + 1), lo = pts.slice(tl);
      const at = (arr, x) => { for (let i = 1; i < arr.length; i++) { const a = arr[i - 1], b = arr[i]; if ((a[0] - x) * (b[0] - x) <= 0 && a[0] !== b[0]) return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); } return 0; };
      for (let k = 1; k < 60; k++) { const x = xmin + chord * k / 60; thick = Math.max(thick, at(up, x) - at(lo, x)); } thick /= chord; }
    const len = arr => { let s = 0; for (let i = 1; i < arr.length; i++) s += Math.hypot(arr[i][0] - arr[i - 1][0], arr[i][1] - arr[i - 1][1]); return s / chord; };
    const upLen = len(pts.slice(0, tl + 1)), loLen = len(pts.slice(tl));
    const speed = th => { const q = surf(th), w = W(q[0], q[1]), d = dmap(q[0], q[1]); return Math.hypot(w[0], w[1]) / Math.hypot(d[0], d[1]); };
    const cp = th => 1 - Math.pow(speed(th), 2);
    // surface table (skipping the edge itself), X in chords from the nose
    function table(n) {
      const out = []; n = n || 360;
      for (let i = 1; i < n; i++) { const th = -beta + 2 * Math.PI * i / n, q = surf(th), z = map(q[0], q[1]); out.push({ th, x: X(z[0]), y: Y(z[1]), cp: cp(th), upper: i / n < tl / N }); }
      return out;
    }
    // stagnation points on the circle: sin(th - al) = -G/(4 pi R)
    const q = clamp(-G / (4 * Math.PI * R), -1, 1);
    const rearTh = al + Math.asin(q), frontTh = al + Math.PI - Math.asin(q);
    const place = th => { const s = surf(th), z = map(s[0], s[1]); return { x: X(z[0]), y: Y(z[1]) }; };
    const cl = 2 * G / chord;
    // pressure integrated over the surface: force coefficient normal to and along the stream
    function integrate(n) {
      let fx = 0, fy = 0; n = n || 20000;
      for (let i = 0; i < n; i++) {
        const t0 = -beta + 2 * Math.PI * i / n, t1 = -beta + 2 * Math.PI * (i + 1) / n, tm = (t0 + t1) / 2;
        const a = surf(t0), b = surf(t1), za = map(a[0], a[1]), zb = map(b[0], b[1]);
        const dx = zb[0] - za[0], dy = zb[1] - za[1], c = cp(tm);
        fx += -c * dy; fy += c * dx; // outward normal of a counter-clockwise curve is (dy, -dx)
      }
      fx /= chord; fy /= chord;
      return { cl: fy * ca - fx * sa, cd: fx * ca + fy * sa };
    }
    // trace one path in the zeta-plane from (x, y); returns [X, Y, t] with t in chord/V
    function trace(x, y, o) {
      o = Object.assign({ xEnd: 3.4, max: 4000, h: 0.03 }, o || {});
      const f = (x, y) => { const w = W(x, y); return [w[0], -w[1]]; };
      const out = []; let t = 0;
      const push = () => { const z = map(x, y); out.push([X(z[0]), Y(z[1]), t / chord]); return z[0]; };
      push();
      for (let i = 0; i < o.max; i++) {
        const k1 = f(x, y), sp = Math.hypot(k1[0], k1[1]), h = o.h / Math.max(0.15, sp);
        const k2 = f(x + h / 2 * k1[0], y + h / 2 * k1[1]), k3 = f(x + h / 2 * k2[0], y + h / 2 * k2[1]), k4 = f(x + h * k3[0], y + h * k3[1]);
        const nx = x + h / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]), ny = y + h / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]);
        const d = dmap((x + nx) / 2, (y + ny) / 2); t += h * (d[0] * d[0] + d[1] * d[1]);
        x = nx; y = ny; push();
        if (out[out.length - 1][0] > o.xEnd) break;
      }
      return out;
    }
    // zeta on the upstream line Re(zeta) = x0 where psi = c (psi grows with y there)
    function start(c, x0) { let a = -9, b = 9; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (psi(x0, m) < c) a = m; else b = m; } return (a + b) / 2; }
    return { p, R, beta, GK, G, chord, thick, cl, clK: 2 * GK / chord, upLen, loLen, X, Y, map, dmap, W, psi, surf, speed, cp, table, integrate, trace, start, rearTh, frontTh, rear: place(rearTh), front: place(frontTh), shape: pts.map(z => [X(z[0]), Y(z[1])]), edgeW: Math.hypot(...W(1, 0)) };
  }
  /* what the equal-time story would give: lower stream at V, upper faster by the ratio of the path lengths */
  function equalTime(F) { const r = F.upLen / F.loLen; return { ratio: r, cl: r * r - 1 }; }
  /* the race: parcels released together on a vertical line upstream, h chords above and below the dividing streamline */
  const RACE = { off: 0.03, x0: -9, n: 9, gap: 0.045, from: -1 };
  function race(P) {
    const F = flow(P), rows = [];
    for (const side of [1, -1]) for (let i = 0; i < RACE.n; i++) {
      const c = side * (RACE.off + RACE.gap * i) * F.chord;
      const y0 = F.start(c, RACE.x0);
      rows.push({ side, i, path: F.trace(RACE.x0, y0, { xEnd: 2.6 }) });
    }
    // every clock starts when its parcel crosses the release line, one chord ahead of the nose
    const cross = (path, x) => { for (let k = 1; k < path.length; k++) if (path[k][0] >= x) { const a = path[k - 1], b = path[k], s = (x - a[0]) / (b[0] - a[0]); return a[2] + s * (b[2] - a[2]); } return Infinity; };
    for (const r of rows) { r.t0 = cross(r.path, RACE.from); r.tEdge = cross(r.path, 1) - r.t0; }
    const at = (r, t) => { const T = t + r.t0, q = r.path; let a = 0, b = q.length - 1; if (T <= q[0][2]) return q[0]; if (T >= q[b][2]) return q[b]; while (b - a > 1) { const m = (a + b) >> 1; if (q[m][2] <= T) a = m; else b = m; } const s = (T - q[a][2]) / (q[b][2] - q[a][2]); return [q[a][0] + s * (q[b][0] - q[a][0]), q[a][1] + s * (q[b][1] - q[a][1])]; };
    const up = rows.find(r => r.side === 1 && r.i === 0), lo = rows.find(r => r.side === -1 && r.i === 0);
    return { F, rows, at, up: up.tEdge, lo: lo.tEdge, lead: lo.tEdge - up.tEdge, behind: 1 - at(lo, up.tEdge)[0], eq: equalTime(F) };
  }

  /* ── the box: momentum or pressure? ── */
  const BOX = { X: 2, H: 2 };
  function box(P) {
    const p = Object.assign({}, BOX, P || {});
    const mom = 2 / Math.PI * Math.atan(p.H / p.X);
    return { p, mom, prs: 1 - mom };
  }

  /* ── tube of air (finite wing, elliptic loading) ── */
  const LINER = { m: 70000, S: 125, AR: 10, e: 0.8, cd0: 0.02, h: 11000, V: 230 };
  function tube(P) {
    const p = Object.assign({}, LINER, P || {});
    const b = Math.sqrt(p.AR * p.S), rho = p.rho || air(p.h).rho, L = p.m * G0;
    const mdot = rho * p.V * Math.PI * b * b / 4, wFar = L / mdot;
    return { p, b, rho, L, mdot, wFar, Di: L * (wFar / 2) / p.V };
  }

  /* ── stall ── */
  const LIGHT = { m: 1100, S: 16.2, AR: 7.3, e: 0.72, cd0: 0.038, h: 0, V: 50 };
  const ST = { a1: 16.5, s1: 2.5, s2: 2.3, a0: -3 };
  const slope = AR => 2 * Math.PI * AR / (AR + 2);
  function attached(al) { return al <= ST.a1 ? 1 - 0.3 * Math.exp((al - ST.a1) / ST.s1) : 0.04 + 0.66 * Math.exp((ST.a1 - al) / ST.s2); }
  function liftCurve(AR) {
    const a = slope(AR || LIGHT.AR);
    const inv = al => a * Math.sin((al - ST.a0) * DEG);
    const real = al => inv(al) * Math.pow((1 + Math.sqrt(clamp(attached(al), 0, 1))) / 2, 2);
    let aMax = 0, cMax = 0; for (let al = 0; al <= 25; al += 0.01) { const c = real(al); if (c > cMax) { cMax = c; aMax = al; } }
    // angle on the rising branch that gives cl
    const angle = cl => { if (cl > cMax) return null; let lo = -10, hi = aMax; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (real(m) < cl) lo = m; else hi = m; } return (lo + hi) / 2; };
    return { inv, real, aMax, cMax, angle };
  }
  const CURVE = liftCurve(LIGHT.AR);
  function level(P) {
    const p = Object.assign({}, LIGHT, { bank: 0 }, P || {});
    const n = 1 / Math.cos(p.bank * DEG), rho = air(p.h).rho, L = n * p.m * G0;
    const cl = L / (0.5 * rho * p.V * p.V * p.S);
    const vs = Math.sqrt(2 * L / (rho * p.S * CURVE.cMax)), vs1 = Math.sqrt(2 * p.m * G0 / (rho * p.S * CURVE.cMax));
    return { p, n, rho, cl, alpha: CURVE.angle(cl), vs, vs1 };
  }

  /* ── drag polar ── */
  const GLIDER = { m: 400, S: 10.5, AR: 21, e: 0.9, cd0: 0.010, h: 1500, V: 28 };
  const CLMAX = 1.4;                                    // clean-wing stall limit used to mark the slow end of the polar
  const PLANES = { liner: LINER, light: Object.assign({}, LIGHT, { h: 2000 }), glider: GLIDER };
  function polar(P) {
    const p = Object.assign({}, LINER, P || {});
    const rho = air(p.h).rho, W = p.m * G0, k = 1 / (Math.PI * p.AR * p.e);
    const at = V => { const q = 0.5 * rho * V * V, cl = W / (q * p.S), Dp = q * p.S * p.cd0, Di = q * p.S * k * cl * cl; return { V, cl, Dp, Di, D: Dp + Di, ld: W / (Dp + Di) }; };
    const vStall = Math.sqrt(2 * W / (rho * p.S * CLMAX));
    const clBest = Math.sqrt(p.cd0 / k), vBest = Math.sqrt(2 * W / (rho * p.S * clBest)), ldMax = 0.5 / Math.sqrt(k * p.cd0);
    return { p, rho, W, k, at, now: at(p.V), clBest, vBest, ldMax, vStall, b: Math.sqrt(p.AR * p.S) };
  }

  /* ── jet thrust ── */
  const V0 = 230;
  function jet(F, mdot, v0) { v0 = v0 || V0; const dv = F / mdot, Ve = v0 + dv; return { dv, Ve, eff: 2 / (1 + Ve / v0), waste: 0.5 * mdot * dv * dv, useful: F * v0 }; }

  /* ── range ── */
  const KERO = 43e6, BATT = 250 * 3600;                 // J/kg: kerosene; battery pack (250 Wh/kg)
  const RNG = { mode: 'jet', frac: 0.25, ld: 17, eta: 0.34, etaB: 0.72, e: KERO, eb: BATT, V: 230 };
  function range(P) {
    const p = Object.assign({}, RNG, P || {}), jetMode = p.mode === 'jet';
    const E = jetMode ? p.e : p.eb, eta = jetMode ? p.eta : p.etaB, K = E * eta * p.ld / G0; // metres
    const R = jetMode ? K * Math.log(1 / (1 - p.frac)) : K * p.frac;
    // fly it in steps: mass (take-off = 1), distance, energy store left
    const n = 400, track = [[0, 1, p.frac]]; let m = 1, s = 0, store = p.frac; const dE = p.frac / n;
    for (let i = 0; i < n; i++) { const mid = jetMode ? m - dE / 2 : 1; s += K * dE / mid; store -= dE; if (jetMode) m -= dE; track.push([s, m, Math.max(0, store)]); }
    const first = 1 / K, last = (jetMode ? 1 - p.frac : 1) / K;   // share of take-off mass burned per metre
    return { p, K, R, naive: K * p.frac, track, stepR: s, first, last, hours: R / p.V / 3600 };
  }

  return { G0, RHO0, DEG, V0, fmt, clamp, air, FLOW, flow, equalTime, RACE, race, BOX, box, LINER, LIGHT, GLIDER, PLANES, CLMAX, tube, ST, slope, attached, liftCurve, CURVE, level, polar, jet, KERO, BATT, RNG, range };
});
