/* How fluids flow: every number on the page is computed here. SI units unless a name says otherwise. No DOM. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(); else root.FluidModels = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
const PI = Math.PI, G = 9.81;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
function fmt(x, d) {
  if (x == null || !isFinite(x)) return '—';
  const s = Math.abs(x).toFixed(d == null ? 0 : d), z = Number(s) === 0;
  const p = s.split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return (x < 0 && !z ? '−' : '') + p.join('.');
}
/* three significant figures or so, for readouts that span many decades */
function sig(x, n) {
  if (x === 0) return '0'; n = n || 2;
  const e = Math.floor(Math.log10(Math.abs(x)) + 1e-12), r = Math.round(x / Math.pow(10, e - n + 1)) * Math.pow(10, e - n + 1);
  return fmt(r, Math.max(0, n - 1 - e));
}

/* mu: Pa·s, rho: kg/m³. Sources in BRIEF.md (NIST for water, OpenStax table 12.1 for air, FAO table 2.3 for honey at 20.6 °C; olive oil about 84 mPa·s, because OpenStax's 138 is a value for about 10 °C). */
const FLUID = {
  air: { mu: 1.81e-5, rho: 1.204 },
  water: { mu: 1.002e-3, rho: 998.2 },
  oil: { mu: 0.084, rho: 911 },
  honey: { mu: 18.96, rho: 1429 }
};
for (const k in FLUID) FLUID[k].nu = FLUID[k].mu / FLUID[k].rho;
/* sweet clover honey, 16.1% water (FAO table 2.3, converted from poise) */
const HONEY_T = [[13.7, 60], [20.6, 18.96], [29.0, 6.84], [39.4, 2.14], [48.1, 1.07], [71.1, 0.26]];

/* ── ch1: one plate starts to slide, the other stays still (Couette start-up, exact series) ── */
const PLATE = { H: 0.01, U: 0.02 };
/* u/U at height y (0 still plate, 1 moving plate) after time s = ν t / H² */
function couette(y, s) {
  if (s <= 0) return y >= 1 ? 1 : 0;
  if (s < 0.05) { // short times: images of the error function converge faster than the sine series
    let v = 0; for (let n = 0; n < 4; n++) v += erfc((2 * n + 1 - y) / (2 * Math.sqrt(s))) - erfc((2 * n + 1 + y) / (2 * Math.sqrt(s)));
    return v;
  }
  let v = y; for (let n = 1; n < 40; n++) { const a = Math.exp(-n * n * PI * PI * s); if (a < 1e-14) break; v += 2 / (n * PI) * (n % 2 ? -1 : 1) * a * Math.sin(n * PI * y); }
  return v;
}
function erfc(x) { // complementary error function: series below 2.5, continued fraction above
  if (x < 0) return 2 - erfc(-x);
  if (x < 2.5) { let t = x, s = x; for (let n = 1; n < 80; n++) { t *= -x * x / n; s += t / (2 * n + 1); if (Math.abs(t) < 1e-17) break; } return 1 - 2 / Math.sqrt(PI) * s; }
  let f = 0; for (let k = 60; k > 0; k--) f = k / 2 / (x + f); return Math.exp(-x * x) / Math.sqrt(PI) / (x + f);
}
/* time for the mid-gap layer to reach 90% of its final speed */
const S90 = (() => { let a = 0.01, b = 1; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; couette(0.5, m) < 0.45 ? a = m : b = m; } return (a + b) / 2; })();
function shear(k, t, o) { o = Object.assign({}, PLATE, o); const F = FLUID[k]; return { s: F.nu * t / (o.H * o.H), t90: S90 * o.H * o.H / F.nu, tau: F.mu * o.U / o.H, rate: o.U / o.H, Re: o.U * o.H / F.nu }; }

/* ── ch2: continuity ── */
const area = d => PI * d * d / 4;
/* a stream falling from a tap: speed from free fall, width from A v = const (surface tension and air ignored) */
function tap(v0, d0, h) { const v = Math.sqrt(v0 * v0 + 2 * G * h); return { v, d: d0 * Math.sqrt(v0 / v), Q: area(d0) * v0 }; }

