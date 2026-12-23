/* How science decides: every number on the page that is computed. No text. */
(function (root) {
'use strict';
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
function fmt(x, d) {
  if (!isFinite(x)) return '–';
  let s = Math.abs(x).toFixed(d); const neg = x < 0 && Number(s) !== 0;
  const p = s.split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ','); s = p.join('.');
  return (neg ? '−' : '') + s;
}

/* ch1: a claim about the sum of two ordinary dice. It allows lo..hi and forbids the rest. A failure is excused with chance `excuse`. */
function claim(o) {
  const { lo, hi, n, excuse } = { lo: 6, hi: 8, n: 10, excuse: 0, ...o };
  let forbidden = 0;
  for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (a + b < lo || a + b > hi) forbidden++;
  const each = forbidden / 36 * (1 - excuse);
  return { forbidden, allowed: 36 - forbidden, each, survive: Math.pow(1 - each, n), caught: 1 - Math.pow(1 - each, n) };
}

/* ch3: slow turning of an orbit's near point, in seconds of arc per century. */
const SUN = 332946;                      // solar mass in Earth masses
// a (AU), e: JPL approximate elements. obs, err: extra turning left over by Newtonian theory, arcsec per century (Duncombe 1956, as tabulated by Wells 2011,
// arXiv 1106.1568, Table 2), independent of general relativity. left: what remains beyond general relativity in modern data (Pitjeva & Pitjev 2013, Table 4, mas/yr / 10)
const PL = {
  mercury: { a: 0.38709927, e: 0.20563593, obs: 43.11, err: 0.45, left: -0.0020 },
  venus: { a: 0.72333566, e: 0.00677672, obs: 8.4, err: 4.8, left: 0.0026 },
  earth: { a: 1.00000261, e: 0.01671123, obs: 5.0, err: 1.2, left: 0.00019 }
};
const WITHIN = 2;                        // my setting: a prediction "fits" within twice the quoted error
const AS = 180 * 3600 / Math.PI;         // arcseconds in a radian
const orbits = p => 100 / Math.pow(p.a, 1.5);                       // turns per century (Kepler's third law)
// GR: 6 pi GM / (c^2 a (1 - e^2)) per turn; GM_sun / (c^2 AU) = 9.870628e-9
const GMC = 1476.625 / 1.495978707e11;
const obs = p => p.obs;
const gr = p => 6 * Math.PI * GMC / (p.a * (1 - p.e * p.e)) * AS * orbits(p);
// Force ~ 1 / r^(2 + d): the near point advances by pi*d radians per turn (small d, leading order in eccentricity)
const exponent = (p, d) => Math.PI * d * AS * orbits(p);
function agm(a, b) { for (let i = 0; i < 30 && Math.abs(a - b) > 1e-15 * a; i++) { const m = (a + b) / 2; b = Math.sqrt(a * b); a = m; } return a; }
// Mean of 1/distance from a point at r to a uniform ring of radius s in the same plane: 1 / AGM(r + s, |r - s|)
const ring = (r, s) => 1 / agm(r + s, Math.abs(r - s));
function meanRing(p, e, s, N = 128) {     // average over one turn of the planet, equal steps in eccentric anomaly
  let t = 0; for (let i = 0; i < N; i++) { const c = 1 - e * Math.cos(2 * Math.PI * (i + 0.5) / N); t += c * ring(p.a * c, s); } return t / N;
}
// A small unseen planet (mass m in Earth masses, circular orbit at s AU), averaged over many turns
function hidden(p, s, m) {
  const h = 1e-3, e = p.e, d = (meanRing(p, e + h, s) - meanRing(p, e - h, s)) / (2 * h);
  const n = 2 * Math.PI * orbits(p);      // radians per century
  return m / SUN * n * p.a * Math.sqrt(1 - e * e) / e * d * AS;
}
function orbit(o) {
  const { kind, s, m, d } = { kind: 'planet', s: 0.2, m: 0.03, d: 1.6e-7, ...o }, out = {};
  let miss = 0;
  for (const k of Object.keys(PL)) {
    const p = PL[k], v = kind === 'gr' ? gr(p) : kind === 'law' ? exponent(p, d) : hidden(p, s, m), z = (v - obs(p)) / p.err, fits = Math.abs(z) <= WITHIN;
    out[k] = { v, z, fits }; if (!fits) miss++;
  }
  return { ...out, miss, fits: 3 - miss };
}
const massFor = (s, target = obs(PL.mercury)) => target / hidden(PL.mercury, s, 1);

/* ch4: how well each theory predicted a measurement x with error sd. Two theories name one value, the third allows 0..W equally. */
const EINSTEIN = 1.75, HALF = 0.875;
const PE = 0.6744897501960817;           // probable error = 0.6745 standard deviations; 0.12, 0.30 and 0.10 below are divided by it and rounded
const PLATES = {
  sobral: { x: 1.98, sd: 0.18 }, principe: { x: 1.61, sd: 0.44 }, astro: { x: 0.93, sd: 0.15 }, astro79: { x: 1.55, sd: 0.34 }
};
const gauss = (x, m, s) => Math.exp(-(x - m) * (x - m) / (2 * s * s)) / (s * Math.sqrt(2 * Math.PI));
function erf(x) {                         // series for small x, continued fraction beyond
  const a = Math.abs(x); let r;
  if (a < 3) { let t = a, s = a; for (let k = 1; k < 120; k++) { t *= -a * a / k; s += t / (2 * k + 1); } r = 2 / Math.sqrt(Math.PI) * s; }
  else { let f = 0; for (let k = 60; k > 0; k--) f = k / 2 / (a + f); r = 1 - Math.exp(-a * a) / Math.sqrt(Math.PI) / (a + f); }
  return x < 0 ? -r : r;
}
const Phi = z => (1 + erf(z / Math.SQRT2)) / 2;
function tail(z) {                        // chance of more than z standard deviations, z > 0, accurate far out
  if (z < 3) return 1 - Phi(z);
  let f = 0; for (let k = 80; k > 0; k--) f = k / (z + f); return Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI) / (z + f);
}
const between = (a, b) => (a > 0 ? tail(a) - tail(b) : b < 0 ? tail(-b) - tail(-a) : 1 - tail(Math.max(b, 0)) - tail(Math.max(-a, 0)));
function light(o) {
  const { x, sd, W } = { ...PLATES.sobral, W: 5, ...o };
  const full = gauss(x, EINSTEIN, sd), half = gauss(x, HALF, sd), vague = between((x - W) / sd, x / sd) / W, t = full + half + vague;
  return { full, half, vague, share: { full: full / t, half: half / t, vague: vague / t }, overVague: full / vague, overHalf: Math.exp(((x - HALF) ** 2 - (x - EINSTEIN) ** 2) / (2 * sd * sd)) };
}

