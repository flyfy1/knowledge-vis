/* How evolution works: the page's models.
   - ch1  four ingredients: one heritable measure (mean 100, standard deviation SD). Survivors are drawn in proportion to
          w(z) = exp(b·z) with b·SD = i, so for a normal trait the survivors' mean sits exactly i·SD above the old one
          (selection differential S), and the next generation's mean sits h2·S above it: the breeder's equation. SD, i and h2
          come from Grant 1992 (Bull. B.O.C. 112A, Table 1 and p. 101): S about 5 % of the mean = 0.60 SD, h2 = 0.79.
          The flock on screen is an individual simulation: a child gets the mean of its parents' heritable parts plus fresh
          reshuffling (variance VA/2) and its own non-heritable part.
   - ch3  Wright–Fisher: N gene copies, a variant with advantage s. p' = p(1 + s)/(1 + p·s), next generation ~ Binomial(N, p').
          Chance and time of takeover come from solving the N − 1 linear equations of the chain, not from simulation.
   - ch4  the same chain with s = 0, starting from half, against Buri 1956 Table 14 (Series II): 105 fly cultures.
   - ch5  two populations of N genomes each that split from one identical stock; U new mutations per genome per generation,
          each genome descends from the other population with chance m. Exact mean differences: a two-term recurrence.
          The hybrid rule (each pair of differences clashes with chance q, each clash cuts survival by c) is this page's
          own illustration of the Dobzhansky–Muller idea; pairs K(K − 1)/2 follow Orr's counting.
   - ch6  DNA letters changing by the Jukes–Cantor rule along a history the reader builds; trees rebuilt from the distances
          by average linkage or neighbour joining (rooted on the known outgroup), and scored against the true history.
   - ch7  an eye cup: straight-line geometry of what the deepest receptor sees; and Nilsson & Pelger's step arithmetic.
   UMD: window.EvolutionModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.EvolutionModels = factory();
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
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  function rng(seed) {
    let a = (seed >>> 0) || 1;
    return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  const normal = R => Math.sqrt(-2 * Math.log(1 - R())) * Math.cos(2 * Math.PI * R());
  function binom(R, n, p) { let k = 0; for (let i = 0; i < n; i++) if (R() < p) k++; return k; }
  function poisson(R, lam) { const L = Math.exp(-lam); let k = 0, p = R(); while (p > L) { k++; p *= R(); } return k; }

  /* ───────── ch1 ───────── */
  const FINCH = { S: 5, i: 0.60, h2: 0.79, alive: 640, survived: 97, evolved: 4 };
  const SD = FINCH.S / FINCH.i;                       // 8.33: standard deviation in % of the mean
  const FOUR = { vary: true, inherit: true, select: true, i: FINCH.i, h2: FINCH.h2, n: 240 };
  function four(P) {
    const p = Object.assign({}, FOUR, P || {});
    const sd = p.vary ? SD : 0, i = p.select ? p.i : 0, h2 = p.inherit ? p.h2 : 0;
    const S = i * sd, R = h2 * S;
    return { p, sd, i, h2, S, R, mean: g => 100 + R * g };
  }
  // the flock: arrays of heritable parts g and measured sizes z
  function flock(P, seed) {
    const F = four(P), R = rng(seed), g = [], z = [];
    for (let k = 0; k < F.p.n; k++) { const a = 100 + F.sd * Math.sqrt(F.h2) * normal(R); g.push(a); z.push(a + F.sd * Math.sqrt(1 - F.h2) * normal(R)); }
    return { gen: 0, g, z, seed, prev: null, kept: null };
  }
  const mean = a => a.reduce((s, x) => s + x, 0) / a.length;
  function breed(P, st) {
    const F = four(P), n = F.p.n, R = rng(st.seed * 7919 + st.gen * 104729 + 17);
    const b = F.sd > 0 ? F.i / F.sd : 0, m = mean(st.z);
    const cum = []; let tot = 0; for (const z of st.z) { tot += Math.exp(b * (z - m)); cum.push(tot); }
    const pick = () => { const u = R() * tot; let lo = 0, hi = n - 1; while (lo < hi) { const c = (lo + hi) >> 1; if (cum[c] < u) lo = c + 1; else hi = c; } return lo; };
    const VA = F.sd * F.sd * F.h2, VE = F.sd * F.sd * (1 - F.h2);
    const base = F.h2 > 0 ? null : 100, g = [], z = [], used = new Array(n).fill(0); let kept = 0;
    for (let k = 0; k < n; k++) {
      const a = pick(), c = pick(); used[a]++; used[c]++; kept += st.z[a] + st.z[c];
      const gg = base == null ? (st.g[a] + st.g[c]) / 2 + Math.sqrt(VA / 2) * normal(R) : base;
      g.push(gg); z.push(gg + Math.sqrt(VE) * normal(R));
    }
    return { gen: st.gen + 1, g, z, seed: st.seed, prev: m, kept: kept / (2 * n), used };
  }

  /* ───────── ch3 and ch4: Wright–Fisher ───────── */
  const lgam = [0, 0];                                 // log factorials
  const lf = n => { for (let i = lgam.length; i <= n; i++) lgam.push(lgam[i - 1] + Math.log(i)); return lgam[n]; };
  function pmf(n, p, k) {
    if (p <= 0) return k === 0 ? 1 : 0; if (p >= 1) return k === n ? 1 : 0;
    return Math.exp(lf(n) - lf(k) - lf(n - k) + k * Math.log(p) + (n - k) * Math.log(1 - p));
  }
  const push = (x, s) => x * (1 + s) / (1 + x * s);
  // chance u[k] and mean time t[k] (given takeover) to take over from k copies; Gaussian elimination, partial pivoting
  const cache = new Map();
  function fix(N, s) {
    const key = N + '|' + s; if (cache.has(key)) return cache.get(key);
    const n = N - 1, A = [], b = new Float64Array(n);
    for (let i = 0; i < n; i++) {
      const p = push((i + 1) / N, s), row = new Float64Array(n + 1);
      for (let j = 0; j < n; j++) row[j] = (i === j ? 1 : 0) - pmf(N, p, j + 1);
      b[i] = pmf(N, p, N); row[n] = b[i]; A.push(row);
    }
    // factor once, solve twice
    const L = A.map(r => Float64Array.from(r.subarray(0, n))), perm = [...Array(n).keys()];
    for (let c = 0; c < n; c++) {
      let q = c; for (let r = c + 1; r < n; r++) if (Math.abs(L[r][c]) > Math.abs(L[q][c])) q = r;
      if (q !== c) { [L[q], L[c]] = [L[c], L[q]];[perm[q], perm[c]] = [perm[c], perm[q]]; }
      const pc = L[c], d = pc[c];
      for (let r = c + 1; r < n; r++) { const f = L[r][c] / d; if (f === 0) continue; const rr = L[r]; rr[c] = f; for (let k = c + 1; k < n; k++) rr[k] -= f * pc[k]; }
    }
    const solve = v => {
      const y = new Float64Array(n);
      for (let i = 0; i < n; i++) { let t = v[perm[i]]; for (let k = 0; k < i; k++) t -= L[i][k] * y[k]; y[i] = t; }
      for (let i = n - 1; i >= 0; i--) { let t = y[i]; for (let k = i + 1; k < n; k++) t -= L[i][k] * y[k]; y[i] = t / L[i][i]; }
      return y;
    };
    const u = solve(b), w = solve(u), res = { u: u[0], t: w[0] / u[0], all: u };
    if (cache.size > 200) cache.clear();
    cache.set(key, res); return res;
  }
  const kimura = (N, s, p) => { p = p == null ? 1 / N : p; return Math.abs(s) < 1e-12 ? p : Math.expm1(-2 * N * s * p) / Math.expm1(-2 * N * s); };
  // generations for one copy among N to reach N − 1 copies with no luck involved
  const sweep = (N, s) => 2 * Math.log(N - 1) / Math.log1p(s);
  // one run from a single copy, until lost or fixed
  function run(N, s, R, max) {
    const path = [1]; let k = 1; max = max || 1e5;
    while (k > 0 && k < N && path.length <= max) { k = binom(R, N, push(k / N, s)); path.push(k); }
    return path;
  }

  /* Buri 1956, Table 14 (Series II): cultures by number of bw75 copies among 32; columns 0 … 32 for generations 1 … 19.
     Columns 0 and 32 hold cultures fixed in that very generation. lo, hi: running totals fixed for bw and for bw75. */
  const BURI = {
    rows: [
      '0 0 0 0 0 0 0 0 0 2 1 1 6 6 16 10 14 12 13 9 7 5 1 0 2 0 0 0 0 0 0 0 0',
      '0 0 0 0 0 0 0 0 0 5 2 6 4 9 8 11 6 5 16 10 4 3 6 3 3 1 0 2 1 0 0 0 0',
      '0 0 0 0 0 1 0 1 2 0 2 2 6 9 7 11 9 8 4 10 6 5 5 4 2 2 2 5 1 1 0 0 0',
      '0 0 0 0 1 0 0 1 3 2 3 0 5 4 9 5 6 8 8 8 7 5 4 7 5 5 2 2 0 1 3 1 0',
      '0 0 1 0 2 0 1 3 1 0 4 6 2 8 6 6 3 5 6 6 6 4 6 5 2 2 5 1 6 3 2 1 1',
      '0 0 2 0 0 1 2 1 2 2 2 4 7 6 4 4 7 7 5 7 1 2 5 4 5 2 2 1 6 6 4 1 1',
      '0 1 1 0 3 0 0 4 1 2 7 3 1 5 7 7 10 7 1 3 3 2 2 1 4 5 3 3 6 2 2 4 2',
      '1 1 2 0 1 1 3 2 4 2 7 6 0 2 4 4 5 5 6 4 4 2 4 3 6 1 5 2 1 2 4 2 4',
      '1 1 0 2 1 2 1 3 5 3 3 2 4 3 3 3 5 8 7 0 3 5 2 8 3 2 5 1 1 1 3 3 1',
      '1 1 1 1 0 2 1 8 0 3 3 2 3 1 4 7 2 5 4 7 5 3 4 5 4 0 3 2 1 4 4 1 1',
      '0 1 3 2 1 1 2 1 4 3 1 2 2 3 3 6 5 6 3 7 3 3 4 3 1 2 2 6 1 2 5 2 1',
      '0 2 2 3 1 2 2 4 3 3 1 3 1 2 5 3 5 3 2 5 4 2 4 4 3 1 1 5 3 4 4 1 2',
      '2 3 2 1 2 1 5 0 1 4 0 4 4 6 4 2 1 3 3 3 6 1 3 2 5 3 2 1 3 5 1 3 2',
      '0 2 3 1 1 4 1 4 3 2 2 4 2 1 2 4 4 5 3 6 1 2 5 0 6 0 2 1 4 2 1 1 5',
      '2 1 2 4 4 0 0 5 2 2 4 2 6 3 1 6 3 2 4 1 2 2 0 1 3 3 3 2 1 2 3 2 1',
      '0 3 2 3 0 3 3 2 1 4 6 1 4 6 2 0 2 6 1 1 2 3 2 1 1 0 3 2 4 3 2 1 2',
      '4 2 2 1 2 1 4 2 6 2 2 3 3 1 3 2 1 5 0 3 2 3 0 3 0 3 2 2 3 1 1 4 1',
      '2 0 1 2 3 1 4 3 0 5 3 4 1 1 2 3 1 2 2 3 0 0 2 2 7 1 3 0 2 0 3 0 6',
      '0 1 3 2 2 2 3 1 1 3 4 2 1 1 3 3 3 3 1 1 2 1 0 1 2 5 1 1 1 5 2 0 0',
    ].map(r => r.split(' ').map(Number)),
    lo: [0, 0, 0, 0, 0, 0, 0, 1, 2, 3, 3, 3, 5, 5, 7, 7, 11, 13, 13],
    hi: [0, 0, 0, 0, 1, 2, 4, 8, 9, 10, 11, 13, 15, 20, 21, 23, 24, 30, 30],
    start: 105,
    other: { start: 107, lost: 30, taken: 28 },          // Series I after 19 generations (Table 13, as given in Dros. Inf. Serv. 97:181)
  };
  // cultures at generation g: n[k] for k = 0 … 32 with the fixed ones kept at the two ends
  function buri(g) {
    if (g === 0) { const n = new Array(33).fill(0); n[16] = BURI.start; return { n, total: BURI.start, het: 0.5, lo: 0, hi: 0, open: BURI.start }; }
    const n = BURI.rows[g - 1].slice(); n[0] = BURI.lo[g - 1]; n[32] = BURI.hi[g - 1];
    const total = n.reduce((a, b) => a + b, 0);
    let het = 0, av = 0; n.forEach((c, k) => { het += c * 2 * (k / 32) * (1 - k / 32); av += c * k / 32; });
    return { n, total, het: het / total, mean: av / total, lo: n[0], hi: n[32], open: total - n[0] - n[32] };
  }
  // exact neutral chain with M copies from M/2: distribution after g generations
  function drift(M, g) {
    let v = new Float64Array(M + 1); v[M / 2] = 1;
    for (let t = 0; t < g; t++) {
      const w = new Float64Array(M + 1); w[0] = v[0]; w[M] = v[M];
      for (let k = 1; k < M; k++) { if (v[k] < 1e-300) continue; for (let j = 0; j <= M; j++) w[j] += v[k] * pmf(M, k / M, j); }
      v = w;
    }
    return v;
  }
  // the model's distribution drawn on Buri's 33 columns: interior columns share by nearness, ends stay ends
  function regrid(v) {
    const M = v.length - 1, o = new Array(33).fill(0); o[0] = v[0]; o[32] = v[M];
    for (let k = 1; k < M; k++) { const x = clamp(k * 32 / M, 1, 31), a = Math.floor(x), f = x - a; o[a] += v[k] * (1 - f); if (f > 0) o[a + 1] += v[k] * f; }
    return o;
  }
  const hetTheory = (M, g) => 0.5 * Math.pow(1 - 1 / M, g);
  const misfit = M => { let s = 0; for (let g = 1; g <= 19; g++) s += Math.pow(buri(g).het - hetTheory(M, g), 2); return Math.sqrt(s / 19); };
  function bestM() { let b = 0, e = 1; for (let M = 8; M <= 64; M += 2) { const x = misfit(M); if (x < e) { e = x; b = M; } } return { M: b, e }; }
  // two-sided chance that a fair coin splits n as unevenly as a : b
  function coin(a, b) { const n = a + b, d = Math.abs(a - b); let s = 0; for (let k = 0; k <= n; k++) if (Math.abs(2 * k - n) >= d) s += pmf(n, 0.5, k); return s; }

  /* ───────── ch5: two populations ───────── */
  const SPLIT = { N: 50, U: 0.02, q: 0.01, c: 0.5, T: 3000, mig: 0 };   // mig: migrants per generation into each population
  function split(P) {
    const p = Object.assign({}, SPLIT, P || {}), m = p.mig / p.N, a = (1 - m) * (1 - m) + m * m, e = 1 - 1 / p.N;
    const hw = [0], hb = [0];
    for (let t = 1; t <= p.T; t++) { const w = hw[t - 1], b = hb[t - 1]; hw.push(2 * p.U + a * e * w + (1 - a) * b); hb.push(2 * p.U + a * b + (1 - a) * e * w); }
    const eqW = 4 * p.U * p.N, eqB = m > 0 ? 2 * p.U / (1 - a) + e * eqW : Infinity;
    return { p, m, hw, hb, eqW, eqB };
  }
  const pairs = K => K * (K - 1) / 2;
  const hybrid = (K, q, c) => Math.pow(1 - q * c, Math.max(0, pairs(K)));
  // number of differences at which hybrid survival falls to one half
  const halfK = (q, c) => { const n = Math.log(0.5) / Math.log(1 - q * c); return (1 + Math.sqrt(1 + 8 * n)) / 2; };
  // explicit family trees: who descends from whom, and mutations on every line of descent
  function splitSim(P, seed) {
    const p = Object.assign({}, SPLIT, P || {}), R = rng(seed), N = p.N, m = p.mig / N, par = [], mut = [];
    for (let t = 0; t < p.T; t++) {
      const a = new Int32Array(2 * N), b = new Uint8Array(2 * N);
      for (let i = 0; i < 2 * N; i++) { let d = i < N ? 0 : 1; if (m > 0 && R() < m) d = 1 - d; a[i] = d * N + Math.floor(R() * N); b[i] = poisson(R, p.U); }
      par.push(a); mut.push(b);
    }
    const diff = (i, j, t) => { let K = 0; while (t > 0 && i !== j) { t--; K += mut[t][i] + mut[t][j]; i = par[t][i]; j = par[t][j]; } return K; };
    const out = [];
    for (let t = 0; t <= p.T; t += p.T / 60) {
      let K = 0, S = 0, W = 0; const n = 24;
      for (let k = 0; k < n; k++) { const x = Math.floor(R() * N), y = N + Math.floor(R() * N), d = diff(x, y, t); K += d; S += hybrid(d, p.q, p.c); const z = Math.floor(R() * N); W += x === z ? 0 : diff(x, z, t); }
      out.push({ t, K: K / n, S: S / n, W: W / n });
    }
    return out;
  }

  /* ───────── ch6: sequences and trees ───────── */
  // history: list of events, {split: k} or {pass: t}; species 0 is the outgroup, species 1 the starting line
  const TREE0 = [{ pass: 1 }, { split: 1 }, { pass: 1 }, { split: 1 }, { split: 2 }, { pass: 1 }, { split: 3 }, { pass: 2 }];
  function history(ev) {
    let next = 2, clock = 0; const live = [0, 1], root = { kids: [], t: 0 };
    const node = {}; for (const k of live) { node[k] = { id: k, kids: [], t0: 0 }; root.kids.push(node[k]); }
    const segs = [];
    for (const e of ev) {
      if (e.pass) { for (const k of live) segs.push({ k, t0: clock, t1: clock + e.pass }); clock += e.pass; }
      else { const p = node[e.split], a = { id: e.split, kids: [], t0: clock }, b = { id: next, kids: [], t0: clock }; p.kids = [a, b]; p.t1 = clock; p.id = null; node[e.split] = a; node[next] = b; segs.push({ split: e.split, to: next }); live.push(next); next++; }
    }
    for (const k of live) node[k].t1 = clock;
    return { root, segs, n: next, clock };
  }
  // letters changing at mu changes per site per unit of time (Jukes–Cantor); species `fast` changes `boost` times faster
  function evolve(ev, o) {
    const H = history(ev), R = rng(o.seed), L = o.L, seq = [];
    const s0 = new Uint8Array(L); for (let i = 0; i < L; i++) s0[i] = Math.floor(R() * 4); seq[0] = s0; seq[1] = s0.slice();
    for (const g of H.segs) {
      if (g.to != null) { seq[g.to] = seq[g.split].slice(); continue; }
      const mu = o.mu * (g.k === o.fast ? o.boost : 1), p = 0.75 * (1 - Math.exp(-4 / 3 * mu * (g.t1 - g.t0))), s = seq[g.k];
      for (let i = 0; i < L; i++) if (R() < p) s[i] = (s[i] + 1 + Math.floor(R() * 3)) & 3;
    }
    return { H, seq };
  }
  const hamming = (a, b) => { let d = 0; for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) d++; return d / a.length; };
  const jc = p => (p >= 0.74 ? 3.24 : -0.75 * Math.log(1 - 4 * p / 3));
  const pTrue = d => 0.75 * (1 - Math.exp(-4 * d / 3));
  const distances = seq => seq.map(a => seq.map(b => jc(hamming(a, b))));
  function upgma(D) {
    let cl = D.map((_, i) => ({ id: i, kids: [], n: 1, h: 0 })), d = D.map(r => r.slice());
    while (cl.length > 1) {
      let a = 0, b = 1; for (let i = 0; i < cl.length; i++) for (let j = i + 1; j < cl.length; j++) if (d[i][j] < d[a][b] - 1e-12) { a = i; b = j; }
      const A = cl[a], B = cl[b], M = { id: null, kids: [A, B], n: A.n + B.n, h: d[a][b] / 2 };
      const row = cl.map((_, k) => (d[a][k] * A.n + d[b][k] * B.n) / M.n);
      const keep = cl.map((_, k) => k).filter(k => k !== a && k !== b);
      d = keep.map(i => [...keep.map(j => d[i][j]), row[i]]); d.push([...keep.map(j => row[j]), 0]);
      cl = [...keep.map(k => cl[k]), M];
    }
    return cl[0];
  }
  // neighbour joining; returns the tree hung from the branch that leads to species 0
  function nj(D) {
    let ids = D.map((_, i) => i), d = D.map(r => r.slice()); const adj = ids.map(() => []); let nx = ids.length;
    const link = (a, b, l) => { adj[a].push([b, l]); adj[b].push([a, l]); };
    while (ids.length > 2) {
      const n = ids.length, r = d.map(x => x.reduce((s, y) => s + y, 0)); let a = 0, b = 1, best = Infinity;
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const q = (n - 2) * d[i][j] - r[i] - r[j]; if (q < best - 1e-12) { best = q; a = i; b = j; } }
      const la = d[a][b] / 2 + (r[a] - r[b]) / (2 * (n - 2)), lb = d[a][b] - la;
      adj.push([]); link(ids[a], nx, la); link(ids[b], nx, lb);
      const row = ids.map((_, k) => (d[a][k] + d[b][k] - d[a][b]) / 2), keep = ids.map((_, k) => k).filter(k => k !== a && k !== b);
      d = keep.map(i => [...keep.map(j => d[i][j]), row[i]]); d.push([...keep.map(j => row[j]), 0]); ids = [...keep.map(k => ids[k]), nx++];
    }
    link(ids[0], ids[1], d[0][1]);
    const hang = (v, from, l) => { const k = adj[v].filter(e => e[0] !== from).map(e => hang(e[0], v, e[1])); return { id: v < D.length ? v : null, kids: k, len: l }; };
    const [v, l] = adj[0][0], rest = hang(v, 0, l);
    return { id: null, kids: [{ id: 0, kids: [], len: 0 }, rest], adj };
  }
  const tips = v => (v.kids.length ? v.kids.flatMap(tips) : [v.id]).sort((a, b) => a - b);
  // groups of at least two ingroup species that a tree claims, leaving out the whole ingroup
  function groups(root, n) {
    const out = new Set(); const go = v => { const s = tips(v); if (s.length > 1 && s.length < n - 1 && !s.includes(0)) out.add(s.join()); v.kids.forEach(go); };
    go(root); return out;
  }
  // average linkage puts its own root in; to compare like with like, re-hang any tree from species 0
  function rehang(root) {
    const adj = new Map(); const add = (a, b) => { if (!adj.has(a)) adj.set(a, []); adj.get(a).push(b); };
    const go = v => v.kids.forEach(k => { add(v, k); add(k, v); go(k); }); go(root);
    let o = null; const find = v => { if (!v.kids.length && v.id === 0) o = v; v.kids.forEach(find); }; find(root);
    const hang = (v, from) => { const k = (adj.get(v) || []).filter(x => x !== from).map(x => hang(x, v)); return k.length === 1 ? k[0] : { id: v.id, kids: k }; };
    return { id: null, kids: [{ id: 0, kids: [] }, hang(adj.get(o)[0], o)] };
  }
  const SEQ = { L: 200, mu: 0.05, method: 'nj', fast: null, boost: 6, seed: 5 };
  function rebuild(ev, P) {
    const o = Object.assign({}, SEQ, P || {}), E = evolve(ev, o), D = distances(E.seq), n = E.H.n;
    const tree = o.method === 'nj' ? nj(D) : rehang(upgma(D));
    const want = groups(E.H.root, n), got = groups(tree, n); let right = 0; want.forEach(g => { if (got.has(g)) right++; });
    return { o, H: E.H, seq: E.seq, D, tree, want, got, right, total: want.size };
  }
  // share of true groups recovered, averaged over many independent worlds
  function score(ev, P, runs, seed) {
    let r = 0, t = 0, all = 0; for (let k = 0; k < runs; k++) { const x = rebuild(ev, Object.assign({}, P, { seed: seed + k * 101 })); r += x.right; t += x.total; if (x.right === x.total) all++; }
    return { share: r / t, whole: all / runs };
  }

  /* ───────── ch7: the eye ───────── */
  // x from 0 to 3: 0–1 the patch sinks into a cup, 1–2 the mouth narrows, 2–3 a lens comes into focus. Patch width = 1.
  const EYE = { mouth: 0.25, receptor: 0.01 };
  function eye(x) {
    let depth, mouth = 1, lens = 0;
    if (x <= 1) depth = 0.5 * x;
    else { mouth = 1 - (1 - EYE.mouth) * Math.min(1, x - 1); depth = 0.5 + Math.sqrt(0.25 - mouth * mouth / 4); lens = Math.max(0, x - 2); }
    // a distant point spreads over a disc as wide as the mouth; a lens of growing power shrinks it to one receptor
    const blur = Math.max(EYE.receptor, mouth * (1 - lens));
    const angle = depth > 0 ? 2 * Math.atan(blur / 2 / depth) * 180 / Math.PI : 180;
    return { x, depth, mouth, lens, blur, angle, light: mouth * mouth };
  }
  const NP = { steps: 1829, gens: 363992, growth: 80129540 };
  const PACE = { h2: 0.5, i: 0.01, cv: 0.01 };          // their h2, selection intensity and coefficient of variation: 0.005 % per generation
  const perGen = P => { const p = Object.assign({}, PACE, P || {}); return p.h2 * p.i * p.cv; };
  const gensFor = (steps, P) => steps * Math.log(1.01) / Math.log1p(perGen(P));

  /* ───────── small sums in the prose ───────── */
  const HUMAN = { dnm: 70.3, trios: 1548, snv: 101377, people: 8.2e9, letters: 3.1e9 };
  HUMAN.cover = HUMAN.people * HUMAN.snv / HUMAN.trios / (3 * HUMAN.letters);

  return { fmt, clamp, rng, normal, binom, poisson, FINCH, SD, FOUR, four, flock, breed, mean, pmf, push, fix, kimura, sweep, run,
    BURI, buri, drift, regrid, hetTheory, misfit, bestM, coin, SPLIT, split, splitSim, pairs, hybrid, halfK,
    TREE0, history, evolve, hamming, jc, pTrue, distances, upgma, nj, tips, groups, rehang, SEQ, rebuild, score,
    EYE, eye, NP, PACE, perGen, gensFor, HUMAN };
});
