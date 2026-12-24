/* How GPS finds you: the models. SI units unless a name says otherwise. Runs in the browser (window.GpsModels) and in node. */
(function (root, make) { const m = make(); if (typeof module !== 'undefined' && module.exports) module.exports = m; else root.GpsModels = m; })(typeof self !== 'undefined' ? self : this, () => {
'use strict';
const C = 299792458;             // m/s
const GM = 3.986004418e14;       // m³/s², WGS 84 (Ashby and Nelson 2009)
const AE = 6378137;              // m, equatorial radius
const W0C2 = 6.969290134e-10;    // the geoid's potential, rotation included, over c² (same paper)
const J2 = 1.08268e-3;
const OMEGA = 7.292115e-5;       // rad/s
const A_GPS = 26559.8e3;         // m, reference semi-major axis, SPS PS table 3.2-3
const L1 = 1575.42e6, L5 = 1176.45e6;
const DAY = 86400, RAD = Math.PI / 180;

function fmt(x, d) { if (!isFinite(x)) return '—'; const s = Math.abs(x).toFixed(d || 0), p = s.split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+$)/g, ','); return (x < 0 && Number(s) !== 0 ? '−' : '') + p.join('.'); }
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function gauss(R) { let spare = null; return () => { if (spare !== null) { const s = spare; spare = null; return s; } const u = Math.sqrt(-2 * Math.log(1 - R())), v = 2 * Math.PI * R(); spare = u * Math.sin(v); return u * Math.cos(v); }; }

/* ───── small linear algebra ───── */
function inv(A) {
  const n = A.length, M = A.map((r, i) => r.concat(A.map((_, j) => (i === j ? 1 : 0))));
  for (let c = 0; c < n; c++) {
    let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
    if (Math.abs(M[p][c]) < 1e-9) return null;
    [M[c], M[p]] = [M[p], M[c]]; const d = M[c][c]; for (let k = 0; k < 2 * n; k++) M[c][k] /= d;
    for (let r = 0; r < n; r++) if (r !== c) { const f = M[r][c]; if (f) for (let k = 0; k < 2 * n; k++) M[r][k] -= f * M[c][k]; }
  }
  return M.map(r => r.slice(n));
}
const normal = H => { const n = H[0].length, A = Array.from({ length: n }, () => Array(n).fill(0)); for (const h of H) for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) A[i][j] += h[i] * h[j]; return A; };
function lsq(H, y) { const Q = inv(normal(H)); if (!Q) return null; const n = Q.length, b = Array(n).fill(0); H.forEach((h, k) => { for (let i = 0; i < n; i++) b[i] += h[i] * y[k]; }); return { x: Q.map(r => r.reduce((s, q, j) => s + q * b[j], 0)), Q }; }

/* ───── ch2: position and clock from pseudoranges, any number of dimensions ─────
   rho_i = |s_i − x| + b, everything in the same length unit. Gauss–Newton from a rough start. */
function solve(sats, rho, start) {
  const n = sats[0].length, x = (start || Array(n + 1).fill(0)).slice();
  let k = 0, step = Infinity, Q = null; const hist = [];
  for (; k < 30 && step > 1e-9 * (1 + Math.abs(x[0])) + 1e-7; k++) {
    const H = [], y = [];
    sats.forEach((s, i) => { const d = s.map((v, j) => x[j] - v), r = Math.hypot(...d); H.push(d.map(v => v / r).concat(1)); y.push(rho[i] - r - x[n]); });
    const L = lsq(H, y); if (!L) return null; Q = L.Q; L.x.forEach((v, j) => { x[j] += v; }); step = Math.hypot(...L.x); hist.push(x.slice());
  }
  const res = sats.map((s, i) => rho[i] - Math.hypot(...s.map((v, j) => x[j] - v)) - x[n]);
  return { x: x.slice(0, n), b: x[n], res, Q, k, hist };
}
// The flat example: three beacons, receiver at (5, 12) km, clock error worth 2 km
const PLANE = { sats: [[0, 0], [14, 0], [0, 12]], me: [5, 12], b: 2, rho: [15, 17, 7] };
const planeGuess = b => { const x = (33 + b) / 7, y = (40 - 2 * b) / 3; return { x, y, gap: Math.hypot(x, y) - (15 - b) }; };

