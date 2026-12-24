/* Where Is Everybody: the arithmetic behind the five labs. No text, no drawing. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.FermiModels = make(); })(typeof self !== 'undefined' ? self : this, () => {
  'use strict';
  const lg = Math.log10, clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const fmt = (x, d = 0) => { const s = Math.abs(x).toFixed(d), [i, f] = s.split('.'); return (x < 0 && Number(s) !== 0 ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : ''); };
  const rng = seed => { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

  /* ch2: seven numbers multiplied. Exponents of ten in, running totals out */
  const drake = exps => { let s = 0; const run = exps.map(e => (s += e)); return { run, N: Math.pow(10, s), none: Math.exp(-Math.pow(10, s)) }; };

  /* ch4: ranges multiplied. Every factor is log-uniform; the sum of the logs is a convolution on a grid, so there is no random noise */
  const STEP = 0.02, LO = -330, HI = 30, SIZE = Math.round((HI - LO) / STEP) + 1;
  const FIXED = { R: [0, 2], fp: [-1, 0], ne: [-1, 0], fc: [-2, 0] };           // Sandberg, Drexler and Ord 2018, Table 1
  const at = x => (x - LO) / STEP;
  function drop(p, x, w) { const i = Math.floor(at(x)), f = at(x) - i; if (i < 0) p[0] += w; else { p[i] += w * (1 - f); p[i + 1] += w * f; } }
  function box(p, a, b) {                                                       // spread each point evenly over [a, b]
    const out = new Float64Array(SIZE), n = Math.max(1, Math.round((b - a) / STEP));
    if (b - a < 1e-9) { p.forEach((w, i) => { if (w) drop(out, LO + i * STEP + a, w); }); return out; }
    const C = new Float64Array(SIZE + 1); for (let i = 0; i < SIZE; i++) C[i + 1] = C[i] + p[i];
    const h = (b - a) / n, s0 = (a + h / 2) / STEP;                             // n equal cells, taken at their middles
    const cum = x => { const j = clamp(x, 0, SIZE), k = Math.floor(j); return k >= SIZE ? C[SIZE] : C[k] + (C[k + 1] - C[k]) * (j - k); };
    const wide = n * h / STEP; for (let i = 0; i < SIZE; i++) out[i] = (cum(i - s0 + h / STEP / 2 + 0.5) - cum(i - s0 + h / STEP / 2 + 0.5 - wide)) / wide;
    return out;
  }
  let paperStart = null;
  function paperLife() {                                                        // f_l = 1 - exp(-rate), rate log-normal: median 1, 50 orders of magnitude
    if (paperStart) return paperStart;
    const p = new Float64Array(SIZE); let tot = 0; const K = 40000, q = [];
    for (let i = 0; i < K; i++) { const z = -6.5 + 13 * (i + 0.5) / K, w = Math.exp(-z * z / 2), r = 50 * z, f = r > 3 ? 0 : r < -8 ? r : lg(-Math.expm1(-Math.pow(10, r))); q.push([f, w]); tot += w; }
    for (const [f, w] of q) drop(p, f, w / tot);
    return (paperStart = p);
  }
  const meanOf = ([a, b]) => (b - a < 1e-9 ? Math.pow(10, a) : (Math.pow(10, b) - Math.pow(10, a)) / ((b - a) * Math.LN10));
  function spread(o) {                                                          // o.fl, o.fi, o.L: [low, high] exponents; o.paper: use the paper's f_l instead
    const parts = [...Object.values(o.fixed || FIXED), o.fi, o.L]; let p;
    if (o.paper) p = paperLife(); else { p = new Float64Array(SIZE); drop(p, 0, 1); parts.push(o.fl); }
    for (const [a, b] of parts) p = box(p, a, b);
    const cdf = x => { let s = 0; const k = at(x) + 0.5, i = Math.floor(k); for (let j = 0; j < i; j++) s += p[j]; return s + p[i] * (k - i); };
    const quant = q => { let s = 0; for (let j = 0; j < SIZE; j++) { if (s + p[j] >= q) return LO + (j - 0.5 + (q - s) / p[j]) * STEP; s += p[j]; } return HI; };
    const mean = parts.reduce((m, r) => m * meanOf(r), o.paper ? 0.5 : 1);
    return { p, cdf, quant, below: cdf(0), median: Math.pow(10, quant(0.5)), mean, none: Math.exp(-mean), lo: quant(0.05), hi: quant(0.95) };
  }
  const bars = (s, a, b, w) => { const out = []; for (let x = a; x < b - 1e-9; x += w) out.push([x, s.cdf(x + w) - s.cdf(x)]); return out; };

  /* ch5: a front that hops from star to star */
  const GAL = 1e5, C_KMS = 299792.458, FAST = 100 / C_KMS, EARTH = 4.57e9, UNIV = 13.8e9;
  function settle(v, hop, wait, drift) { const ships = hop / (hop / v + wait), eff = drift ? Math.max(ships, FAST) : ships; return { ships, eff, cross: GAL / eff, carried: drift && FAST > ships }; }
  function overlap(R, D, r) {                                                   // area shared by a circle R at the origin and a circle r whose centre is D away
    if (r <= 0) return 0; if (r + D <= R) return Math.PI * r * r; if (R + D <= r) return Math.PI * R * R; if (r + R <= D) return 0;
    const a = Math.acos(clamp((D * D + r * r - R * R) / (2 * D * r), -1, 1)), b = Math.acos(clamp((D * D + R * R - r * r) / (2 * D * R), -1, 1));
    return r * r * (a - Math.sin(2 * a) / 2) + R * R * (b - Math.sin(2 * b) / 2);
  }
  const reached = (eff, t) => overlap(0.5, 0.5, eff * t / GAL) / (Math.PI * 0.25);

  /* ch6: who is on the air, whose signal reaches us, and whether we looked */
  const SPAN = 1e10, RAD = 5e4, SUN = 26000, THICK = 1000;                      // the page's own round settings
  function share(d) { let s = 0; const n = 400; for (let i = 0; i < n; i++) { const z = ((i + 0.5) / n - 0.5) * THICK, r2 = d * d - z * z; if (r2 > 0) s += overlap(RAD, SUN, Math.sqrt(r2)); } return s / n / (Math.PI * RAD * RAD); }
  function listen(M, L, d, look) { const now = M * L / SPAN, f = share(d), mu = now * f; return { now, share: f, mu, some: -Math.expm1(-mu), quiet: Math.exp(-mu * look) }; }

  /* ch8: one example. "Hard" worlds have a tiny constant chance per year, so among those with someone to ask, the start is spread evenly over the window */
  const RARE = 1e-6;
  function oneCase(early, window, prior, mode) {
    const a = Math.min(early, window), lr0 = window / a, lr = mode === 'cond' ? lr0 : lr0 / RARE, odds = prior / (1 - prior) * lr;
    return { lr0, lr, post: odds / (1 + odds) };
  }
  /* several hard steps, each unlikely to happen at all: given that all n fit into the window T, their times are n even draws in order */
  const kth = (n, k, T) => T * k / (n + 1), firstBy = (n, a, T) => 1 - Math.pow(1 - a / T, n);
  return { fmt, rng, clamp, lg, drake, spread, bars, FIXED, settle, reached, overlap, GAL, FAST, EARTH, UNIV, share, listen, RAD, SUN, SPAN, THICK, oneCase, RARE, kth, firstBy };
});