/* ch5: planets known in 1766, numbered from the Sun with place 5 left empty; curves are fitted to ln(distance). */
const KNOWN = [[1, 0.38709927], [2, 0.72333566], [3, 1.00000261], [4, 1.52371034], [6, 5.202887], [7, 9.53667594]];
const LATER = { ceres: [5, 2.77], uranus: [8, 19.18916464], neptune: [9, 30.06992276] };
const bode = k => 0.4 + (k === 1 ? 0 : 0.3 * Math.pow(2, k - 2));
function polyfit(deg) {                   // least squares by Gram-Schmidt on the points themselves
  const xs = KNOWN.map(p => p[0]), y = KNOWN.map(p => Math.log(p[1])), Q = [];
  const dot = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0);
  for (let d = 0; d <= deg; d++) {
    let c = Array(deg + 1).fill(0); c[d] = 1;
    const val = c2 => xs.map(x => c2.reduceRight((s, v) => s * (x - 4) + v, 0));
    for (let r = 0; r < 2; r++) for (const q of Q) { const k = dot(val(c), q.v); c = c.map((v, i) => v - k * q.c[i]); }
    const L = Math.sqrt(dot(val(c), val(c))); c = c.map(v => v / L); Q.push({ c, v: val(c) });
  }
  const coef = Array(deg + 1).fill(0); for (const q of Q) { const k = dot(y, q.v); q.c.forEach((v, i) => { coef[i] += k * v; }); }
  return x => Math.exp(coef.reduceRight((s, v) => s * (x - 4) + v, 0));
}
function planets(o) {
  const { rule } = { rule: 1, ...o }, f = rule === 'bode' ? bode : polyfit(Number(rule));
  const off = (k, a) => Math.exp(Math.abs(Math.log(f(k) / a))) - 1;   // 0.05 = too large or too small by a factor of 1.05
  const past = KNOWN.map(([k, a]) => off(k, a)), out = {};
  for (const n of Object.keys(LATER)) { const [k, a] = LATER[n]; out[n] = { v: f(k), a, off: off(k, a) }; }
  return { f, knobs: rule === 'bode' ? 3 : Number(rule) + 1, past: Math.max(...past), ...out };
}

