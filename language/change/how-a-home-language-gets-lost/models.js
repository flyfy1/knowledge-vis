/* How a home language gets lost: models and data. Pure functions, no DOM. Used by app.js, bindings.cjs, tools/diagrams.cjs and tests/models.cjs. */
(function (root, make) { const M = make(); if (typeof module !== 'undefined' && module.exports) module.exports = M; else root.HomeLanguageModels = M; })(typeof self !== 'undefined' ? self : this, () => {
'use strict';
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const fmt = (x, d) => { const s = Number(x).toFixed(d || 0), z = /^-0(\.0*)?$/.test(s) ? s.slice(1) : s, p = z.replace('-', '').split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ','); return (z[0] === '-' ? '\u2212' : '') + p.join('.'); };
const rng = seed => { let a = (seed * 2654435761) >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

/* ───── published figures (sources in BRIEF.md) ───── */
const DATA = {
  // Alba 2004, Census 2000, children 6-15: % speaking only English at home, [second, third or later] generation
  alba: { mex: [11.1, 71.2], cub: [26.5, 67.9], dom: [9.7, 43.7], chi: [26.0, 91.0], kor: [31.9, 93.3], fil: [76.3, 93.6] },
  albaChiOnly: [18, 84], laredo: 13.1, losAngeles: 72.3,
  // Jones 2012, table 8, Wales 2001, children aged 3 able to speak Welsh: [number, % of the group]; married, cohabiting
  wales3: { both: [[1563, 80.7], [266, 71.1]], father: [[354, 29.7], [92, 26.7]], mother: [[625, 37.7], [143, 32.1]], none: [[810, 5.3], [269, 6.4]], total: [[3352, 16.7], [770, 14.4]] },
  wales4: { both: [[1879, 86.5], [284, 75.3]], father: [[500, 40.2], [127, 38.3]], mother: [[898, 52.1], [187, 51.8]], none: [[1858, 11.6], [469, 12.0]], total: [[5135, 24.3], [1067, 21.5]] },
  wales21: { both: 80.7, one: 40.4 },
  welsh: [[1901, 49.9], [1911, 43.5], [1921, 37.1], [1931, 36.8], [1951, 28.9], [1961, 26.0], [1971, 20.8], [1981, 18.9], [1991, 18.7], [2001, 20.8], [2011, 19.0], [2021, 17.8]],
  // Singapore Census 2020, residents: [dialect most often at home, all counted], by age
  sg: { a5: [565, 200512], a5two: [565 + 738 + 539, 200512], a35: [8490, 276706], a65: [40761, 204163], a80: [26527, 56422], a85: [28230, 46623], all: [313258, 3596284], man: [1075172, 3596284], eng: [1735242, 3596284] },
  // Singapore Census 2010, same question and ages: [most often at home, all counted]
  sg10: { all: [487031, 3399054], man: [1211505, 3399054], eng: [1097443, 3399054] },
  // Census of 1901, General Report: share of people aged 3 and over speaking Welsh only
  welshOnly1901: 15.1,
  irish: { can: 1873997, never: 473000, school: 553965, less: 614727, week: 115065, day: 71968 },
  nz: { census: [28.2, 23.7], survey: [19.8, 22.6] },
  gd: { gz: [106, 195], zq: [31, 95] },
  pearson: [6, 25]
};

/* ───── ch3: a ledger of waking hours ───── */
const DAY = { wake: 13, schoolDays: 190 };
const LEDGER = { start: 3, school: 7, other: 1, home: 1, before: 1 };
// share of a year's waking hours in the home language at age `a` (whole years)
function yearShare(P, a) {
  const all = DAY.wake * 365; if (a < P.start) return P.before;
  const out = P.school * DAY.schoolDays + P.other * 365; return P.home * Math.max(0, all - out) / all;
}
function ledger(o) {
  const P = Object.assign({}, LEDGER, o), now = [], life = []; let sum = 0;
  for (let a = 0; a < 18; a++) { const s = yearShare(P, a); sum += s; now.push(s); life.push(sum / (a + 1)); }
  return { P, now, life, after: yearShare(P, 17), schoolOnly: P.school * DAY.schoolDays / (DAY.wake * 365), at12: life[11] };
}

/* ───── ch5: hunting for a threshold ───── */
const CUT = { n: 25, w: 0.15, mid: 0.3 };
const chance = (e, P) => P.w < 0.005 ? (e >= P.mid ? 1 : 0) : 1 / (1 + Math.exp(-(e - P.mid) / P.w));
const sample = (P, R) => Array.from({ length: P.n }, () => { const e = R(); return [e, R() < chance(e, P) ? 1 : 0]; });
// the cut-off that sorts this group with the fewest mistakes (middle of the best gap; ties: the first)
function bestCut(kids) {
  const k = kids.slice().sort((a, b) => a[0] - b[0]), yes = k.reduce((s, x) => s + x[1], 0); let miss = k.length - yes, best = miss, cut = k[0][0] / 2;
  k.forEach((x, i) => { miss += x[1] ? 1 : -1; if (miss < best) { best = miss; cut = i + 1 < k.length ? (x[0] + k[i + 1][0]) / 2 : (1 + x[0]) / 2; } });
  return { cut, wrong: best };
}
const quant = (a, q) => { const s = a.slice().sort((x, y) => x - y), i = q * (s.length - 1), l = Math.floor(i); return s[l] + (s[Math.min(l + 1, s.length - 1)] - s[l]) * (i - l); };
function threshold(o, seed, runs) {
  const P = Object.assign({}, CUT, o), R = rng(77), cuts = []; for (let i = 0; i < (runs || 400); i++) cuts.push(bestCut(sample(P, R)).cut);
  const kids = sample(P, rng((seed || 1) + 500)), one = bestCut(kids);
  return { P, kids, one, cuts, lo: quant(cuts, 0.1), hi: quant(cuts, 0.9), below: chance(one.cut - 0.05, P), above: chance(one.cut + 0.05, P) };
}

/* ───── ch6: one person can switch the table ───── */
const TABLE = { n: 4, speak: 0.7, hear: 0.2, clump: 0 };
// speak: can speak it; hear: understands without speaking. clump: chance that a whole group is alike
function table(o) {
  const P = Object.assign({}, TABLE, o), hear = Math.min(P.hear, 1 - P.speak), u = P.speak + hear, mix = (p, n) => P.clump * p + (1 - P.clump) * Math.pow(p, n);
  return { P, hear, all: n => mix(P.speak, n), follow: n => mix(u, n), pair: mix(P.speak, 2), group: mix(P.speak, P.n), relaxed: mix(u, P.n) };
}

/* ───── ch7: three generations ───── */
const pool = g => { let y = 0, n = 0; g.forEach(([k, p]) => { y += k; n += k / (p / 100); }); return { y, n, p: y / n }; };
function rates(W) {
  const both = pool(W.both), one = pool(W.father.concat(W.mother)), none = pool(W.none), n = both.n + one.n + none.n, q = (2 * both.n + one.n) / (2 * n), B = both.n / n;
  return { t2: both.p, t1: one.p, t0: none.p, q, share: { both: B, one: one.n / n, none: none.n / n }, pair: (B - q * q) / (q * (1 - q)), child: (both.y + one.y + none.y) / n };
}
const W3 = rates(DATA.wales3), W4 = rates(DATA.wales4);
const r2 = x => Math.round(x * 100) / 100;
const LINE = { t2: r2(W3.t2), t1: r2(W3.t1), t0: r2(W3.t0), inside: 1, pair: r2(W3.pair) };
// one line of descent, one child each time. inside: chance the partner comes from the same community; pair: speakers seek speakers
function next(q, P) {
  const a = q + P.pair * (1 - q), b = q * (1 - P.pair);
  const both = q * P.inside * a, one = q * (1 - P.inside * a) + (1 - q) * P.inside * b, none = 1 - both - one;
  return P.t2 * both + P.t1 * one + P.t0 * none;
}
function line(o, q0, gens) { const P = Object.assign({}, LINE, o), g = [q0 == null ? 1 : q0]; for (let i = 0; i < (gens || 5); i++) g.push(next(g[i], P)); return { P, g, child: g[1], grand: g[2], great: g[3] }; }

/* ───── ch9: two languages in competition ───── */
const AS = { a: 1.31, s: 0.43 };
const rk = (f, y, h) => { const add = (u, v, k) => u.map((x, i) => x + k * v[i]), a = f(y), b = f(add(y, a, h / 2)), c = f(add(y, b, h / 2)), d = f(add(y, c, h)); return y.map((x, i) => x + h * (a[i] + 2 * b[i] + 2 * c[i] + d[i]) / 6); };
// Abrams and Strogatz: x speaks the small language, s is its status
const asRate = (x, s, a, c) => c * ((1 - x) * Math.pow(x, a) * s - x * Math.pow(1 - x, a) * (1 - s));
// Mira and Paredes: x small only, y big only, the rest both; s status of the small language, k similarity
const mpRate = ([x, y], s, k, a, c) => [c * ((1 - x) * (1 - k) * s * Math.pow(Math.max(0, 1 - y), a) - x * (1 - s) * Math.pow(Math.max(0, 1 - x), a)), c * ((1 - y) * (1 - k) * (1 - s) * Math.pow(Math.max(0, 1 - x), a) - y * s * Math.pow(Math.max(0, 1 - y), a))];
function runAS(x0, s, a, c, years, h) { h = h || 0.25; const out = [x0]; let y = [x0]; for (let t = 1; t <= years; t++) { for (let i = 0; i < Math.round(1 / h); i++) y = rk(([x]) => [asRate(clamp(x, 0, 1), s, a, c)], y, h); out.push(y[0]); } return out; }
function runMP(x0, y0, s, k, a, c, years, h) { h = h || 0.25; const out = [[x0, y0]]; let y = [x0, y0]; for (let t = 1; t <= years; t++) { for (let i = 0; i < Math.round(1 / h); i++) y = rk(v => mpRate(v, s, k, a, c), y, h); out.push(y.slice()); } return out; }
const tipping = (s, a) => { const r = Math.pow((1 - s) / s, 1 / (a - 1)); return r / (1 + r); };
// only the pace c and the 1901 share are fitted, by least absolute error, to 1901-1971; a and s are the paper's
function fitWelsh(last, o) {
  const A = Object.assign({}, AS, o), pts = DATA.welsh.filter(d => d[0] <= (last || 1971)), err = (x0, c) => { const r = runAS(x0, A.s, A.a, c, pts[pts.length - 1][0] - 1901, 1); return pts.reduce((e, [t, v]) => e + Math.abs(r[t - 1901] - v / 100), 0) / pts.length; };
  let b = { x0: 0.48, c: 0.11, e: 9 }, dx = 0.06, dc = 0.1; for (let r = 0; r < 14; r++) { const m = Object.assign({}, b); for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) { const x0 = m.x0 + i * dx / 4, c = m.c + j * dc / 4; if (c <= 0) continue; const e = err(x0, c); if (e < b.e) b = { x0, c, e }; } dx /= 1.6; dc /= 1.6; } return b;
}
const WELSH = fitWelsh();
// the same forecast with nearby values of a and s, each refitted to 1901-1971
const NEARBY = [[1.06, 0.4], [1.06, 0.46], [1.31, 0.4], [1.31, 0.46], [1.56, 0.4], [1.56, 0.46]].map(([a, s]) => { const f = fitWelsh(1971, { a, s }); return runAS(f.x0, s, a, f.c, 120, 1)[120]; });
const RIVAL = { mode: 'two', s: AS.s, k: 0.6, a: AS.a, x0: WELSH.x0, c: WELSH.c, mono: DATA.welshOnly1901 / 100 };
// share able to speak the small language, year by year from 1901; the end is read after 20,000 further steps
function rival(o) {
  const P = Object.assign({}, RIVAL, o); let able, both, end;
  if (P.mode === 'two') { able = runAS(P.x0, P.s, P.a, P.c, 300); both = able.map(() => 0); const t = tipping(P.s, P.a); end = [P.x0 > t ? 1 : 0, P.x0 > t ? 0 : 1]; }
  else { const r = runMP(P.mono, 1 - P.x0, P.s, P.k, P.a, P.c, 300); able = r.map(v => 1 - v[1]); both = r.map(v => 1 - v[0] - v[1]); const q = runMP(r[300][0], r[300][1], P.s, P.k, P.a, 1, 20000, 1); end = q[20000]; }
  return { P, able, both, end, at2021: able[120], at2101: able[200], fate: end[1] > 0.99 ? 'gone' : end[0] > 0.99 ? 'won' : 'stay' };
}
return { clamp, fmt, rng, DATA, DAY, LEDGER, yearShare, ledger, CUT, chance, sample, bestCut, quant, threshold, TABLE, table, pool, rates, W3, W4, LINE, next, line, AS, asRate, mpRate, runAS, runMP, tipping, fitWelsh, WELSH, NEARBY, RIVAL, rival };
});
