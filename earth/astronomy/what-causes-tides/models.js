/* What causes tides: every number on the page. No text. SI units inside unless a name says otherwise. */
(function (root) {
'use strict';
const NOAA = typeof module !== 'undefined' && module.exports ? require('./noaa.js') : root.TideNOAA;
const RAD = Math.PI / 180, G9 = 9.81;
const E = { R: 6.371e6, GM: 3.986e14 };                                   // Earth
const MOON = { GM: 6.6743e-11 * 7.346e22, d: 3.844e8, per: 3.633e8, apo: 4.055e8, syn: 29.53, sid: 27.3217 };  // NASA fact sheet
const SUN = { GM: 1.3271e20, d: 1.496e11 };
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
function fmt(x, d) {
  if (!isFinite(x)) return '–';
  let s = Math.abs(x).toFixed(d); const neg = x < 0 && Number(s) !== 0;
  const p = s.split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ','); s = p.join('.');
  return (neg ? '−' : '') + s;
}

/* ch1: pull of a body at distance d (metres, along +x) on a point, exactly; and minus the pull at the Earth's centre */
function pull(GM, d, x, y) { const dx = d - x, r2 = dx * dx + y * y, r = Math.sqrt(r2); return [GM * dx / (r2 * r), -GM * y / (r2 * r)]; }
function field(body, dRe, n = 24) {
  const d = dRe * E.R, c = pull(body.GM, d, 0, 0)[0], pts = [];
  for (let i = 0; i < n; i++) {
    const a = i / n * 2 * Math.PI, x = Math.cos(a), y = Math.sin(a), p = pull(body.GM, d, x * E.R, y * E.R);
    pts.push({ x, y, px: p[0], py: p[1], dx: p[0] - c, dy: p[1] });
  }
  const near = pull(body.GM, d, E.R, 0)[0], far = pull(body.GM, d, -E.R, 0)[0], side = pull(body.GM, d, 0, E.R);
  return { d, c, near, far, dn: near - c, df: far - c, ds: side[1], pts, cube: 2 * body.GM * E.R / d ** 3 };
}

/* ch2: a ring of loose stones round a centre stone, all falling freely towards the Moon; no Earth, no spin. */
function ring(sideways, days = 30, n = 16) {
  const d = MOON.d, GM = MOON.GM, v0 = sideways ? Math.sqrt(GM / d) : 0;
  const S = [[0, 0, 0, v0]];                                               // the Moon sits at (d, 0)
  for (let i = 0; i < n; i++) { const a = i / n * 2 * Math.PI; S.push([E.R * Math.cos(a), E.R * Math.sin(a), 0, v0]); }
  const acc = (x, y) => { const p = pull(GM, d, x, y); return p; };
  const dt = 3600, frames = [S.map(s => s.slice(0, 2))];
  for (let k = 1; k <= days * 24; k++) {
    for (const s of S) {
      const f = (x, y, u, v) => { const a = acc(x, y); return [u, v, a[0], a[1]]; };
      const k1 = f(...s), q = (kk, h) => s.map((z, i) => z + h * kk[i]);
      const k2 = f(...q(k1, dt / 2)), k3 = f(...q(k2, dt / 2)), k4 = f(...q(k3, dt));
      for (let i = 0; i < 4; i++) s[i] += dt / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]);
    }
    if (k % 6 === 0) frames.push(S.map(s => s.slice(0, 2)));
  }
  const at = day => {
    const f = frames[clamp(Math.round(day * 4), 0, frames.length - 1)], c = f[0], dx = d - c[0], dy = -c[1], r = Math.hypot(dx, dy), ux = dx / r, uy = dy / r;
    // offsets from the centre stone, seen along and across the direction of the Moon
    const rel = f.slice(1).map(p => { const X = p[0] - c[0], Y = p[1] - c[1]; return [(X * ux + Y * uy) / E.R, (-X * uy + Y * ux) / E.R]; });
    let long = 0, short = 9; for (let i = 0; i < n / 2; i++) { const L = Math.hypot(rel[i][0] - rel[i + n / 2][0], rel[i][1] - rel[i + n / 2][1]) / 2; long = Math.max(long, L); short = Math.min(short, L); }
    return { rel, near: Math.hypot(...rel[0]), far: Math.hypot(...rel[n / 2]), side: Math.hypot(...rel[n / 4]), long, short, dist: r };
  };
  return { at, frames };
}

