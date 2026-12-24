/* Why we cannot remember being babies: the page's models. Sources are listed in BRIEF.md; settings of our own are marked OWN.
   - ch1  the same memories dated again (Wang and Peterson 2015) and the same slip taken off an adult average.
   - ch2  the scan of 26 infants (Yates et al. 2025): spread between babies worked back from the published interval.
   - ch4  a made-up crowd: earliest memories when early ones fade fast, or when few are stored (exact, one-way process).
   - ch5  a memory held by twenty links, some of which are replaced each day (exact binomial), beside mouse data.
   - ch9  one store, different cues (exact binomial).
   UMD: window.BabyModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.BabyModels = factory();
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
  function tail(n, p, m) { // chance of at least m successes in n
    if (m <= 0) return 1; if (p <= 0) return 0; if (p >= 1) return m <= n ? 1 : 0;
    let q = Math.pow(1 - p, n), s = 0;
    for (let k = 0; k <= n; k++) { if (k) q *= (n - k + 1) / k * p / (1 - p); if (k >= m) s += q; }
    return Math.min(1, s);
  }

  /* ───────── ch1: dated again ───────── */
  // Average age (months) of the very first memory, the same events at three interviews: 37 children, Wang and Peterson 2015
  const DATED = [35.81, 39.96, 52.54];
  const SLIP = { two: DATED[1] - DATED[0], eight: DATED[2] - DATED[0] };
  const ADULT = 42; // the "three and a half years" of adult surveys, in months (Wang and Peterson 2014)
  const undated = d => ADULT - d;

  /* ───────── ch2: the scan of 26 infants ───────── */
  // difference in hippocampal activity (z), remembered minus forgotten pictures: mean and 95% interval, Yates et al. 2025
  const SCAN = { all: { n: 26, m: 0.295, lo: 0.087, hi: 0.515 }, old: { n: 13, m: 0.577, lo: 0.268, hi: 0.898 }, young: { n: 13, m: 0.014, lo: -0.198, hi: 0.242 } };
  // spread between babies, worked back from the interval width; a bell shape is OWN
  const spread = g => (g.hi - g.lo) / (2 * 1.959964) * Math.sqrt(g.n);
  function scan(k, n) {
    const g = SCAN[k], sd = spread(g), h = 1.959964 * sd / Math.sqrt(n), babies = [];
    for (let i = 0; i < n; i++) babies.push(g.m + sd * PhiInv((i + 0.5) / n)); // evenly spread over the bell curve
    const own = n === g.n; // at the paper's own size, its own interval
    return { m: g.m, sd, lo: own ? g.lo : g.m - h, hi: own ? g.hi : g.m + h, up: Phi(g.m / sd), clear: g.m - h > 0, babies };
  }

  /* ───────── ch4: the crowd ───────── */
  // Everyone meets `rate` memorable events a year from birth. A memory is lost at rate slow + extra·e^(−age/tau) a year.
  // cause 'fast': all events stored alike, lost at that rate. cause 'never': only the slow loss, but few early events are
  // stored, set so that the two crowds are exactly alike when asked at 30. All settings OWN.
  const CROWD = { rate: 8, slow: 0.01, tau: 2.5, extra: 3, ref: 30, n: 1000, top: 8 };
  function survive(x, A, P) { // share of events of age x that can still be told at age A
    const end = P.cause === 'never' ? P.ref : A;
    return Math.exp(-P.slow * (A - x) - P.extra * P.tau * (Math.exp(-x / P.tau) - Math.exp(-end / P.tau)));
  }
  const STEP = 0.02;
  function hazard(P) { // expected number of surviving events from before age a, on a grid
    P = Object.assign({ cause: 'fast', ask: 30 }, CROWD, P);
    const H = [0]; for (let x = STEP / 2; x < P.ask; x += STEP) H.push(H[H.length - 1] + P.rate * STEP * survive(x, P.ask, P));
    return H;
  }
  const US = (() => { const r = rng(2026), a = []; for (let i = 0; i < CROWD.n; i++) a.push(-Math.log(1 - r())); return a; })();
  function earliest(P) { // the crowd's earliest memories: the same people (same draws) at every setting
    const H = hazard(P), at = e => { if (e >= H[H.length - 1]) return Infinity; let lo = 0, hi = H.length - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (H[m] <= e) lo = m; else hi = m; } return (lo + (e - H[lo]) / (H[hi] - H[lo])) * STEP; };
    const ages = US.map(at), sorted = ages.slice().sort((a, b) => a - b);
    return { ages, median: at(Math.LN2), sample: sorted[CROWD.n / 2], before3: ages.filter(a => a < 3).length };
  }
  function bins(ages) { const b = new Array(CROWD.top * 2).fill(0); ages.forEach(a => { const i = Math.floor(a * 2); if (i < b.length) b[i]++; }); return b; }

  /* ───────── ch5: links replaced ───────── */
  // Young mice, freezing in the training box 1, 7, 14 and 28 days after learning, read off figure 1H of Akers et al. 2014
  // (a few points of error), as a share of the day-1 value.
  const MICE = { day: [1, 7, 14, 28], freeze: [55, 29, 3, 2] };
  const MOUSE = MICE.freeze.map(v => v / MICE.freeze[0]);
  const LINK = { n: 20, need: 10, r: 0.10, end: 28 }; // OWN; r picked by hand to run near the points
  const left = (t, r) => Math.pow(1 - r, t);
  const cueWorks = (t, r, need) => tail(LINK.n, left(t, r), need);

  /* ───────── ch9: one store, different cues ───────── */
  const CUE = { n: 10, need: 7, strong: 0.9, stored: 80, q: 0.5 }; // OWN
  const reach = q => tail(CUE.n, q, CUE.need);
  function recall(stored, q) { return { now: Math.round(stored * reach(q)), strong: Math.round(stored * reach(Math.max(q, CUE.strong))) }; }
  function verdict(stored, q) { const R = recall(stored, q); return R.now === stored ? 'full' : R.strong > R.now ? 'apart' : 'near'; } // which result sentence is true
  const ORDER = (() => { const r = rng(9), a = Array.from({ length: 100 }, (_, i) => i); for (let i = 99; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; })(); // where each memory sits in the grid

  return { fmt, rng, Phi, PhiInv, tail, DATED, SLIP, ADULT, undated, SCAN, spread, scan, CROWD, survive, hazard, earliest, bins, MICE, MOUSE, LINK, left, cueWorks, CUE, reach, recall, verdict, ORDER };
});
