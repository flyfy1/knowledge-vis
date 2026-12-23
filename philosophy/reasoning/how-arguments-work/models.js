/* How arguments work: every verdict and number on the page. No text. */
(function (root) {
'use strict';
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
function fmt(x, d) {
  if (!isFinite(x)) return '–';
  let s = Math.abs(x).toFixed(d); const neg = x < 0 && Number(s) !== 0;
  const p = s.split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ','); s = p.join('.');
  return (neg ? '−' : '') + s;
}

/* ch3: truth tables. A line is [literal, connective, literal]; a literal is 'P' or '-P'; connective '' uses the first literal only. */
const OPS = ['', '&', '|', '>', '='];
const lit = (l, row) => (l[0] === '-' ? !row[l[1]] : row[l[0]]);
function truth([a, op, b], row) {
  const x = lit(a, row); if (!op) return x;
  const y = lit(b, row);
  return op === '&' ? x && y : op === '|' ? x || y : op === '>' ? !x || y : x === y;
}
const lettersOf = lines => ['P', 'Q', 'R'].filter(c => lines.some(([a, op, b]) => a.endsWith(c) || (op && b.endsWith(c))));
function table(premises, conclusion) {
  const L = lettersOf([...premises, conclusion]), rows = [];
  for (let k = 0; k < 2 ** L.length; k++) {
    const v = {}; L.forEach((c, i) => { v[c] = !(k >> (L.length - 1 - i) & 1); });
    const pv = premises.map(p => truth(p, v)), all = pv.every(Boolean), c = truth(conclusion, v);
    rows.push({ v, pv, all, c, counter: all && !c });
  }
  const counters = rows.filter(r => r.counter).length, live = rows.filter(r => r.all).length;
  return { letters: L, rows, live, counters, valid: counters === 0, consistent: live > 0 };
}
const IF = ['P', '>', 'Q'];
const PRESETS = {
  ac: [[IF, ['Q', '', 'P']], ['P', '', 'P']],
  mp: [[IF, ['P', '', 'P']], ['Q', '', 'P']],
  mt: [[IF, ['-Q', '', 'P']], ['-P', '', 'P']],
  da: [[IF, ['-P', '', 'P']], ['-Q', '', 'P']],
  chain: [[IF, ['Q', '>', 'R']], ['P', '>', 'R']],
  or: [[['P', '|', 'Q'], ['-P', '', 'P']], ['Q', '', 'P']],
  circle: [[['P', '', 'P']], ['P', '', 'P']],
  clash: [[['P', '', 'P'], ['-P', '', 'P']], ['R', '', 'P']]
};

/* ch4: three circles S (bit 1), M (bit 2), P (bit 4). A world says which of the 7 inside regions have somebody in them. */
const BIT = { S: 1, M: 2, P: 4 };
function holds([q, x, y], world) {
  const X = BIT[x], Y = BIT[y]; let both = false, only = false;
  for (let r = 1; r < 8; r++) if (world >> r & 1 && r & X) { if (r & Y) both = true; else only = true; }
  return q === 'A' ? !only : q === 'E' ? !both : q === 'I' ? both : only;
}
const bits = w => { let n = 0; for (; w; w &= w - 1) n++; return n; };
const nonEmpty = w => ['S', 'M', 'P'].every(k => holds(['I', k, k], w));
function circles(premises, conclusion, someone) {
  let total = 0, against = 0, always = 0xFE, ever = 0, best = null;
  for (let w = 0; w < 256; w += 2) {
    if (someone && !nonEmpty(w)) continue;
    if (!premises.every(p => holds(p, w))) continue;
    total++; always &= w; ever |= w;
    if (!holds(conclusion, w)) { against++; if (best === null || bits(w) < bits(best)) best = w; }
  }
  const region = r => (total === 0 ? 'none' : always >> r & 1 ? 'some' : ever >> r & 1 ? 'open' : 'empty');
  return { total, against, valid: against === 0, consistent: total > 0, counter: best, regions: [1, 2, 3, 4, 5, 6, 7].map(r => [r, region(r)]) };
}
function census(someone) {                                                 // the 256 textbook syllogisms
  const Q = ['A', 'E', 'I', 'O'], ok = [];
  for (let fig = 1; fig <= 4; fig++) for (const a of Q) for (const b of Q) for (const c of Q) {
    const major = fig === 1 || fig === 3 ? [a, 'M', 'P'] : [a, 'P', 'M'], minor = fig <= 2 ? [b, 'S', 'M'] : [b, 'M', 'S'];
    if (circles([major, minor], [c, 'S', 'P'], someone).valid) ok.push(a + b + c + fig);
  }
  return ok;
}
const SYL = {
  barbara: [[['A', 'S', 'M'], ['A', 'M', 'P']], ['A', 'S', 'P']],
  middle: [[['A', 'M', 'P'], ['A', 'S', 'P']], ['A', 'S', 'M']],
  some: [[['I', 'S', 'M'], ['I', 'M', 'P']], ['I', 'S', 'P']],
  no: [[['A', 'S', 'M'], ['E', 'M', 'P']], ['E', 'S', 'P']],
  import: [[['A', 'M', 'S'], ['A', 'M', 'P']], ['I', 'S', 'P']]
};

/* ch5: Bayes. */
const bayes = (prior, g, b) => prior * g / (prior * g + (1 - prior) * b);
const EV = { prior: 0.3, n: 6, g: 0.8, b: 0.4, copy: 0.7 };
/* n reviews, all praising. The first is independent; each later one repeats the first with probability copy, otherwise judges for itself. */
function reviews(o) {
  const { prior, n, g, b, copy } = { ...EV, ...o };
  const like = p => (n === 0 ? 1 : p * (copy + (1 - copy) * p) ** (n - 1));
  const lr = like(g) / like(b), one = g / b;
  return { post: bayes(prior, like(g), like(b)), indep: bayes(prior, g ** n, b ** n), lr, one, worth: one === 1 ? NaN : Math.log(lr) / Math.log(one) };
}

/* ch8: a slope. After the first step, n more steps are needed; each happens with its own probability. */
const SL = { n: 5, p: 0.8, ease: 0, base: 0.1 };
function slope(o) {
  const { n, p, ease, base } = { ...SL, ...o }, steps = [], left = [1];
  for (let i = 0; i < n; i++) { const q = 1 - (1 - p) * (1 - ease) ** i; steps.push(q); left.push(left[i] * q); }
  const reach = left[n], withStep = 1 - (1 - base) * (1 - reach);
  return { steps, left, reach, base, withStep, extra: withStep - base, half: 0.5 ** (1 / n), stops: left.findIndex(x => x < 0.5) };
}

/* ch11: argument map. The two routes are separate; inside a route every premise is needed; v is needed by both. */
const MAP = { leaves: ['v', 'a', 'b', 'c', 'd', 'e', 'f'], sub: { gain: ['a', 'b'], cheap: ['c', 'd'], tried: ['e', 'f'] }, routes: { one: ['gain', 'cheap'], two: ['tried'] } };
function map(on) {
  const has = k => on.includes(k), sub = {}, routes = {};
  for (const [k, need] of Object.entries(MAP.sub)) sub[k] = need.every(has);
  for (const [k, need] of Object.entries(MAP.routes)) routes[k] = need.every(s => sub[s]) && has('v');
  const count = Object.values(routes).filter(Boolean).length;
  return { sub, routes, count, stands: count > 0 };
}
function weak(on) {                                                        // which single removals topple it, and the fewest needed
  if (!map(on).stands) return { single: [], fewest: 0 };
  const single = on.filter(k => !map(on.filter(x => x !== k)).stands);
  let fewest = on.length;
  for (let m = 1; m < 2 ** on.length; m++) { const k = bits(m); if (k < fewest && !map(on.filter((_, i) => !(m >> i & 1))).stands) fewest = k; }
  return { single, fewest };
}

const M = { clamp, fmt, OPS, truth, table, PRESETS, BIT, holds, circles, census, SYL, bayes, EV, reviews, SL, slope, MAP, map, weak };
if (typeof module !== 'undefined' && module.exports) module.exports = M; else root.ArgumentModels = M;
})(typeof window !== 'undefined' ? window : globalThis);
