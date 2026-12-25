/* Why hair turns grey: the page's models. Sources are listed in BRIEF.md; settings of our own are marked OWN.
   - ch1  a hair read as a timeline (distance from the scalp over growth rate).
   - ch2  a made-up head of 1,000 hairs, each turning white at its own time (seeded draws beside the exact share).
   - ch3  one follicle's store of colour cells: used, returned and stuck at every new hair (exact counting).
   - ch5  the same store with one burst of loss.
   - ch6  dark hairs shed from a mixed head (exact arithmetic).
   UMD: window.HairModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.HairModels = factory();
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

  /* ───────── ch1: a hair as a timeline ───────── */
  // growth: about 1 cm a month (Tobin 2009; Rosenberg et al. 2021 assume it). Length and the one-fifth margin are OWN.
  const HAIR = { len: 24, rate: 1, mark: 3, margin: 0.2 };
  const monthsAgo = (cm, rate) => cm / rate;
  function dated(cm, rate) { return { mid: monthsAgo(cm, rate), lo: monthsAgo(cm, rate * (1 + HAIR.margin)), hi: monthsAgo(cm, rate * (1 - HAIR.margin)) }; }

  /* ───────── ch2: one head, many hairs ───────── */
  // each hair has its own turning time, bell-shaped round `mid`; all OWN, an invented head
  const HEAD = { n: 1000, mid: 55, spread: 12, year: 45 };
  const Z = (() => { const r = rng(1965), a = []; while (a.length < HEAD.n) a.push(Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r())); return a; })();
  const turned = (year, spread) => Z.map(z => HEAD.mid + spread * z <= year);
  function head(year, spread) {
    const now = turned(year, spread), before = turned(year - 1, spread), count = a => a.reduce((s, v) => s + (v ? 1 : 0), 0);
    const exact = spread > 0 ? Phi((year - HEAD.mid) / spread) : (year >= HEAD.mid ? 1 : 0);
    return { now, white: count(now), fresh: count(now) - count(before), exact };
  }

  /* ───────── ch3 and ch5: one follicle's store ───────── */
  // cells in the store, cells sent down for each new hair, cells coming back, and how many of those get stuck: all OWN.
  // The default lasts ten hairs, the number a 2004 review gives for the scalp (Van Neste and Tobin, abstract).
  const STORE = { n0: 32, use: 5, back: 3, stuck: 1, show: 20, burst: 60, at: 3 };
  function store(P) {
    P = Object.assign({ use: STORE.use, back: STORE.back, stuck: STORE.stuck, burst: 0, at: 0 }, P);
    const stuckNow = Math.min(P.stuck, P.back), rows = []; let s = STORE.n0, stuck = 0, dead = false;
    for (let k = 1; k <= 400; k++) {
      if (s < P.use) dead = true; // too few to colour this hair; in this toy it stays white from here on
      rows.push({ k, s, stuck, dark: !dead });
      if (!dead) {
        s -= P.use;
        if (k === P.at) s = Math.floor(s * (1 - P.burst / 100) + 1e-9); // the burst comes while hair k is growing
        s = Math.min(STORE.n0, s + P.back - stuckNow); stuck += stuckNow;
      } else if (k > STORE.show) break;
    }
    const coloured = rows.filter(r => r.dark).length, last = rows.find(r => !r.dark);
    return { rows, coloured, forever: !last, left: last ? last.s : rows[rows.length - 1].s, stuck: last ? last.stuck : rows[rows.length - 1].stuck };
  }

  /* ───────── ch6: dark hairs shed ───────── */
  const SHED = { white: 30, lost: 80 }; // OWN
  function shed(white, lost) { // per cent of hairs white at the start; per cent of dark hairs lost
    const w = white / 100, dark = (1 - w) * (1 - lost / 100), left = w + dark;
    return { left, after: left > 0 ? w / left : NaN, dark };
  }
  const needLeft = (white, after) => (white / 100) / (after / 100); // hair left if dark hairs alone fall until `after` per cent are white

  return { fmt, rng, Phi, HAIR, monthsAgo, dated, HEAD, Z, head, STORE, store, SHED, shed, needLeft };
});
