/* How cells divide: the page's models. Rates, sizes and speeds are this page's own unless a source is named here or in BRIEF.md.
   - ch1  one cell that takes food in through its surface and spends it throughout its volume: dr/dt = a - b r / 3, so it
          creeps up to r* = 3 a / b and stops; a line that splits in two at a set volume goes on doubling.
   - ch4  spindle fibres searching a sphere for the attachment points of n chromosomes, growing at random or favoured
          near the chromosomes. Geometry after Paul et al. 2009 (two poles, 250 fibres each); speeds are this page's own.
   - ch5  n independent random attachments: the slowest one, then the fixed 23 minutes of Rieder et al. 1994, 1995.
   - ch6  what share of a snapshot is dividing, in a doubling population and in one that only replaces itself.
   - ch9  no lab: the share of divisions in which at least one of n loosely held pairs goes wrong. The numbers by
          mother's age come from the formula of Morris et al. 2002 and are shown as a fixed table, never as a lab.
   - ch10 families of dividing cells: each division leaves two, one or no dividing cells.
   UMD: window.DivideModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.DivideModels = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function fmt(x, d) {
    if (!isFinite(x)) return '—';
    d = d == null ? 0 : d;
    let s = Math.abs(x).toFixed(d);
    if (Number(s) === 0) s = (0).toFixed(d);
    const p = s.split('.');
    return (x < 0 && Number(s) !== 0 ? '−' : '') + p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (p[1] ? '.' + p[1] : '');
  }
  function rng(seed) {
    let a = (seed * 2654435761) >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const vol = r => 4 / 3 * Math.PI * r * r * r;

  /* ───────── ch1: grow or divide ───────── */
  const GROW = { r0: 7, a: 0.12, b: 0.012, m: 2, D: 10 };      // micrometres, micrometres per hour, per hour, times newborn, um2/s
  function grow(p) {
    const o = Object.assign({}, GROW, p), rStar = 3 * o.a / o.b;
    const r = t => rStar - (rStar - o.r0) * Math.exp(-o.b * t / 3);
    const time = (r1, r2) => (r2 >= rStar ? Infinity : 3 / o.b * Math.log((rStar - r1) / (rStar - r2)));
    const V0 = vol(o.r0), rd = o.r0 * Math.cbrt(o.m), rb = rd / Math.cbrt(2);
    const first = time(o.r0, rd), cycle = time(rb, rd);
    function split(t) {
      if (t < first) return { cells: 1, total: vol(r(t)) / V0, r: r(t) };
      const k = Math.floor((t - first) / cycle), left = t - first - k * cycle;
      const rn = rStar - (rStar - rb) * Math.exp(-o.b * left / 3);
      return { cells: Math.pow(2, k + 1), total: Math.pow(2, k + 1) * vol(rn) / V0, r: rn };
    }
    return { o, rStar, r, first, cycle, split, V0, single: t => vol(r(t)) / V0, sv: x => 3 / x, cross: x => 4 * x * x / (6 * o.D) };
  }

  /* ───────── ch4: search and capture ───────── */
  const SEARCH = { n: 46, R: 5, mts: 500, vg: 12, vs: 18, rest: 0.3, rho: 0.1, bias: false, move: false };  // um, um/min, min
  // How far an average try grows, and the chance that a fibre aimed the right way gets as far as distance x.
  // Favoured: no collapse inside the sphere, collapse on leaving it. The mean chord over all directions is then R / 2.
  function tryOnce(o) {
    const L = 0.85 * 2 * o.R;
    if (o.bias) return { len: o.R / 2, reach: () => 1 };
    return { len: L, reach: x => Math.exp(-x / L) };
  }
  function search(p, seed) {
    const o = Object.assign({}, SEARCH, p), T = tryOnce(o), cyc = T.len / o.vg + T.len / o.vs + o.rest;
    const perPole = o.mts / 2 / cyc, rnd = rng(seed || 1), k = [];
    const place = f => {
      let x, y, z;
      do { x = 2 * f() - 1; y = 2 * f() - 1; z = 2 * f() - 1; } while (x * x + y * y + z * z > 1);
      return [x * o.R * 0.85, y * o.R * 0.85, z * o.R * 0.85];
    };
    const dist = (q, side) => Math.max(1, Math.hypot(q[0] - side * o.R, q[1], q[2]));
    const rateAt = d => perPole * (1 - Math.sqrt(1 - Math.min(1, (o.rho / d) * (o.rho / d)))) / 2 * T.reach(d);   // tries x share of all directions the target fills x reach
    // chromosomes that keep moving visit every distance, so each one meets the average rate
    let avg = 0; if (o.move) { const f = rng(99); for (let i = 0; i < 4000; i++) avg += rateAt(dist(place(f), 1)) / 4000; }
    for (let i = 0; i < o.n; i++) {
      const q0 = place(rnd), [x, y, z] = q0;
      for (const side of [-1, 1]) {
        const d = dist(q0, side), rate = o.move ? avg : rateAt(d);
        k.push({ c: i, side, x, y, z, d, rate, t: -Math.log(1 - rnd()) / rate });
      }
    }
    const share = t => k.reduce((s, q) => s + 1 - Math.exp(-q.rate * t), 0) / k.length;
    const all = t => k.reduce((s, q) => s * (1 - Math.exp(-q.rate * t)), 1);
    const top = 25 / Math.min.apply(null, k.map(q => q.rate)), h = top / 4000;
    let mean = 0; for (let i = 0; i < 4000; i++) mean += (1 - all((i + 0.5) * h)) * h;
    let lo = 0, hi = top; for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; if (share(m) < 0.5) lo = m; else hi = m; }
    return { o, k, cyc, share, all, last: mean, half: lo, caughtAt: t => k.filter(q => q.t <= t).length, lastRun: Math.max.apply(null, k.map(q => q.t)) };
  }

  /* ───────── ch5: waiting for the last one ───────── */
  const WAIT = { n: 92, tau: 4, delay: 23, timer: 30, cells: 400 };
  const harmonic = n => { let s = 0; for (let i = 1; i <= n; i++) s += 1 / i; return s; };
  function wait(p, seed) {
    const o = Object.assign({}, WAIT, p), rnd = rng(seed || 3), last = [];
    for (let c = 0; c < o.cells; c++) { let m = 0; for (let i = 0; i < o.n; i++) m = Math.max(m, -Math.log(1 - rnd()) * o.tau); last.push(m); }
    const early = T => 1 - Math.pow(1 - Math.exp(-T / o.tau), o.n);
    return { o, last, meanLast: harmonic(o.n) * o.tau, meanCut: harmonic(o.n) * o.tau + o.delay, early: early(o.timer), earlyAt: early,
      need: q => -o.tau * Math.log(1 - Math.pow(1 - q, 1 / o.n)), runEarly: last.filter(x => x > o.timer).length };
  }

  /* ───────── ch6: from a snapshot to a clock ───────── */
  // share of cells whose age lies between a1 and a2 hours after birth, in a doubling population with a cycle of T hours
  const shareGrow = (a1, a2, T) => Math.pow(2, 1 - a1 / T) - Math.pow(2, 1 - a2 / T);
  const SNAP = { T: 24, d: 1, N: 1000, grow: true };
  function snap(p, seed) {
    const o = Object.assign({}, SNAP, p), share = o.grow ? shareGrow(o.T - o.d, o.T, o.T) : o.d / o.T;
    const rnd = rng(seed || 5), age = [];
    for (let i = 0; i < o.N; i++) { const q = rnd(); age.push(o.grow ? -o.T * Math.log2(1 - q / 2) : q * o.T); }
    const hit = age.map(a => a >= o.T - o.d), count = hit.filter(Boolean).length;
    return { o, share, hit, count, naive: share * o.T, naiveRun: count / o.N * o.T };
  }

  /* ───────── ch9: many pairs, each with a small chance q of coming loose; a loose pair goes wrong half the time ───────── */
  const anyWrong = (n, q) => 1 - Math.pow(1 - q / 2, n);
  // Morris, Mutton & Alberman 2002: live births with Down syndrome by mother's age, England and Wales 1989-98, as if there
  // had been no screening and no ended pregnancies
  const morris = age => 1 / (1 + Math.exp(7.330 - 4.211 / (1 + Math.exp(-0.282 * (age - 37.23)))));

  /* ───────── ch10: a tissue that stays the same size ───────── */
  const TISSUE = { r: 0.1, e: 0, fam: 400, weeks: 104 };       // r: chance per week that a dividing cell is replaced by two; the same for none, when e = 0
  function familyExact(r, e, t) {
    const b = r * (1 + e), d = r * (1 - e);
    if (Math.abs(b - d) < 1e-12) { const alive = 1 / (1 + b * t); return { alive, mean: 1, size: 1 / alive }; }
    const E = Math.exp((b - d) * t), alive = 1 - d * (E - 1) / (b * E - d);
    return { alive, mean: E, size: E / alive };
  }
  function tissue(p, seed) {
    const o = Object.assign({}, TISSUE, p), rnd = rng(seed || 11), b = o.r * (1 + o.e), d = o.r * (1 - o.e);
    const S = []; for (let w = 0; w <= o.weeks; w++) S.push(new Array(o.fam).fill(0));
    for (let f = 0; f < o.fam; f++) {
      let k = 1, t = 0, w = 0;
      while (w <= o.weeks) {
        const next = k ? t - Math.log(1 - rnd()) / (k * (b + d)) : Infinity;
        while (w <= o.weeks && w < next) { S[w][f] = k; w++; }
        t = next; k += rnd() < b / (b + d) ? 1 : -1;
      }
    }
    const at = w => { const s = S[w], alive = s.filter(Boolean).length, total = s.reduce((x, y) => x + y, 0); return { s, alive, total, size: alive ? total / alive : 0 }; };
    return { o, at, exact: w => familyExact(o.r, o.e, w) };
  }

  /* ───────── single numbers the prose states ───────── */
  const FACT = { perDay: 0.33e12, bp: 3.055e9, rise: 0.34e-9 };
  const perSecond = FACT.perDay / 86400;
  const dnaMetres = 2 * FACT.bp * FACT.rise;
  const blindOdds = Math.pow(2, 46);                           // 46 pairs of copies thrown to two sides at random: 1 in this many comes out right

  return { fmt, rng, vol, GROW, grow, SEARCH, search, WAIT, harmonic, wait, SNAP, shareGrow, snap, anyWrong, morris, TISSUE, familyExact, tissue, FACT, perSecond, dnaMetres, blindOdds };
});
