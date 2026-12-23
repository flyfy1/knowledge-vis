/* Why projects run late: the page's models. Every setting marked OURS is this page's own illustration, not a measurement.
   - ch1  a chain of n tasks. One task takes a log-normal time with median 5 days (OURS) and log-spread sigma. A share r of the
          log-variance is common to all tasks (one shared cause). The sum is convolved on a grid and mixed over the shared cause.
          "Booked" rule: a task cannot start before the day it was planned for, so an early finish is not passed on:
          delay(i+1) = max(0, delay(i) + time(i) - plan(i)).
   - ch2  p^n for independent tasks.
   - ch3  a small project: A, then B, C and D side by side, then E. Finish = A + max(B, C, D) + E. Exact on a grid: product of
          distribution functions for the maximum, convolution for the sums. Task estimates are medians, all OURS.
   - ch5  k teams in a row. Each is one queue with random (Poisson) arrivals and random (exponential) job lengths, average job h days,
          busy share rho: time in one team is exponential with mean h/(1-rho), the total is a gamma (Erlang) distribution.
          For jobs of any variability c2: mean wait = rho h (1 + c2) / (2 (1 - rho)) (Pollaczek-Khinchine).
   - ch8  Brooks: old hands n0, newcomers a, ramp of T days (linear from 0 to 1), each newcomer takes a share m of an old hand's day
          during the ramp, each pair costs every one of its two members a share c of the day. All OURS.
   - ch9  outside view: bound = k-th smallest of n past ratios, k = ceil(0.8 (n + 1)). Its coverage follows Beta(k, n + 1 - k) for any
          continuous distribution of ratios. Three shapes, all OURS.
   DATA: figures copied from the papers named in BRIEF.md. */
