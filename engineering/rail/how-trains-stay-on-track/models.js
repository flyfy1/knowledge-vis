/* How trains stay on the track: the page's models. SI units inside; angles in radians unless a name says deg.
   - ch2, ch3  a wheelset with coned treads: rolling radii r ± k·y at the two contact points, G apart. Pure rolling on a
          curve of radius R needs (r + ky)/(r − ky) = (R + G/2)/(R − G/2), so y = r·G/(2·k·R).
   - ch5  sway of the same wheelset on straight track when it rolls without slipping: dy/ds = sin a, da/ds = −2k·y/(r·G)·cos a.
          Its small swings have Klingel's wavelength 2·pi·sqrt(r·G/2k).
   - ch5  the same axle with mass, yaw inertia, two springs and linear creep forces (two degrees of freedom). The numbers are
          the solid axle of R. Meisinger, J. Braz. Soc. Mech. Sci. 21(3), 1999 (see BRIEF.md); it prints a critical speed of
          53.2 m/s, and this file gets 53.1.
   - ch4  banked curve: plane rigid body, no suspension roll.
   - ch6  Nadal's limit for a flange that is starting to climb.
   - ch7  heat stress in a rail that cannot get longer.
   - ch9  one magnet pulling up towards a rail, force ~ (current/gap)^2, with proportional and rate control.
   UMD: window.RailModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.RailModels = factory();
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
  const g = 9.80665, G = 1.5, PLAY = 0.007;   // contact points 1.5 m apart; ±7 mm before a flange touches (Wickens)
  const WHEEL = { r: 0.46, k: 1 / 20 };

  /* ───────── a cone on a curve ───────── */
  function curve(P) {
    const p = Object.assign({ R: 1500 }, WHEEL, P || {});
    const y = p.r * G / (2 * p.k * p.R);
    return { p, y, free: y <= PLAY, dr: 2 * p.k * y, extra: G / p.R, Rmin: p.r * G / (2 * p.k * PLAY) };
  }

  /* ───────── rolling without slipping on straight track ───────── */
  const klingel = P => { const p = Object.assign({}, WHEEL, P || {}); return 2 * Math.PI * Math.sqrt(p.r * G / (2 * p.k)); };
  // shape: 'cone' (wide inside), 'cyl', 'rev' (wide outside). Stops when a flange touches.
  function roll(P) {
    const p = Object.assign({ shape: 'cone', y0: 0.003, a0: 0, L: 60, ds: 0.02 }, WHEEL, P || {});
    const q = { cone: 1, cyl: 0, rev: -1 }[p.shape] * 2 * p.k / (p.r * G);
    let y = p.y0, a = p.a0, s = 0, hit = null; const pts = [[0, y]];
    const f = (y, a) => [Math.sin(a), -q * y * Math.cos(a)], h = p.ds;
    while (s < p.L - 1e-9) {
      const k1 = f(y, a), k2 = f(y + h / 2 * k1[0], a + h / 2 * k1[1]), k3 = f(y + h / 2 * k2[0], a + h / 2 * k2[1]), k4 = f(y + h * k3[0], a + h * k3[1]);
      y += h / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]); a += h / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]); s += h;
      if (Math.abs(y) >= PLAY) { y = Math.sign(y) * PLAY; pts.push([s, y]); hit = s; break; }
      pts.push([s, y]);
    }
    const amp = Math.max(...pts.map(q => Math.abs(q[1])));
    return { p, pts, hit, amp };
  }

  /* ───────── the axle with mass, springs and creep ───────── */
  const AXLE = { m: 1200, J: 450, e: 0.75, r: 0.5, k: 0.2, cx: 1.5e6, cy: 1.5e6, K: 2e7, v: 75 };
  function coef(P) {
    const p = Object.assign({}, AXLE, P || {});
    // u'' = −A u − B u' + C w ;  w'' = −D w − E w' − F u   (u sideways, w yaw)
    return { p, A: p.cy / p.m + g * p.k / p.e, B: 2 * p.K / (p.m * p.v), C: 2 * p.K / p.m, D: p.cx * p.e * p.e / p.J, E: 2 * p.K * p.e * p.e / (p.J * p.v), F: 2 * p.K * p.k * p.e / (p.r * p.J) };
  }
  function roots(P) {
    const c = coef(P), a = [1, c.B + c.E, c.A + c.B * c.E + c.D, c.A * c.E + c.B * c.D, c.A * c.D + c.C * c.F];
    const s = Math.max(...a.map((x, i) => (i ? Math.pow(Math.abs(x), 1 / i) : 0)));
    const b = a.map((x, i) => x / Math.pow(s, i));
    const mul = (x, y) => [x[0] * y[0] - x[1] * y[1], x[0] * y[1] + x[1] * y[0]], sub = (x, y) => [x[0] - y[0], x[1] - y[1]];
    const div = (x, y) => { const d = y[0] * y[0] + y[1] * y[1]; return [(x[0] * y[0] + x[1] * y[1]) / d, (x[1] * y[0] - x[0] * y[1]) / d]; };
    let z = [[0.4, 0.9]]; for (let i = 1; i < 4; i++) z.push(mul(z[i - 1], [0.4, 0.9]));
    for (let n = 0; n < 3000; n++) {
      let move = 0;
      for (let i = 0; i < 4; i++) {
        let f = [1, 0]; for (let j = 1; j < 5; j++) { f = mul(f, z[i]); f = [f[0] + b[j], f[1]]; }
        let d = [1, 0]; for (let j = 0; j < 4; j++) if (j !== i) d = mul(d, sub(z[i], z[j]));
        const q = div(f, d); z[i] = sub(z[i], q); move = Math.max(move, Math.abs(q[0]) + Math.abs(q[1]));
      }
      if (move < 1e-15) break;
    }
    return z.map(x => [x[0] * s, x[1] * s]);
  }
  // Routh's test for the quartic: exact sign of stability, no root finding
  function stable(P) {
    const c = coef(P), a3 = c.B + c.E, a2 = c.A + c.B * c.E + c.D, a1 = c.A * c.E + c.B * c.D, a0 = c.A * c.D + c.C * c.F;
    return a1 > 0 && a0 > 0 && a3 * a2 * a1 - a1 * a1 - a3 * a3 * a0 > 0;
  }
  function growth(P) { const z = roots(P), top = z.reduce((a, b) => (b[0] > a[0] ? b : a)); return { rate: top[0], omega: Math.abs(top[1]) }; }
  function critical(P) {               // lowest speed at which sway grows, m/s
    const at = v => stable(Object.assign({}, P || {}, { v }));
    if (!at(0.5)) return 0;
    let lo = 0.5, hi = null; for (let v = 1; v <= 400; v += 1) { if (!at(v)) { hi = v; break; } lo = v; }
    if (hi == null) return Infinity;
    for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; if (at(m)) lo = m; else hi = m; }
    return (lo + hi) / 2;
  }
  function sway(P) {
    const o = Object.assign({ u0: 0.002, T: 3, dt: 1e-4 }, P || {}), c = coef(o), h = o.dt;
    let s = [o.u0, 0, 0, 0], t = 0, hit = null; const pts = [[0, o.u0]];
    const f = s => [s[1], -c.A * s[0] - c.B * s[1] + c.C * s[2], s[3], -c.D * s[2] - c.E * s[3] - c.F * s[0]];
    const add = (s, k, h) => s.map((x, i) => x + h * k[i]);
    const N = Math.round(o.T / h);
    for (let n = 1; n <= N; n++) {
      const a = f(s), b = f(add(s, a, h / 2)), d = f(add(s, b, h / 2)), e = f(add(s, d, h));
      s = s.map((x, i) => x + h / 6 * (a[i] + 2 * b[i] + 2 * d[i] + e[i])); t = n * h;
      if (!o.free && Math.abs(s[0]) >= PLAY) { pts.push([t, Math.sign(s[0]) * PLAY]); hit = t; break; }
      if (n % 20 === 0) pts.push([t, s[0]]);
    }
    return { pts, hit, t };
  }

  /* ───────── a banked curve ───────── */
  const COMFORT = 0.1, CG = 1.6;      // share of g across the floor (Wickens); height of the centre of gravity: this page's own
  function bank(P) {
    const p = Object.assign({ v: 300 / 3.6, R: 7000, E: 0.15, h: CG }, P || {});
    const th = Math.asin(p.E / G), c = p.v * p.v / p.R, q = G / 2 / p.h, vAt = x => Math.sqrt(p.R * g * (Math.tan(th) + x) / (1 - x * Math.tan(th)));
    return { p, th, need: G * c / g, side: (c * Math.cos(th) - g * Math.sin(th)) / g, vBal: vAt(0), vTip: vAt(q), vCom: Math.sqrt(p.R * g * (COMFORT + Math.sin(th)) / Math.cos(th)) };
  }

  /* ───────── flange climb ───────── */
  const nadal = (deg, mu) => { const t = Math.tan(deg * Math.PI / 180); return (t - mu) / (1 + mu * t); };

  /* ───────── a rail that cannot get longer ───────── */
  const STEEL = { E: 210e9, a: 1.15e-5, rho: 7850, kgm: 60 };
  const heat = dT => { const s = STEEL.E * STEEL.a * dT, A = STEEL.kgm / STEEL.rho; return { stress: s, area: A, force: s * A, perKm: STEEL.a * dT * 1000 }; };

  /* ───────── one lifting magnet ───────── */
  const escape = gap => Math.sqrt(2 * g / gap);   // growth rate without control, 1/s
  function magnet(P) {
    const p = Object.assign({ on: false, gap: 0.01, d0: 0.001, kp: 2, tau: 0.03, T: 0.6, dt: 2e-5 }, P || {}), h = p.dt;
    const acc = (d, w) => { const i = p.on ? Math.min(3, Math.max(0, 1 + (p.kp * d + p.tau * w) / p.gap)) : 1, z = p.gap + d; return g - g * i * i * p.gap * p.gap / (z * z); };
    let d = p.d0, w = 0, t = 0, out = null; const pts = [[0, p.gap + d]], N = Math.round(p.T / h);
    for (let n = 1; n <= N; n++) {
      const a1 = acc(d, w), d2 = d + h / 2 * w, w2 = w + h / 2 * a1; d += h * w2; w += h * acc(d2, w2); t = n * h;
      if (p.gap + d <= p.gap * 0.02) { out = 'stick'; pts.push([t, 0]); break; }
      if (d >= p.gap * 1.5) { out = 'fall'; pts.push([t, 2.5 * p.gap]); break; }
      if (n % 100 === 0) pts.push([t, p.gap + d]);
    }
    const late = pts.filter(q => q[0] > p.T * 0.8), left = out ? NaN : Math.max(...late.map(q => Math.abs(q[1] - p.gap)));
    if (!out) out = p.d0 === 0 ? 'still' : left < 0.00005 ? 'hold' : 'move';
    return { p, pts, out, t, left };
  }

  return { fmt, g, G, PLAY, WHEEL, AXLE, COMFORT, CG, STEEL, curve, klingel, roll, coef, roots, stable, growth, critical, sway, bank, nadal, heat, escape, magnet };
});
