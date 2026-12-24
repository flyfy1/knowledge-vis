/* How carbon dating works: the page's models. Used by app.js, bindings.cjs, tools/diagrams.cjs and tests/models.cjs. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(require('./curve.js')); else root.CarbonModels = make(root.CarbonCurve); })(typeof self !== 'undefined' ? self : this, function (RAW) {
'use strict';
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const fmt = (x, d = 0) => { const s = Math.abs(x).toFixed(d), z = Number(s) === 0; const [i, f] = s.split('.'); return (x < 0 && !z ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : ''); };
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const gauss = R => Math.sqrt(-2 * Math.log(1 - R())) * Math.cos(2 * Math.PI * R());

/* ───────── ages and shares ───────── */
const LIBBY = 5568, NOW = 5700, CLASSIC = 5730, MEAN = 8033; // half-lives: convention; recent evaluation; Godwin 1962. MEAN = 5568 / ln 2
const share = age => Math.exp(-age / MEAN);                  // conventional radiocarbon age to share of the 1950 standard
const age = F => -MEAN * Math.log(F);
const left = (t, half = NOW) => Math.pow(0.5, t / half);     // share left after t real years

/* ───────── ch3: counting ─────────
   A living sample has about 1.176e-12 carbon-14 atoms per carbon atom. Machine: catches 1 in 100 of them. Decay counter: 7 days.
   Own settings: the 1 in 100, the 7 days, a scatter that never goes below 0.2%, and a blank worth 0.2% of a living sample, known to 30%. */
const LAB = { ratio: 1.176e-12, perMg: 6.022e23 / 12.011 / 1000, catch: 0.01, days: 7, floor: 0.002, blank: 0.002, blankErr: 0.3 };
function count({ t = 5000, mg = 1, how = 'atoms', seed = 1 } = {}) {
  const fresh = mg * LAB.perMg * LAB.ratio, atoms = fresh * left(t), perDay = Math.LN2 / (NOW * 365.25);
  const eff = how === 'atoms' ? LAB.catch : 1 - Math.exp(-perDay * LAB.days);        // share of the atoms that is seen
  const full = fresh * eff, bg = full * LAB.blank, expct = atoms * eff + bg, z = gauss(rng(seed * 101 + 7));
  const n = Math.max(0, Math.round(expct + Math.sqrt(expct) * z)), F = (n - bg) / full;
  const sF = Math.sqrt(n / full / full + (LAB.blankErr * LAB.blank) ** 2 + (LAB.floor * Math.max(F, 0)) ** 2);
  const beyond = F < 2 * sF, lim = age(Math.max(F, 0) + 2 * sF);                     // Stuiver & Polach 1977: below two sigma, report "older than"
  const a = beyond ? null : age(F), up = beyond ? null : MEAN * sF / F;
  return { fresh, atoms, full, n, F, sF, beyond, lim, age: a, err: up, age5700: a == null ? null : a * NOW / LIBBY, decays: atoms * perDay };
}

/* ───────── the calibration curve (IntCal20) ───────── */
const T = [], MU = [], SG = [];
{ let a = 0, i = 0; RAW.seg.forEach(([p, q, s], k) => { for (let t = k ? p + s : p; t <= q; t += s) { a += RAW.dAge[i]; T.push(t); MU.push(a); SG.push(RAW.sig[i]); i++; } }); }
const END = 55000, mu = new Float64Array(END + 1), sg = new Float64Array(END + 1);
for (let i = 1; i < T.length; i++) for (let t = T[i - 1]; t <= T[i]; t++) { const w = (t - T[i - 1]) / (T[i] - T[i - 1]); mu[t] = MU[i - 1] + w * (MU[i] - MU[i - 1]); sg[t] = SG[i - 1] + w * (SG[i] - SG[i - 1]); }
const curveAt = bp => { const k = clamp(Math.round(bp), 0, END); return { age: mu[k], sig: sg[k] }; };

