/* Why ships float: every number on the page is computed here. Metres, tonnes and seconds unless a name says otherwise. No DOM. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(); else root.ShipModels = factory();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
const PI = Math.PI, G = 9.8, SEA = 1.025, RIVER = 1.0, STEEL = 7.85; // densities in t/m³
const FT = 0.3048, LONGTON = 1.01605;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), rad = d => d * PI / 180, deg = r => r * 180 / PI;
function fmt(x, d) {
  if (x == null || !isFinite(x)) return '—';
  const s = Math.abs(x).toFixed(d == null ? 0 : d), z = Number(s) === 0;
  const p = s.split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return (x < 0 && !z ? '−' : '') + p.join('.');
}

/* ── polygons: y up from the keel, x towards starboard ── */
function area(P) { let a = 0; for (let i = 0; i < P.length; i++) { const p = P[i], q = P[(i + 1) % P.length]; a += p[0] * q[1] - q[0] * p[1]; } return Math.abs(a) / 2; }
function centroid(P) { let a = 0, x = 0, y = 0; for (let i = 0; i < P.length; i++) { const p = P[i], q = P[(i + 1) % P.length], k = p[0] * q[1] - q[0] * p[1]; a += k; x += (p[0] + q[0]) * k; y += (p[1] + q[1]) * k; } return Math.abs(a) < 1e-12 ? P[0].slice() : [x / (3 * a), y / (3 * a)]; }
/* keep the part whose height above ground, −x sin φ + y cos φ, is at most h (φ: heel to starboard) */
const rise = (p, phi) => -p[0] * Math.sin(phi) + p[1] * Math.cos(phi);
const across = (p, phi) => p[0] * Math.cos(phi) + p[1] * Math.sin(phi);
function below(P, phi, h) {
  const out = [];
  for (let i = 0; i < P.length; i++) { const p = P[i], q = P[(i + 1) % P.length], a = rise(p, phi) - h, b = rise(q, phi) - h; if (a <= 0) out.push(p); if ((a < 0 && b > 0) || (a > 0 && b < 0)) { const t = a / (a - b); out.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]); } }
  return out;
}
/* level of a liquid that fills area A of the shape P when heeled by φ */
function fill(P, phi, A) {
  const full = area(P); if (A >= full) return { full: true, h: Math.max(...P.map(p => rise(p, phi))), poly: P, c: centroid(P) };
  if (A <= 0) return { h: Math.min(...P.map(p => rise(p, phi))), poly: [], c: null };
  let lo = Math.min(...P.map(p => rise(p, phi))), hi = Math.max(...P.map(p => rise(p, phi)));
  for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (area(below(P, phi, m)) < A) lo = m; else hi = m; }
  const h = (lo + hi) / 2, poly = below(P, phi, h); return { h, poly, c: centroid(poly) };
}
const box = (x0, x1, y0, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];

/* ── a prism-shaped ship: section, length, weight, centre of gravity, tanks with loose liquid ──
   s: { sec, L, W (t, without the loose liquid), KG, rho, tanks: [{ poly, A (m² of liquid), L, rho }] } */