/* ───── ch3: the open GPS code and digging it out of noise ───── */
const TAPS = [[2, 6], [3, 7], [4, 8], [5, 9], [1, 9], [2, 10], [1, 8], [2, 9], [3, 10], [2, 3], [3, 4], [5, 6], [6, 7], [7, 8], [8, 9], [9, 10], [1, 4], [2, 5], [3, 6], [4, 7], [5, 8], [6, 9], [1, 3], [4, 6], [5, 7], [6, 8], [7, 9], [8, 10], [1, 6], [2, 7], [3, 8], [4, 9]]; // IS-GPS-200N table 3-Ia
function caBits(prn) { // G1 = 1 + X³ + X¹⁰, G2 = 1 + X² + X³ + X⁶ + X⁸ + X⁹ + X¹⁰
  const a = Array(10).fill(1), b = Array(10).fill(1), t = TAPS[prn - 1], out = [];
  for (let i = 0; i < 1023; i++) {
    out.push(a[9] ^ b[t[0] - 1] ^ b[t[1] - 1]);
    const fa = a[2] ^ a[9], fb = b[1] ^ b[2] ^ b[5] ^ b[7] ^ b[8] ^ b[9]; a.pop(); a.unshift(fa); b.pop(); b.unshift(fb);
  }
  return out;
}
const CODE = {}; const code = prn => CODE[prn] || (CODE[prn] = caBits(prn).map(v => (v ? -1 : 1)));
const NOISE = { T: 290 * Math.pow(10, 0.2), k: 1.380649e-23, B: 2.046e6 }; // 460 K, a 2 dB noise figure: the GPS receiver of the site's link-budget chapter (what-travels-through-empty-space, LINKS.gps)
const P_MIN = -158.5;                                            // dBW, IS-GPS-200N table 3-Va, C/A on L1
const cn0 = loss => P_MIN - (loss || 0) - 10 * Math.log10(NOISE.k * NOISE.T);      // dB-Hz
const snr = loss => cn0(loss) - 10 * Math.log10(NOISE.B);                           // dB in the signal's own band
const chipSd = loss => Math.sqrt(1023000 / (2 * Math.pow(10, cn0(loss) / 10)));    // noise per chip, signal = 1
// ms-by-ms sums of unit noise for each of the 1,023 chips
const SUMS = { ms: 0, v: new Float64Array(1023), g: null, at: {} };
function noiseSum(ms) {
  if (SUMS.at[ms]) return SUMS.at[ms];
  if (SUMS.ms > ms || !SUMS.g) { SUMS.g = gauss(rng(20261223)); SUMS.ms = 0; SUMS.v = new Float64Array(1023); }
  for (; SUMS.ms < ms; SUMS.ms++) for (let i = 0; i < 1023; i++) SUMS.v[i] += SUMS.g();
  return (SUMS.at[ms] = SUMS.v.slice());
}
function correlate(o) {
  const P = Object.assign({ air: 12, replica: 12, delay: 357, ms: 1, loss: 0 }, o), s = code(P.air), r = code(P.replica), sd = chipSd(P.loss), N = noiseSum(P.ms);
  const got = new Float64Array(1023); for (let i = 0; i < 1023; i++) got[i] = s[(i - P.delay + 1023) % 1023] + sd * N[i] / P.ms;
  const c = new Float64Array(1023); let best = 0; for (let d = 0; d < 1023; d++) { let q = 0; for (let i = 0; i < 1023; i++) q += got[i] * r[(i - d + 1023) % 1023]; c[d] = q / 1023; if (c[d] > c[best]) best = d; }
  let rival = -Infinity; for (let d = 0; d < 1023; d++) { const g = Math.min((d - best + 1023) % 1023, (best - d + 1023) % 1023); if (g > 1 && c[d] > rival) rival = c[d]; }
  return { c, got, best, peak: c[best], rival, sd: sd / Math.sqrt(1023 * P.ms), chipSd: sd, found: P.air === P.replica && best === P.delay && c[best] > 1.25 * rival, P };
}
const CHIP = C / 1.023e6; // m