/* ── pipes: laminar and turbulent friction (Darcy factor) ── */
const RE_LO = 2000, RE_HI = 4000;
function colebrook(Re, rel) { let x = -1.8 * Math.log10(6.9 / Re + Math.pow((rel || 0) / 3.7, 1.11)); for (let i = 0; i < 30; i++) x = -2 * Math.log10((rel || 0) / 3.7 + 2.51 * x / Re); return 1 / (x * x); }
function pipe(o) { // mu, rho, D, V → everything per metre of pipe
  const Re = o.rho * o.V * o.D / o.mu, lam = 64 / Re, turb = Re > 1500 ? colebrook(Re, o.rel) : null, q = o.rho * o.V * o.V / 2;
  const regime = Re < RE_LO ? 'lam' : Re > RE_HI ? 'turb' : 'mid';
  const f = regime === 'turb' ? turb : lam;
  return { Re, regime, lam, turb, f, dp: f * q / o.D, dpLam: lam * q / o.D, dpTurb: turb == null ? null : turb * q / o.D, Q: area(o.D) * o.V };
}
/* Reynolds's tube no. 1, 1 March 1880 (his table): 26.8 mm, critical speed 0.6275 m/s, 8.3 °C; viscosity of water at that temperature from NIST */
const REY = { D: 0.0268, V: 0.6275, mu: 1.376e-3, rho: 999.8 };
/* Hagen–Poiseuille: Q = π R⁴ Δp / (8 μ L) */
const poiseuille = (R, dp, L, mu) => PI * Math.pow(R, 4) * dp / (8 * mu * L);

/* ── ch3: a horizontal pipe with a throat. Lengths in m, flow in m³/s, pressures absolute in Pa ── */
const VENT = { D1: 0.025, L: 0.5, p1: 101325 + 100e3, patm: 101325, pvap: 2339, a: 0.13, b: 0.2, c: 0.26, d: 0.4 };
function ventD(x, D2) { // diameter along the pipe: straight, smooth cone in, throat, longer cone out, straight
  const V = VENT, s = t => t * t * (3 - 2 * t);
  if (x <= V.a || x >= V.d) return V.D1; if (x >= V.b && x <= V.c) return D2;
  return x < V.b ? V.D1 + (D2 - V.D1) * s((x - V.a) / (V.b - V.a)) : D2 + (V.D1 - D2) * s((x - V.c) / (V.d - V.c));
}
function venturi(o) {
  const V = VENT, w = FLUID.water, n = 400, pts = []; let loss = 0, p1v = 0;
  for (let i = 0; i <= n; i++) {
    const x = V.L * i / n, D = ventD(x, o.D2), v = o.Q / area(D), Re = w.rho * v * D / w.mu;
    if (i) { const xm = V.L * (i - 0.5) / n, Dm = ventD(xm, o.D2), vm = o.Q / area(Dm), Rm = w.rho * vm * Dm / w.mu; loss += (Rm < RE_LO ? 64 / Rm : colebrook(Rm, 0)) * w.rho * vm * vm / 2 / Dm * V.L / n; }
    else p1v = v;
    pts.push({ x, D, v, Re, p: V.p1 - w.rho * (v * v - p1v * p1v) / 2 - (o.fric ? loss : 0) });
  }
  const at = x => pts[Math.round(x / V.L * n)], thr = at((V.b + V.c) / 2), out = pts[n];
  return { pts, at, in: pts[0], thr, out, drop: pts[0].p - thr.p, lost: pts[0].p - out.p, boil: Math.min(...pts.map(q => q.p)) < V.pvap };
}

/* ── ch7: flow past a cylinder in a channel. Lattice Boltzmann, D2Q9, two relaxation times, incompressible form;
      interpolated bounce-back on the cylinder. Inlet: bounce-back, with the amount added on each link
      taken from the scheme's own steady solution for a parabola, so that the profile comes in unbent (adding only the wall speed
      bent it by 1.3% at Re 20 and 4.4% at Re 100, and tripled the error in peak drag). Stable up to Re 130 at these settings.
      Geometry of the DFG 2D benchmark (Schäfer & Turek): channel 4.1 D high, cylinder centre 2 D from the inlet and 2 D from the lower wall, parabolic inflow. Re uses the mean inflow speed. ── */