function heel(s, phi) {
  let W = s.W, mx = 0, my = s.W * s.KG; const wet = [];
  for (const k of s.tanks || []) { if (!(k.A > 0)) continue; const f = fill(k.poly, phi, k.A), w = Math.min(k.A, area(k.poly)) * k.L * k.rho; W += w; mx += w * f.c[0]; my += w * f.c[1]; wet.push(f); }
  const B = fill(s.sec, phi, W / (s.rho * s.L)), Gp = [mx / W, my / W];
  return { W, B, G: Gp, wet, sunk: !!B.full, gz: B.full ? NaN : across(B.c, phi) - across(Gp, phi) };
}
/* slope of the righting arm at zero heel is GM; exact slopes by a small symmetric step */
function gm(s) { const e = 1e-4; return (heel(s, e).gz - heel(s, -e).gz) / (2 * e); }
/* righting arms from 0 to max degrees */
function curve(s, max, step) { const o = []; for (let a = 0; a <= max + 1e-9; a += step || 1) o.push([a, heel(s, rad(a)).gz]); return o; }
/* where the ship comes to rest after a small push from upright: 0, an angle of loll (degrees), or null when nothing below `max` holds her */
function rest(s, max) {
  if (heel(s, 0).sunk) return null; const g = a => heel(s, rad(a)).gz;
  if (g(0.02) >= 0) return 0;
  let a = 0.02; const st = 0.25; while (a < max && g(a) < 0) a += st; if (a >= max) return null;
  let lo = Math.max(0.02, a - st), hi = a; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (g(m) < 0) lo = m; else hi = m; } return (lo + hi) / 2;
}
/* first angle beyond `from` at which the righting arm goes from positive to not positive */
function vanish(s, from, max) { let on = false; for (let a = from; a <= max; a += 0.25) { const z = heel(s, rad(a)).gz; if (z > 1e-6) on = true; else if (on) { let lo = a - 0.25, hi = a; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (heel(s, rad(m)).gz > 0) lo = m; else hi = m; } return (lo + hi) / 2; } } return on ? max : null; }
/* a box hull, small angles: KM = T/2 + B²/(12T) */
const kmBox = (B, T) => T / 2 + B * B / (12 * T);
/* loss of GM from the loose surface of a rectangular tank: l b³ / 12, in the ship's own volume of water */
const fsc = (l, b, rt, rs, V) => rt / rs * l * b * b * b / 12 / V;

/* ── ch1: a tonne of steel ── */
const LUMP = (() => { const V = 1 / STEEL, T = 0.4, side = 2, wall = 0.6; return { V, edge: Math.cbrt(V), push: V * RIVER, T: 1 / (RIVER * side * side), side, wall, plate: V / (side * side + 4 * side * wall) }; })();

/* ── ch2: loading ── */
const LOAD = { L: 100, B: 20, D: 12, own: 4000, mark: 9 };
const FORMS = {
  box: box(-10, 10, 0, 12),
  ship: [[-6, 0], [6, 0], [8.8, 1.2], [10, 4], [10, 12], [-10, 12], [-10, 4], [-8.8, 1.2]],
  wedge: [[0, 0], [10, 12], [-10, 12]]
};
function load(form, cargo, rho) {
  const P = FORMS[form], W = LOAD.own + cargo, f = fill(P, 0, W / (rho * LOAD.L)), T = f.h, sunk = !!f.full;
  const wid = y => { const q = below(P, 0, y).filter(p => Math.abs(p[1] - y) < 1e-6).map(p => p[0]); return q.length ? Math.max(...q) - Math.min(...q) : 0; };
  const tpc = sunk ? NaN : wid(Math.min(T, LOAD.D - 1e-6)) * LOAD.L * rho / 100;
  const S = SEA * LOAD.L * area(below(P, 0, LOAD.mark)); // weight at the summer mark in sea water
  const Tf = fill(P, 0, S / (RIVER * LOAD.L)).h; // the same weight in fresh water: the F line
  return { W, T, sunk, tpc, max: S, limit: rho === SEA ? LOAD.mark : Tf, Tf, free: LOAD.D - T, disp: W / rho };
}

/* ── ch4: heel a box ship ── 12,300 t, 100 m long, sides 12 m high */
const HULL = { L: 100, D: 12, W: 12300 };
const hull = (B, KG) => ({ sec: box(-B / 2, B / 2, 0, HULL.D), L: HULL.L, W: HULL.W, KG, rho: SEA, T: HULL.W / (SEA * HULL.L * B), B });
/* let go: roll with the full righting arm, a radius of gyration of 0.4 beams and light damping */
function roller(s, phi0) { const k2 = Math.pow(0.4 * s.B, 2); let p = phi0, v = 0; return { get phi() { return p; }, get v() { return v; }, step(dt) { const n = Math.max(1, Math.ceil(dt / 0.02)), h = dt / n; for (let i = 0; i < n; i++) { const w = Math.sqrt(G * 1.5 / k2); v += h * (-G * heel(s, p).gz / k2 - 2 * 0.12 * w * v); p += h * v; if (Math.abs(p) > PI / 2) { p = Math.sign(p) * PI / 2; v = 0; } } } }; }

