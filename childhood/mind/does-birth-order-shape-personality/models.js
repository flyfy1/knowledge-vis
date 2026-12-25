/* Does birth order shape personality: the page's models. Sources are listed in BRIEF.md; settings of our own are marked OWN.
   - ch2  how many families fit a description by luck (exact binomial, and 100 families of coin flips).
   - ch3  two siblings on one growth curve, compared on one day and at one age (exact).
   - ch4  a village in which family size, not position, goes with the score: pooled against within-family gaps (exact).
   - ch5  guessing a position from a profile: seeded people, exact best score.
   - ch6  a hundred pairs with a small average gap: strangers and siblings (exact normal).
   UMD: window.OrderModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.OrderModels = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* ───────── helpers ───────── */
  function fmt(x, d) {
    if (!isFinite(x)) return '—';
    d = d == null ? 0 : d;
    let s = Math.abs(x).toFixed(d);
    if (Number(s) === 0) s = (0).toFixed(d);
    const [i, f] = s.split('.');
    return (x < 0 && Number(s) !== 0 ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : '');
  }
  function rng(seed) { // mulberry32
    let a = seed >>> 0;
    return function () { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function Phi(x) { // erfc by the Numerical Recipes Chebyshev fit (fractional error < 1.2e-7)
    const z = Math.abs(x) / Math.SQRT2, t = 1 / (1 + 0.5 * z);
    const r = t * Math.exp(-z * z - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277)))))))));
    return x >= 0 ? 1 - r / 2 : r / 2;
  }
  function PhiInv(p) { let lo = -9, hi = 9; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (Phi(m) < p) lo = m; else hi = m; } return (lo + hi) / 2; }
  function shuffled(n, seed) { const r = rng(seed), a = Array.from({ length: n }, (_, i) => i); for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  const pairChance = d => Phi(d / Math.SQRT2); // of two strangers from groups d apart, the one from the higher group scores higher
  const overlap = d => 2 * Phi(-Math.abs(d) / 2);

  /* ───────── published numbers ───────── */
  // Rohrer, Egloff and Schmukle 2015, Table S2: [people, mean IQ] by position, between-family sample, families of 2, 3, 4.
  // Table S1 prints 3,441 firstborns in families of two, but its three panels (1,571 + 904 + 956) and its total (6,492) give 3,431.
  const IQ = { sd: 15, fam: { 2: [[3431, 102.58], [3061, 101.45]], 3: [[1665, 101.19], [1471, 99.40], [1288, 99.56]], 4: [[664, 98.39], [694, 98.66], [543, 97.40], [470, 95.96]] } };
  const mean = a => a.reduce((s, [n, v]) => s + n * v, 0) / a.reduce((s, [n]) => s + n, 0);
  const IQGAP = (() => { // our own arithmetic on that table: every first against every later child, then inside each family size
    const F = Object.values(IQ.fam), later = F.map(a => a.slice(1)), raw = mean(F.map(a => a[0])) - mean(later.flat());
    const same = mean(F.map((a, i) => [later[i].reduce((s, [n]) => s + n, 0), a[0][1] - mean(later[i])]));
    return { raw, same, two: IQ.fam[2][0][1] - IQ.fam[2][1][1] };
  })();
  // The same table, siblings from one family (two children, US panel only): 448 pairs, means 100.94 and 98.38, F = 17.84
  const PAIRS = { n: 448, first: 100.94, second: 98.38, F: 17.84 };
  PAIRS.gap = PAIRS.first - PAIRS.second;
  PAIRS.sd = PAIRS.gap * Math.sqrt(PAIRS.n / PAIRS.F); // spread of the differences, worked back from the test statistic
  PAIRS.elder = Phi(PAIRS.gap / PAIRS.sd);
  // Two-child families, five traits and self-rated intellect: first and second child on a scale with mean 50 and spread 10
  const TRAITS = { e: [49.92, 50.23], s: [50.34, 49.95], a: [49.97, 49.93], c: [49.99, 50.02], i: [50.14, 50.12], q: [51.01, 50.01] };
  // Cameron et al., working paper of 2011: share of only children in each birth-year group of the sample (Table 2: 27.00, 60.87, 81.82, 90.65)
  const CHINA = { year: [1975, 1978, 1980, 1983], only: [0.27, 0.61, 0.82, 0.91] };
  // Differences between groups, in standard deviations, as the papers print them
  const D = { usa: 0.04, rohrer: 0.05, same: 0.10, sweden: 0.20, only: 0.15, six: 0.36 }; // usa: r = 0.02 turned into d

  /* ───────── ch2: families that fit by luck ───────── */
  const need = (k, rule) => rule === 'all' ? k : rule === 'one' ? 1 : Math.ceil(k / 2);
  function fitChance(k, rule) { // k fair coins, at least `need` heads
    let c = 1, s = 0; const m = need(k, rule);
    for (let i = 0; i <= k; i++) { if (i) c = c * (k - i + 1) / i; if (i >= m) s += c; }
    return s / Math.pow(2, k);
  }
  const FLIPS = (() => { const r = rng(41); return Array.from({ length: 100 }, () => Array.from({ length: 6 }, () => r() < 0.5)); })();
  const fitting = (k, rule) => FLIPS.map(f => f.slice(0, k).filter(Boolean).length >= need(k, rule));

  /* ───────── ch3: one growth curve ───────── */
  const GROW = { top: 100, tau: 12, sd: 12 }; // OWN
  const ripe = age => GROW.top * (1 - Math.exp(-age / GROW.tau));
  function siblings(age, apart, same) { // both follow one curve; `same` reads the elder at the age the younger is now
    const young = age - apart, e = ripe(same ? young : age), y = ripe(young);
    return { young, elder: e, younger: y, lead: e - y, chance: Phi((e - y) / (GROW.sd * Math.SQRT2)) };
  }

  /* ───────── ch4: the village ───────── */
  const VILLAGE = { size: [[2, 20], [3, 12], [4, 8]], base: 100, wob: 5 }; // OWN: 40 families
  const HOMES = (() => { const r = rng(12), out = []; for (const [k, n] of VILLAGE.size) { const w = Array.from({ length: n }, () => (r() * 2 - 1) * VILLAGE.wob), m = w.reduce((a, b) => a + b, 0) / n; w.forEach(v => out.push({ k, w: v - m })); } return out; })();
  function village(pull, order) { // pull: points lost per further child in the family; order: points a later child is truly lower
    const homes = HOMES.map(h => { const f = VILLAGE.base - pull * (h.k - 2) + h.w; return { k: h.k, first: f, later: f - order }; });
    let sf = 0, sl = 0, nl = 0; for (const h of homes) { sf += h.first; sl += h.later * (h.k - 1); nl += h.k - 1; }
    const first = sf / homes.length, later = sl / nl;
    return { homes, first, later, pooled: first - later, within: homes.reduce((s, h) => s + h.first - h.later, 0) / homes.length };
  }

  /* ───────── ch5: guess the position ───────── */
  const best = d => Phi(d / 2); // one person at a time, half of them firstborn: the best rule looks at the one trait that differs
  function deck(d, seed) { // an endless row of invented people; only the third trait (considerate) differs, by d
    const r = rng(seed), g = () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
    return () => { const later = r() < 0.5, t = [g(), g(), g(), g(), g()]; t[2] += later ? d / 2 : -d / 2; return { later, t }; };
  }
  const rule = p => p.t[2] > 0; // guesses "later-born"

  /* ───────── ch6: a hundred pairs ───────── */
  const elderHigher = (gap, alike) => Phi(gap / (IQ.sd * Math.sqrt(2 * (1 - alike))));
  const PA = shuffled(100, 5), PB = shuffled(100, 23), q100 = i => PhiInv((i + 0.5) / 100);
  function pairs(gap, alike) { // differences and sums spread evenly over their bell curves, so the count is the chance, rounded
    const a = IQ.sd * Math.sqrt(2 * (1 - alike)), b = IQ.sd * Math.sqrt(2 * (1 + alike));
    return PA.map((u, i) => { const diff = gap + a * q100(u), sum = 200 + b * q100(PB[i]); return [(sum + diff) / 2, (sum - diff) / 2]; });
  }

  return { fmt, rng, Phi, PhiInv, pairChance, overlap, IQ, IQGAP, PAIRS, TRAITS, CHINA, D, need, fitChance, FLIPS, fitting, GROW, ripe, siblings, VILLAGE, village, best, deck, rule, elderHigher, pairs };
});