const CX = [0, 1, 0, -1, 0, 1, -1, -1, 1], CY = [0, 0, 1, 0, -1, 1, 1, -1, -1], WT = [4 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 9, 1 / 36, 1 / 36, 1 / 36, 1 / 36], OP = [0, 3, 4, 1, 2, 7, 8, 5, 6];
function wake(o) {
  o = Object.assign({ D: 20, len: 15, Re: 100, Um: 1 / 15, body: true }, o);
  const D = o.D, nx = Math.round(o.len * D), ny = Math.round(4.1 * D), sx = nx + 2, sy = ny + 2, N = sx * sy;
  const xc = 2 * D, yc = 2 * D, r = D / 2;
  const f = [], g = []; for (let i = 0; i < 9; i++) { f.push(new Float64Array(N)); g.push(new Float64Array(N)); }
  const ux = new Float64Array(N), uy = new Float64Array(N), rho = new Float64Array(N).fill(1), solid = new Uint8Array(N);
  const id = (i, j) => j * sx + i, inflow = j => { const y = (j - 0.5) / ny; return 6 * o.Um * y * (1 - y); };
  const links = []; // on the cylinder: cell, direction towards the solid, distance to the surface
  const inlet = [], outlet = [], wall = [];
  for (let j = 1; j <= ny; j++) for (let i = 1; i <= nx; i++) if (o.body && Math.hypot(i - 0.5 - xc, j - 0.5 - yc) <= r) solid[id(i, j)] = 1;
  for (let j = 1; j <= ny; j++) for (let i = 1; i <= nx; i++) {
    const c = id(i, j); if (solid[c]) continue;
    for (let k = 1; k < 9; k++) {
      const a = i + CX[k], b = j + CY[k];
      if (b < 1 || b > ny) wall.push([c, k]); // walls first, so the corners count as wall
      else if (a < 1) inlet.push([c, k, 0, j]);
      else if (a > nx) outlet.push([c, k]);
      else if (solid[id(a, b)]) {
        const x = i - 0.5 - xc, y = j - 0.5 - yc, A = CX[k] * CX[k] + CY[k] * CY[k], B = x * CX[k] + y * CY[k], K = x * x + y * y - r * r;
        links.push([c, k, clamp((-B - Math.sqrt(Math.max(0, B * B - A * K))) / A, 1e-6, 1)]);
      }
    }
  }
  const S = { D, nx, ny, sx, sy, ux, uy, rho, solid, Um: o.Um, Re: o.Re, steps: 0, fx: 0, fy: 0, xc, yc, id };
  const eq = (k, R, u, v) => { const cu = CX[k] * u + CY[k] * v; return WT[k] * (R + 3 * cu + 4.5 * cu * cu - 1.5 * (u * u + v * v)); };
  let wp, wm;
  S.setRe = Re => { S.Re = Re; S.nu = o.Um * D / Re; const tp = 3 * S.nu + 0.5, lp = 3 * S.nu, lm = 0.25 / lp; wp = 1 / tp; wm = 1 / (lm + 0.5);
    for (const L of inlet) { const j = L[3], q = -CY[L[1]], u = inflow(j), a = inflow(j + q), b = inflow(j - q), s = a - 2 * u + b, z = lp * -12 * o.Um / ny / ny; // z: fall of pressure per cell
      L[2] = WT[L[1]] * (6 * u - 1.5 * (a - b) + 3 * lm * (a * a - 2 * u * u + b * b) - 2 * lm * (z + 1.5 * (a * a - b * b) - 3 * lp * s)); } };
  S.reset = kick => {
    for (let j = 0; j < sy; j++) for (let i = 0; i < sx; i++) {
      const c = id(i, j), inn = j >= 1 && j <= ny && !solid[c];
      const u = inn ? inflow(j) : 0, x = (i - 0.5 - xc) / D, y = (j - 0.5 - yc) / D;
      const v = inn && kick ? kick * o.Um * Math.exp(-((x - 1.5) * (x - 1.5) + y * y)) : 0;
      ux[c] = u; uy[c] = v; rho[c] = 1; for (let k = 0; k < 9; k++) f[k][c] = g[k][c] = eq(k, 1, u, v);
    }
    S.steps = 0; S.fx = S.fy = 0;
  };
  /* save and load a flow: velocity and pressure in every second cell, one byte each. Loading starts from local equilibrium;
     the small error this makes near the cylinder is gone after a fraction of a time unit */
  const SAVE = [[ux, 0, 0.16], [uy, 0, 0.12], [rho, 1, 0.04]], mx = Math.ceil(nx / 2) + 1, my = Math.ceil(ny / 2) + 1, at = (i, n) => Math.min(n, 1 + 2 * i);
  S.save = () => { const o = []; for (const [F, m, w] of SAVE) for (let j = 0; j < my; j++) for (let i = 0; i < mx; i++) o.push(Math.round(127 * clamp((F[id(at(i, nx), at(j, ny))] - m) / w, -1, 1)) + 128); return o; };
  S.load = (o, steps) => {
    for (let j = 1; j <= ny; j++) for (let i = 1; i <= nx; i++) { const c = id(i, j); if (solid[c]) continue;
      const p = (i - 1) >> 1, q = (j - 1) >> 1, a = ((i - 1) & 1) / 2, b = ((j - 1) & 1) / 2; SAVE.forEach(([F, m, w], z) => { const B = k => (o[z * mx * my + k] - 128) / 127 * w, k = q * mx + p; F[c] = m + (B(k) * (1 - a) + B(k + 1) * a) * (1 - b) + (B(k + mx) * (1 - a) + B(k + mx + 1) * a) * b; });
      for (let k = 0; k < 9; k++) f[k][c] = g[k][c] = eq(k, rho[c], ux[c], uy[c]); }
    S.steps = steps;
  };
  S.step = n => {
    for (let q = 0; q < n; q++) {
      const [f0, f1, f2, f3, f4, f5, f6, f7, f8] = f, [g0, g1, g2, g3, g4, g5, g6, g7, g8] = g;
      for (let j = 1; j <= ny; j++) for (let c = id(1, j), e = c + nx; c < e; c++) {
        if (solid[c]) continue;
        const a0 = f0[c], a1 = f1[c], a2 = f2[c], a3 = f3[c], a4 = f4[c], a5 = f5[c], a6 = f6[c], a7 = f7[c], a8 = f8[c];
        const R = a0 + a1 + a2 + a3 + a4 + a5 + a6 + a7 + a8, u = a1 - a3 + a5 - a6 - a7 + a8, v = a2 - a4 + a5 + a6 - a7 - a8;
        ux[c] = u; uy[c] = v; rho[c] = R;
        const b = R - 1.5 * (u * u + v * v), p = u + v, m = v - u;
        g0[c] = a0 - wp * (a0 - 4 / 9 * b);
        // each opposite pair: even part relaxes with wp (sets the viscosity), odd part with wm
        let s = wp * (0.5 * (a1 + a3) - (b + 4.5 * u * u) / 9), d = wm * (0.5 * (a1 - a3) - u / 3); g1[c] = a1 - s - d; g3[c] = a3 - s + d;
        s = wp * (0.5 * (a2 + a4) - (b + 4.5 * v * v) / 9); d = wm * (0.5 * (a2 - a4) - v / 3); g2[c] = a2 - s - d; g4[c] = a4 - s + d;
        s = wp * (0.5 * (a5 + a7) - (b + 4.5 * p * p) / 36); d = wm * (0.5 * (a5 - a7) - p / 12); g5[c] = a5 - s - d; g7[c] = a7 - s + d;
        s = wp * (0.5 * (a6 + a8) - (b + 4.5 * m * m) / 36); d = wm * (0.5 * (a6 - a8) - m / 12); g6[c] = a6 - s - d; g8[c] = a8 - s + d;
      }
      f0.set(g0);
      for (let k = 1; k < 9; k++) { const sh = CX[k] + CY[k] * sx; if (sh > 0) f[k].set(g[k].subarray(0, N - sh), sh); else f[k].set(g[k].subarray(-sh, N), 0); }
      for (let i = 0; i < wall.length; i++) { const L = wall[i]; f[OP[L[1]]][L[0]] = g[L[1]][L[0]]; }
      for (let i = 0; i < inlet.length; i++) { const L = inlet[i], k = L[1]; f[OP[k]][L[0]] = g[k][L[0]] + L[2]; }
      for (let i = 0; i < outlet.length; i++) { const L = outlet[i], k = L[1], c = L[0], u = ux[c], v = uy[c], cu = CX[k] * u + CY[k] * v; f[OP[k]][c] = -g[k][c] + 2 * WT[k] * (1 + 4.5 * cu * cu - 1.5 * (u * u + v * v)); }
      let X = 0, Y = 0;
      for (let i = 0; i < links.length; i++) {
        const L = links[i], c = L[0], k = L[1], w = L[2], h = OP[k], back = c - CX[k] - CY[k] * sx;
        const v = w < 0.5 ? (solid[back] ? g[k][c] : 2 * w * g[k][c] + (1 - 2 * w) * g[k][back]) : (g[k][c] + (2 * w - 1) * g[h][c]) / (2 * w);
        f[h][c] = v; const m = g[k][c] + v - 2 * WT[k]; X += CX[k] * m; Y += CY[k] * m;
      }
      S.fx = X; S.fy = Y; S.steps++;
    }
  };
  S.cd = () => 2 * S.fx / (o.Um * o.Um * D); S.cl = () => 2 * S.fy / (o.Um * o.Um * D);
  S.T = () => S.steps * o.Um / D; // time in units of D / mean speed
  S.setRe(o.Re); S.reset(o.kick == null ? 0.5 : o.kick);
  return S;
}
/* run and measure: maximum drag and lift coefficient and Strouhal number over the last window */
function measure(S, T0, T1) {
  const cd = [], cl = [], per = Math.round(S.D / S.Um); S.step(Math.max(0, Math.round(T0 * per) - S.steps)); let last = null, first = null, n = 0, prev = S.cl();
  while (S.T() < T1) { S.step(1); const c = S.cl(); cd.push(S.cd()); cl.push(c); if (prev < 0 && c >= 0) { const t = S.steps - c / (c - prev); if (first == null) first = t; else n++; last = t; } prev = c; }
  const max = a => a.reduce((x, y) => Math.max(x, y), -1e9), min = a => a.reduce((x, y) => Math.min(x, y), 1e9);
  return { cdMax: max(cd), cdMean: cd.reduce((a, b) => a + b, 0) / cd.length, clMax: max(cl), clMin: min(cl), St: n ? n / (last - first) * S.D / S.Um : 0 };
}