// years: calendar BP (before 1950) to a signed year, BC negative, with no year 0
const year = bp => { const y = 1950 - bp; return y > 0 ? y : y - 1; };
const toBP = y => 1950 - (y > 0 ? y : y + 1);

function weights(m, s, shift) { // probability of each calendar year 0..55000 BP, every year equally likely beforehand
  const p = new Float64Array(END + 1); let sum = 0;
  for (let t = 0; t <= END; t++) { const u = shift ? shift(mu[t]) : mu[t], v = s * s + sg[t] * sg[t], d = m - u; if (d * d > 64 * v) continue; const q = Math.exp(-d * d / 2 / v) / Math.sqrt(v); p[t] = q; sum += q; }
  if (sum > 0) for (let t = 0; t <= END; t++) p[t] /= sum;
  return { p, sum };
}
const GAP = 5, SLIVER = 0.005; // display: pieces closer than 5 years are joined, pieces below 0.5% are not listed
function ranges(p, lev) {      // highest-density years holding `lev` of the probability, as [older, younger, share]
  const idx = []; for (let t = 0; t < p.length; t++) if (p[t] > 0) idx.push(t); idx.sort((a, b) => p[b] - p[a]);
  const on = new Uint8Array(p.length); let c = 0; for (const t of idx) { on[t] = 1; c += p[t]; if (c >= lev) break; }
  const out = []; for (let t = 0; t < p.length; t++) if (on[t]) { let e = t, q = p[t]; for (;;) { if (on[e + 1]) { e++; q += p[e]; continue; } let g = 0; for (let k = 2; k <= GAP + 1; k++) if (on[e + k]) { g = k; break; } if (!g) break; for (let k = 1; k <= g; k++) q += p[e + k]; e += g; } out.push([e, t, q]); t = e; }
  return out.filter(r => r[2] >= SLIVER).reverse();
}
function calibrate({ m, s, lev = 0.954, shift } = {}) {
  const w = weights(m, s, shift); if (!(w.sum > 0)) return { p: w.p, list: [], young: m < 1000, old: m > 1000, none: true };
  const list = ranges(w.p, lev), tail = q => { let c = 0; for (let k = 0; k < 20; k++) c += w.p[q ? END - k : k]; return c; };
  return { p: w.p, list, span: list.length ? list[0][0] - list[list.length - 1][1] : 0, width: list.reduce((a, r) => a + r[0] - r[1] + 1, 0), young: list.length > 0 && list[list.length - 1][1] <= GAP && tail(0) > 0.005, old: list.length > 0 && list[0][0] >= END - 100 };
}

/* ───────── ch6: samples in a known order ─────────
   `k` samples, the first from the year `from`, each `gap` years later than the last. The measured ages are the curve plus chance (seeded).
   mode: 'single' (each alone), 'order' (only the order is known), 'rings' (the gaps are known exactly, as in one piece of wood). */
