/* What standard deviation means: the page's models.
   - ch2/ch10  stats(xs): mean, squared distances summed around the mean (never through Σx² − n·mean², which loses digits),
               both divisors, median, MAD. parse(text): the reader's own numbers, with everything unreadable reported.
   - ch3       centre(c): the sum of squares and the sum of plain distances around any chosen point c.
   - ch5       box(kind): two boxes of tickets with a known variance. draws(): seeded samples with replacement.
   - ch6       share(shape, k): the exact share strictly within k standard deviations. Closed forms, except the counted
               share of Michelson's 100 measurements.
   - ch8       people(n): an invented town of commuters, normal, mean 30 and SD 8 minutes; se = s/√n.
   - ch9       combine(a, b, r): SD of a sum or a difference; the third side of a triangle.
   Every setting is invented unless a comment names a source; BRIEF.md lists the sources.
   UMD: window.SpreadModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.SpreadModels = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* ───────── helpers ───────── */
  function fmt(x, d) {
    if (x == null || !isFinite(x)) return '—';
    d = d == null ? 0 : d;
    let s = Math.abs(x).toFixed(d);
    if (Number(s) === 0) s = (0).toFixed(d);
    const [i, f] = s.split('.');
    return (x < 0 && Number(s) !== 0 ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : '');
  }
  // up to six significant digits, no trailing zeros: for the reader's own numbers, whose size is unknown.
  // From a million up, at least whole units, so that a sum reads as typed; from 10¹² up and below 10⁻⁶, a power of ten.
  // p asks for more digits: numbers that lie close together need them (see digits).
  function nice(x, p) {
    if (x == null || !isFinite(x)) return '—';
    const a = Math.abs(x), sign = x < 0 ? '−' : '';
    if (a >= 1e12 || (a > 0 && a < 1e-6)) { const [m, e] = a.toExponential(p ? Math.max(4, p - 1) : 4).split('e'); return `${sign}${Number(m)}×10${[...String(Number(e))].map(k => (k === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[k])).join('')}`; }
    return sign + String(Number(a.toPrecision(Math.max(p || 6, a >= 1e6 ? Math.floor(Math.log10(a)) + 1 : 0))));
  }
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  function rng(seed) { // mulberry32
    let a = seed >>> 0;
    return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  const normal = r => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r()); // Box–Muller
  function erf(x) { // series for small x, continued fraction for large: good to about 1e-12
    const z = Math.abs(x);
    let v;
    if (z < 2.5) { let t = z, s = z; for (let n = 1; n < 80; n++) { t *= -z * z / n; s += t / (2 * n + 1); } v = 2 / Math.sqrt(Math.PI) * s; }
    else { let f = 0; for (let n = 60; n > 0; n--) f = n / 2 / (z + f); v = 1 - Math.exp(-z * z) / Math.sqrt(Math.PI) / (z + f); }
    return x < 0 ? -v : v;
  }
  const Phi = z => (1 + erf(z / Math.SQRT2)) / 2;

  /* ───────── ch2: a list of numbers ───────── */
  const FIVE = [2, 4, 5, 6, 8], BUS_A = [9, 10, 10, 10, 11], BUS_B = [2, 5, 10, 15, 18], TYPO = [4, 5, 6, 5, 4, 6, 5, 5, 4, 50], CLEAN = [4, 5, 6, 5, 4, 6, 5, 5, 4, 5];
  const MAX_N = 5000, MAX_X = 1e100;
  const median = xs => { const s = [...xs].sort((a, b) => a - b), n = s.length; return n ? (n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2) : NaN; };
  function stats(xs) {
    const n = xs.length;
    if (!n) return { n };
    const sum = xs.reduce((a, b) => a + b, 0), lo = Math.min(...xs), hi = Math.max(...xs);
    const m0 = sum / n, mean = lo === hi ? lo : m0 + xs.reduce((a, x) => a + (x - m0), 0) / n; // equal numbers: no rounding error; otherwise one correction step
    const eps = 4e-16 * Math.max(Math.abs(lo), Math.abs(hi));    // two rounding steps: 0.2 minus the mean of 0.1, 0.2, 0.3 is 0, not −3 × 10⁻¹⁷
    const dev = xs.map(x => (Math.abs(x - mean) < eps ? 0 : x - mean)), sq = dev.map(d => d * d), ss = sq.reduce((a, b) => a + b, 0);
    const varP = ss / n, varS = n > 1 ? ss / (n - 1) : null, sdS = n > 1 ? Math.sqrt(varS) : null;
    const med = median(xs), mad = median(xs.map(x => Math.abs(x - med)));
    const far = Math.max(...dev.map(Math.abs));
    return { n, sum, mean, dev, sq, ss, varP, varS, sdP: Math.sqrt(varP), sdS, lo, hi, range: hi - lo, aad: dev.reduce((a, d) => a + Math.abs(d), 0) / n, med, mad, madSd: 1.4826 * mad, maxZ: sdS ? far / sdS : null, maxM: mad ? 0.6745 * Math.max(...xs.map(x => Math.abs(x - med))) / mad : null };
  }
  // How many digits to show of the mean and the sum, so that numbers lying close together stay distinct.
  const digits = q => (!q.n || !q.sdP ? 12 : clamp(Math.ceil(Math.log10(Math.max(Math.abs(q.lo), Math.abs(q.hi)) / q.sdP)) + 5, 6, 15));
  // The reader's text. Full-width digits and signs count; separators are commas (also ，、), semicolons, spaces and line breaks.
  function parse(text) {
    const s = String(text == null ? '' : text).normalize('NFKC').replace(/[−–—‐‑]/g, '-');
    const xs = [], bad = [];
    for (const tok of s.split(/[\s,、;]+/)) {
      if (!tok) continue;
      if (/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(tok) && Math.abs(Number(tok)) <= MAX_X) xs.push(Number(tok) || 0); else bad.push(tok);
    }
    // "1,234 5,678" and "3,5 4,2" are split at the comma like any list; the page then says so.
    const w = s.split(/[\s、;]+/).filter(Boolean), one = /^[+-]?\d+,\d+$/;
    const comma = w.find(x => /^[+-]?\d{1,3}(,\d{3})+(\.\d+)?$/.test(x)) || (w.length > 1 && w.every(x => one.test(x)) ? w[0] : null);
    return { xs: xs.slice(0, MAX_N), bad, comma, cut: Math.max(0, xs.length - MAX_N) };
  }

  /* ───────── ch3: around which point? ───────── */
  const POINTS = [1, 2, 3, 4, 10];
  function centre(c, xs) {
    xs = xs || POINTS;
    const sq = xs.map(x => (x - c) ** 2), ab = xs.map(x => Math.abs(x - c)), ss = sq.reduce((a, b) => a + b, 0), sa = ab.reduce((a, b) => a + b, 0);
    return { ss, sa, topSq: Math.max(...sq) / ss, topAb: Math.max(...ab) / sa };
  }

  /* ───────── ch5: samples from a box whose variance is known ───────── */
  const BOX = { die: [1, 2, 3, 4, 5, 6], odd: [0, 0, 0, 0, 0, 0, 0, 0, 0, 10] };
  function box(kind) { const t = BOX[kind], q = stats(t); return { t, mean: q.mean, v: q.varP, sd: q.sdP }; }
  function draws(kind, n, seed) { // a run that can be continued: more(k) adds k samples
    const B = box(kind), r = rng(seed), R = { n, kind, count: 0, sumN: 0, sumN1: 0, sumS: 0, trace: [], last: null, box: B };
    R.more = k => {
      for (let i = 0; i < k; i++) {
        const x = Array.from({ length: n }, () => B.t[Math.floor(r() * B.t.length)]), q = stats(x);
        R.count++; R.sumN += q.varP; R.sumN1 += q.varS; R.sumS += q.sdS;
        R.last = { x, mean: q.mean, own: q.ss, truth: x.reduce((a, v) => a + (v - B.mean) ** 2, 0) };
        if (R.count <= 20 || R.count % Math.ceil(R.count / 60) === 0) R.trace.push([R.count, R.sumN / R.count, R.sumN1 / R.count]);
      }
      R.byN = R.sumN / R.count; R.byN1 = R.sumN1 / R.count; R.s = R.sumS / R.count;
      return R;
    };
    return R;
  }
  function four() { // the box {0, 2}: every sample of two
    return [[0, 0], [0, 2], [2, 0], [2, 2]].map(x => { const q = stats(x); return { x, mean: q.mean, ss: q.ss, n: q.varP, n1: q.varS, s: q.sdS }; });
  }

  /* ───────── ch6: how much lies within k standard deviations ───────── */
  // Michelson 1879, speed of light in air, km/s minus 299,000, in time order. NIST StRD "Michelso" (Dorsey 1944, table 22).
  const LIGHT = [850, 740, 900, 1070, 930, 850, 950, 980, 980, 880, 1000, 980, 930, 650, 760, 810, 1000, 1000, 960, 960, 960, 940, 960, 940, 880, 800, 850, 880, 900, 840, 830, 790, 810, 880, 880, 830, 800, 790, 760, 800, 880, 880, 880, 860, 720, 720, 620, 860, 970, 950, 880, 910, 850, 870, 840, 840, 850, 840, 840, 840, 890, 810, 810, 820, 800, 770, 760, 740, 750, 760, 910, 920, 890, 860, 880, 720, 840, 850, 850, 780, 890, 840, 780, 810, 760, 810, 790, 810, 820, 850, 870, 870, 810, 740, 810, 940, 950, 800, 810, 870];
  const LIGHT_TRUE = 734.5;                                       // accepted value on this scale (R, MASS::michelson)
  const LQ = stats(LIGHT);
  const SHAPES = ['bell', 'flat', 'wait', 'tail', 'light', 'worst'];
  const cheb = k => Math.max(0, 1 - 1 / (k * k));
  function share(shape, k) { // {in, lo: share at or beyond −k, hi: share at or beyond +k}
    if (shape === 'bell') { const t = 1 - Phi(k); return { in: 1 - 2 * t, lo: t, hi: t }; }
    if (shape === 'flat') { const i = Math.min(1, k / Math.sqrt(3)); return { in: i, lo: (1 - i) / 2, hi: (1 - i) / 2 }; }
    if (shape === 'wait') { const hi = Math.exp(-(1 + k)), lo = k < 1 ? 1 - Math.exp(-(1 - k)) : 0; return { in: 1 - hi - lo, lo, hi }; }
    if (shape === 'tail') { const i = 2 / Math.PI * (k / (1 + k * k) + Math.atan(k)); return { in: i, lo: (1 - i) / 2, hi: (1 - i) / 2 }; } // Student t, 3 degrees of freedom, scaled to SD 1
    if (shape === 'worst') { const o = Math.min(1, 1 / (k * k)); return { in: 1 - o, lo: o / 2, hi: o / 2 }; }
    let lo = 0, hi = 0; for (const x of LIGHT) { const z = (x - LQ.mean) / LQ.sdS; if (z <= -k) lo++; else if (z >= k) hi++; }
    return { in: 1 - (lo + hi) / LIGHT.length, lo: lo / LIGHT.length, hi: hi / LIGHT.length };
  }
  const pdf = z => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI);
  const density = { // in units of the standard deviation, mean at 0
    bell: pdf, flat: z => (Math.abs(z) <= Math.sqrt(3) ? 1 / (2 * Math.sqrt(3)) : 0),
    wait: z => (z >= -1 ? Math.exp(-(z + 1)) : 0), tail: z => 2 / Math.PI / (1 + z * z) ** 2
  };

  /* ───────── ch8: a sample of commuters ───────── */
  const TOWN = { mean: 30, sd: 8 }, SIZES = [10, 20, 50, 100, 200, 500, 1000, 2000];
  function people(n, seed) { const r = rng(seed), x = Array.from({ length: n }, () => TOWN.mean + TOWN.sd * normal(r)), q = stats(x); return { x, n, mean: q.mean, s: q.sdS, se: q.sdS / Math.sqrt(n) }; }

  /* ───────── ch9: two spreads together ───────── */
  function combine({ a = 3, b = 4, r = 0, diff = false } = {}) {
    const rr = diff ? -r : r, v = Math.max(0, a * a + b * b + 2 * rr * a * b), sd = Math.sqrt(v);
    return { v, sd, sum: a + b, gap: Math.abs(a - b), rr, saved: a + b > 0 ? 1 - sd / (a + b) : 0 };
  }
  // one poll of n people, shares p1 and p2; margins are 1.96 standard errors
  function poll(n, p1, p2) { const Z = 1.959964; return { one: Z * Math.sqrt(p1 * (1 - p1) / n), lead: Z * Math.sqrt((p1 + p2 - (p1 - p2) ** 2) / n), twoPolls: Z * Math.sqrt(2 * p1 * (1 - p1) / n) }; }

  return { fmt, nice, digits, clamp, rng, normal, erf, Phi, pdf, median, stats, parse, centre, box, draws, four, share, cheb, density, people, combine, poll,
    FIVE, BUS_A, BUS_B, TYPO, CLEAN, POINTS, BOX, LIGHT, LIGHT_TRUE, SHAPES, TOWN, SIZES, MAX_N };
});