/* ───── ch4: geometry ───── */
// az clockwise from north, el above the horizon, degrees. Row: change of the distance per metre moved east, north, up; then the clock
const row = ([az, el]) => { const a = az * RAD, e = el * RAD; return [-Math.cos(e) * Math.sin(a), -Math.cos(e) * Math.cos(a), -Math.sin(e), 1]; };
function dop(sky) { if (sky.length < 4) return null; const Q = inv(normal(sky.map(row))); if (!Q || Q.some((r, i) => !(r[i] > 0))) return null; const q = i => Q[i][i]; return { Q, h: Math.sqrt(q(0) + q(1)), v: Math.sqrt(q(2)), p: Math.sqrt(q(0) + q(1) + q(2)), t: Math.sqrt(q(3)) }; }
// ellipse of the horizontal error for range error sigma: half axes (1 sigma) and the bearing of the long one
function ellipse(Q, s) { const a = Q[0][0], b = Q[1][1], c = Q[0][1], m = (a + b) / 2, d = Math.hypot((a - b) / 2, c); return { a: s * Math.sqrt(m + d), b: s * Math.sqrt(Math.max(0, m - d)), th: 0.5 * Math.atan2(2 * c, a - b) }; }
const K95 = Math.sqrt(-2 * Math.log(0.05)); // 95% ellipse of a two-dimensional normal
function fixes(sky, s, n) { const g = gauss(rng(77)), H = sky.map(row), out = []; const Q = inv(normal(H)); if (!Q) return out; for (let k = 0; k < n; k++) { const y = H.map(() => s * g()), b = [0, 0, 0, 0]; H.forEach((h, i) => { for (let j = 0; j < 4; j++) b[j] += h[j] * y[i]; }); out.push([0, 1, 2].map(i => Q[i].reduce((q, v, j) => q + v * b[j], 0))); } return out; }
const SKIES = {
  open: [[20, 68], [75, 22], [150, 35], [235, 28], [315, 24]],
  bunch: [[25, 38], [60, 66], [82, 33], [108, 52], [58, 24]],
  half: [[12, 25], [48, 60], [92, 20], [130, 45], [168, 24]],
  street: [[3, 30], [352, 58], [20, 80], [178, 38], [190, 66]]
};

/* ───── ch5: error budget and percentiles ───── */
const TEC1 = 40.3e16 / (L1 * L1);                     // m of delay per TECU on L1
const slant = el => 1 / Math.sqrt(1 - Math.pow(AE * Math.cos(el * RAD) / (AE + 350e3), 2)); // thin shell at 350 km
const IF = (() => { const a = L1 * L1 / (L1 * L1 - L5 * L5); return { a, b: a - 1, k: Math.hypot(a, a - 1) }; })();
const KP = p => Math.sqrt(-Math.log(1 - p));          // radius holding share p, in units of the horizontal rms, circular scatter
function budget(o) {
  const P = Object.assign({ tec: 25, noise: 1.5, hdop: 1, rx: 'model', el: 40, sat: 2 / 1.96, air: 0.3 }, o);
  const raw = TEC1 * P.tec * slant(P.el), iono = P.rx === 'none' ? raw : P.rx === 'model' ? raw / 2 : 0, noise = P.rx === 'dual' ? P.noise * IF.k : P.noise;
  const sig = Math.hypot(P.sat, P.air, iono, noise), rms = sig * P.hdop;
  return { raw, iono, noise, sat: P.sat, air: P.air, sig, rms, r50: KP(0.5) * rms, r68: KP(0.68) * rms, r95: KP(0.95) * rms };
}

