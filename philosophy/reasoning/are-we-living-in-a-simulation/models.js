/* Are we living in a simulation: pure models, no text. Works in the page (window.SimModels) and in node.
   Lab 1: Bostrom's fraction and the three propositions. Lab 2: worlds of unequal size (Bostrom and Kulczycki 2011). Lab 3: the fraction
   when the reader is unsure (average over a guessed range). Lab 4: Sleeping Beauty, seeded tosses. Lab 5: operations and time.
   Lab 6: a wave on a square grid, crude and improved. Fig. 7: Conway's Game of Life. */
(function (root, make) { const m = make(); if (typeof module === 'object' && module.exports) module.exports = m; else root.SimModels = m; })(typeof self !== 'undefined' ? self : this, () => {
'use strict';
function fmt(x, d) {
  if (!isFinite(x)) return '—';
  const s = Math.abs(x).toFixed(d), [i, f] = s.split('.'), neg = x < 0 && Number(s) !== 0;
  return (neg ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : '');
}
const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
const sup = n => String(n).split('').map(c => SUP[c]).join('');
function sci(x, d) { if (x === 0) return '0'; let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (Number(Math.abs(m).toFixed(d)) >= 10) { m /= 10; e++; } return Number(m.toFixed(d)) === 1 ? '10' + sup(e) : fmt(m, d) + ' × 10' + sup(e); }
/* a plain number while it is readable, a power of ten otherwise */
const big = x => (x >= 1e7 || (x > 0 && x < 1e-3) ? sci(x, 1) : fmt(x, x >= 100 ? 0 : x >= 10 ? 1 : 2));
/* percent without ever rounding to a false 0 or 100 */
function pc(v) {
  if (v <= 0) return '0'; if (v >= 1) return '100';
  const p = v * 100;
  const cut = s => (s.includes('.') ? s.replace(/\.?0+$/, '') : s);
  if (p < 0.00999) return sci(p, 0); if (p > 99.99) return '> 99.99'; if (p > 99) return cut(fmt(Math.floor(p * 100 + 1e-6) / 100, 2)); return cut(fmt(p, p < 0.9999 ? 2 : p < 10 ? 1 : 0));
}
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/* ── Lab 1: share of minds that are simulated = fP·fI·N / (fP·fI·N + 1), Bostrom 2003, formula (*) ── */
const share = (f, N) => f * N / (f * N + 1);
const EDGE = 0.01;                                          // the page's own reading of "close to zero" and, as 99%, "close to one"
const E = 1e-9;                                             // slider powers of ten are not exact
function three(fP, fI, N) { const s = share(fP * fI, N); return { s, p1: fP < EDGE * (1 - E), p2: fI < EDGE * (1 - E), p3: s >= (1 - EDGE) * (1 - E) }; }
const enough = (1 - EDGE) / EDGE / (EDGE * EDGE);           // from this N on, one of the three is always true

/* ── Lab 3: f is unknown: every power of ten between 10^−a and 1 counts the same; N = 10^n; with chance b there are no simulated minds at all ── */
function average(b, a, n) {
  const N = 10 ** n, lo = 10 ** -a;
  const mean = a === 0 ? share(1, N) : (Math.log(N + 1) - Math.log(N * lo + 1)) / (a * Math.LN10);
  return { mean, all: (1 - b) * mean };
}

/* ── Lab 5: operations for every human mind so far ── */
const PEOPLE = 1e11, YEARS = 50, SECS = 3e7 /* seconds in a year, as the 2003 footnote rounds them */, YEAR = 31557600, PLANET = 1e42, TOP = 2.198e18, AGE = 13.8e9 * YEAR;
const ops = rate => PEOPLE * YEARS * SECS * rate;
const runs = (rate, power, part) => { const n = ops(rate); return { ops: n, time: n / (power * part), perYear: power * part * YEAR / n }; };

/* ── Lab 4: Sleeping Beauty. Heads: one waking. Tails: k wakings ── */
function beauty(k, tosses, seed) { const r = rng(seed); let heads = 0; const list = []; for (let i = 0; i < tosses; i++) { const h = r() < 0.5; list.push(h); if (h) heads++; } const tails = tosses - heads; return { list, heads, tails, wakings: heads + tails * k }; }
const byWaking = k => 1 / (1 + k);

/* ── Lab 2: a share f of the original civilizations runs N copies of its own past; the others hold `ratio` times as many people ── */
function unequal(f, N, ratio) {
  const sim = f * N, run = f, other = (1 - f) * ratio, all = sim + run + other;
  return { sim: sim / all, run: run / all, other: other / all, formula: share(f, N) };
}

/* ── Lab 6: energy of a massless wave on a square grid of spacing b, for momentum p = x/b in direction a. Units: E·b.
   crude: E² = Σ 4 sin²(pᵢ/2). improved: E² = Σ 4 (sin²(pᵢ/2) + sin⁴(pᵢ/2)/3), which cancels the first error. ── */
function onGrid(x, a, better) {
  const one = q => { const s = Math.sin(q / 2) ** 2; return 4 * (better ? s + s * s / 3 : s); };
  return Math.sqrt(one(x * Math.cos(a)) + one(x * Math.sin(a)));
}
/* E/p − 1 along a side of the grid and along the diagonal; series for tiny x, where the difference drowns in rounding */
function off(x, better) {
  if (x < 0.02) { const s = x * x; return better ? { side: -s * s / 180, diag: -s * s / 720 } : { side: -s / 24, diag: -s / 48 }; }
  return { side: onGrid(x, 0, better) / x - 1, diag: onGrid(x, Math.PI / 4, better) / x - 1 };
}

/* spacing in metres for a particle of 10¹¹ GeV: b = x·ħc/E, ħc = 0.19733 GeV·fm */
const spacing = x => x * 0.19733 * 1e-15 / 1e11;

/* ── Fig. 7: Conway's rule: born on 3 neighbours, survives on 2 or 3 ── */
function life(cells) {
  const near = new Map(), on = new Set(cells.map(c => c.join()));
  for (const [x, y] of cells) for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) if (i || j) { const k = (x + i) + ',' + (y + j); near.set(k, (near.get(k) || 0) + 1); }
  return [...near].filter(([k, v]) => v === 3 || (v === 2 && on.has(k))).map(([k]) => k.split(',').map(Number));
}
const GLIDER = [[1, 0], [2, 1], [0, 2], [1, 2], [2, 2]];

return { fmt, sci, big, pc, sup, rng, share, three, enough, EDGE, average, ops, runs, PEOPLE, YEARS, SECS, YEAR, PLANET, TOP, AGE, beauty, byWaking, unequal, onGrid, off, spacing, life, GLIDER };
});
