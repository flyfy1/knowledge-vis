/* Why rhythm moves us: the models. Pure functions, no DOM, no sound. Every number in the prose comes from here through
   bindings.cjs; tests/models.cjs checks them against independent calculations. Times are in milliseconds unless noted. */
(function (root) {
'use strict';
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
function fmt(x, d) {
  if (!isFinite(x)) return '—';
  const v = Math.abs(x) < 0.5 * Math.pow(10, -(d || 0)) ? 0 : x;
  const s = Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 });
  return (v < 0 ? '−' : '') + s;
}
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const lcm = (a, b) => a / gcd(a, b) * b;
const beatMs = bpm => 60000 / bpm;

/* ch4: Longuet-Higgins and Lee's idea on sixteen steps of a four-beat bar. A step's weight is 0 for step 1, −1 for the
   middle, −2 for the other beats, −3 for the halves between beats, −4 for the rest. A note counts as syncopated when a
   heavier step falls silent before the next note; its strength is the difference in weight, taken from the heaviest such step
   only (as in Smith and Honing's 2006 reading of the rule). Two things are not in the 1984 paper: the strengths are added up,
   and the bar wraps round. indexEveryRest is the sum used by Fitch and Rosenfeld (2007), which counts every heavier silent step. */
const WEIGHTS = [0, -4, -3, -4, -2, -4, -3, -4, -1, -4, -3, -4, -2, -4, -3, -4];
function syncopations(p) {
  const n = 16, out = [];
  for (let i = 0; i < n; i++) if (p[i]) {
    let best = -99, at = -1;
    for (let k = 1; k < n && !p[(i + k) % n]; k++) { const w = WEIGHTS[(i + k) % n]; if (w > best) { best = w; at = (i + k) % n; } }
    if (best > WEIGHTS[i]) out.push({ note: i, rest: at, strength: best - WEIGHTS[i] });
  }
  return out;
}
const syncIndex = p => syncopations(p).reduce((s, e) => s + e.strength, 0);
function indexEveryRest(p) {
  let sum = 0;
  for (let i = 0; i < 16; i++) if (p[i]) for (let k = 1; k < 16 && !p[(i + k) % 16]; k++) sum += Math.max(0, WEIGHTS[(i + k) % 16] - WEIGHTS[i]);
  return sum;
}
const steps = s => [...s].map(c => (c === 'x' ? 1 : 0));
/* My own patterns, five notes each, so that only their placing differs. a, d and f are the ready-made ones in ch4. */
const PATTERNS = [
  { id: 'a', p: steps('x...x...x...x.x.') },
  { id: 'b', p: steps('x...x..x..x.x...') },
  { id: 'c', p: steps('x.xx...x....x...') },
  { id: 'd', p: steps('x..x...x..x..x..') },
  { id: 'f', p: steps('.x.x...x...x...x') },
  { id: 'g', p: steps('x.x.x...x...x...') },
  { id: 'h', p: steps('x..x.x.x...x....') },
  { id: 'k', p: steps('...x.x.x...x.x..') },
];
/* ch8: the order in which the blind-rating lab offers five of them; none has been heard, with its index, in ch4 */
const BLIND = ['h', 'g', 'k', 'b', 'c'];

/* ch5: a even hits against b even hits in one cycle */
function poly(a, b) {
  const L = lcm(a, b), g = gcd(a, b), hits = [];
  for (let k = 0; k < L; k++) { const A = k % (L / a) === 0, B = k % (L / b) === 0; if (A || B) hits.push({ k, A, B }); }
  return { L, g, hits, count: hits.length };
}

/* ch6: a beat split long–short with ratio r. The dashed line keeps the short note at 100 ms and stops at 3.5. */
function swing(bpm, r) { const B = beatMs(bpm); return { beat: B, long: B * r / (1 + r), short: B / (1 + r) }; }
const ratioForShort = (bpm, short) => beatMs(bpm) / short - 1;
const swingGuide = bpm => clamp(ratioForShort(bpm, 100), 1, 3.5);

/* seeded random numbers (mulberry32) and a normal deviate, so that runs repeat */
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function normals(seed, n) { const r = rng(seed), out = []; while (out.length < n) out.push(Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r())); return out; }

/* ch7: offsets of taps from the nearest click, then their mean and spread. clicks and taps in ms, ascending. */
function offsets(clicks, taps, gap) {
  return taps.map(t => { let best = Infinity; for (const c of clicks) if (Math.abs(t - c) < Math.abs(best)) best = t - c; return best; }).filter(d => Math.abs(d) <= gap / 2);
}
function meanSd(a) {
  const n = a.length; if (!n) return { n, mean: NaN, sd: NaN };
  const mean = a.reduce((s, x) => s + x, 0) / n;
  return { n, mean, sd: n > 1 ? Math.sqrt(a.reduce((s, x) => s + (x - mean) * (x - mean), 0) / (n - 1)) : NaN };
}