/* what the solver gives for the published test case with the page's own grid; tests/models.cjs runs it again and compares */
const BENCH = { cd20: 5.572, cdMax100: 3.269, st100: 0.2965, ref: { cd20: 5.57953523384, cdMax100: 3.22, st100: 0.3019 } };

/* ── ch8: drag on a sphere (Clift, Grace & Weber's fits, as reprinted by Subramanian) and falling ── */
function cdSphere(Re) {
  const w = Math.log10(Re), p = Math.pow;
  if (Re <= 0.01) return 4.5 + 24 / Re; if (Re <= 20) return 24 / Re * (1 + 0.1315 * p(Re, 0.82 - 0.05 * w)); if (Re <= 260) return 24 / Re * (1 + 0.1935 * p(Re, 0.6305));
  if (Re <= 1500) return p(10, 1.6435 - 1.1242 * w + 0.1558 * w * w); if (Re <= 1.2e4) return p(10, -2.4571 + 2.5558 * w - 0.9295 * w * w + 0.1049 * w * w * w);
  if (Re <= 4.4e4) return p(10, -1.9181 + 0.637 * w - 0.0636 * w * w); if (Re <= 3.38e5) return p(10, -4.339 + 1.5809 * w - 0.1546 * w * w);
  if (Re <= 4e5) return 29.78 - 5.3 * w; if (Re <= 1e6) return 0.1 * w - 0.49; return 0.19 - 8e4 / Re;
}
const FALL = { // ball density, fluid
  rain: { rs: 998.2, k: 'air' }, sand: { rs: 2650, k: 'water' }, honey: { rs: 7800, k: 'honey' }
};
/* Gunn & Kinzer 1949 (mm, m/s), at 20 °C and sea level */
const GK = [[0.1, 0.27], [0.2, 0.72], [0.3, 1.17], [0.5, 2.06], [0.7, 2.87], [1, 4.03], [1.4, 5.17], [2.6, 7.57], [3, 8.06], [4, 8.83], [4.8, 9.07]];
function fall(kind, d) {
  const S = FALL[kind], F = FLUID[S.k], dr = S.rs - F.rho, stokes = dr * G * d * d / (18 * F.mu);
  const net = v => { const Re = F.rho * v * d / F.mu; return dr * G * d / 6 - cdSphere(Re) * F.rho * v * v / 8; }; // per unit frontal area ×(4/π)
  let a = 1e-12, b = 1e3; for (let i = 0; i < 200; i++) { const m = Math.sqrt(a * b); net(m) > 0 ? a = m : b = m; }
  const v = Math.sqrt(a * b), Re = F.rho * v * d / F.mu;
  const newton = Math.sqrt(4 * dr * G * d / (3 * 0.44 * F.rho)); // constant drag coefficient 0.44
  return { v, Re, cd: cdSphere(Re), stokes, newton, share: v / stokes };
}
/* speed against time from rest; the fluid carried along counts as half the ball's volume */
function drop(kind, d) {
  const S = FALL[kind], F = FLUID[S.k], E = fall(kind, d), m = (S.rs + F.rho / 2) * d / 6, tau = m / ((S.rs - F.rho) * G * d / 6) * E.v, h = tau / 200, out = [[0, 0]];
  const acc = v => ((S.rs - F.rho) * G * d / 6 - (v > 0 ? cdSphere(Math.max(1e-9, F.rho * v * d / F.mu)) * F.rho * v * v / 8 : 0)) / m;
  let v = 0, t = 0, t95 = null, x = 0, x95 = null;
  for (let i = 0; i < 4000 && t95 == null; i++) { const k1 = acc(v), k2 = acc(v + h * k1 / 2), k3 = acc(v + h * k2 / 2), k4 = acc(v + h * k3), v2 = v + h * (k1 + 2 * k2 + 2 * k3 + k4) / 6; x += h * (v + v2) / 2; v = v2; t += h; out.push([t, v]); if (v >= 0.95 * E.v) { t95 = t; x95 = x; } }
  return { E, pts: out, t95, x95 };
}

