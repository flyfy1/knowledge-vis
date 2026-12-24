/* Models for "How Were the Pyramids Built?". Pure functions, no text. SI units; angles in degrees; compass errors in arcminutes. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.PyramidModels = make(); })(typeof self !== 'undefined' ? self : this, () => {
'use strict';
const g = 9.81, CUBIT = 0.5236, BASE = 440 * CUBIT, HIGH = 280 * CUBIT, VOL = BASE * BASE * HIGH / 3, RISE = HIGH / (BASE / 2);
const BLOCKS = 2.3e6, STONE = 2500;                      // the usual block count (nobody has counted), and Tallet's figure for limestone, kg per cubic metre
const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), rad = a => a * Math.PI / 180;
function fmt(x, d = 0) { const s = Math.abs(x).toFixed(d), [a, b] = s.split('.'); return (x < 0 && Number(s) !== 0 ? '−' : '') + a.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (b ? '.' + b : ''); }
function rng(seed) { let s = (seed * 7919 + 12345) % 2147483647; if (s <= 0) s += 2147483646; const r = () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; for (let i = 0; i < 5; i++) r(); return r; }
const normal = r => Math.sqrt(-2 * Math.log(r())) * Math.cos(2 * Math.PI * r());

/* ── the solid ── */
const mass = (rho = STONE) => VOL * rho;
const below = h => 1 - Math.pow(1 - clamp(h / HIGH, 0, 1), 3);                         // share of the stone below height h
const heightAt = f => HIGH * (1 - Math.cbrt(1 - clamp(f, 0, 1)));                       // height reached when a share f of the stone is in place
const lift = m => m * g * HIGH / 4;                                                      // work against gravity: the centre of mass sits at a quarter of the height
const liftBelow = h => { const k = clamp(h / HIGH, 0, 1); return 12 * (k * k / 2 - 2 * k * k * k / 3 + k * k * k * k / 4); }; // share of that work done below h

/* ── the sledge: friction read by eye off Fig. 5 of Fall and others 2014 [water share, sliding friction] ── */
const SAND = {
  iso: [[0, .54], [.014, .45], [.021, .357], [.029, .333], [.036, .328], [.055, .31], [.082, .342], [.103, .382], [.133, .492]],
  iran: [[0, .57], [.015, .54], [.032, .495], [.037, .488], [.05, .427], [.059, .487], [.066, .55], [.074, .597], [.081, .613], [.087, .623]],
  nem: [[0, .52], [.015, .51], [.02, .493], [.029, .462], [.042, .485], [.056, .507], [.077, .525], [.111, .58], [.148, .582]],
};
const wettest = k => SAND[k][SAND[k].length - 1][0];
function mu(k, w) { const p = SAND[k]; if (w <= p[0][0]) return p[0][1]; for (let i = 1; i < p.length; i++) if (w <= p[i][0]) { const [a, b] = p[i - 1], [c, d] = p[i]; return b + (d - b) * (w - a) / (c - a); } return p[p.length - 1][1]; }
function haul({ t = 2.5, m = 0.31, slope = 0, pull = 300 }) { const W = t * 1000 * g, a = rad(slope), drag = m * Math.cos(a) * W, climb = Math.sin(a) * W; return { drag, climb, force: drag + climb, crew: Math.ceil((drag + climb) / pull - 1e-9) }; }
const overhead = (m, slope) => m / Math.tan(rad(slope));                                // friction work on a ramp, as a multiple of the lifting work

/* ── ramps: volumes by slicing ── */
const half = z => (BASE / 2) * (1 - z / HIGH);                                           // half the width of the pyramid at height z
// straight ramp at right angles to one face, up to height h; the sides lean outwards by `lean` metres per metre of height
function straight({ h, slope, w, lean }) {
  const k = Math.tan(rad(slope)), back = h / RISE, L = h / k, n = 4000, dx = L / n; let v = 0;   // x runs outwards from the face at height h
  for (let i = 0; i < n; i++) { const x = (i + .5) * dx, top = h - x * k, face = Math.max(0, h - x * RISE), d = Math.max(0, top - face); v += (w * d + lean * d * d) * dx; }
  return { vol: v, len: L / Math.cos(rad(slope)), out: L - back, turns: 0 };
}
// one lane winding round the four faces and climbing from z0 to h; returns length, corners and the height of the lane one lap earlier
function wind(z0, h, slope, each) {
  const k = Math.tan(rad(slope)), step = 2; let z = z0, along = -half(z0), len = 0, turns = 0; const rec = [];
  while (z < h - 1e-9) {
    const b = half(z); rec.push([along, z, turns]); if (each) each(z, step);
    along += step; len += step; z += step * k; if (along >= b) { turns++; along = -half(z); }
    if (len > 60000) break;
  }
  return { len: len / Math.cos(rad(slope)), turns, rec };
}
// ramp wrapped round the outside, carried on fill down to the lap below (or the ground); outer side parallel to the face
function wrapped({ h, slope, w }) { let v = 0; const k = Math.tan(rad(slope)); const r = wind(0, h, slope, (z, s) => { const lap = 8 * half(z) * k; v += w * Math.min(z, lap) * s; }); return { vol: v, len: r.len, turns: r.turns, path: r.rec, out: 0 }; }
// a lane left out of the outer courses and filled in later: nothing is added, `later` is the stone that has to wait
const LANE = { w: 3.8, h: 5.7 };
function edge({ h, slope }) { const r = wind(0, h, slope); return { vol: 0, len: r.len, turns: r.turns, path: r.rec, out: 0, later: r.len * LANE.w * LANE.h }; }
// straight ramp for the lowest 43 m, then a lane inside the body
const LOW = 43;
function inside({ h, slope, w, lean }) { const a = straight({ h: Math.min(h, LOW), slope, w, lean }); if (h <= LOW) return { ...a, low: a.vol }; const r = wind(LOW, h, slope); return { vol: a.vol, len: a.len + r.len, turns: r.turns, path: r.rec, out: a.out }; }
const DESIGNS = { straight, wrapped, inside, edge };
const ramps = o => Object.fromEntries(Object.entries(DESIGNS).map(([k, f]) => { const r = f(o); return [k, { ...r, share: r.vol / VOL }]; }));

