/* How rocks form: the page's models. Settings chosen for this page are marked "own".
   - cool()    one-dimensional heat conduction with latent heat (enthalpy method): a sheet of basaltic melt between a cold
               surface and cold rock. Solved once in units of thickness and thickness²/diffusivity; every size is a rescaling.
   - grow()    nucleation and growth in a thin slice while the melt cools through its freezing range at a steady rate.
               Rate curves are own. The picture is an exact additively weighted Voronoi tiling of random nuclei; avrami()
               gives the expected crystal count and solid share independently (Kolmogorov–Johnson–Mehl–Avrami, 2-D).
   - bury()    temperature and pressure along a linear gradient, and the highest grade a rock has reached.
   - cycle()   parcels of rock moving at random between five states (own yearly chances); expected() is the matrix power.
   - cliff     a partial order of events; every order that breaks no rule is accepted, and they are counted.
   - upb()     two uranium clocks with lead loss (Wetherill concordia), and the line through altered grains. */
(root => {
'use strict';
const YR = 365.25 * 86400, LN2 = Math.log(2);
function fmt(x, d) {
  if (!isFinite(x)) return '—';
  const s = Math.abs(x).toFixed(d == null ? 0 : d).split('.'); s[0] = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  const r = s.join('.'); return (x < 0 && Number(r.replace(/,/g, '')) !== 0 ? '−' : '') + r;
}
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/* ───────── cooling of a sheet of melt ───────── */
// diffusivity (one figure) matches the crust of Alae on day 130: 1,065–1,068 °C at 15.25 ft = 4.65 m (Peck 1978, table 3, DH4, 30 Dec 1963); heat values are round basalt values
const HEAT = { T0: 1150, Ts: 980, crust: 1067, cold: 20, c: 1100, L: 4e5, kappa: 7e-7 };
let SHEET = null;
function sheet(N, opt) {
  const n = N || 60, rock = 4 * n, tot = n + rock, dx = 1 / n, dt = 0.4 * dx * dx, B = Object.assign({}, HEAT, opt), lat = B.L / B.c, H = new Float64Array(tot), T = new Float64Array(tot);
  // H in degrees: sensible heat plus latent heat released evenly between T0 and Ts
  const w = B.T0 - B.Ts, toT = h => h >= B.T0 + lat ? h - lat : h > B.Ts ? B.Ts + (h - B.Ts) * w / (w + lat) : h;
  for (let i = 0; i < tot; i++) H[i] = i < n ? B.T0 + lat : B.cold;
  const rows = [], crust = []; let t = 0, k = 0, solid = null, s1 = null;
  const snap = () => { rows.push({ t, T: Float64Array.from(T.subarray(0, n)) }); };
  for (let i = 0; i < tot; i++) T[i] = toT(H[i]);
  snap();
  while (t < 3) {
    let up = 2 * (T[0] - B.cold); for (let i = 0; i < tot; i++) { const dn = i < tot - 1 ? T[i] - T[i + 1] : 0; H[i] -= dt / dx / dx * (up + dn); up = -dn; }
    for (let i = 0; i < tot; i++) T[i] = toT(H[i]);
    t += dt; k++;
    let hot = 0, z = null; for (let i = 0; i < n; i++) { hot = Math.max(hot, T[i]); if (z == null && T[i] >= B.crust) z = i ? (i - 0.5 + (B.crust - T[i - 1]) / (T[i] - T[i - 1])) * dx : 0.5 * dx * (B.crust - B.cold) / (T[0] - B.cold); }
    if (z == null && s1 == null) s1 = t; if (hot < B.Ts && solid == null) solid = t;
    crust.push([t, z == null ? 1 : z, hot]);
    if (k % (solid == null ? 40 : 400) === 0) snap();
  }
  return { n, rows, crust, solid, set: s1, dt };
}
// Kīlauea Iki with rain in its cracks: the same conduction, but rock above the drilled depth of the water-and-steam zone is held at 100 °C.
// Depths in m against years after December 1959, from the drill holes of 1967, 1975, 1979, 1981 and 1988 (USGS Open-File Report 2020-1012, table 5);
// a straight line between them, and none in the first year, are own. The crust thickness and the finishing date are not used.
const WET = [[1, 0], [7.6, 6], [15.6, 33.5], [19.2, 36], [21.5, 44], [28.9, 60]];
function wetDepth(y) { if (y <= 1) return 0; const k = Math.min(WET.length - 1, Math.max(1, WET.findIndex(p => y <= p[0]) < 0 ? WET.length - 1 : WET.findIndex(p => y <= p[0]))), a = WET[k - 1], b = WET[k]; return a[1] + (b[1] - a[1]) * (y - a[0]) / (b[0] - a[0]); }
function wet(L, marks, dry) {
  const n = 120, tot = 3 * n, dx = L / n, dt = 0.4 * dx * dx / HEAT.kappa, lat = HEAT.L / HEAT.c, w = HEAT.T0 - HEAT.Ts, H = new Float64Array(tot), T = new Float64Array(tot), crust = {}; let t = 0, solid = null;
  const toT = h => h >= HEAT.T0 + lat ? h - lat : h > HEAT.Ts ? HEAT.Ts + (h - HEAT.Ts) * w / (w + lat) : h; for (let i = 0; i < tot; i++) { H[i] = i < n ? HEAT.T0 + lat : HEAT.cold; T[i] = toT(H[i]); }
  while (solid == null && t < 200) {
    const z = dry ? 0 : wetDepth(t); let up = 2 * (T[0] - HEAT.cold); for (let i = 0; i < tot; i++) { const dn = i < tot - 1 ? T[i] - T[i + 1] : 0; H[i] -= HEAT.kappa * dt / dx / dx * (up + dn); up = -dn; }
    let hot = 0, c = null; for (let i = 0; i < tot; i++) { if ((i + 0.5) * dx < z && H[i] > 100) H[i] = 100; T[i] = toT(H[i]); if (i < n) { hot = Math.max(hot, T[i]); if (c == null && T[i] >= HEAT.crust) c = i ? (i - 0.5 + (HEAT.crust - T[i - 1]) / (T[i] - T[i - 1])) * dx : 0; } }
    t += dt / YR; for (const m of marks || []) if (crust[m] == null && t >= m) crust[m] = c == null ? L : c; if (hot < HEAT.Ts) solid = t;
  }
  return { solid, crust };
}
const base = () => SHEET || (SHEET = sheet());
function cool(L, sec) {
  const S = base(), unit = L * L / HEAT.kappa, tau = (sec || 0) / unit, R = S.rows; let j = 0; while (j < R.length - 1 && R[j + 1].t <= tau) j++;
  const a = R[j], b = R[Math.min(j + 1, R.length - 1)], q = b.t > a.t ? Math.min(1, (tau - a.t) / (b.t - a.t)) : 0;
  const prof = Array.from(a.T, (v, i) => [(i + 0.5) / S.n * L, v + (b.T[i] - v) * q]), i = Math.min(S.crust.length - 1, Math.max(0, Math.round(tau / S.dt) - 1)), c = tau > 0 ? S.crust[i] : [0, 0, HEAT.T0];
  return { prof, hot: c[2], crust: c[1] * L, solid: S.solid * unit, unit };
}
const solidTime = L => base().solid * L * L / HEAT.kappa;                         // seconds
// crust on a very deep body: x = 2λ√(κt), Neumann's solution with all latent heat at one temperature (used as a check)
function neumann(Tm, T0, Ts, lat, c) {
  const erf = x => { let s = 0, u = x; for (let n = 0; n < 80; n++) { s += u / (2 * n + 1); u *= -x * x / (n + 1); } return 2 / Math.sqrt(Math.PI) * s; };
  const f = l => Math.exp(-l * l) / erf(l) - (T0 - Tm) / (Tm - Ts) * Math.exp(-l * l) / (1 - erf(l)) - l * Math.sqrt(Math.PI) * lat / (c * (Tm - Ts)); let a = 0.01, b = 2.5;
  for (let i = 0; i < 80; i++) { const m = (a + b) / 2; if (f(m) > 0) a = m; else b = m; } return (a + b) / 2;
}

/* ───────── crystals in a cooling melt ───────── */
// own: rate curves against undercooling u (°C below the start of freezing); few nuclei form near the start, many at depth
const KIN = { span: 200, G0: 2.7e-10, ug: 60, N0: 0.33, p: 3.5, un: 80 };            // m/s per °C, °C, nuclei per m² per s, power, °C
const growth = u => u <= 0 ? 0 : KIN.G0 * u * Math.exp(-((u / KIN.ug) ** 2));
const nucleation = u => u <= 0 ? 0 : KIN.N0 * u ** KIN.p * Math.exp(-((u / KIN.un) ** 2));
function avrami(sec, steps, more) {                                              // more: seeds appear this many times as often as in the starting settings
  const n = steps || 1600, q = more || 1; let s = 0, m0 = 0, m1 = 0, m2 = 0, count = 0; const out = [];
  for (let i = 0; i < n; i++) {
    const u = ((i + 0.5) / n) ** 3 * KIN.span, dt = sec * (((i + 1) / n) ** 3 - (i / n) ** 3), N = q * nucleation(u), g = growth(u) * dt,   // finer steps near the start
      ext = Math.PI * (m0 * s * s - 2 * m1 * s + m2), free = Math.exp(-ext);
    out.push({ s, free, u, N, dt }); count += N * free * dt; m0 += N * dt; m1 += N * dt * s; m2 += N * dt * s * s; s += g;
  }
  const ext = Math.PI * (m0 * s * s - 2 * m1 * s + m2), solid = 1 - Math.exp(-ext);
  return { count, solid, S: s, steps: out, size: Math.sqrt(4 * solid / Math.PI / count) };
}
function grow(sec, seed, want, more) {
  const A = avrami(sec, 0, more), W = Math.sqrt((want || 110) / A.count), R = rng(seed || 7), list = [], P = 150;
  const d2 = (ax, ay, bx, by) => { let dx = Math.abs(ax - bx), dy = Math.abs(ay - by); if (dx > W / 2) dx = W - dx; if (dy > W / 2) dy = W - dy; return Math.hypot(dx, dy); };
  let due = -Math.log(1 - R()), acc = 0;
  for (const p of A.steps) { acc += p.N * W * W * p.dt; while (acc > due) { due -= Math.log(1 - R()); const x = R() * W, y = R() * W; if (p.free > 1e-9 && list.length < 1500 && !list.some(q => q.s + d2(q.x, q.y, x, y) <= p.s)) list.push({ x, y, s: p.s, a: R() }); if (p.free <= 1e-9) { due = Infinity; break; } } }
  const own = new Int16Array(P * P).fill(-1), at = new Float64Array(P * P); let hit = 0;
  for (let j = 0; j < P; j++) for (let i = 0; i < P; i++) { let best = Infinity, w = -1; const x = (i + 0.5) / P * W, y = (j + 0.5) / P * W; list.forEach((q, k) => { const v = q.s + d2(q.x, q.y, x, y); if (v < best) { best = v; w = k; } }); at[j * P + i] = best; if (best <= A.S) { own[j * P + i] = w; hit++; } }
  const solid = hit / P / P; return { W, P, own, at, list, solid, S: A.S, size: Math.sqrt(4 * solid * W * W / Math.PI / Math.max(1, list.length)), A };
}

/* ───────── burial ───────── */
const ROCK = { rho: 2700, g: 9.81, T0: 15 }, GRADE = [200, 450, 700];             // °C: start of change, then the low/medium and medium/high limits
const tempAt = (z, grad) => ROCK.T0 + grad * z, mpaAt = z => ROCK.rho * ROCK.g * z * 1000 / 1e6;
const gradeOf = T => GRADE.filter(x => T >= x).length;
function bury(o) {                                                               // o.z deepest point km, o.grad °C/km, o.p share of the round trip 0..1
  const now = o.p <= 0.5 ? o.z * o.p * 2 : o.z * (1 - o.p) * 2, top = o.p <= 0.5 ? now : o.z;
  return { now, T: tempAt(now, o.grad), P: mpaAt(now), peakT: tempAt(top, o.grad), peakP: mpaAt(top), grade: gradeOf(tempAt(top, o.grad)), back: o.z * 1000 / o.rate };   // rate in m per million years → million years
}

/* ───────── paths through the rock cycle ───────── */
const ST = ['melt', 'ign', 'sed', 'srk', 'met'];
// own: chance per 10 million years of leaving for another state; k tilts between uplift (surface routes) and burial (deep routes);
// side multiplies every exit that is not on the textbook circle
function chances(k, side) {
  const up = 1 + k, dn = 1 - k, P = [[0, 0.9, 0, 0, 0], [0.015 * dn, 0, 0.035 * up, 0, 0.02 * dn], [0, 0, 0, 0.6, 0], [0.01 * dn, 0, 0.12 * up, 0, 0.1 * dn], [0.025 * dn, 0, 0.035 * up, 0, 0]];
  const s = side == null ? 1 : side; P.forEach((r, i) => r.forEach((v, j) => { if (!((i === 0 && j === 1) || (i > 0 && j === (i + 1) % 5))) r[j] = v * s; }));
  return P.map((r, i) => r.map((v, j) => i === j ? 1 - r.reduce((a, b) => a + b, 0) : v));
}
function expected(k, n, side) { const P = chances(k, side); let v = [0, 1, 0, 0, 0]; for (let s = 0; s < n; s++) v = ST.map((_, j) => v.reduce((a, x, i) => a + x * P[i][j], 0)); return v; }
function textbook(k, side) { const P = chances(k, side), go = (i, j) => P[i][j] / (1 - P[i][i]); return go(1, 2) * go(2, 3) * go(3, 4) * go(4, 0); }   // straight round: igneous → sediment → sedimentary → metamorphic → melt
const untouched = (k, n) => Math.pow(chances(k)[1][1], n);
function parcels(n, seed) { return { R: rng(seed || 5), t: 0, list: Array.from({ length: n }, () => ({ s: 1, path: [1], moved: false })), laps: 0, book: 0 }; }
function advance(Q, k, steps, side) {
  const P = chances(k, side);
  for (let s = 0; s < steps; s++) { Q.t += 10; for (const p of Q.list) { let u = Q.R(), j = 0; while (j < 4 && u >= P[p.s][j]) { u -= P[p.s][j]; j++; } if (j !== p.s) { p.moved = true; p.s = j; p.path.push(j); if (j === 0) { Q.laps++; if (p.path.join('') === '12340') Q.book++; } if (j === 1) p.path = [1]; } } }
  return Q;
}

/* ───────── the cliff ───────── */
// events and rules: [earlier, later, kind of rule]
const CLIFF = {
  easy: { ev: ['sand', 'mud', 'lime', 'tilt', 'erode', 'gravel'], rules: [['sand', 'mud', 'over'], ['mud', 'lime', 'over'], ['lime', 'tilt', 'flat'], ['tilt', 'erode', 'cut'], ['erode', 'gravel', 'over']] },
  hard: { ev: ['sand', 'mud', 'lime', 'dykeA', 'dykeB', 'fault', 'erode', 'ash'], rules: [['sand', 'mud', 'over'], ['mud', 'lime', 'over'], ['lime', 'dykeA', 'cut'], ['mud', 'dykeB', 'cut'], ['lime', 'fault', 'cut'], ['dykeA', 'fault', 'cut'], ['fault', 'erode', 'cut'], ['lime', 'erode', 'cut'], ['erode', 'ash', 'over']] },
};
const broken = (id, done, ev) => CLIFF[id].rules.find(r => r[1] === ev && !done.includes(r[0])) || null;
function orders(id, done) {
  const C = CLIFF[id], n = C.ev.length, pre = C.ev.map(e => C.rules.filter(r => r[1] === e).reduce((m, r) => m | 1 << C.ev.indexOf(r[0]), 0)), memo = new Map(), full = (1 << n) - 1;
  const f = m => { if (m === full) return 1; if (memo.has(m)) return memo.get(m); let s = 0; for (let i = 0; i < n; i++) if (!(m >> i & 1) && (pre[i] & m) === pre[i]) s += f(m | 1 << i); memo.set(m, s); return s; };
  return f((done || []).reduce((m, e) => m | 1 << C.ev.indexOf(e), 0));
}

/* ───────── uranium and lead ───────── */
const HALF = { u238: 4.468e9, u235: 7.04e8 }, LAM = { u238: LN2 / HALF.u238, u235: LN2 / HALF.u235 };   // the values used on the live page how-a-reactor-stays-critical
const ratio = (iso, yr) => Math.expm1(LAM[iso] * yr), ageOf = (iso, r) => Math.log1p(r) / LAM[iso];
function grain(t, t1, f, today) {                                                // born t ago, lost a share f of its lead t1 ago, and a share today of what is left just now
  const one = iso => ((ratio(iso, t) - ratio(iso, t1)) * (1 - f) + ratio(iso, t1)) * (1 - (today || 0)); const y = one('u238'), x = one('u235');
  return { x, y, a238: ageOf('u238', y), a235: ageOf('u235', x) };
}
function discordia(g) {
  const n = g.length, mx = g.reduce((a, p) => a + p.x, 0) / n, my = g.reduce((a, p) => a + p.y, 0) / n, sxx = g.reduce((a, p) => a + (p.x - mx) ** 2, 0);
  if (sxx < 1e-12) return null;
  const b = g.reduce((a, p) => a + (p.x - mx) * (p.y - my), 0) / sxx, a = my - b * mx, f = t => ratio('u238', t) - a - b * ratio('u235', t);
  const hits = []; let p = -2e8, fp = f(p); for (let t = p + 2e7; t <= 4.8e9; t += 2e7) { const ft = f(t); if (fp * ft <= 0) { let lo = p, hi = t; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (f(lo) * f(m) <= 0) hi = m; else lo = m; } hits.push((lo + hi) / 2); } p = t; fp = ft; }
  const rms = Math.sqrt(g.reduce((s, q) => s + (q.y - a - b * q.x) ** 2, 0) / n); return { a, b, hits, upper: hits.length ? hits[hits.length - 1] : null, lower: hits.length > 1 ? hits[0] : null, rms };
}
function zircons(o) {                                                            // eight grains; o.f the largest loss; o.mess adds an uneven second loss today
  const g = []; for (let i = 0; i < 8; i++) g.push(grain(o.t, Math.min(o.t1, o.t), o.f * i / 7, o.mess ? [0, 0.18, 0.05, 0.22, 0.02, 0.15, 0.25, 0.1][i] : 0)); return { g, line: discordia(g), worst: g[7] };
}

const API = { fmt, YR, HEAT, WET, wetDepth, wet, sheet, base, cool, solidTime, neumann, KIN, growth, nucleation, avrami, grow, ROCK, GRADE, tempAt, mpaAt, gradeOf, bury, ST, chances, expected, textbook, untouched, parcels, advance, CLIFF, broken, orders, HALF, LAM, ratio, ageOf, grain, discordia, zircons };
if (typeof module !== 'undefined' && module.exports) module.exports = API; else root.RockModels = API;
})(typeof window !== 'undefined' ? window : globalThis);