/* ── ch5: rolling ── */
const KRAD = 0.4; // radius of gyration ÷ beam
const period = (B, GM) => 2 * PI * KRAD * B / Math.sqrt(G * GM);
const ROLL = { zeta: 0.08, slope: rad(3), h: 0.75 }; // damping, wave slope, height of the deck above the axis ÷ beam
function response(B, GM, Tw) {
  const T0 = period(B, GM), r = T0 / Tw, H = 1 / Math.sqrt((1 - r * r) ** 2 + (2 * ROLL.zeta * r) ** 2), A = ROLL.slope * H, w = 2 * PI / Tw, h = ROLL.h * B;
  return { T0, r, H, A: deg(A), acc: h * A * w * w, h, lag: Math.atan2(2 * ROLL.zeta * r, 1 - r * r) };
}

/* angle in degrees t seconds after a push to 10° (calm water, damped swing) or in regular waves once the start has died away */
function rollAt(mode, B, GM, Tw, t) {
  if (mode === 'calm') { const w0 = 2 * PI / period(B, GM), z = 0.05, w = w0 * Math.sqrt(1 - z * z); return 10 * Math.exp(-z * w0 * t) * (Math.cos(w * t) + z / Math.sqrt(1 - z * z) * Math.sin(w * t)); }
  const R = response(B, GM, Tw); return R.A * Math.sin(2 * PI * t / Tw - R.lag);
}

/* ── ch6: water on a wide deck ── an invented box ferry */
const FERRY = { L: 80, B: 22, T: 4.9, deck: 7.5, D: 14, KG: 8.7 };
FERRY.W = FERRY.L * FERRY.B * FERRY.T * SEA;
function ferry(depth, n) {
  const w = FERRY.B / n, tanks = []; for (let i = 0; i < n; i++) tanks.push({ poly: box(-FERRY.B / 2 + i * w, -FERRY.B / 2 + (i + 1) * w, FERRY.deck, FERRY.D), A: depth * w, L: FERRY.L, rho: SEA });
  return { sec: box(-FERRY.B / 2, FERRY.B / 2, 0, FERRY.D), L: FERRY.L, W: FERRY.W, KG: FERRY.KG, rho: SEA, tanks, B: FERRY.B };
}

/* where the ferry settles, and whether the lower side has put the windows (at 11 m) under water by then */
const WINDOW = 11;
function ferryRest(depth, n) {
  const s = ferry(depth, n), a = rest(s, 60), dip = x => heel(s, rad(x)).B.h - rise([FERRY.B / 2, WINDOW], rad(x)); // above zero: windows under
  const under = a != null && dip(a) > 0; return { s, GM: gm(s), tons: heel(s, 0).W - FERRY.W, angle: a, lost: a == null || under };
}

/* ── ch7 and ch8: flooding along the length ──
   The ship is cut into slices. sec(x, z): immersed area of the slice at x (from the bow) when the water stands z above the keel there.
   Compartment c opened to the sea loses the share perm of its buoyancy. Trim is treated as small: the water surface is z = a + b (x − L/2). */
function along(S, open) {
  const N = S.n || 400, dx = S.L / N, xs = [], pc = [];
  for (let i = 0; i < N; i++) { const x = (i + 0.5) * dx; xs.push(x); let c = 0; while (c < S.ends.length - 1 && x > S.ends[c]) c++; pc.push(open[c] ? 1 - S.perm[c] : 1); }
  const sum = (a, b) => { let V = 0, M = 0; for (let i = 0; i < N; i++) { const u = xs[i] - S.L / 2, A = S.sec(xs[i], a + b * u) * pc[i] * dx; V += A; M += A * u; } return [V, M]; };
  const V0 = S.V, M0 = S.V * S.xg; let a = S.T, b = 0;
  for (let it = 0; it < 80; it++) {
    const [V, M] = sum(a, b), e = 1e-4, [Va, Ma] = sum(a + e, b), [Vb, Mb] = sum(a, b + e / S.L);
    const A = (Va - V) / e, B = (Vb - V) / (e / S.L), C = (Ma - M) / e, D = (Mb - M) / (e / S.L), det = A * D - B * C;
    if (!(Math.abs(det) > 1e-9)) return { ok: false };
    let da = ((V0 - V) * D - (M0 - M) * B) / det, db = ((M0 - M) * A - (V0 - V) * C) / det; const k = Math.min(1, 3 / Math.max(1e-9, Math.abs(da) + Math.abs(db) * S.L / 2)); a += da * k; b += db * k;
    if (Math.abs(da) + Math.abs(db) * S.L < 1e-7) { let w = 0; const sl = x => a + b * (x - S.L / 2); for (let i = 0; i < N; i++) if (pc[i] < 1) w += S.sec(xs[i], sl(xs[i])) * (1 - pc[i]) * dx; return { ok: true, a, b, at: sl, fore: sl(0), aft: sl(S.L), in: w * SEA }; }
  }
  return { ok: false };
}
/* let the water run over the bulkhead tops, one compartment at a time, until it stops or the ship is lost */
function spread(S, start) {
  const open = start.slice(), steps = []; let lost = false;
  for (let g = 0; g < 40; g++) {
    const w = along(S, open); steps.push({ open: open.slice(), w });
    if (!w.ok || Math.abs(w.b) > 0.12) { lost = true; break; }
    let hit = -1; for (let j = 0; j < S.ends.length - 1; j++) if (open[j] !== open[j + 1] && w.at(S.ends[j]) > S.top[j]) { hit = open[j] ? j + 1 : j; break; }
    if (hit < 0) break; open[hit] = true;
  }
  return { steps, lost: lost || open.every(Boolean), end: open };
}

