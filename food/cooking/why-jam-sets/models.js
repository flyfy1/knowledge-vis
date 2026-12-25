/* Why does jam set: models. Language-neutral; used by app.js, bindings.cjs and tests/models.cjs. */
(function (root, factory) { const M = factory(); if (typeof module !== 'undefined' && module.exports) module.exports = M; else root.JamModels = M; })(typeof self !== 'undefined' ? self : this, () => {
'use strict';
function fmt(x, d = 0) {
  if (!isFinite(x)) return '–';
  const s = Math.abs(x).toFixed(d), neg = x < 0 && Number(s) !== 0, [i, f] = s.split('.');
  return (neg ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : '');
}

/* ───────── ch1 and ch8: a flat grid of threads ─────────
   COLS × (COLS + 1) crossing points. Each link has its own lucky number in 0..1 and is present when that number is below p.
   By symmetry this shape holds together from top to bottom in exactly half of all batches at p = 1/2. */
const COLS = 20, ROWS = COLS + 1;
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function grid(seed) {
  const r = rng(seed * 7919 + 13), links = [], id = (x, y) => y * COLS + x;
  for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
    if (x + 1 < COLS) links.push({ a: id(x, y), b: id(x + 1, y), u: r() });
    if (y + 1 < ROWS) links.push({ a: id(x, y), b: id(x, y + 1), u: r() });
  }
  return links;
}
function union() {
  const n = COLS * ROWS + 2, up = Array.from({ length: n }, (_, i) => i), size = Array(n).fill(1);
  const find = i => { while (up[i] !== i) { up[i] = up[up[i]]; i = up[i]; } return i; };
  return { find, size, join(a, b) { a = find(a); b = find(b); if (a === b) return; if (size[a] < size[b]) [a, b] = [b, a]; up[b] = a; size[a] += size[b]; } };
}
/* state of one batch at link share p: does one piece reach from top to bottom, and how big is the biggest piece */
function net(links, p) {
  const u = union(), on = links.filter(l => l.u < p);
  on.forEach(l => u.join(l.a, l.b));
  const top = new Set(), hold = new Set(); let big = 0;
  for (let x = 0; x < COLS; x++) top.add(u.find(x));
  for (let x = 0; x < COLS; x++) { const r = u.find((ROWS - 1) * COLS + x); if (top.has(r)) hold.add(r); }
  for (let i = 0; i < COLS * ROWS; i++) big = Math.max(big, u.size[u.find(i)]);
  return { spans: hold.size > 0, big: big / (COLS * ROWS), links: on.map(l => ({ a: l.a, b: l.b, held: hold.has(u.find(l.a)) })) };
}
/* the share at which this batch first holds together: add the links one by one, lowest number first */
function firstSpan(links) {
  const u = union(), T = COLS * ROWS, B = T + 1;
  for (let x = 0; x < COLS; x++) { u.join(T, x); u.join(B, (ROWS - 1) * COLS + x); }
  for (const l of [...links].sort((p, q) => p.u - q.u)) { u.join(l.a, l.b); if (u.find(T) === u.find(B)) return l.u; }
  return 1;
}

/* ───────── ch3 and ch5: sugar, water and boiling ───────── */
const SUGAR = 342.30, WATER = 18.015, KB = 0.512, NORRISH = 6.777;   // g/mol, g/mol, °C·kg/mol, fitted constant for sucrose (Zuorro 2021)
const moleShare = w => { const s = w / SUGAR, q = (100 - w) / WATER; return s / (s + q); };          // w: sugar, % by weight
const activity = w => { const x = moleShare(w); return (1 - x) * Math.exp(-NORRISH * x * x); };
const simpleRise = w => KB * (w / SUGAR) / ((100 - w) / 1000);
/* the steam-pressure and air-pressure formulas of why-cooking-times-vary, ch7. That page changes to a second set of constants above
   100 °C, which makes a step of 0.15 °C there; a rise of a few degrees needs one smooth curve, so the first set is used throughout
   (at 120 °C it is still within 0.2 °C of the steam tables). */
const boilKPa = k => 1730.63 / (8.07131 - Math.log10(k * 760 / 101.325)) - 233.426;
const air = m => 101.325 * Math.pow(1 - 2.25577e-5 * m, 5.25588);
/* syrup boils when activity × steam pressure of water = air pressure */
const boil = (w, m = 0) => boilKPa(air(m) / activity(w));
const rise = (w, m = 0) => boil(w, m) - boilKPa(air(m));
const RULE = 8 / 1.8;                                       // "8 °F above the boiling point of water"
const ruleShare = m => { let a = 40, b = 85; for (let i = 0; i < 60; i++) { const c = (a + b) / 2; if (rise(c, m) < RULE) a = c; else b = c; } return (a + b) / 2; };
const GERLACH = [[10, 100.4], [20, 100.6], [30, 101.0], [40, 101.5], [50, 102.0], [60, 103.0], [70, 106.5], [80, 112.0], [90.8, 130.0]];
const USDA = [220, 218, 216, 214, 212, 211, 209, 207, 205]; // °F, sea level and then every 1,000 ft
const pot = water => {                                      // 100 parts of sugar, `water` parts of water left
  const w = 100 * 100 / (100 + water);
  return { w, T: 0, kind: w < 54.5 ? 'thin' : w < 64.5 ? 'near' : w < 68.5 ? 'jam' : 'over' };
};

/* ───────── ch4: published statements only, no curve between them ───────── */
const SUGARS = [30, 45, 58, 64, 66, 72], PHS = [2.8, 3.2, 3.5, 4.0];
const bySugar = { 30: 'no', 45: 'no', 58: 'split', 64: 'weak', 66: 'good', 72: 'hard' };
const byPH = { 2.8: 'hard', 3.2: 'good', 3.5: 'split', 4: 'no' };
const ORDER = ['no', 'split', 'weak', 'hard', 'good'];      // the worse of the two decides (this page's own rule)
function sets(kind, sugar, ph) {
  if (kind === 'lmno') return { r: 'no', why: 'calcium' };
  if (kind === 'lmca') return ph < 3 ? { r: 'split', why: 'open' } : { r: 'good', why: 'lm' };
  const a = bySugar[sugar], b = byPH[ph], r = ORDER[Math.min(ORDER.indexOf(a), ORDER.indexOf(b))];
  return { r, a, b, why: r === 'good' ? 'good' : a === r && b === r ? 'both' : a === r ? 'sugar' : 'acid' };
}

/* ───────── ch7: gels that remember where they came from ───────── */
const GELS = {                                              // °C: [lowest, highest] reported
  mammal: { set: [20, 27], melt: [28, 34] },
  fish: { set: [4, 12], melt: [11, 21] },
  agar: { set: [32, 43], melt: [85, 100] },
};
/* s is 'liquid', 'gel' or 'maybe' (inside a reported range); T the new temperature */
function gelStep(kind, s, T) {
  const g = GELS[kind];
  if (T < g.set[0]) return 'gel';
  if (T >= g.melt[1]) return 'liquid';
  if (s === 'gel') return T > g.melt[0] ? 'maybe' : 'gel';
  if (s === 'liquid') return T < g.set[1] ? 'maybe' : 'liquid';
  return 'maybe';
}
/* walk there one degree at a time, so a jump and a slow drag end the same */
function gelMove(kind, s, from, to) { const d = Math.sign(to - from); let T = from; while (T !== to) { T += d; s = gelStep(kind, s, T); } return s; }

/* ───────── ch8: the pineapple enzyme ───────── */
const EA = 313180, K50 = -Math.log(0.83) / 60;              // J/mol; per minute at 50 °C (Jutamongkon 2010, abstract)
const dying = T => K50 * Math.exp(-EA / 8.314 * (1 / (T + 273.15) - 1 / 323.15));
const enzyme = (T, min) => Math.exp(-dying(T) * min);       // share of the enzyme still working
const CUT = 0.10, P0 = 0.75;                                // this page's own: links lost per hour with all the enzyme; links at the start
const linksLeft = (a, h) => P0 * Math.exp(-CUT * a * h);
const hoursToFall = (a, pc) => (a < 1e-9 ? Infinity : Math.log(P0 / pc) / (CUT * a));
function pineapple(gel, T, min, h, links) {
  const a = enzyme(T, min), p = gel === 'gelatine' ? linksLeft(a, h) : P0, n = net(links, p);
  return { a, p, spans: n.spans, net: n, kind: gel !== 'gelatine' ? 'plant' : !n.spans ? 'fall' : a < 0.02 ? 'dead' : h === 0 ? 'start' : 'hold' };
}

return { fmt, COLS, ROWS, grid, net, firstSpan, moleShare, activity, simpleRise, boilKPa, air, boil, rise, RULE, ruleShare, GERLACH, USDA, pot, SUGARS, PHS, sets, GELS, gelStep, gelMove, dying, enzyme, linksLeft, hoursToFall, pineapple, CUT, P0, NORRISH, KB };
});
