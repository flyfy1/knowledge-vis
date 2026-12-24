'use strict';
// Maths behind the four labs restored on 2026-12-24 (even gaps, bus stop, thin slices, changing rate). No drawing here.
// Ported from the retired edition (variants/claude-code/poisson-process/model.js at a1ba43d2c).
(function (root) {
  const LF = [0];
  for (let k = 1; k <= 3000; k++) LF[k] = LF[k - 1] + Math.log(k);
  const poisson = (k, m) => Math.exp(k * Math.log(m) - m - LF[k]);
  function binomial(k, n, p) {
    if (k > n) return 0;
    if (p >= 1) return k === n ? 1 : 0;
    return Math.exp(LF[n] - LF[k] - LF[n - k] + k * Math.log(p) + (n - k) * Math.log(1 - p));
  }
  function rng(seed) {
    let a = seed >>> 0;
    return function () { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  const expDraw = (r, lam) => -Math.log(1 - r()) / lam;
  const mean = a => a.reduce((s, v) => s + v, 0) / a.length;
  // Average squared distance from the mean (divide by N), as the page defines it.
  const variance = a => { const m = mean(a); return a.reduce((s, v) => s + (v - m) * (v - m), 0) / a.length; };

  /* Step 2: ten seconds cut into n slices, each holding at most one event with probability p = λ × 10 / n. */
  const SPAN = 10, SLICES = [10, 20, 50, 100, 500, 2000];
  function sliceDraw(n, lam, seed) {
    const r = rng(seed * 7919 + n), p = lam * SPAN / n, hits = [];
    for (let i = 0; i < n; i++) if (r() < p) hits.push(i);
    return { p, hits };
  }
  // The largest difference between a binomial bar and its Poisson dot.
  function sliceGap(n, lam) { const m = lam * SPAN; let g = 0; for (let k = 0; k <= Math.max(40, n > 40 ? 40 : n); k++) g = Math.max(g, Math.abs(binomial(k, n, m / n) - poisson(k, m))); return g; }

  /* Step 3: gaps spread evenly between 0 and 2/λ, so the mean is 1/λ as for the exponential. */
  function evenGaps(lam, n, seed) { const r = rng(seed), out = []; for (let i = 0; i < n; i++) out.push(2 * r() / lam); return out; }
  const evenLeft = (lam, s) => Math.max(0, (2 / lam - s) / 2);

  /* Step 3: buses every 10 minutes on average, over 20 hours; passengers turn up at random moments. */
  const HEAD = 10, BUS_T = 1200, PASS = 400;
  function buses(kind, seed) {
    const r = rng(seed * 2654435 + 11), t = [];
    if (kind === 'regular') { for (let x = HEAD; x <= BUS_T; x += HEAD) t.push(x); return t; }
    let x = 0; for (;;) { x += expDraw(r, 1 / HEAD); if (x > BUS_T) return t; t.push(x); }
  }
  function passengers(bus, seed) {
    const r = rng(seed * 97 + 5), last = bus[bus.length - 1], out = [];
    for (let i = 0; i < PASS; i++) { const a = r() * last; let j = 0; while (bus[j] < a) j++; out.push({ t: a, bus: bus[j], wait: bus[j] - a, gap: bus[j] - (j ? bus[j - 1] : 0) }); }
    return out;
  }
  function busStats(bus, pax) {
    const g = bus.map((v, i) => v - (i ? bus[i - 1] : 0)), long = q => q > HEAD + 1e-9;
    return { gapBus: mean(g), gapPax: mean(pax.map(p => p.gap)), wait: mean(pax.map(p => p.wait)), longBus: g.filter(long).length / g.length, longPax: pax.filter(p => long(p.gap)).length / pax.length };
  }

  /* Step 5: calls per hour at each whole hour from 8:00 to 20:00 (made up), straight lines in between. */
  const KNOTS = [2, 5, 11, 14, 10, 6, 5, 7, 12, 15, 9, 4, 2], DAY = 12, DAYS = 500, TOP = 15;
  function rate(t) { const i = Math.min(DAY - 1, Math.max(0, Math.floor(t))), f = t - i; return KNOTS[i] * (1 - f) + KNOTS[i + 1] * f; }
  function area(a, b) { let s = 0; for (let i = 0; i < DAY; i++) { const lo = Math.max(a, i), hi = Math.min(b, i + 1); if (hi > lo) s += (hi - lo) * (rate(lo) + rate(hi)) / 2; } return s; }
  // Candidates at the top rate, each kept with probability rate(t)/TOP: thinning, as in step 4.
  let dayCache = null;
  function days() {
    if (dayCache) return dayCache;
    const r = rng(4116); dayCache = [];
    for (let d = 0; d < DAYS; d++) { const day = []; let x = 0; for (;;) { x += expDraw(r, TOP); if (x > DAY) break; if (r() < rate(x) / TOP) day.push(x); } dayCache.push(day); }
    return dayCache;
  }
  const windowCounts = (a, b) => days().map(day => day.filter(t => t >= a && t < b).length);
  const pooledHours = () => { const c = []; for (let h = 0; h < DAY; h++) c.push(...windowCounts(h, h + 1)); return c; };

  const api = { poisson, binomial, mean, variance, SPAN, SLICES, sliceDraw, sliceGap, evenGaps, evenLeft, HEAD, BUS_T, PASS, buses, passengers, busStats, KNOTS, DAY, DAYS, TOP, rate, area, days, windowCounts, pooledHours };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.POISSON_LABS = api;
})(typeof window !== 'undefined' ? window : globalThis);