(function (root) {
  'use strict';
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  function fmt(x, d) {
    let s = Number(x).toFixed(d || 0); if (Number(s) === 0) s = s.replace('-', '');
    const p = s.split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ','); return p.join('.');
  }
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

  /* special functions */
  function lgam(z) { const g = [676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7]; if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - lgam(1 - z); z -= 1; let x = 0.99999999999980993; for (let i = 0; i < 8; i++) x += g[i] / (z + i + 1); const t = z + 7.5; return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x); }
  function gammaP(a, x) {
    if (x <= 0) return 0;
    if (x < a + 1) { let s = 1 / a, d = s; for (let n = 1; n < 2000; n++) { d *= x / (a + n); s += d; if (d < s * 1e-15) break; } return s * Math.exp(-x + a * Math.log(x) - lgam(a)); }
    let b = x + 1 - a, c = 1e300, d = 1 / b, h = d; for (let i = 1; i < 2000; i++) { const an = -i * (i - a); b += 2; d = an * d + b; if (Math.abs(d) < 1e-300) d = 1e-300; c = b + an / c; if (Math.abs(c) < 1e-300) c = 1e-300; d = 1 / d; const e = d * c; h *= e; if (Math.abs(e - 1) < 1e-15) break; }
    return 1 - Math.exp(-x + a * Math.log(x) - lgam(a)) * h;
  }
  const Phi = z => (z >= 0 ? 0.5 + 0.5 * gammaP(0.5, z * z / 2) : 0.5 - 0.5 * gammaP(0.5, z * z / 2));
  function solve(F, p, lo, hi) { for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; F(m) < p ? lo = m : hi = m; } return (lo + hi) / 2; }
  const Z80 = solve(Phi, 0.8, 0, 3);

  /* grid distributions: pmf[i] is the chance of landing within half a step of i*h; the last cell holds everything beyond the grid */
  const lnCdf = (med, s) => x => (x <= 0 ? 0 : s < 1e-9 ? (x >= med ? 1 : 0) : Phi(Math.log(x / med) / s));
  function toPmf(F, h, N) { const p = new Float64Array(N); let a = 0; for (let i = 0; i < N - 1; i++) { const b = F((i + 0.5) * h); p[i] = b - a; a = b; } p[N - 1] = 1 - a; return p; }
  function conv(a, b) {
    const N = a.length, o = new Float64Array(N); let na = N; while (na > 1 && a[na - 1] < 1e-14) na--; let nb = N; while (nb > 1 && b[nb - 1] < 1e-14) nb--;
    for (let i = 0; i < na; i++) { const x = a[i]; if (x < 1e-14) continue; const top = Math.min(nb, N - i); for (let j = 0; j < top; j++) o[i + j] += x * b[j]; }
    let s = 0; for (let i = 0; i < N; i++) s += o[i]; o[N - 1] += Math.max(0, 1 - s); return o;
  }
  function power(p, n) { let r = null, b = p; while (n) { if (n & 1) r = r ? conv(r, b) : b; n >>= 1; if (n) b = conv(b, b); } return r; }
  const cum = p => { const o = new Float64Array(p.length); let s = 0; for (let i = 0; i < p.length; i++) { s += p[i]; o[i] = s; } return o; };
  // P(X <= x) by straight lines between cell edges
  function at(P, h, x) { const u = x / h + 0.5; if (u <= 0) return 0; const i = Math.floor(u); if (i >= P.length) return 1; const lo = i ? P[i - 1] : 0; return lo + (P[i] - lo) * (u - i); }
  // shared cause: equal steps of a normal variable
  const NODES = (() => { const o = []; let s = 0; for (let z = -4; z <= 4.0001; z += 0.4) { const w = Math.exp(-z * z / 2); o.push([z, w]); s += w; } o.forEach(q => { q[1] /= s; }); return o; })();
  const mixOver = (s, r) => (r > 0 && s > 0 ? NODES.map(([z, w]) => [Math.exp(s * Math.sqrt(r) * z), w]) : [[1, 1]]);

  /* ch1 */
  const MED = 5;
  const point = { mode: s => MED * Math.exp(-s * s), median: () => MED, mean: s => MED * Math.exp(s * s / 2), p80: s => MED * Math.exp(Z80 * s) };
  const CHAIN = { n: 10, s: 0.6, r: 0, est: 'median', booked: false };
  function chain(o) {
    const P = Object.assign({}, CHAIN, o), E = point[P.est](P.s), plan = P.n * E, N = 900, mean = P.n * point.mean(P.s), sd = Math.sqrt(P.r * P.n * P.n + (1 - P.r) * P.n) * point.mean(P.s) * Math.sqrt(Math.exp(P.s * P.s) - 1);
    const top0 = Math.max(plan, mean) + 7 * sd + MED, h = E / Math.floor(E * N / top0), top = h * N, mix = mixOver(P.s, P.r), si = P.s * Math.sqrt(1 - P.r), p = new Float64Array(N);
    for (const [f, w] of mix) {
      let q;
      if (!P.booked) q = power(toPmf(P.F ? x => P.F(x / f) : lnCdf(MED * f, si), h, N), P.n);
      else { // delay against the plan, floored at zero before the next task starts
        const F = P.F ? x => P.F(x / f) : lnCdf(MED * f, si), step = toPmf(F, h, N), e = Math.round(E / h), off = (P.n - 1) * e;
        let d = new Float64Array(N); d[0] = 1;
        for (let i = 0; i < P.n - 1; i++) { const c = conv(d, step), g = new Float64Array(N); for (let j = 0; j < N; j++) g[Math.max(0, j - e)] += c[j]; d = g; }
        const c = conv(d, step); q = new Float64Array(N); for (let j = 0; j < N; j++) q[Math.min(N - 1, j + off)] += c[j];
      }
      for (let i = 0; i < N; i++) p[i] += w * q[i];
    }
    const C = cum(p), cdf = x => at(C, h, x), Q = v => solve(cdf, v, 0, top);
    let m = 0; for (let i = 0; i < N; i++) m += p[i] * i * h;
    return { P, E, plan, h, pmf: p, cdf, top, one: P.s ? lnCdf(MED, P.s)(E) : 1, on: P.s ? cdf(plan) : 1, p50: Q(0.5), p80: Q(0.8), mean: m, exactMean: mean };
  }
  const taskShape = s => ({ mode: point.mode(s), median: MED, mean: point.mean(s), p80: point.p80(s), pdf: x => (x <= 0 ? 0 : Math.exp(-Math.pow(Math.log(x / MED) / s, 2) / 2) / (x * s * Math.sqrt(2 * Math.PI))) });

  /* ch2 */
  const allOn = (p, n) => Math.pow(p, n);

  /* ch3 */
  const NET = { a: 4, b: 10, c: 9, d: 9, e: 5, s: 0.4, r: 0 };
  function network(o) {
    const P = Object.assign({}, NET, o), plan = P.a + Math.max(P.b, P.c, P.d) + P.e, chainPlan = P.a + P.b + P.e;
    const N = 800, top = plan * (1 + 5 * P.s) + 2, h = top / N, si = P.s * Math.sqrt(1 - P.r), pm = new Float64Array(N), crit = [0, 0, 0]; let on = 0;
    for (const [f, w] of mixOver(P.s, P.r)) {
      const A = toPmf(lnCdf(P.a * f, si), h, N), E = toPmf(lnCdf(P.e * f, si), h, N), br = [P.b, P.c, P.d].map(m => toPmf(lnCdf(m * f, si), h, N)), cb = br.map(cum), mx = new Float64Array(N);
      for (let i = 0; i < N; i++) {
        const hi = cb[0][i] * cb[1][i] * cb[2][i], lo = i ? cb[0][i - 1] * cb[1][i - 1] * cb[2][i - 1] : 0; mx[i] = hi - lo;
        const mid = cb.map(c => (c[i] + (i ? c[i - 1] : 0)) / 2);
        for (let j = 0; j < 3; j++) crit[j] += w * br[j][i] * mid[(j + 1) % 3] * mid[(j + 2) % 3];
      }
      const q = conv(conv(A, mx), E); for (let i = 0; i < N; i++) pm[i] += w * q[i];
    }
    const C = cum(pm), cdf = x => at(C, h, x), Q = v => solve(cdf, v, 0, top); on = P.s ? cdf(plan) : 1;
    const t = crit[0] + crit[1] + crit[2];
    return { P, plan, chainPlan, h, pmf: pm, cdf, top, on, p50: P.s ? Q(0.5) : plan, p80: P.s ? Q(0.8) : plan, crit: crit.map(v => v / t) };
  }
  // drawing one project at a time, the way a planning tool does it
  function netDraws(o, n, seed) {
    const P = Object.assign({}, NET, o), R = rng(seed), g = () => Math.sqrt(-2 * Math.log(1 - R())) * Math.cos(2 * Math.PI * R()), out = [];
    for (let i = 0; i < n; i++) { const z = g(), T = m => m * Math.exp(P.s * (Math.sqrt(P.r) * z + Math.sqrt(1 - P.r) * g())); out.push(T(P.a) + Math.max(T(P.b), T(P.c), T(P.d)) + T(P.e)); }
    return out;
  }

  /* ch5 */
  const HAND = { k: 4, h: 1, rho: 0.8 };
  function handoff(o) {
    const P = Object.assign({}, HAND, o), one = P.h / (1 - P.rho), cdf = x => gammaP(P.k, x / one), mean = P.k * one;
    return { P, work: P.k * P.h, mean, wait: mean - P.k * P.h, share: P.rho, cdf, p80: solve(cdf, 0.8, 0, mean * 12), fewer: one, same: P.k * P.h * (1 + P.rho / (2 * (1 - P.rho))) };
  }

  // the same team with c people who can stand in for each other (Erlang's waiting formula), each busy a share rho of the time
  function pooled(o) {
    const P = Object.assign({ c: 1 }, HAND, o), a = P.c * P.rho; let t = 1, s = 0; for (let k = 0; k < P.c; k++) { s += t; t *= a / (k + 1); }
    const q = t / (1 - P.rho); return P.h + q / (s + q) * P.h / (P.c * (1 - P.rho));
  }

  /* ch8 */
  const BROOKS = { n0: 6, a: 4, W: 100, T: 30, m: 0.3, c: 0.02 };
  function brooks(o) {
    const P = Object.assign({}, BROOKS, o);
    const out = (d, a) => { const n = P.n0 + a, eff = Math.max(0, 1 - P.c * (n - 1)), rp = P.T > 0 ? Math.min(1, (d + 0.5) / P.T) : 1; return Math.max(0, (P.n0 + a * rp) * eff - (rp < 1 ? a * P.m : 0)); };
    const run = a => { let left = P.W, d = 0; const path = [P.W]; while (d < 3000) { const q = out(d, a); if (q >= left && q > 0) { path.push(0); return { days: d + left / q, path }; } left -= q; d++; path.push(left); } return { days: Infinity, path }; };
    const keep = run(0), add = run(P.a);
    // smallest remaining job for which adding people finishes sooner
    let x = 0, y = 0, even = null; for (let d = 0; d < 3000 && P.a > 0; d++) { x += out(d, 0); y += out(d, P.a); if (y > x) { even = x; break; } }
    return { P, keep, add, gain: keep.days - add.days, even, links0: P.n0 * (P.n0 - 1) / 2, links1: (P.n0 + P.a) * (P.n0 + P.a - 1) / 2, out };
  }

  /* ch9: actual time over planned time, given as quantile functions */
  const ppf = p => (p <= 0 ? -8 : p >= 1 ? 8 : solve(Phi, p, -8, 8));
  const SHAPES = {
    even: { F: x => lnCdf(1.2, 0.3)(x) },
    tail: { F: x => 0.8 * lnCdf(1.05, 0.2)(x) + 0.2 * (x > 1.3 ? 1 - Math.pow(x / 1.3, -1.3) : 0) },
    two: { F: x => 0.6 * lnCdf(1.05, 0.12)(x) + 0.4 * lnCdf(1.9, 0.2)(x) }
  };
  for (const k of Object.keys(SHAPES)) SHAPES[k].Q = p => solve(SHAPES[k].F, p, 0, 1e5);
  const TARGET = 0.8, OUT = { shape: 'even', n: 19, margin: 0.15, off: 1 };
  const kth = n => Math.min(n, Math.ceil(TARGET * (n + 1) - 1e-9));
  // regularised incomplete beta for whole numbers, through the binomial sum: P(k-th smallest of n uniforms <= x)
  function betaCdf(k, n, x) { if (x <= 0) return 0; if (x >= 1) return 1; let s = 0; for (let j = k; j <= n; j++) s += Math.exp(lgam(n + 1) - lgam(j + 1) - lgam(n - j + 1) + j * Math.log(x) + (n - j) * Math.log(1 - x)); return Math.min(1, s); }
  const QT = {}; for (const s of Object.keys(SHAPES)) { QT[s] = []; for (let i = 0; i < 400; i++) QT[s].push(SHAPES[s].Q((i + 0.5) / 400)); }
  function outside(o) {
    const P = Object.assign({}, OUT, o), S = SHAPES[P.shape], k = kth(P.n); let cov = 0, last = 0;
    for (let i = 0; i < 400; i++) { const b = betaCdf(k, P.n, (i + 1) / 400); cov += (b - last) * S.F(QT[P.shape][i] / P.off); last = b; }
    const q = v => solve(x => betaCdf(k, P.n, x), v, 0, 1);
    return { P, k, cov, theory: k / (P.n + 1), lo: q(0.1), hi: q(0.9), inside: S.F((1 + P.margin) / P.off), bound: S.Q(k / (P.n + 1)), one: S.F(1 / P.off) };
  }
  function outsideDraw(o, seed) {
    const P = Object.assign({}, OUT, o), R = rng(seed), S = SHAPES[P.shape], past = [], next = [];
    for (let i = 0; i < P.n; i++) past.push(S.Q(R()));
    for (let i = 0; i < 50; i++) next.push(S.Q(R()) * P.off);
    const bound = past.slice().sort((a, b) => a - b)[kth(P.n) - 1];
    return { past, next, bound, hit: next.filter(x => x <= bound).length, hitIn: next.filter(x => x <= 1 + P.margin).length };
  }

  /* published figures */
  const DATA = {
    thesis: { n: 37, done: 33, best: 33.9, good: 27.4, bad: 48.6, actual: 55.5, onBest: 29.7, onBad: 48.7 },
    recall: { control: [5.5, 6.8, 29.3, 1.8], linked: [7.0, 7.0, 60.0, 1.9] },
    transport: { n: 258, all: 28, rail: 44.7, fixed: 33.8, road: 20.4 },
    it: { n: 4677, mean: 1.8, median: 1.0 },
    chaos: { X: 67, Y: 59, L: 5.8, flip: 94.2 },
    herb: { a1: 5, a2: 12.7, b1: 7, b2: 18 },
    lego: { two1: 36.33, four1: 52.64, two: 72.39, four: 111.50 },
    uk: { rail: [133, 20, 61], it: [36, 51, 140] }
  };

  const M = { clamp, fmt, rng, lgam, gammaP, Phi, solve, Z80, lnCdf, toPmf, conv, cum, at, MED, point, CHAIN, chain, taskShape, allOn, NET, network, netDraws, HAND, handoff, pooled, BROOKS, brooks, SHAPES, TARGET, OUT, kth, betaCdf, outside, outsideDraw, DATA };
  root.LateModels = M;
  if (typeof module !== 'undefined' && module.exports) module.exports = M;
})(typeof window !== 'undefined' ? window : globalThis);