// where two frequencies start to beat the broadcast model: the noise at this electron count, and the electron count at this noise
function dualFlip(o) { const X = budget(o), g = Math.sqrt(IF.k ** 2 - 1), tec = (o && o.tec) || 25, noise = (o && o.noise) || 1.5; return { noise: X.raw / 2 / g, tec: noise * g / (X.raw / 2 / tec) }; }

/* ───── ch6: a street with walls on both sides ─────
   Cross-section: walls at 0 and W, height H, receiver at x = p on the ground. Satellites far away, so rays are parallel.
   Cross-street satellites: side +1 right, −1 left. Along-street satellites are never blocked. */
const CROSS = [[1, 26], [1, 48], [1, 74], [-1, 34], [-1, 57], [-1, 68]], ALONG = [[1, 28], [1, 62], [-1, 40], [-1, 74]];
function rays(o) {
  const P = Object.assign({ W: 24, H: 25, p: 19 }, o);
  return CROSS.map(([side, el]) => {
    const t = Math.tan(el * RAD), near = side > 0 ? P.W - P.p : P.p, far = P.W - near; // near: wall on the satellite's side
    if (near * t >= P.H) return { side, el, kind: 'direct', extra: 0 };
    const hit = far * t; // height where the ray strikes the opposite wall
    if (hit <= P.H && hit + P.W * t >= P.H) return { side, el, kind: 'echo', extra: 2 * far * Math.cos(el * RAD), hit };
    return { side, el, kind: 'blocked', extra: 0 };
  });
}
function street(o) {
  const R = rays(o), use = o && o.clean ? ['direct'] : ['direct', 'echo'], H = [], y = [];
  R.forEach(r => { if (use.includes(r.kind)) { const e = r.el * RAD; H.push([-r.side * Math.cos(e), 0, -Math.sin(e), 1]); y.push(r.extra); } });
  ALONG.forEach(([side, el]) => { const e = el * RAD; H.push([0, -side * Math.cos(e), -Math.sin(e), 1]); y.push(0); });
  const L = lsq(H, y), n = k => R.filter(r => r.kind === k).length;
  return { R, across: L ? L.x[0] : NaN, along: L ? L.x[1] : NaN, up: L ? L.x[2] : NaN, clock: L ? L.x[3] : NaN, sdx: L ? Math.sqrt(L.Q[0][0]) : NaN, sdy: L ? Math.sqrt(L.Q[1][1]) : NaN, direct: n('direct'), echo: n('echo'), blocked: n('blocked'), used: H.length };
}