/* ch7: what the tapping lab counts. A second contact within a quarter of a beat is a bounce and is dropped; of several taps
   nearest the same click only the closest counts. If the offsets spread over more than about a fifth of the beat (taps
   strewn at random give 0.29), the taps do not follow the clicks and their mean says nothing: `loose`. */
function tapStats(clicks, taps, gap, skip, keep) {
  const clean = [], by = new Map();
  for (const t of taps) if (!clean.length || t - clean[clean.length - 1] >= gap / 4) clean.push(t);
  for (const t of clean) {
    let j = -1; clicks.forEach((c, i) => { if (j < 0 || Math.abs(t - c) < Math.abs(t - clicks[j])) j = i; });
    if (j < 0 || Math.abs(t - clicks[j]) > gap / 2) continue;
    if (!by.has(j) || Math.abs(t - clicks[j]) < Math.abs(by.get(j))) by.set(j, t - clicks[j]);
  }
  const a = [...by.values()].slice(skip || 0).slice(-(keep || 1e9)), q = meanSd(a);
  return Object.assign(q, { a, loose: q.n > 7 && q.sd > 0.22 * gap });
}

/* ch7: the two-process correction model (van der Steen and Keller 2013, equations 1 and 2, written for the tapper):
   next tap = this tap + own period − (alpha + beta)·error; own period ← own period − beta·error.
   The error is measured from the nearest click, so a tapper who falls more than half a beat behind locks on to the wrong
   click. The clicks run at T0 for `pre` beats and then jump to T1. No random timing error is added. */
const FOL = { T0: 500, T1: 450, alpha: 0.5, beta: 0, pre: 4, n: 28 };
function follow(o) {
  const P = Object.assign({}, FOL, o), clicks = [0];
  for (let i = 1; i < P.n + 24; i++) clicks.push(clicks[i - 1] + (i <= P.pre ? P.T0 : P.T1));
  const taps = [], err = [], idx = [], per = [];
  let t = 0, T = P.T0;
  for (let i = 0; i < P.n; i++) {
    let j = 0; for (let k = 1; k < clicks.length; k++) if (Math.abs(t - clicks[k]) < Math.abs(t - clicks[j])) j = k;
    const e = t - clicks[j];
    taps.push(t); err.push(e); idx.push(j); per.push(T);
    t = t + T - (P.alpha + P.beta) * e; T = T - P.beta * e;
  }
  const slips = idx.filter((j, i) => i && j - idx[i - 1] !== 1).length;
  return { P, clicks: clicks.slice(0, P.n), taps, err, idx, per, slips, last: err[P.n - 1], locked: slips === 0, steady: P.beta > 0 ? 0 : (P.T0 - P.T1) / P.alpha };
}
/* largest change of beat length a tapper with phase correction only can hold: the lag must stay under half a beat */
const holdLimit = (alpha, T1) => alpha * T1 / 2;

/* ch10: cycles. `at` are the hit positions as fractions of the whole, `g` the group sizes, `unit` my own default length
   of one count in ms (the Bulgarian ones follow Hristov's 400 to 432 counts a minute). */
const CYCLES = {
  ban: { n: 4, g: [1, 1, 1, 1], unit: 800 },
  teen: { n: 16, g: [4, 4, 4, 4], unit: 420, syl: ['Dha', 'dhin', 'dhin', 'dha', 'dha', 'dhin', 'dhin', 'dha', 'dha', 'tin', 'tin', 'na', 'na', 'dhin', 'dhin', 'dha'] },
  rupak: { n: 7, g: [3, 2, 2], unit: 420, syl: ['tin', 'tin', 'na', 'dhin', 'na', 'dhin', 'na'] },
  paid: { n: 5, g: [2, 3], unit: 145 },
  ruch: { n: 7, g: [2, 2, 3], unit: 145 },
  kop: { n: 11, g: [2, 2, 3, 2, 2], unit: 145 },
  ewe: { n: 12, g: [3, 3, 3, 3], unit: 190, on: [0, 2, 4, 5, 7, 9, 11] },
  jembe: { n: 12, g: [3, 3, 3, 3], unit: 167, split: [27, 33, 40] },
};
function cycle(id) {
  const c = CYCLES[id], starts = []; let s = 0; for (const g of c.g) { starts.push(s); s += g; }
  const pos = []; for (let i = 0; i < c.n; i++) {
    if (c.split) { const b = Math.floor(i / 3), k = i % 3; pos.push((b + [0, c.split[0], c.split[0] + c.split[1]][k] / 100) / c.g.length); } else pos.push(i / c.n);
  }
  return Object.assign({ id, starts, pos, len: c.n * c.unit }, c);
}

root.RhythmModels = { clamp, fmt, gcd, lcm, beatMs, WEIGHTS, syncopations, syncIndex, indexEveryRest, steps, PATTERNS, BLIND, poly, swing, ratioForShort, swingGuide, rng, normals, offsets, meanSd, tapStats, FOL, follow, holdLimit, CYCLES, cycle };
if (typeof module !== 'undefined') module.exports = root.RhythmModels;
})(typeof window !== 'undefined' ? window : globalThis);