/* ch3 and 4: the tide of an ideal ocean that follows the forces at once */
const lift = (b, d = b.d) => b.GM / E.GM * (E.R / d) ** 3 * E.R;            // high water under the body, metres
const EQ = { moon: lift(MOON), sun: lift(SUN) };
const ideal = (H, cosz) => H * (1.5 * cosz * cosz - 0.5);
const LUNAR_DAY = 24 / (1 - 1 / MOON.syn);
function spin(lat, dec) {                                                    // degrees; hour 0: Moon highest in the sky
  const A = Math.sin(lat * RAD) * Math.sin(dec * RAD), B = Math.cos(lat * RAD) * Math.cos(dec * RAD);
  const h = hr => ideal(EQ.moon, A + B * Math.cos(2 * Math.PI * hr / LUNAR_DAY));
  const h0 = h(0), h12 = h(LUNAR_DAY / 2), two = B > Math.abs(A) && B > 1e-9;
  const cz = clamp(-A / B, -1, 1), low = ideal(EQ.moon, A + B * cz);
  return { h, h0, h12, two, low, high: Math.max(h0, h12), second: Math.min(h0, h12), range: Math.max(h0, h12) - low };
}

/* ch5: two Kelvin waves in a channel closed at x = 0. y is measured from the middle; the wave comes in along +y (northern half). */
const W_M2 = 2 * Math.PI / (LUNAR_DAY / 2 * 3600);
function basin(o) {
  const p = Object.assign({ lat: 52, depth: 60, r: 0.8, L: 900e3, W: 500e3 }, o), c = Math.sqrt(G9 * p.depth), k = W_M2 / c;
  const f = 2 * 7.2921e-5 * Math.sin(p.lat * RAD), q = f / c;                  // q = 1 / Rossby radius, signed
  const lam = 2 * Math.PI / k, inA = y => Math.exp(q * y), outA = y => p.r * Math.exp(-q * y);
  const z = (x, y) => { const a = inA(y), b = outA(y), cx = Math.cos(k * x), sx = Math.sin(k * x); return [(a + b) * cx, (a - b) * sx]; };
  // sea level = Re[Z e^(i w t)] with Z = a e^(ikx) + b e^(-ikx)
  const amp = (x, y) => Math.hypot(...z(x, y)), level = (x, y, hr) => { const Z = z(x, y), a = W_M2 * hr * 3600; return Z[0] * Math.cos(a) - Z[1] * Math.sin(a); };
  const highAt = (x, y) => { const Z = z(x, y); let h = -Math.atan2(Z[1], Z[0]) / (W_M2 * 3600); const T = LUNAR_DAY / 2; return ((h % T) + T) % T; };
  const nodes = []; for (let x = lam / 4; x < p.L; x += lam / 2) nodes.push([x, Math.abs(q) < 1e-12 ? (p.r === 1 ? 0 : null) : Math.log(p.r) / (2 * q)]);
  return Object.assign(p, { c, k, f, q, lam, z, amp, level, highAt, nodes, rossby: Math.abs(q) < 1e-12 ? Infinity : 1 / Math.abs(q) });
}
/* a walk round the shore, s from 0 to 1: closed end first (from +y to -y), then the lower shore, the open end skipped, back along the upper one */
function shore(b, s) {
  const per = b.W + 2 * b.L, u = s * per;
  if (u < b.L) return [b.L - u, b.W / 2]; if (u < b.L + b.W) return [0, b.W / 2 - (u - b.L)]; return [u - b.L - b.W, -b.W / 2];
}

/* ch7: a bay open to a tidal ocean at one end, linear friction rate mu; answer relative to the tide at the mouth */
const CX = { mul: (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]], div: (a, b) => { const m = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / m, (a[1] * b[0] - a[0] * b[1]) / m]; },
  sqrt: a => { const r = Math.hypot(...a), s = Math.sqrt((r + a[0]) / 2), t = Math.sqrt((r - a[0]) / 2); return [s, a[1] < 0 ? -t : t]; }, cos: a => [Math.cos(a[0]) * Math.cosh(a[1]), -Math.sin(a[0]) * Math.sinh(a[1])] };
function bay(o) {
  const p = Object.assign({ L: 200e3, h: 70, mu: 2e-5, w: W_M2 }, o), c = Math.sqrt(G9 * p.h);
  const kap = CX.sqrt([p.w * p.w / (c * c), -p.w * p.mu / (c * c)]), top = CX.cos([kap[0] * p.L, kap[1] * p.L]);
  const at = x => CX.div(CX.cos([kap[0] * x, kap[1] * x]), top);               // x from the head of the bay
  return Object.assign(p, { c, at, gain: Math.hypot(...at(0)), period: 4 * p.L / c / 3600, quarter: c * (2 * Math.PI / p.w) / 4 });
}