/* ───── the reference constellation: SPS PS table 3.2-1, right ascension of the node and argument of latitude, degrees ───── */
const SLOTS = [['A1', 288.85, 239.54], ['A2', 288.85, 133.2], ['A3', 288.85, 343.09], ['A4', 288.85, 13.22], ['B1', 348.85, 52.37], ['B2', 348.85, 144.75], ['B3', 348.85, 281.39], ['B4', 348.85, 175.79], ['C1', 48.85, 83.29], ['C2', 48.85, 343.21], ['C3', 48.85, 311.08], ['C4', 48.85, 212.97], ['D1', 108.85, 106.64], ['D2', 108.85, 236.86], ['D3', 108.85, 6.57], ['D4', 108.85, 138.77], ['E1', 168.85, 168.46], ['E2', 168.85, 274.01], ['E3', 168.85, 37.48], ['E4', 168.85, 305.1], ['F1', 228.85, 210.3], ['F2', 228.85, 316.64], ['F3', 228.85, 76.62], ['F4', 228.85, 106.76]];
const GHA0 = 100.765, INC = 55 * RAD, NN = Math.sqrt(GM / A_GPS ** 3);
// circular orbits, Earth-fixed axes that turn with the Earth: position t seconds after the epoch
function satPos(i, t) { const S = SLOTS[i], u = S[2] * RAD + NN * t, L = (S[1] - GHA0) * RAD - OMEGA * t, x = A_GPS * Math.cos(u), y = A_GPS * Math.sin(u); return [x * Math.cos(L) - y * Math.cos(INC) * Math.sin(L), x * Math.sin(L) + y * Math.cos(INC) * Math.cos(L), y * Math.sin(INC)]; }
const place = (lat, lon) => { const a = lat * RAD, o = lon * RAD; return [AE * Math.cos(a) * Math.cos(o), AE * Math.cos(a) * Math.sin(o), AE * Math.sin(a)]; }; // on a sphere
function azel(me, lat, lon, s) { const a = lat * RAD, o = lon * RAD, d = s.map((v, i) => v - me[i]), e = -Math.sin(o) * d[0] + Math.cos(o) * d[1], n = -Math.sin(a) * Math.cos(o) * d[0] - Math.sin(a) * Math.sin(o) * d[1] + Math.cos(a) * d[2], up = Math.cos(a) * Math.cos(o) * d[0] + Math.cos(a) * Math.sin(o) * d[1] + Math.sin(a) * d[2]; return [(Math.atan2(e, n) / RAD + 360) % 360, Math.asin(up / Math.hypot(...d)) / RAD]; }
function sky(lat, lon, t, mask) { const me = place(lat, lon), out = []; SLOTS.forEach((S, i) => { const q = azel(me, lat, lon, satPos(i, t)); if (q[1] > mask) out.push({ i, name: S[0], az: q[0], el: q[1] }); }); return out; }

/* ───── ch7: relativity ───── */
const REL = (() => {
  const ground = GM / (C * C * AE) * (1 + J2 / 2), spin = (OMEGA * AE) ** 2 / (2 * C * C);
  const grav = ground - GM / (C * C * A_GPS), v2 = GM / A_GPS / (2 * C * C);
  return { grav, spin, speed: v2, net: W0C2 - 1.5 * GM / (C * C * A_GPS) }; // fractions; net from the measured geoid constant
})();
const usDay = f => f * DAY * 1e6; // microseconds a day
const relAt = r => { const g = GM / (C * C * AE) - GM / (C * C * r), v = GM / r / (2 * C * C); return { g: usDay(g), v: usDay(v), net: usDay(g - v) }; }; // circular orbit of radius r, simple sphere at rest
const eccTerm = (e, E) => -2 * Math.sqrt(GM * A_GPS) / (C * C) * e * Math.sin(E); // seconds, IS-GPS-200 20.3.3.3.3.1
const HERE = { lat: 30, lon: 120, t: 0, mask: 10 };
function relFix(o) {
  const P = Object.assign({ mode: 'all', days: 1, e: 0.02 }, o), S = sky(HERE.lat, HERE.lon, HERE.t, HERE.mask), me = place(HERE.lat, HERE.lon), d1 = REL.net * DAY * P.days, R = rng(5);
  const d = S.map((q, k) => (P.mode === 'all' ? d1 : P.mode === 'one' ? (k === P.which || (P.which == null && k === 0) ? d1 : 0) : eccTerm(P.e, R() * 2 * Math.PI))); // seconds each satellite clock is ahead
  const told = [], rho = [];
  S.forEach((q, k) => { const now = satPos(q.i, HERE.t), r = Math.hypot(...now.map((v, j) => v - me[j])); rho.push(r - C * d[k]); told.push(satPos(q.i, HERE.t + d[k])); }); // the receiver looks up the orbit at the time the clock shows
  const X = solve(told, rho, me.map(v => v * 1.01).concat(0)); // clock unknown: receiver minus satellites, as a length
  return { n: S.length, shift: Math.max(...d.map(v => Math.abs(v * C))), err: Math.hypot(...X.x.map((v, j) => v - me[j])), clock: X.b, d, res: Math.sqrt(X.res.reduce((s, v) => s + v * v, 0) / Math.max(1, S.length - 4)), late: -X.b / C };
}

