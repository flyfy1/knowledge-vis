/* Models for "What causes ocean currents". No page access here: the tests, the bindings and the diagrams load this file too. */
(() => {
'use strict';
const ENSO = typeof module !== 'undefined' && module.exports ? require('./enso.js') : window.EnsoData;
const RAD = Math.PI / 180, OMEGA = 7.2921e-5, G9 = 9.81, RHO = 1025, REARTH = 6.371e6, YEAR = 3.15576e7;
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
function fmt(x, d = 0) { let s = Math.abs(x).toFixed(d); if (Math.abs(x) >= 1e4) s = s.replace(/\B(?=(\d{3})+(?!\d))/g, ','); return (x < 0 && Number(Math.abs(x).toFixed(d)) !== 0 ? '−' : '') + s; }

/* Coriolis parameter 2 Omega sin(latitude), and how fast it changes going north */
const cor = lat => 2 * OMEGA * Math.sin(lat * RAD);
const betaAt = lat => 2 * OMEGA * Math.cos(lat * RAD) / REARTH;

/* ch1: wind stress from a bulk formula (drag 1.3e-3, air 1.22 kg/m3: our settings), and Ekman's steady spiral for a deep sea.
   The wind blows towards +y. A is the mixing strength (eddy viscosity, m2/s). Depth z is positive downwards. */
const stress = U => 1.22 * 1.3e-3 * U * Math.abs(U);
function ekman({ wind = 8, lat = 35, A = 0.02 } = {}) {
  const f = cor(lat), a = Math.abs(f), s = Math.sign(f), tau = stress(wind), d = Math.sqrt(2 * A / a), V0 = tau / (RHO * Math.sqrt(A * a));
  return { f, tau, d, V0, reverse: Math.PI * d, transport: tau / (RHO * a), side: s,
    at(z) { const e = V0 * Math.exp(-z / d), q = Math.PI / 4 - z / d; return [s * e * Math.cos(q), e * Math.sin(q)]; } };
}

/* ch3: Stommel's 1948 gyre in a box. x from the west wall, y from the south wall. r psi_lap + beta psi_x = curl(stress)/rho. */
function gyre({ beta = 1, r = 1e-6, L = 6e6, B = 3e6, tau = 0.1, H = 500 } = {}) {
  const b = beta * betaAt(30), k = Math.PI / B, G = tau * k / RHO, top = G / (r * k * k), root = Math.sqrt(b * b + 4 * r * r * k * k);
  const p = (-b + root) / (2 * r), q = (-b - root) / (2 * r), ep = Math.exp(p * L), eq = Math.exp(q * L), c1 = -(1 - eq) / (ep - eq), c2 = -1 - c1;
  const X = x => top * (1 + c1 * Math.exp(p * x) + c2 * Math.exp(q * x)), dX = x => top * (c1 * p * Math.exp(p * x) + c2 * q * Math.exp(q * x));
  const xm = Math.log(-c2 * q / (c1 * p)) / (p - q);
  return { L, B, H, b, r, X, psi: (x, y) => X(x) * Math.sin(k * y), u: (x, y) => -k * X(x) * Math.cos(k * y) / H, v: (x, y) => dX(x) * Math.sin(k * y) / H,
    xm, max: X(xm), west: dX(0) / H, east: -dX(L) / H, width: b ? r / b : null, sverdrup: b ? G * L / b : null };
}

/* ch2 and ch7: height difference across a current that has settled along the slope; tilt of the warm layer under a tilted surface */
const slopeAcross = (lat, v, width) => Math.abs(cor(lat)) * v * width / G9;

/* ch4: density of sea water at the surface, EOS-80 (UNESCO Technical Papers in Marine Science 44, 1983). S practical salinity, T in deg C. */
function density(S, T) {
  const w = 999.842594 + 6.793952e-2 * T - 9.09529e-3 * T ** 2 + 1.001685e-4 * T ** 3 - 1.120083e-6 * T ** 4 + 6.536332e-9 * T ** 5;
  const a = 8.24493e-1 - 4.0899e-3 * T + 7.6438e-5 * T ** 2 - 8.2467e-7 * T ** 3 + 5.3875e-9 * T ** 4, b = -5.72466e-3 + 1.0227e-4 * T - 1.6546e-6 * T ** 2;
  return w + a * S + b * S ** 1.5 + 4.8314e-4 * S * S;
}

/* ch5: years to pass the whole ocean through one overturning */
const flushYears = (km3, sv) => km3 * 1e9 / (sv * 1e6) / YEAR;

/* ch6: wind along a straight coast. wind > 0 blows towards the north; face is the side the sea is on. Result in m3/s per 100 m of coast, > 0 offshore. */
function coast({ wind = 8, lat = 35, sea = 'west' } = {}) {
  const tau = stress(wind), east = tau / (RHO * cor(lat)) * 100;             // transport towards the east
  return { tau, off: sea === 'west' ? -east : east, east };
}

/* ch8: Jin's 1997 recharge oscillator. T: east Pacific surface warmth (unit 7.5 K), h: depth of the warm layer in the west (unit 150 m), time unit 2 months. */
const JIN = { r: 0.25, gamma: 0.75, c: 1, b0: 2.5, alpha: 0.125, eps: 0.1, KT: 7.5, KH: 150, months: 2 };
function rng(seed) { let s = seed >>> 0; const u = () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; return () => Math.sqrt(-2 * Math.log(1 - u())) * Math.cos(2 * Math.PI * u()); }
function recharge({ mu = 2 / 3, noise = 0, seed = 1, years = 40, T0 = 0, h0 = 0.12 } = {}) {
  const J = JIN, b = J.b0 * mu, R = J.gamma * b - J.c, g = rng(seed), dt = 0.05, per = 10, T = [], h = []; let a = T0, c = h0;
  const fT = (x, y, w) => R * x + J.gamma * y - J.eps * (y + b * x) ** 3 + w, fh = (x, y) => -J.r * y - J.alpha * b * x;
  for (let m = 0; m <= years * 12; m++) {
    T.push(a * J.KT); h.push(c * J.KH); const w = noise * g() * 0.1;
    for (let i = 0; i < per; i++) {
      const k1 = fT(a, c, w), l1 = fh(a, c), k2 = fT(a + dt / 2 * k1, c + dt / 2 * l1, w), l2 = fh(a + dt / 2 * k1, c + dt / 2 * l1), k3 = fT(a + dt / 2 * k2, c + dt / 2 * l2, w), l3 = fh(a + dt / 2 * k2, c + dt / 2 * l2), k4 = fT(a + dt * k3, c + dt * l3, w), l4 = fh(a + dt * k3, c + dt * l3);
      a += dt / 6 * (k1 + 2 * k2 + 2 * k3 + k4); c += dt / 6 * (l1 + 2 * l2 + 2 * l3 + l4);
    }
  }
  // the warm water of the whole equator: the mean of the western depth h and the eastern depth h + bT
  return { T, h, W: h.map((x, i) => x + b * T[i] / J.KT * J.KH / 2), R, b };
}
const smooth5 = a => a.map((x, i) => i < 2 || i > a.length - 3 ? x : (a[i - 2] + a[i - 1] + x + a[i + 1] + a[i + 2]) / 5);
/* spacing of warm peaks (five-month means above half a standard deviation) and the lead of the warm water, after 20 years of settling */
function oscStats(A) {
  const T = A.T.slice(240), W = A.W.slice(240), sd = Math.sqrt(T.reduce((s, x) => s + x * x, 0) / T.length), p = warmPeaks(smooth5(T), sd / 2);
  return { period: p.length > 2 ? (p[p.length - 1] - p[0]) / (p.length - 1) / 12 : null, lead: leadOf(W, T).months, sd };
}
/* the month shift at which x leads y best */
function leadOf(x, y, max = 18) { let best = [0, -2]; for (let k = 0; k <= max; k++) { let sx = 0, sy = 0, n = 0; for (let i = 0; i + k < y.length; i++) { sx += x[i]; sy += y[i + k]; n++; } sx /= n; sy /= n; let a = 0, b = 0, c = 0; for (let i = 0; i + k < y.length; i++) { const p = x[i] - sx, q = y[i + k] - sy; a += p * q; b += p * p; c += q * q; } const r = a / Math.sqrt(b * c); if (r > best[1]) best = [k, r]; } return { months: best[0], r: best[1] }; }
/* peaks above a level, at least 9 months apart: spacing in years */
function warmPeaks(T, level) { const p = []; for (let i = 1; i < T.length - 1; i++) if (T[i] > level && T[i] >= T[i - 1] && T[i] > T[i + 1]) { if (p.length && i - p[p.length - 1] < 9) { if (T[i] > T[p[p.length - 1]]) p[p.length - 1] = i; } else p.push(i); } return p; }

/* ch9: Stommel's 1961 two boxes, dimensionless. y: how much the salt difference offsets the temperature difference; F: fresh water added; flow q = 1 - y */
const box = {
  dy: (y, F) => F - Math.abs(1 - y) * y,
  FOLD: 0.25,
  strong: F => (F <= 0.25 ? 1 - (1 - Math.sqrt(1 - 4 * F)) / 2 : null), middle: F => (F <= 0.25 && F >= 0 ? 1 - (1 + Math.sqrt(1 - 4 * F)) / 2 : null), weak: F => (F > 0 ? 1 - (1 + Math.sqrt(1 + 4 * F)) / 2 : null),
  settle(y, F, t = 400) { const dt = 0.02; for (let i = 0; i < t / dt; i++) { const k = box.dy(y, F); y += dt * box.dy(y + dt / 2 * k, F); } return y; }
};

/* ch11: which winters pass a rule. series in hundredths, first value is season or month 0 of 1950; an event is a run of at least len values past the threshold */
function runs(s, thr, len, sign) { const out = [], lim = Math.round(thr * 100); let a = -1; for (let i = 0; i <= s.length; i++) { const on = i < s.length && sign * s[i] >= lim; if (on && a < 0) a = i; if (!on && a >= 0) { if (i - a >= len) out.push([a, i - 1]); a = -1; } } return out; }
const FIRST = 1950, LAST = 2025;
/* the winter that begins in year Y: November (index 10) to the next February. */
function winter(name, thr, len, Y) {
  const s = ENSO[name], i = (Y - 1950) * 12 + 10, hit = sign => runs(s, thr, len, sign).find(r => r[0] <= i + 3 && r[1] >= i), w = hit(1), c = hit(-1), run = w || c;
  return { kind: w ? 'warm' : c ? 'cold' : 'none', len: run ? run[1] - run[0] + 1 : 0, near: s.slice(i - 5, i + 6), i };
}
const tally = (name, thr, len) => { const o = { warm: [], cold: [], none: [] }; for (let Y = FIRST; Y <= LAST; Y++) o[winter(name, thr, len, Y).kind].push(Y); return o; };

const API = { ENSO, RAD, OMEGA, G9, RHO, YEAR, clamp, fmt, cor, betaAt, stress, ekman, gyre, slopeAcross, density, flushYears, coast, JIN, rng, recharge, smooth5, oscStats, leadOf, warmPeaks, box, runs, winter, tally, FIRST, LAST };
if (typeof module !== 'undefined' && module.exports) module.exports = API; else window.OceanModels = API;
})();