/* ── ch9: the layer beside a flat plate (Blasius) ── */
const BL = (() => { // f''' + f f''/2 = 0, f(0) = f'(0) = 0, f'(∞) = 1: shoot on f''(0)
  const run = (s, keep) => { let f = 0, u = 0, g = s, h = 0.005; const T = [[0, 0]]; const D = (a, b, c) => [b, c, -a * c / 2];
    for (let i = 1; i <= 2000; i++) { const a = D(f, u, g), b = D(f + h / 2 * a[0], u + h / 2 * a[1], g + h / 2 * a[2]), c = D(f + h / 2 * b[0], u + h / 2 * b[1], g + h / 2 * b[2]), d = D(f + h * c[0], u + h * c[1], g + h * c[2]);
      f += h / 6 * (a[0] + 2 * b[0] + 2 * c[0] + d[0]); u += h / 6 * (a[1] + 2 * b[1] + 2 * c[1] + d[1]); g += h / 6 * (a[2] + 2 * b[2] + 2 * c[2] + d[2]); if (keep) T.push([i * h, u]); }
    return keep ? T : u; };
  let a = 0.1, b = 1; for (let i = 0; i < 50; i++) { const m = (a + b) / 2; run(m) < 1 ? a = m : b = m; }
  const s = (a + b) / 2, T = run(s, true); let e99 = 0; for (let i = 1; i < T.length; i++) if (T[i][1] >= 0.99) { const p = T[i - 1], q = T[i]; e99 = p[0] + (0.99 - p[1]) / (q[1] - p[1]) * (q[0] - p[0]); break; }
  return { s, e99, at: eta => { const i = eta / 0.005; if (i >= 2000) return 1; const k = Math.floor(i); return T[k][1] + (i - k) * (T[k + 1][1] - T[k][1]); } };
})();
const RX_LO = 3e5, RX_HI = 3e6; // the plate's laminar layer can be trusted below the first; ship-type friction line above the second
function plate(k, U, L) {
  const F = FLUID[k], Re = U * L / F.nu, q = F.rho * U * U / 2;
  const cLam = 1.328 / Math.sqrt(Re), cTur = Re > 1e5 ? 0.075 / Math.pow(Math.log10(Re) - 2, 2) : null;
  return { Re, d99: BL.e99 * L / Math.sqrt(Re), cLam, cTur, q, fLam: cLam * q, fTur: cTur == null ? null : cTur * q, regime: Re < RX_LO ? 'lam' : Re < RX_HI ? 'mid' : 'turb', x: RX_LO * F.nu / U };
}

/* ── ch10: how many cells to resolve every eddy, and how small the smallest is ── */
const eddies = Re => ({ ratio: Math.pow(Re, 0.75), cells: Math.pow(Re, 2.25) });

return { PI, G, clamp, fmt, sig, FLUID, HONEY_T, PLATE, couette, erfc, S90, shear, area, tap, RE_LO, RE_HI, colebrook, pipe, poiseuille, VENT, ventD, venturi, REY, BENCH, wake, measure, cdSphere, FALL, GK, fall, drop, BL, RX_LO, RX_HI, plate, eddies };
});