/* ───── ch8: through a tunnel ─────
   A straight road along x. Per axis: state [position, speed], a motion sensor with a constant error (bias) and noise,
   satellite fixes once a second outside the tunnel, blended by a Kalman filter. */
function tunnel(o) {
  const P = Object.assign({ len: 600, v: 15, bias: 0.02, fix: 5, imu: true, map: false, beacon: false, seed: 3 }, o), dt = 0.2, t0 = 60, g = gauss(rng(P.seed));
  // the true drive: steady, then traffic inside the tunnel: brake at 1 m/s² for 9 s, crawl for 20 s, speed up again
  const acc = t => (t >= t0 + 6 && t < t0 + 15 ? -1 : t >= t0 + 35 && t < t0 + 44 ? 1 : 0);
  const road = [0]; let vt = P.v, t1 = null; for (let k = 1; t1 === null || k * dt <= t1 + 40; k++) { const a = acc((k - 1) * dt + 1e-9); road.push(road[k - 1] + vt * dt + 0.5 * a * dt * dt); vt += a * dt; if (t1 === null && road[k] >= P.v * t0 + P.len) t1 = k * dt; }
  const q = P.imu ? 0.06 : 1.0; // how far the filter trusts its prediction, m/s² per √s
  const ax = () => ({ x: 0, v: 0, p: [25, 0, 4] }), A = [ax(), ax()]; A[0].v = P.v;
  const up = (s, z, r) => { const S = s.p[0] + r * r, k0 = s.p[0] / S, k1 = s.p[1] / S, d = z - s.x; s.x += k0 * d; s.v += k1 * d; s.p = [s.p[0] * (1 - k0), s.p[1] * (1 - k0), s.p[2] - k1 * s.p[1]]; };
  const tr = []; let done = false, worst = [0, 0], next = 1;
  for (let k = 0; k < road.length; k++) {
    const t = k * dt, X = road[k], dark = t > t0 && t < t1;
    if (k) A.forEach((s, i) => { const a = P.imu ? (i ? 0 : acc(t - dt + 1e-9)) + P.bias * (i ? 0.6 : 1) + 0.02 * g() : 0, [a0, b0, c0] = s.p, Q = q * q; s.x += s.v * dt + 0.5 * a * dt * dt; s.v += a * dt; s.p = [a0 + 2 * dt * b0 + dt * dt * c0 + Q * dt ** 3 / 3, b0 + dt * c0 + Q * dt * dt / 2, c0 + Q * dt]; });
    if (t >= next - 1e-9) { next++; const n0 = g(), n1 = g(); if (!dark) { up(A[0], X + P.fix * n0, P.fix); up(A[1], P.fix * n1, P.fix); } if (P.map) up(A[1], 0, 2); }
    if (P.beacon && !done && t >= (t0 + t1) / 2) { done = true; up(A[0], X + 1.2, 3); up(A[1], -0.8, 3); }
    const e = [A[0].x - X, A[1].x]; if (dark) worst = worst.map((w, i) => Math.max(w, Math.abs(e[i]))); tr.push({ t, X, dark, ex: e[0], ey: e[1], sx: Math.sqrt(A[0].p[0]), sy: Math.sqrt(A[1].p[0]) });
  }
  const last = tr.filter(r => r.dark).pop(), open = tr.filter(r => r.t > 20 && r.t < t0), rms = Math.sqrt(open.reduce((s, r) => s + r.ex ** 2 + r.ey ** 2, 0) / open.length);
  return { tr, t0, t1, worst, last, rms, secs: t1 - t0 };
}

return { C, GM, AE, W0C2, A_GPS, L1, L5, DAY, OMEGA, REL, fmt, rng, gauss, inv, normal, lsq, solve, PLANE, planeGuess, caBits, code, cn0, snr, chipSd, correlate, CHIP, row, dop, ellipse, K95, fixes, SKIES, TEC1, slant, IF, KP, budget, dualFlip, CROSS, ALONG, rays, street, SLOTS, satPos, place, azel, sky, usDay, relAt, eccTerm, HERE, relFix, tunnel };
});