/* ch7: a box barge with equal compartments */
const BARGE = { L: 120, B: 20, D: 9, T: 5, n: 8, perm: 0.95 };
function barge(topH) {
  const l = BARGE.L / BARGE.n, ends = [], top = []; for (let i = 1; i <= BARGE.n; i++) { ends.push(i * l); if (i < BARGE.n) top.push(topH); }
  return { L: BARGE.L, T: BARGE.T, V: BARGE.L * BARGE.B * BARGE.T, xg: 0, ends, top, perm: ends.map(() => BARGE.perm), deck: () => BARGE.D, sec: (x, z) => BARGE.B * clamp(z, 0, BARGE.D) };
}
/* what the reader opened: afloat with a margin, water over a bulkhead, or lost */
function bargeRun(open, topH) {
  const S = barge(topH), R = spread(S, open), w0 = R.steps[0].w, last = R.steps[R.steps.length - 1].w, n0 = open.filter(Boolean).length, n1 = R.end.filter(Boolean).length;
  const up = w => w.ok ? Math.max(w.fore, w.aft) : Infinity, over = w => up(w) > BARGE.D;
  const lost = R.lost || over(last);
  return { S, R, first: w0, last, n0, n1, lost, spill: n1 > n0, margin: lost ? NaN : BARGE.D - up(last) };
}

/* ch8: a simplified Titanic. Length, breadth, draught, displacement and deck heights: 1912 report. Bulkhead positions: fore end of the
   boiler rooms at 190 ft (report); the others are approximate and mine. The hull form is a formula with one constant fitted to the displacement. */
