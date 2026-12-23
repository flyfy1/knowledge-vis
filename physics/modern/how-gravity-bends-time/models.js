/* How gravity bends time: pure models, no text. Works in the page (window.GravityModels) and in node. */
(function (root, make) { const m = make(); if (typeof module === 'object' && module.exports) module.exports = m; else root.GravityModels = m; })(typeof self !== 'undefined' ? self : this, () => {
'use strict';
const C = 299792458;                 // m/s, exact
const G = 6.6743e-11;                // m³/(kg s²)
const GME = 3.986004418e14;          // m³/s², Earth (same as how-gps-finds-you)
const AE = 6378137;                  // m, equatorial radius
const RMEAN = 6371000;               // m, mean radius
const J2 = 1.0826e-3, OMEGA = 7.2921151467e-5;
const W0C2 = 6.969290134e-10;        // potential at sea level over c², rotation included (Ashby and Nelson 2009, as on how-gps-finds-you)
const GMS = 1.32712440018e20;        // m³/s², Sun
const RSUN = 6.957e8;                // m
const AU = 1.495978707e11, DAY = 86400, YEAR = 365.25 * DAY, LY = C * YEAR;
const g0 = 9.8;
const ARC = 180 / Math.PI * 3600;    // arcseconds in a radian

function fmt(x, d) {
  if (!isFinite(x)) return '—';
  const s = Math.abs(x).toFixed(d), [i, f] = s.split('.'), neg = x < 0 && Number(s) !== 0;
  return (neg ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : '');
}
const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
const sup = n => String(n).split('').map(c => SUP[c]).join('');
function sci(x, d) { if (x === 0) return '0'; let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (Number(Math.abs(m).toFixed(d)) >= 10) { m /= 10; e++; } return fmt(m, d) + ' × 10' + sup(e); }

/* ── ch2: something crosses a room of width w while the floor accelerates at a ── */
function lift({ w = 3, a = g0, v = 5 } = {}) { const t = w / v; return { t, drop: a * t * t / 2, y: x => a * (x / v) ** 2 / 2, sink: a * t }; }

/* ── ch3: clocks. Fractions are "gain per second against a clock at sea level" ── */
const weak = h => g0 * h / (C * C);                                   // gh/c²
function still(h) {                                                   // resting clock, exact √(1 − rs/r) ratio, written so that 1 mm does not drown in rounding
  const rs = 2 * GME / (C * C), a = 1 - rs / (AE + h), b = 1 - rs / AE, d = rs * h / (AE * (AE + h));
  return d / (Math.sqrt(b) * (Math.sqrt(a) + Math.sqrt(b)));
}
const speedLoss = v => { const b2 = (v / C) ** 2, r = Math.sqrt(1 - b2); return b2 / (1 + r); };                // 1 − √(1 − v²/c²)
function orbit(h) {                                                   // circular orbit against sea level (weak field, as in how-gps-finds-you)
  const r = AE + h, height = GME / (C * C * AE) * (1 + J2 / 2) - GME / (C * C * r), speed = GME / r / (2 * C * C), spin = (OMEGA * AE) ** 2 / (2 * C * C);
  return { r, v: Math.sqrt(GME / r), height, speed, spin, net: W0C2 - 1.5 * GME / (C * C * r) };
}
const vCrit = h => Math.sqrt(2 * g0 * h);
function centreYears(age = 4.54e9) { return age * GME / (2 * RMEAN * C * C); }                                   // uniform Earth, centre against surface

/* ── ch4: own time with no gravity: out and back at speed β, in coordinate years ── */
const detour = (T, beta) => T * Math.sqrt(1 - beta * beta);

/* ── ch5: own time of a throw. gain = ∫ (g·y − v²/2) dt / c², against a clock left at the bottom ── */
const PLACES = { earth: 9.8, moon: 1.62, none: 0 };
function shapeGain({ H, p = 2, T = 2, g = g0 }) {                     // y = H (1 − |2t/T − 1|^p), exact integrals
  const up = g * H * p / (p + 1) * T, cost = 2 * H * H * p * p / (T * (2 * p - 1));
  return { up: up / (C * C), cost: cost / (C * C), net: (up - cost) / (C * C) };
}
function bestThrow(T, g) { return { H: g * T * T / 8, v0: g * T / 2, net: g * g * T ** 3 / 24 / (C * C) }; }
const bestTop = (p, T, g) => g * T * T * (2 * p - 1) / (4 * p * (p + 1));   // best top for a given shape, from shapeGain
const N = 40;
function makePath({ H, p, T }) { const y = []; for (let i = 0; i <= N; i++) y.push(H * (1 - Math.abs(2 * i / N - 1) ** p)); y[0] = y[N] = 0; return y; }
function pathGain(y, T, g) {                                          // exact for straight pieces
  const n = y.length - 1, dt = T / n; let up = 0, cost = 0;
  for (let i = 0; i < n; i++) { up += g * (y[i] + y[i + 1]) / 2 * dt; cost += ((y[i + 1] - y[i]) / dt) ** 2 / 2 * dt; }
  return { up: up / (C * C), cost: cost / (C * C), net: (up - cost) / (C * C) };
}
function nudge(y, T, g, sweeps = 1) {                                 // each point in turn moves to the height that gives the whole path most own time
  const n = y.length - 1, dt = T / n;
  for (let s = 0; s < sweeps; s++) for (let i = 1; i < n; i++) y[i] = (y[i - 1] + y[i + 1]) / 2 + g * dt * dt / 2;
  return y;
}
const curveRadius = g => C * C / g;                                   // metres: how gently a throw curves once a second counts as 299,792,458 m

/* the same rule for an arc of an orbit: gain relative to far away, ∫ (GM/r + v²/2) must be least */
function orbitArc(path, dt, GM) { let s = 0; for (let i = 0; i < path.length - 1; i++) { const a = path[i], b = path[i + 1], v2 = ((b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2) / (dt * dt), r = Math.hypot((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); s += (GM / r + v2 / 2) * dt; } return -s / (C * C); }

/* ── ch6: four stones at distance d from the centre of a falling room, released at rest h above the ground ── */
function room({ d = 100, h = 400e3, t = 10, mode = 'real' } = {}) {
  if (mode === 'ideal') { const f = g0 * t * t / 2; return { fall: f, up: 0, down: 0, side: 0, vol: 0 }; }
  const acc = (x, y) => { const r2 = x * x + y * y, r3 = r2 * Math.sqrt(r2); return [-GME * x / r3, -GME * y / r3]; };
  const run = (x, y) => {
    let s = [x, y, 0, 0]; const n = 200, dt = t / n, D = q => { const a = acc(q[0], q[1]); return [q[2], q[3], a[0], a[1]]; }, add = (q, k, m) => q.map((v, i) => v + k[i] * m);
    for (let i = 0; i < n; i++) { const k1 = D(s), k2 = D(add(s, k1, dt / 2)), k3 = D(add(s, k2, dt / 2)), k4 = D(add(s, k3, dt)); s = s.map((v, j) => v + dt / 6 * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j])); }
    return s;
  };
  const r = RMEAN + h, c = run(0, r), a = run(0, r + d), b = run(0, r - d), e = run(d, r);
  const up = a[1] - c[1] - d, down = c[1] - b[1] - d, side = e[0] - d;
  const long = 1 + (up + down) / (2 * d), wide = 1 + side / d;
  return { fall: r - c[1], up, down, side, vol: long * wide * wide - 1 };
}
const tide = r => ({ along: 2 * GME / r ** 3, across: -GME / r ** 3 }); // per metre of separation, 1/s²

/* ── ch7: a small ball of dust at rest: V''/V = −4πG(ρ + 3p/c²) ── */
const RHO_EARTH = GME / G / (4 / 3 * Math.PI * RMEAN ** 3);
const shrink = (rho, t) => 2 * Math.PI * G * rho * t * t;              // share of the volume lost after a short time t
const tunnel = rho => Math.PI / Math.sqrt(4 / 3 * Math.PI * G * rho);  // seconds from one side of a uniform ball to the other

/* ── ch8: passing the Sun at speed β = v/c, closest approach b (solar radii). First order in GM/(b v²) ── */
function pass({ beta = 1, b = 1, GM = GMS, R = RSUN } = {}) { const k = 2 * GM / (C * C * b * R); return { time: k / (beta * beta), space: k, all: k * (1 + 1 / (beta * beta)), share: beta * beta / (1 + beta * beta) }; }

/* ── ch9: orbits. w = p/r obeys w'' + w = 1 − κ(3 + e²) + 3κw², κ = GM/(c²p); the turning points are then exactly w = 1 ± e ── */
const AS = Math.PI / 180 / 3600, KPC = 3.0856775814914e19;
const S2A = 125.058e-3 * AS * 8277 * KPC / 1000;
const BODIES = {
  mercury: { a: 0.38709927 * AU, e: 0.20563593, GM: GMS },
  venus: { a: 0.72333566 * AU, e: 0.00677672, GM: GMS },
  earth: { a: 1.00000261 * AU, e: 0.01671123, GM: GMS },
  s2: { a: S2A, e: 0.88466, GM: 4.297e6 * GMS }
};
function precess(key) { const o = BODIES[key], p = o.a * (1 - o.e * o.e), kappa = o.GM / (C * C * p), T = 2 * Math.PI * Math.sqrt(o.a ** 3 / o.GM), turn = 6 * Math.PI * kappa; return { a: o.a, e: o.e, p, kappa, T, turn, arc: turn * ARC, orbits: 100 * YEAR / T, century: turn * ARC * 100 * YEAR / T }; }
function rosette({ e, kappa, laps = 6, per = 720 }) {                 // RK4 in the angle; returns the points and the measured turn of the nearest point
  const pts = [], n = Math.ceil(per * (laps + 0.5)), h = 2 * Math.PI / per, A = 1 - kappa * (3 + e * e), F = (w, q) => [q, A + 3 * kappa * w * w - w]; let w = 1 + e, q = 0; const peri = [0];
  for (let i = 0; i <= n; i++) {
    pts.push([i * h, w]); const q0 = q;
    const a = F(w, q), b = F(w + h / 2 * a[0], q + h / 2 * a[1]), c = F(w + h / 2 * b[0], q + h / 2 * b[1]), d = F(w + h * c[0], q + h * c[1]);
    w += h / 6 * (a[0] + 2 * b[0] + 2 * c[0] + d[0]); q += h / 6 * (a[1] + 2 * b[1] + 2 * c[1] + d[1]);
    if (i > 0 && q0 > 0 && q <= 0) peri.push((i + q0 / (q0 - q)) * h);
  }
  return { pts, peri, turn: peri.length > 1 ? peri[1] - 2 * Math.PI : 0 };
}

/* ── ch10: two flights round the world, my own round settings ── */
function flights({ lat = 30, alt = 9000, v = 230 } = {}) {
  const L = lat * Math.PI / 180, ground = OMEGA * AE * Math.cos(L), t = 2 * Math.PI * AE * Math.cos(L) / v, up = weak(alt) * t;
  const leg = s => ({ height: up * 1e9, speed: -((ground + s * v) ** 2 - ground ** 2) / (2 * C * C) * t * 1e9 });
  const e = leg(1), w = leg(-1); return { t, hours: t / 3600, up: up * 1e9, eastSpeed: e.speed, westSpeed: w.speed, east: e.height + e.speed, west: w.height + w.speed };
}

return { C, G, GME, AE, RMEAN, GMS, RSUN, AU, DAY, YEAR, LY, g0, ARC, W0C2, fmt, sup, sci, lift, weak, still, speedLoss, orbit, vCrit, centreYears, detour, PLACES, shapeGain, bestThrow, bestTop, N, makePath, pathGain, nudge, curveRadius, orbitArc, room, tide, RHO_EARTH, shrink, tunnel, pass, BODIES, precess, rosette, flights };
});