/* ch8: the harmonic method. V: hours, then multiples of the mean longitudes s (Moon), h (Sun), p (perigee), and a constant */
const T0 = Date.UTC(2027, 0, 1);
const CON = { M2: [2, -2, 2, 0, 0, 'm'], S2: [2, 0, 0, 0, 0], N2: [2, -3, 2, 1, 0, 'm'], K1: [1, 0, 1, 0, 90, 'k'], O1: [1, -2, 1, 0, 270, 'o'],
  K2: [2, 0, 2, 0, 0, 'K'], P1: [1, 0, -1, 0, 270], Q1: [1, -3, 1, 1, 270, 'o'], SA: [0, 0, 1, 0, 0], SSA: [0, 0, 2, 0, 0] };
const RATE = { s: 481267.88123421 / 36525, h: 36000.76983 / 36525, p: 4069.0137287 / 36525 };      // degrees per day
const speed = n => { const k = CON[n]; return 15 * k[0] + (k[1] * RATE.s + k[2] * RATE.h + k[3] * RATE.p) / 24; };
function astro(ms) { const d = ms / 864e5 + 2440587.5 - 2451545, T = d / 36525; return { s: 218.3164477 + RATE.s * d, h: 280.46646 + RATE.h * d, p: 83.3532465 + RATE.p * d, N: 125.04452 - 1934.136261 * T }; }
function node(kind, N) {
  const c = Math.cos(N * RAD), s = Math.sin(N * RAD);
  return { m: [1 - 0.037 * c, -2.1 * s], k: [1.006 + 0.115 * c, -8.9 * s], o: [1.009 + 0.187 * c, 10.8 * s], K: [1.024 + 0.286 * c, -17.7 * s] }[kind] || [1, 0];
}
function phaseAt(n, ms) { const k = CON[n], a = astro(ms), f = node(k[5], a.N); return [f[0], 15 * k[0] * (((ms % 864e5) + 864e5) % 864e5) / 36e5 + k[1] * a.s + k[2] * a.h + k[3] * a.p + k[4] + f[1]]; }
function tide(port, names, hr) {
  const ms = T0 + hr * 36e5, C = NOAA.ports[port].con; let z = 0;
  for (const n of names) { const [f, v] = phaseAt(n, ms); z += f * C[n][0] * Math.cos((v - C[n][1]) * RAD); }
  return z;
}
const GROUP = { M2: ['M2'], S2: ['S2'], N2: ['N2'], K1: ['K1'], O1: ['O1'], rest: ['K2', 'P1', 'Q1', 'SA', 'SSA'] };
const ALL = Object.values(GROUP).flat();
function score(port, names) {
  const P = NOAA.ports[port].pred; let s = 0, m = 0;
  for (let i = 0; i < P.length; i++) { const e = Math.abs(tide(port, names, i) - P[i] / 1000); s += e * e; m = Math.max(m, e); }
  return { rms: Math.sqrt(s / P.length), max: m };
}
const form = port => { const C = NOAA.ports[port].con; return (C.K1[0] + C.O1[0]) / (C.M2[0] + C.S2[0]); };
const SPRING = 360 / (speed('S2') - speed('M2')) / 24;                       // days from spring to spring

/* ch9: the Moon's orbit gains what the Earth's spin loses */
function recession(cmPerYear = 3.8) {
  const m = 7.346e22, Me = 5.972e24, mu = m * Me / (m + Me), Lo = mu * Math.sqrt(6.6743e-11 * (m + Me) * MOON.d);
  const dL = Lo * (cmPerYear / 100) / (2 * MOON.d), I = 0.3307 * Me * E.R ** 2, w = 7.2921e-5;
  return { msPerCentury: dL * 100 / (I * w) * 86400 * 1000 };
}
// today's friction strength kept fixed: the rate goes as a^(-11/2), so the time back to a = 0 is a / (6.5 × rate)
const fixedFrictionYears = (cmPerYear = 3.8) => MOON.d / (cmPerYear / 100) * 2 / 13;
const clockHours = (years, ms = 1.8) => 0.5 * (ms / 1000 / 36525) * (years * 365.25) ** 2 / 3600;

const api = { NOAA, RAD, G9, E, MOON, SUN, clamp, fmt, pull, field, ring, lift, EQ, ideal, LUNAR_DAY, spin, W_M2, basin, shore, bay, CON, GROUP, ALL, speed, astro, phaseAt, tide, score, form, SPRING, recession, fixedFrictionYears, clockHours, T0 };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.TideModels = api;
})(typeof window !== 'undefined' ? window : globalThis);