/* ch8: Zollman's network model. Method B works with chance 0.5 + eps, A is known to work half the time; agents test B only while they believe in it. */
const NETS = ['ring', 'all'];
function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function normal(r) { let u = 0; while (u === 0) u = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r()); }
const links = (net, n, i) => (net === 'all' ? [...Array(n).keys()] : [...new Set([(i + n - 1) % n, i, (i + 1) % n])]);
function community(o, r) {
  const { net, n, eps, trials } = { net: 'all', n: 10, eps: 0.001, trials: 1000, ...o };
  const L = Array.from({ length: n }, () => { const p = clamp(r(), 1e-9, 1 - 1e-9); return Math.log(p / (1 - p)); });   // log-odds that B is better
  const nb = Array.from({ length: n }, (_, i) => links(net, n, i)), w = Math.log((0.5 + eps) / (0.5 - eps)), TOP = Math.log(0.9999 / 0.0001);
  const mean = trials * (0.5 + eps), sd = Math.sqrt(trials * (0.25 - eps * eps)), ev = Array(n).fill(0);
  const S = { L, round: 0, done: null, tests: 0, step() {
    if (S.done) return;
    for (let i = 0; i < n; i++) { if (L[i] > 0) { const k = clamp(Math.round(mean + sd * normal(r)), 0, trials); ev[i] = (2 * k - trials) * w; S.tests++; } else ev[i] = 0; }
    for (let i = 0; i < n; i++) for (const j of nb[i]) L[i] += ev[j];
    S.round++; S.check();
  }, check() { if (L.every(x => x <= 0)) S.done = 'wrong'; else if (L.every(x => x > TOP)) S.done = 'right'; } };
  S.check(); return S;
}
function many(o, runs, seed) {
  const r = rng(seed); let right = 0, rounds = 0;
  for (let k = 0; k < runs; k++) { const S = community(o, r); while (!S.done && S.round < 200000) S.step(); if (S.done === 'right') { right++; rounds += S.round; } }
  return { right: right / runs, rounds: right ? rounds / right : 0 };
}
const SIZES = [3, 4, 5, 6, 7, 8, 9, 10, 11], EDGES = [0.001, 0.002, 0.005, 0.01, 0.025];
const TABLE = root.NetworkTable || (typeof require === 'function' ? safeTable() : null);
function safeTable() { try { return require('./networks.js'); } catch (e) { return null; } }
const network = (net, n, eps) => { const [right, rounds] = TABLE.cells[net][EDGES.indexOf(eps)][SIZES.indexOf(n)]; return { right, rounds }; };

const Mo = { clamp, fmt, claim, SUN, PL, WITHIN, obs, gr, exponent, hidden, orbit, massFor, ring, orbits, EINSTEIN, HALF, PE, PLATES, gauss, Phi, light, KNOWN, LATER, bode, planets, NETS, SIZES, EDGES, rng, community, many, network };
if (typeof module !== 'undefined' && module.exports) module.exports = Mo; else root.ScienceModels = Mo;
})(typeof window !== 'undefined' ? window : globalThis);