const TIT = { L: 852.5 * FT, B: 92.5 * FT, T: (34 + 7 / 12) * FT, W: 52310 * LONGTON };
TIT.names = ['fp', 'h1', 'h2', 'h3', 'b6', 'b5', 'b4', 'b3', 'b2', 'b1', 'er', 'tr', 'el', 'a1', 'a2', 'ap'];
TIT.endsFt = [46, 90, 140, 190, 244, 301, 358, 415, 472, 509, 578, 635, 698, 750, 800, 852.5];
TIT.ends = TIT.endsFt.map(f => f * FT);
TIT.V = TIT.W / SEA;
const full = 0.32; // share of the length taken by each tapering end at the waterline
function titHalf(u, y, q) { // breadth ÷ full breadth at distance u (0 at the end, 1 where the parallel body begins), height y
  if (u >= 1) return 1; const p = q * Math.pow(clamp(TIT.T / Math.max(y, 0.4), 0.35, 4), 0.55); return Math.pow(Math.sin(PI / 2 * u), p);
}
function titSec(q) {
  const NZ = 90, dz = 0.4, tab = new Map();
  const line = x => { const e = full * TIT.L, u = Math.min(x, TIT.L - x) / e, key = Math.round(Math.min(u, 1) * 400); if (!tab.has(key)) { const a = [0]; for (let i = 0; i < NZ; i++) a.push(a[i] + TIT.B * titHalf(key / 400, (i + 0.5) * dz, q) * (i === 0 ? 0.75 : 0.985) * dz); tab.set(key, a); } return tab.get(key); };
  return (x, z) => { if (z <= 0) return 0; const a = line(x), s = Math.min(z / dz, NZ - 1e-6), i = Math.floor(s); return a[i] + (a[i + 1] - a[i]) * (s - i); };
}
let TQ = null;
function titanic(tops) { // tops: 'built' | 'D' | 'C'
  if (!TQ) { let lo = 0.1, hi = 3; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2, f = titSec(m); let V = 0; for (let j = 0; j < 400; j++) V += f((j + 0.5) / 400 * TIT.L, TIT.T) * TIT.L / 400; if (V > TIT.V) lo = m; else hi = m; } TQ = { q: (lo + hi) / 2 }; TQ.sec = titSec(TQ.q); }
  // deck heights above the 34 ft 7 in waterline: lowest amidships, rising towards the ends (report)
  const sheer = (mid, bow, stern) => x => { const u = x / TIT.L * 2 - 1; return TIT.T + FT * (u < 0 ? mid + (bow - mid) * u * u : mid + (stern - mid) * u * u); };
  const E = sheer(11, 24, 16), D = sheer(20, 33, 25), C = x => D(x) + 10.5 * FT;
  const built = 'DDEEEEEEEDDDDDD'.split(''), top = built.map((k, i) => { const x = TIT.ends[i], h = { D: D(x), E: E(x), C: C(x) }; return tops === 'C' ? h.C : tops === 'D' ? h.D : h[k]; });
  return { L: TIT.L, T: TIT.T, V: TIT.V, xg: 0, ends: TIT.ends, top, perm: TIT.names.map(k => (/^h|^a[12]/.test(k) ? 0.71 : /^b/.test(k) ? 0.85 : k === 'fp' ? 0.95 : 0.85)), deck: C, decks: { E, D, C }, sec: TQ.sec };
}
function titanicRun(n, tops) {
  const S = titanic(tops), open = TIT.names.map((_, i) => i < n), R = spread(S, open), w = R.steps[0].w; let marg = Infinity;
  if (w.ok && n) marg = S.top[n - 1] - w.at(S.ends[n - 1]);
  return { S, R, first: w, lost: R.lost, marg, tons: w.ok ? w.in : NaN };
}
/* Wilding's sums: 12 square feet, 16,000 (long) tons in about 40 minutes; 800 people moved 50 feet turn her about 2 degrees */
const WILD = (() => { const A = 12 * FT * FT, V = 16000 * LONGTON / SEA, t = 40 * 60, Q = V / t, ideal = A * Math.sqrt(2 * G * 25 * FT), p = 0.07; return { A, Q, ideal, perHour: 16000 / 40 * 60, GM: 800 * p * 50 * FT / (TIT.W * Math.tan(rad(2))) }; })();
/* the barge of the US Naval Academy exercise with two inches of rain on its deck */
const LCU = (() => { const L = 135, B = 35, W0 = L * B * 4 / 35, W1 = W0 + 180, KG1 = (W0 * 1.9 + 180 * 11) / W1, w = L * B * (2 / 12) / 36, W2 = W1 + w, T2 = W2 * 35 / (L * B), KG2 = (W1 * KG1 + w * (7 + 1 / 12)) / W2, F = fsc(L, B, 1 / 36, 1 / 35, W2 * 35); return { L, B, W1, KG1, GM1: kmBox(B, W1 * 35 / (L * B)) - KG1, w, GM2: kmBox(B, T2) - KG2, F, eff: kmBox(B, T2) - KG2 - F }; })();

return { PI, G, SEA, RIVER, STEEL, FT, LONGTON, clamp, rad, deg, fmt, area, centroid, rise, across, below, fill, box, heel, gm, curve, rest, vanish, kmBox, fsc, LUMP, LOAD, FORMS, load, HULL, hull, roller, KRAD, period, ROLL, response, FERRY, WINDOW, ferry, ferryRest, rollAt, along, spread, BARGE, barge, bargeRun, TIT, titanic, titanicRun, WILD, LCU };
});
