/* Why things keep spinning: pure models, no text. Works in the page (window.SpinModels) and in node. */
(function (root, make) { const m = make(); if (typeof module === 'object' && module.exports) module.exports = m; else root.SpinModels = m; })(typeof self !== 'undefined' ? self : this, () => {
'use strict';
const G = 9.8, TAU = 2 * Math.PI, DEG = Math.PI / 180;

function fmt(x, d) {
  if (!isFinite(x)) return '—';
  const s = Math.abs(x).toFixed(d), [i, f] = s.split('.'), neg = x < 0 && Number(s) !== 0;
  return (neg ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : '');
}
const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
const sup = n => String(n).split('').map(c => SUP[c]).join('');
function sci(x, d) { if (x === 0) return '0'; let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (Number(Math.abs(m).toFixed(d)) >= 10) { m /= 10; e++; } return fmt(m, d) + ' × 10' + sup(e); }

/* ── ch2, ch4: a body built from equal beads; k = layers. r in units of the radius ── */
const FACTOR = { ring: 1, disc: 1 / 2, rod: 1 / 3 };                  // I / (M R²); the rod turns about its middle and R is half its length
function beads(shape, k) {
  const out = [];
  if (shape === 'ring') for (let i = 0; i < 6 * k; i++) out.push([1, i / (6 * k) * TAU]);
  else if (shape === 'rod') for (let j = -k; j <= k; j++) out.push([Math.abs(j) / k, j < 0 ? Math.PI : 0]);
  else { out.push([0, 0]); for (let j = 1; j <= k; j++) for (let i = 0; i < 6 * j; i++) out.push([j / k, i / (6 * j) * TAU]); }
  return out;
}
const sumBeads = (list, M, R) => list.reduce((s, b) => s + M / list.length * (b[0] * R) ** 2, 0);

/* a falling weight turns the body by a string round a hub of radius h */
const WHEEL = { M: 2, R: 0.3, drop: 1 };
function wheel({ I, m, h, drop = WHEEL.drop }) {
  const alpha = m * G * h / (I + m * h * h), a = alpha * h, T = m * (G - a);
  return { alpha, a, T, torque: T * h, time: Math.sqrt(2 * drop / a), at: t => { const w = alpha * t; return { w, turn: alpha * t * t / 2, fall: a * t * t / 2, lost: m * G * a * t * t / 2, wheel: I * w * w / 2, weight: m * (w * h) ** 2 / 2 }; } };
}

/* ── ch3: a person on a frictionless turntable holding two weights ── */
const ARMS = { I0: 0.605, m: 3.43, out: 0.36, in: 0.12 };              // set so that I runs from 1.49 to 0.70 kg m², the means of five measured quadruple toe loops
const TOE = { contact: [1.56, 1.67, 1.56, 1.40, 1.28], flight: [0.67, 0.81, 0.85, 0.60, 0.59] };   // Knoll & Seidel 2015, table 1
const mean = a => a.reduce((s, v) => s + v, 0) / a.length;
const armI = r => ARMS.I0 + 2 * ARMS.m * r * r;
function person(rev) { const r = ARMS.out, w = rev * TAU; return { phi: 0, w, r, v: 0, W: 0, L0: armI(r) * w, E0: armI(r) * w * w / 2, held: true, t: 0 }; }
function pullArms(s, target, dt) {                                    // the arms follow the target like a damped spring; ω and the arms' work are integrated, not solved for
  if (!s.held) { s.phi += s.w * dt; s.t += dt; return s; }
  const K = 36, D = 12, f = ([phi, w, r, v]) => { const acc = K * (target - r) - D * v, dI = 4 * ARMS.m * r * v; return [w, -dI * w / armI(r), v, acc, -2 * ARMS.m * (r * w * w - acc) * v]; };
  const y = [s.phi, s.w, s.r, s.v, s.W], add = (a, b, c) => a.map((q, i) => q + b[i] * c);
  const a = f(y), b = f(add(y, a, dt / 2)), c = f(add(y, b, dt / 2)), d = f(add(y, c, dt));
  [s.phi, s.w, s.r, s.v, s.W] = y.map((q, i) => q + dt / 6 * (a[i] + 2 * b[i] + 2 * c[i] + d[i])); s.t += dt; return s;
}
const armsState = s => { const I = s.held ? armI(s.r) : ARMS.I0; return { I, L: I * s.w, E: I * s.w * s.w / 2 + (s.held ? ARMS.m * s.v * s.v : 0), rev: s.w / TAU }; };

/* ── ch5: rolling without slipping. k = I / (M R²) ── */
const ROLL = { ring: 1, hollow: 2 / 3, disc: 1 / 2, ball: 2 / 5 };
function roll({ k, deg, M = 1, R = 0.1, len = 2 }) {
  const I = k * M * R * R, a = M * G * Math.sin(deg * DEG) / (M + I / (R * R)), v = Math.sqrt(2 * a * len);
  return { a, time: Math.sqrt(2 * len / a), v, spinShare: k / (1 + k), grip: Math.tan(deg * DEG) * k / (1 + k) };
}

/* ── ch6, ch7: a top on a stand. State y = [axis n, angular momentum L about the pivot] in the room's frame, z up.
      dn/dt = L × n / I1 ; dL/dt = arm × weight. No angles, so nothing breaks when the axis is upright ── */
const TOP = { M: 0.3, R: 0.05, l: 0.05 };                             // OpenStax University Physics 1, example 11.10
TOP.I3 = TOP.M * TOP.R ** 2 / 2; TOP.I1 = TOP.M * TOP.R ** 2 / 4 + TOP.M * TOP.l ** 2; TOP.tip = TOP.M * G * TOP.l;
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
function topRate(y) { const n = y.slice(0, 3), L = y.slice(3), dn = cross(L, n).map(v => v / TOP.I1), dL = cross(n.map(v => v * TOP.l), [0, 0, -TOP.M * G]); return [...dn, ...dL]; }
function topStep(y, dt) { const add = (b, c) => y.map((q, i) => q + b[i] * c), a = topRate(y), b = topRate(add(a, dt / 2)), c = topRate(add(b, dt / 2)), d = topRate(add(c, dt)); return y.map((q, i) => q + dt / 6 * (a[i] + 2 * b[i] + 2 * c[i] + d[i])); }
const fast = rev => TOP.tip / (TOP.I3 * rev * TAU);                    // precession, fast-spin formula, rad/s; the sign follows the spin
function steady(rev, deg) { const s = rev * TAU, c = Math.cos(deg * DEG), q = (TOP.I3 * s) ** 2 - 4 * TOP.I1 * TOP.tip * c; if (q < 0 || s === 0) return null; if (Math.abs(c) < 1e-9) return fast(rev); return (TOP.I3 * s - Math.sign(s) * Math.sqrt(q)) / (2 * TOP.I1 * c); }
function topStart({ rev, deg, push }) {
  const c = Math.cos(deg * DEG), n = [Math.sin(deg * DEG), 0, c], p = push ? steady(rev, deg) : 0, L = n.map((v, i) => TOP.I3 * rev * TAU * v + TOP.I1 * (p || 0) * ((i === 2 ? 1 : 0) - c * v));
  return { y: [...n, ...L], rev, deg, t: 0, phi: 0, steady: !!p, max: deg, min: deg, fallen: false, first: null };
}
function topKeep(y) { const n = y.slice(0, 3), L = y.slice(3), Ln = dot(L, n), L2 = dot(L, L); return { E: Ln * Ln / (2 * TOP.I3) + (L2 - Ln * Ln) / (2 * TOP.I1) + TOP.tip * n[2], Lz: L[2], Ln, len: Math.sqrt(dot(n, n)) }; }
const tilt = y => Math.acos(Math.max(-1, Math.min(1, y[2] / Math.hypot(y[0], y[1], y[2])))) / DEG;
const DT = 1 / 2000;
function topRun(s, time) {                                            // advances s; stops when the axle is level
  let n = Math.round(time / DT);
  while (n-- > 0 && !s.fallen) { const a = Math.atan2(s.y[1], s.y[0]); s.y = topStep(s.y, DT); s.t += DT; let d = Math.atan2(s.y[1], s.y[0]) - a; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; s.phi += d; const q = tilt(s.y); s.max = Math.max(s.max, q); s.min = Math.min(s.min, q); if (q >= 90) s.fallen = true; }
  return s;
}
const support = s => { const v = topRate(s.y)[2] * TOP.l, v0 = 0; return s.t ? 1 + (v - v0) / (G * s.t) : 1; };     // average upward push of the stand / weight; it starts with no up-and-down speed
const sleepRev = Math.sqrt(4 * TOP.I1 * TOP.tip) / TOP.I3 / TAU;      // below this an upright top is unstable

/* ── ch8: two halves joined by a twisting waist, total angular momentum zero ── */
const CAT = { limit: 90 };
const cat = () => ({ f: 0, b: 0, fin: true, bin: false, L: 0, turns: 0 });
function twist(s, d, a) {                                             // change the twist f − b by d degrees; legs out: moment a, legs in: 1
  const I1 = s.fin ? 1 : a, I2 = s.bin ? 1 : a, df = d * I2 / (I1 + I2), db = -d * I1 / (I1 + I2);
  s.f += df; s.b += db; s.L += I1 * df + I2 * db; return s;
}
const cycleGain = a => 2 * CAT.limit * (a - 1) / (a + 1);

/* ── ch10: the Earth ── */
// yearly mean of (length of day − 86,400 s) in ms, IERS C04 series read 24 December 2026; 2026 is 1 January to 23 November
const LOD = [1.305, 1.526, 1.945, 2.196, 2.432, 2.365, 2.486, 2.672, 2.709, 2.905, 3.125, 3.044, 2.716, 2.691, 2.901, 2.779, 2.879, 2.613, 2.299, 2.154, 2.164, 2.279, 1.521, 1.445, 1.238, 1.363, 1.312, 1.52, 1.945, 2.038, 2.219, 2.364, 2.194, 2.311, 1.821, 1.839, 1.375, 0.99, 0.717, 0.572, 0.476, 0.274, 0.312, 0.432, 0.824, 0.851, 0.873, 0.804, 0.698, 0.762, 0.831, 1.025, 0.994, 1.255, 1.341, 1.027, 0.692, 0.387, -0.004, -0.179, -0.249, -0.079, -0.103, -0.077, 0.478];
const PRECESS = 25771.5;                                              // years, NASA
const inertiaPart = ms => ms / 86400e3;                               // share by which I must grow to lengthen the day by ms, at constant angular momentum

/* ── ch11: glitches of the Vela pulsar ── */
// [MJD, Δν/ν in 10⁻⁹], Jodrell Bank glitch catalogue read 24 December 2026
const VELA = [[40280, 2340], [41192, 2050], [41312, 12], [42683, 1990], [43693, 3060], [44888.4, 1145], [45192, 2050], [46257.228, 1601], [47519.8036, 1805], [48457.382, 2715], [48550, 5.55], [49559, 835], [49591.2, 199], [50369.345, 2110], [51457, 38], [51559.319, 3085.72], [53193, 2100], [53960, 2620], [55408.8, 1940], [56556, 3100], [56922, 0.4], [57734.485, 1431], [58515.5929, 2501.2], [59417.2108, 1260], [59479, 0.2], [60429.9, 2396]];
const NU = 11.183, NUDOT = 1.554e-11, YR = 365.25 * 86400;             // Hz, Hz/s (Zubieta and others 2025), s
const yearOf = mjd => 2000 + (mjd - 51544.5) / 365.25, NOW = 2026.98;
function velaSteps() { let s = 0; return VELA.map(([d, x]) => { s += x * 1e-9 * NU; return [yearOf(d), s]; }); }
const velaShare = () => { const s = velaSteps(), n = s.length - 1; return (s[n][1] - s[0][1]) / ((s[n][0] - s[0][0]) * YR) / NUDOT; };   // the first glitch settles a debt run up before anyone was watching
function star({ share, lag }) {                                       // lag in mHz: how far ahead the hidden part may get before it lets go
  const T0 = yearOf(VELA[0][0]), wait = lag * 1e-3 / NUDOT / YR, size = share * lag * 1e-3, steps = []; let s = 0;
  for (let i = 0; T0 + i * wait <= NOW; i++) { s += size; steps.push([T0 + i * wait, s]); }
  return { wait, size, steps, slope: size / (wait * YR) };
}
const undone = x => x * 1e-9 * NU / NUDOT / 86400;                    // days of slowing undone by a glitch

return { G, TAU, DEG, fmt, sci, sup, mean, FACTOR, beads, sumBeads, WHEEL, wheel, ARMS, TOE, armI, person, pullArms, armsState, ROLL, roll, TOP, cross, dot, topRate, topStep, fast, steady, topStart, topKeep, topRun, tilt, support, sleepRev, DT, CAT, cat, twist, cycleGain, LOD, PRECESS, inertiaPart, VELA, NU, NUDOT, YR, yearOf, NOW, velaSteps, velaShare, star, undone };
});