/* ── block traffic ── */
function traffic({ years = 20, days = 365, hours = 10, lanes = 1, gap = 2, seed = 1 }) {       // gap: minutes between two sledges on one lane
  const perDay = BLOCKS / (years * days), every = hours * 60 / perDay, cap = lanes / gap, busy = 1 / (every * cap), full = BLOCKS / (cap * 60 * hours * days);
  const r = rng(seed), T = hours * 60, free = Array(lanes).fill(0), out = []; let t = 0, wait = 0, n = 0, most = 0; const inQ = [];
  for (;;) { t += -Math.log(r()) * every; if (t >= T) break; let i = 0; for (let j = 1; j < lanes; j++) if (free[j] < free[i]) i = j; const s = Math.max(t, free[i]); free[i] = s + gap * (0.5 + r()); wait += s - t; n++; inQ.push([t, s]); }
  for (let m = 0; m <= T; m += Math.max(1, T / 240)) { let q = 0; for (const [a, b] of inQ) if (a <= m && b > m) q++; out.push([m, q]); most = Math.max(most, q); }
  return { perDay, every, busy, full, wait: n ? wait / n : 0, most, day: out, n, rule: busy < 1 ? 1 / (1 - busy) : Infinity };
}

/* ── finding north and levelling ── */
const SIDES = 4 * BASE, SURVEY = { meidum: -24.4, bent: -10.2, red: -8.7, khufu: -3.6, khafre: -5.7, menkaure: 14.1 };  // mean errors, arcmin (Dash 2017, table 3)
const arcmin = x => Math.atan(x) * 180 / Math.PI * 60;
const oneSight = (mm, L) => arcmin(Math.SQRT2 * mm / 1000 / L);                          // two marks, each off by mm sideways, L metres apart
function north({ mm, L, n, bias, seed = 1 }) { const one = oneSight(mm, L), rand = one / Math.sqrt(n), r = rng(seed), shots = Array.from({ length: n }, () => bias + one * normal(r)); return { one, rand, shots, mean: shots.reduce((a, b) => a + b, 0) / n, both: Math.hypot(rand, bias), off: Math.tan(rad(Math.abs(bias) / 60)) * BASE }; }
const sideways = am => Math.tan(rad(am / 60)) * BASE;                                    // metres off at the far end of one side
const level = ({ step, mm }) => { const n = Math.round(SIDES / step); return { n, err: mm * Math.sqrt(n) }; };

/* ── people: everything the reader can change, and a spread from being unsure ── */
const PLAN = { years: 20, days: 300, kj: 450, sand: 'wet', slope: 6, dist: 500, quarry: 0.283, set: 5.3, help: 1 };  // quarry: stones per quarry worker per day; set: worker-days per stone
function people(o) {
  const p = { ...PLAN, ...o }, m = mass(), f = p.mu || mu('iso', p.sand === 'dry' ? 0 : 0.055), up = lift(m), ramp = up * overhead(f, p.slope), flat = m * g * f * p.dist, span = p.years * p.days;
  const haulers = (up + ramp + flat) / (p.kj * 1000) / span, cutters = BLOCKS / p.quarry / span, setters = BLOCKS * p.set / span, site = haulers + cutters + setters;
  return { up, ramp, flat, work: up + ramp + flat, haulers, cutters, setters, site, all: site * (1 + p.help) };
}
// each uncertain input is multiplied by a random factor; nine in ten factors lie between 1/(1+unsure) and 1+unsure
function spread(o, unsure, seed = 1, N = 3000) {
  const p = { ...PLAN, ...o }, r = rng(seed), s = Math.log(1 + unsure) / 1.645, k = () => Math.exp(s * normal(r)), f0 = mu('iso', p.sand === 'dry' ? 0 : 0.055), v = [];
  for (let i = 0; i < N; i++) v.push(people({ ...p, kj: p.kj * k(), mu: f0 * k(), quarry: p.quarry * k(), set: p.set * k(), help: p.help * k() }).all);
  v.sort((a, b) => a - b); const q = x => v[Math.min(N - 1, Math.floor(x * N))]; const u = 1 + unsure;
  return { v, lo: q(.05), mid: q(.5), hi: q(.95), worst: people({ ...p, kj: p.kj / u, mu: f0 * u, quarry: p.quarry / u, set: p.set * u, help: p.help * u }).all, best: people({ ...p, kj: p.kj * u, mu: f0 / u, quarry: p.quarry * u, set: p.set / u, help: p.help / u }).all };
}
return { g, CUBIT, BASE, HIGH, VOL, RISE, BLOCKS, STONE, SAND, LANE, LOW, SIDES, SURVEY, PLAN, clamp, rad, fmt, rng, mass, below, heightAt, lift, liftBelow, wettest, mu, haul, overhead, half, straight, wrapped, edge, inside, ramps, traffic, arcmin, oneSight, north, sideways, level, people, spread };
});