const ERA = { shang: -1250, flat: -700 };
function sequence({ from = ERA.shang, k = 5, gap = 25, s = 30, seed = 1, meas } = {}) {
  const R = rng(seed * 977 + 3), truth = [], m = [];
  for (let i = 0; i < k; i++) { const t = toBP(from) - i * gap; truth.push(t); const c = curveAt(t); m.push(meas ? meas[i] : Math.round(c.age + Math.sqrt(s * s + c.sig * c.sig) * gauss(R))); }
  return { truth, m, s, gap };
}
function solve({ m, s, gap }, mode) { // returns one probability array over [lo, hi] for each sample (exact, one-year grid)
  const k = m.length, P = m.map(x => weights(x, s).p); let lo = END, hi = 0;
  P.forEach(p => { for (let t = 0; t <= END; t++) if (p[t] > 0) { lo = Math.min(lo, t); break; } for (let t = END; t >= 0; t--) if (p[t] > 0) { hi = Math.max(hi, t); break; } });
  const N = hi - lo + 1, norm = a => { let c = 0; for (const x of a) c += x; return c > 0 ? a.map(x => x / c) : a; }, L = P.map(p => p.slice(lo, hi + 1));
  if (mode === 'single') return { lo, hi, post: L };
  if (mode === 'rings') { // one unknown: the year of the first sample
    const w = new Float64Array(N); for (let a = 0; a < N; a++) { let q = 1; for (let i = 0; i < k && q > 0; i++) { const b = a - i * gap; q *= b >= 0 ? L[i][b] * 100 : 0; } w[a] = q; }
    const n = norm(w); return { lo, hi, post: L.map((_, i) => { const o = new Float64Array(N); for (let a = i * gap; a < N; a++) o[a - i * gap] = n[a]; return o; }) };
  }
  // order: sample i+1 is not older than sample i, so its BP is not larger. Forward and backward sums.
  const fw = [], bw = []; let acc = new Float64Array(N).fill(1);
  for (let i = 0; i < k; i++) { fw[i] = norm(L[i].map((x, a) => x * acc[a])); const n = new Float64Array(N); let c = 0; for (let a = N - 1; a >= 0; a--) { c += fw[i][a]; n[a] = c; } acc = n; }
  acc = new Float64Array(N).fill(1);
  for (let i = k - 1; i >= 0; i--) { bw[i] = acc; const n = new Float64Array(N), v = norm(L[i].map((x, a) => x * acc[a])); let c = 0; for (let a = 0; a < N; a++) { c += v[a]; n[a] = c; } acc = n; }
  return { lo, hi, post: fw.map((f, i) => norm(f.map((x, a) => x * bw[i][a]))) };
}
function ordered(o, mode, lev = 0.954) {
  const d = o.m ? o : sequence(o), S = solve(d, mode), list = S.post.map(p => ranges(p, lev).map(([a, b, q]) => [a + S.lo, b + S.lo, q]));
  const width = list.map(l => l.reduce((a, r) => a + r[0] - r[1] + 1, 0)), hit = d.truth ? list.filter((l, i) => l.some(r => r[0] >= d.truth[i] && r[1] <= d.truth[i])).length : null;
  return { ...d, ...S, list, width, mean: width.reduce((a, b) => a + b, 0) / width.length, hit };
}

/* ───────── ch7: carbon from water ───────── */
const mixed = (m, part, R) => age((1 - part) * share(m) + part * share(m + R)); // body carbon: `part` of it from water that looks R years old
function seafood({ part = 0.153, R = 400, s = 27, truth = 873, m } = {}) {
  const c = curveAt(toBP(truth)), seen = m == null ? mixed(c.age, part, R) : m;
  return { truth, land: c.age, seen, shift: m == null ? seen - c.age : m - age((share(m)) / (1 - part + part * share(R))), raw: calibrate({ m: seen, s }), fixed: calibrate({ m: seen, s, shift: u => mixed(u, part, R) }) };
}

/* ───────── ch8: contamination ───────── */
const DIRT = { modern: 1, bomb: 1.5, dead: 0 };
const dirty = (real, part, kind = 'modern') => age((1 - part) * share(real) + part * DIRT[kind]);
const needed = (real, seen, kind = 'modern') => (share(seen) - share(real)) / (DIRT[kind] - share(real)); // share of foreign carbon that turns `real` into `seen`

/* ───────── ch9: how long carbon-14 can last ───────── */
const EARTHMASS = 5.97e24;
const halvings = (years, half = NOW) => years / half;
const lastAtom = kg => Math.log2(kg * 1000 / 14 * 6.022e23); // half-lives until one atom is left of `kg` of pure carbon-14

/* ───────── ch10: dilution ───────── */
const looks = permil => age(1 + permil / 1000); // apparent age of something growing in air at this Δ14C

return { clamp, fmt, rng, LIBBY, NOW, CLASSIC, MEAN, share, age, left, LAB, count, T, MU, SG, END, curveAt, year, toBP, weights, ranges, calibrate, ERA, sequence, solve, ordered, mixed, seafood, DIRT, dirty, needed, EARTHMASS, halvings, lastAtom, looks };
});
