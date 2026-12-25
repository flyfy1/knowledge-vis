/* How digestion works: models. Language-neutral; used by app.js, bindings.cjs and tests/models.cjs. */
(function (root, factory) { const M = factory(); if (typeof module !== 'undefined' && module.exports) module.exports = M; else root.GutModels = M; })(typeof self !== 'undefined' ? self : this, () => {
'use strict';
function fmt(x, d = 0) {
  if (!isFinite(x)) return '–';
  const s = Math.abs(x).toFixed(d), neg = x < 0 && Number(s) !== 0, [i, f] = s.split('.');
  return (neg ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : '');
}

/* ───── ch2: pushing and mixing ─────
   A row of 40 short stretches of gut. The meal fills 8 of them; its rear half is marked (a), its front half is not (b).
   push: a ring closes behind the meal and the gut ahead relaxes, so everything moves on by one stretch.
   mix:  rings close at every second border; the two halves on either side of a relaxed border run together and stir. The next squeeze uses the other borders.
   both: three mixing squeezes, then one push. */
const GUT = { n: 40, from: 12, len: 8, max: 12, perMin: 12 };   // 12 squeezes a minute: duodenum, OpenStax 23.5
function moves({ mode = 'mix', steps = 0 } = {}) {
  let a = Array(GUT.n).fill(0), b = Array(GUT.n).fill(0), offset = 1, last = null, pushes = 0;
  for (let i = 0; i < GUT.len; i++) (i < GUT.len / 2 ? a : b)[GUT.from + i] = 1;
  const N = Math.min(GUT.max, steps);
  for (let s = 1; s <= N; s++) {
    if (mode === 'push' || (mode === 'both' && s % 4 === 0)) { a = [0, ...a.slice(0, -1)]; b = [0, ...b.slice(0, -1)]; pushes++; last = { kind: 'push' }; continue; }
    for (let i = offset; i + 1 < GUT.n; i += 2) { const x = (a[i] + a[i + 1]) / 2, y = (b[i] + b[i + 1]) / 2; a[i] = a[i + 1] = x; b[i] = b[i + 1] = y; }
    last = { kind: 'mix', offset }; offset = 1 - offset;
  }
  let m = 0, c = 0, same = 0;
  for (let i = 0; i < GUT.n; i++) { const t = a[i] + b[i]; m += t; c += t * i; same += Math.min(a[i], b[i]); }
  const first = a.findIndex((v, i) => v + b[i] > 1e-9);
  return { a, b, mass: m, moved: c / m - (GUT.from + (GUT.len - 1) / 2), mixed: 2 * same / m, steps: N, seconds: N * 60 / GUT.perMin, last, first, pushes };
}

/* ───── ch5: where a meal is ─────
   Solids: wait 30 min (Camilleri 1989), then leave the stomach at a steady rate, half gone at 112 min (Notivol 1984).
   Liquids: the four measured points of Notivol 1984 (100% at 15 min, 56.7 at 45, 43.3 at 75, 35.5 at 105), joined by exponential pieces; the last piece is carried on.
   Small intestine: each portion takes 3 to 5 h (OpenStax), spread evenly. Leaving the body: a smooth rise from 0.7 to 1.3 times the chosen passage time; that spread is my own setting. */
const LAG = 30, HALF = 112, EMPTY = LAG + 2 * (HALF - LAG);   // min
const LIQ = [[15, 1], [45, 0.567], [75, 0.433], [105, 0.355]];
const solid = min => min <= LAG ? 1 : min >= EMPTY ? 0 : 1 - (min - LAG) / (EMPTY - LAG);
function liquid(min) {
  if (min <= LIQ[0][0]) return 1;
  let i = 0; while (i < LIQ.length - 2 && min > LIQ[i + 1][0]) i++;
  const [t0, y0] = LIQ[i], [t1, y1] = LIQ[i + 1], k = Math.log(y0 / y1) / (t1 - t0);
  return y0 * Math.exp(-k * (min - t0));
}
const PASS = { fast: 14, mid: 28.7, slow: 58 };               // h: Asnicar 2021, median 28.7, 14 to 58 counted as normal
const SI = [180, 300];                                        // min
function meal({ h = 0, kind = 'solid', pass = 'mid' } = {}) {
  const t = h * 60, f = kind === 'solid' ? solid : liquid, stomach = f(t);
  let colonIn = 0; const n = 48;                              // average over the time spent in the small intestine
  for (let i = 0; i < n; i++) { const d = SI[0] + (SI[1] - SI[0]) * (i + 0.5) / n; colonIn += t > d ? (1 - f(t - d)) / n : 0; }
  colonIn = Math.min(1, colonIn);
  const T = PASS[pass], z = Math.min(1, Math.max(0, (h / T - 0.7) / 0.6)), out = Math.min(colonIn, z * z * (3 - 2 * z));
  const parts = { stomach, small: Math.max(0, 1 - stomach - colonIn), large: Math.max(0, colonIn - out), out };
  const top = Object.keys(parts).reduce((m, k) => (parts[k] > parts[m] ? k : m), 'stomach');
  return { ...parts, top };
}
const clock = i => 76 * Math.pow(i / 100, 3);                 // slider 0..100 to hours: fine steps early, coarse later

/* ───── ch8: surface of the gut wall ─────
   Helander and Fändriks 2014: range of the villi factor from the abstract; lengths, folds and the factor 6.5 × 13 from the paper's own sum as quoted in BioNumbers 111126. */
const BODY = { lSmall: 2.91, lLarge: 1.9, dSmall: 0.025, dLarge: 0.048, folds: 1.57, finger: [60, 120], large: 6.5, published: 32 };
const COURT = { badminton: [13.4, 6.1], tennis: [23.77, 10.97] };   // m, doubles
function area({ stage = 2, factor = 85 } = {}) {
  const tube = Math.PI * BODY.dSmall * BODY.lSmall, folded = tube * BODY.folds;
  const small = stage === 0 ? tube : stage === 1 ? folded : folded * factor;
  const large = Math.PI * BODY.dLarge * BODY.lLarge * BODY.large;
  const half = COURT.badminton[0] * COURT.badminton[1] / 2, tennis = COURT.tennis[0] * COURT.tennis[1];
  return { tube, folded, small, large, times: small / tube, half, tennis, side: Math.sqrt(small), ofTennis: small / tennis };
}

/* ───── ch9: the day's water ─────
   9 L enter the small intestine (2.3 L eaten and drunk, the rest digestive juices), about 90% is taken back there (OpenStax 23.7).
   Own settings: the large intestine takes 87% of what arrives, and never more than 4 L a day. */
const WATER = { food: 2.3, juice: 6.7, share: 0.87, cap: 4 };
function water({ extra = 0, taken = 0.9 } = {}) {
  const enter = WATER.food + WATER.juice + extra, small = enter * taken, arrive = enter - small, want = arrive * WATER.share, large = Math.min(WATER.cap, want), out = arrive - large;
  return { enter, small, arrive, large, out, full: want > WATER.cap, zone: want > WATER.cap ? 'over' : out < 0.2 ? 'usual' : 'cover' };
}

const DAY = WATER.food + WATER.juice; /* an ordinary day's inflow: the lab shows it as 100 parts */
return { fmt, DAY, GUT, moves, LAG, HALF, EMPTY, LIQ, solid, liquid, PASS, SI, meal, clock, BODY, COURT, area, WATER, water };
});
