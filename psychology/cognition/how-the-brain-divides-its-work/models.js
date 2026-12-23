/* Parts of the brain and what they do: the page's models. Every run is deterministic (closed form, or a seeded
   generator), so the prose numbers can be bound at build time.
   - ch3  two tasks that lean on two brain parts, with an adjustable share of common use. Health of a part is 1 − damage.
          Task i sees h_i = (1 − s/2)·own part + (s/2)·other part and scores 1/(1 + e^(−(h_i − d_i)/w)).
          All parameters are chosen for illustration.
   - ch5  a one-dimensional self-organising map (after Kohonen 1982, dot-product version): 60 cells in a strip, each with
          40 connections from the skin of five fingers. The best-matching cell and its neighbours turn towards each touch
          and are rescaled to unit length. Then the middle finger falls silent. All parameters are chosen for illustration.
   - ch7  signal routes between two hemispheres, with or without the corpus callosum, plus a chance q that other routes
          carry the picture across. A four-choice answer is right with probability r + (1 − r)/4. Illustration.
   - ch8  the blood response to brief events: a difference of two gamma curves with the usual default shape
          (6 and 16, ratio 1/6), convolved with the event train.
   - ch8n a scan of pure noise: 84 × 96 = 8,064 independent standard normal values, optionally with a real spot added,
          and a one-sided threshold p.
   - ch11 reverse inference: Bayes' rule on the counts in table 1 of Poldrack 2006.
   UMD: window.BrainModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.BrainModels = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* ───────── helpers ───────── */
  function fmt(x, d) {
    if (!isFinite(x)) return '—';
    d = d == null ? 0 : d;
    let s = Math.abs(x).toFixed(d);
    if (Number(s) === 0) s = (0).toFixed(d);
    const [a, b] = s.split('.');
    return (x < 0 && Number(s) !== 0 ? '−' : '') + a.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (b ? '.' + b : '');
  }
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  function rng(seed) { // mulberry32
    let a = seed >>> 0;
    return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }

  /* ───────── ch1: neurons and mass ───────── */
  // billions of neurons and grams, Herculano-Houzel 2009 (Front Hum Neurosci), table 2 and text
  const CELLS = { cortex: { n: 16, g: 1233 }, cereb: { n: 69, g: 154 }, total: { n: 86, g: 1500 } };

  /* ───────── ch3: dissociations ───────── */
  const DIS = { s: 1, a: 0.7, b: 0, d1: 0.72, d2: 0.45, w: 0.07 };
  function dis(p) {
    const q = { ...DIS, ...p }, A = 1 - q.a, B = 1 - q.b;
    const score = (h, d) => 1 / (1 + Math.exp(-(h - d) / q.w));
    const h1 = (1 - q.s / 2) * A + (q.s / 2) * B, h2 = (q.s / 2) * A + (1 - q.s / 2) * B;
    return { q, h1, h2, p1: score(h1, q.d1), p2: score(h2, q.d2) };
  }
  // the largest lead either task can have over the other, over every combination of damage
  function disRange(s) {
    let lead1 = -1, lead2 = -1;
    for (let i = 0; i <= 50; i++) for (let j = 0; j <= 50; j++) { const r = dis({ s, a: i / 50, b: j / 50 }); lead1 = Math.max(lead1, r.p1 - r.p2); lead2 = Math.max(lead2, r.p2 - r.p1); }
    return { lead1, lead2 };
  }

  /* ───────── ch5: a map that touch builds ───────── */
  const SOM = { N: 60, F: 5, per: 8, width: 0.35, use: 1, pre: 4000, cut: false, post: 0, seed: 4, r0: 28, r1: 1.6, e0: 0.35, e1: 0.06 };
  function touch(x, q, cut) { // one touch at skin position x (in fingers, 0..5) as a unit-length input
    const R = q.F * q.per, v = new Float64Array(R); let n = 0;
    for (let k = 0; k < R; k++) {
      if (cut && Math.floor(k / q.per) === 2) continue;
      const d = ((k + 0.5) / q.per - x) / q.width; v[k] = Math.exp(-d * d / 2); n += v[k] * v[k];
    }
    n = Math.sqrt(n); for (let k = 0; k < R; k++) v[k] /= n; return v;
  }
  function som(p) {
    const q = { ...SOM, ...p }, R = q.F * q.per, r = rng(q.seed), W = [];
    for (let j = 0; j < q.N; j++) { const w = new Float64Array(R); let n = 0; for (let k = 0; k < R; k++) { w[k] = r(); n += w[k] * w[k]; } n = Math.sqrt(n); for (let k = 0; k < R; k++) w[k] /= n; W.push(w); }
    const pick = cut => { // index finger is touched `use` times as often as each other finger
      const wt = [1, q.use, cut ? 0 : 1, 1, 1]; let u = r() * wt.reduce((a, b) => a + b, 0), f = 0; while (u >= wt[f]) u -= wt[f++]; return f + r();
    };
    const step = (rad, eps, cut) => {
      const x = touch(pick(cut), q, cut); let best = 0, bv = -1;
      for (let j = 0; j < q.N; j++) { let s = 0; const w = W[j]; for (let k = 0; k < R; k++) s += w[k] * x[k]; if (s > bv) { bv = s; best = j; } }
      const reach = Math.ceil(3 * rad);
      for (let j = Math.max(0, best - reach); j <= Math.min(q.N - 1, best + reach); j++) {
        const g = eps * Math.exp(-((j - best) ** 2) / (2 * rad * rad)), w = W[j]; let n = 0;
        for (let k = 0; k < R; k++) { w[k] += g * (x[k] - w[k]); n += w[k] * w[k]; } n = Math.sqrt(n); for (let k = 0; k < R; k++) w[k] /= n;
      }
    };
    const T = 4000; // the schedule is fixed: fewer touches means stopping earlier
    for (let t = 0; t < q.pre; t++) { const z = Math.min(1, t / (0.8 * T)); step(q.r0 * Math.pow(q.r1 / q.r0, z), q.e0 * Math.pow(q.e1 / q.e0, z), false); }
    const before = W.map(w => Float64Array.from(w));
    if (q.cut) for (let t = 0; t < q.post; t++) step(q.r1, q.e1, true);
    // what an experimenter would record: touch each live finger at eight places, note each cell's best answer
    const cells = W.map((w, j) => {
      let best = -1, bf = 0; const by = [0, 0, 0, 0, 0];
      for (let f = 0; f < q.F; f++) { if (q.cut && f === 2) continue; for (let i = 0; i < 8; i++) { const x = touch(f + (i + 0.5) / 8, q, q.cut); let s = 0; for (let k = 0; k < R; k++) s += w[k] * x[k]; if (s > by[f]) by[f] = s; if (s > best) { best = s; bf = f; } } }
      let ch = 0; for (let k = 0; k < R; k++) ch += (w[k] - before[j][k]) ** 2;
      return { f: bf, s: best, by, moved: Math.sqrt(ch) };
    });
    const share = [0, 1, 2, 3, 4].map(f => cells.filter(c => c.f === f).length);
    let runs = 1; for (let j = 1; j < q.N; j++) if (cells[j].f !== cells[j - 1].f) runs++;
    return { q, W, cells, share, runs, moved: cells.reduce((a, c) => a + c.moved, 0) / q.N };
  }

  /* ───────── ch7: routes between the hemispheres ───────── */
  const SPL = { side: 'left', callosum: false, other: 0, choices: 4 };
  function spl(p) {
    const q = { ...SPL, ...p };
    // probability that a picture on `side` reaches hemisphere H: directly if it is the opposite one, else across
    const across = q.callosum ? 1 : q.other;
    const reach = (side, H) => ((side === 'left') === (H === 'R') ? 1 : across);
    const score = r => r + (1 - r) / q.choices;
    const rL = reach(q.side, 'L'), rR = reach(q.side, 'R'); // left hemisphere drives speech and the right hand
    return { q, across, rL, rR, say: score(rL), right: score(rL), left: score(rR) };
  }

  /* ───────── ch8: the blood response ───────── */
  const HRF = { a1: 6, a2: 16, c: 1 / 6 };
  const FACT = n => { let f = 1; for (let i = 2; i <= n; i++) f *= i; return f; };
  const gam = (t, a) => (t <= 0 ? 0 : Math.pow(t, a - 1) * Math.exp(-t) / FACT(a - 1));
  const hrf = t => gam(t, HRF.a1) - HRF.c * gam(t, HRF.a2);
  const HPK = (() => { let m = 0, at = 0; for (let t = 0; t < 12; t += 0.001) if (hrf(t) > m) { m = hrf(t); at = t; } return { m, at }; })();
  const BLD = { gap: 3, dur: 0.5, n: 2, dt: 0.05, T: 45, amp: 1 };
  function bld(p) {
    const q = { ...BLD, ...p }, K = Math.round(q.T / q.dt) + 1, m = Math.max(1, Math.round(q.dur / q.dt));
    const u = new Float64Array(K), on = [];
    for (let e = 0; e < q.n; e++) { const i0 = Math.round((1 + e * q.gap) / q.dt); on.push(i0 * q.dt); for (let i = 0; i < m; i++) if (i0 + i < K) u[i0 + i] += q.amp; }
    const y = new Float64Array(K);
    for (let i = 0; i < K; i++) if (u[i]) for (let j = i; j < K; j++) y[j] += u[i] * q.dt * hrf((j - i) * q.dt);
    const pk = []; let top = 0; for (let j = 0; j < K; j++) top = Math.max(top, y[j]);
    for (let j = 1; j < K - 1; j++) if (y[j] > y[j - 1] && y[j] >= y[j + 1] && y[j] > 0.05 * top) pk.push(j * q.dt);
    // depth of the dip between the first two peaks, as a share of the lower peak
    let dip = 0; if (pk.length > 1) { let lo = Infinity; for (let j = Math.round(pk[0] / q.dt); j <= Math.round(pk[1] / q.dt); j++) lo = Math.min(lo, y[j]); dip = 1 - lo / Math.min(y[Math.round(pk[0] / q.dt)], y[Math.round(pk[1] / q.dt)]); }
    return { q, u, y, on, pk, dip, top };
  }

  /* ───────── ch8n: a scan of nothing ───────── */
  const NOI = { w: 96, h: 84, p: 0.001, seed: 1, spot: 0, r: 4 };
  function erfc(x) { // Numerical Recipes erfcc: relative error below 1.2e-7
    const z = Math.abs(x), t = 1 / (1 + 0.5 * z);
    const r = t * Math.exp(-z * z - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277)))))))));
    return x >= 0 ? r : 2 - r;
  }
  const tail = z => 0.5 * erfc(z / Math.SQRT2);
  function zOf(p) { let a = -8, b = 8; for (let i = 0; i < 70; i++) { const m = (a + b) / 2; if (tail(m) > p) a = m; else b = m; } return (a + b) / 2; }
  function noi(p) {
    const q = { ...NOI, ...p }, r = rng(q.seed * 7919 + 13), N = q.w * q.h, z = new Float64Array(N), inside = new Uint8Array(N), cut = zOf(q.p);
    for (let i = 0; i < N; i += 2) { const a = Math.sqrt(-2 * Math.log(1 - r())), b = 2 * Math.PI * r(); z[i] = a * Math.cos(b); if (i + 1 < N) z[i + 1] = a * Math.sin(b); }
    let spotN = 0, hit = 0, fals = 0; const cx = 30, cy = 40;
    for (let i = 0; i < N; i++) { const x = i % q.w, y = Math.floor(i / q.w); if ((x - cx) ** 2 + (y - cy) ** 2 <= q.r * q.r) { inside[i] = 1; spotN++; if (q.spot) z[i] += q.spot; } if (z[i] > cut) { if (q.spot && inside[i]) hit++; else fals++; } }
    const free = q.spot ? N - spotN : N;
    return { q, N, z, cut, spotN, hit, fals, cx, cy, expect: free * q.p, any: 1 - Math.pow(1 - q.p, free), power: tail(cut - q.spot) };
  }

  /* ───────── ch11: reverse inference ───────── */
  const POL = { langOn: 166, langOff: 703, otherOn: 199, otherOff: 2154 };
  const RATE = { hit: POL.langOn / (POL.langOn + POL.langOff), fa: POL.otherOn / (POL.otherOn + POL.otherOff), base: (POL.langOn + POL.langOff) / (POL.langOn + POL.langOff + POL.otherOn + POL.otherOff) };
  const rev = p => { const q = { prior: 0.5, hit: RATE.hit, fa: RATE.fa, ...p }, a = q.prior * q.hit, b = (1 - q.prior) * q.fa; return { q, a, b, post: a + b ? a / (a + b) : NaN, bf: q.hit / q.fa }; };

  return { fmt, clamp, rng, CELLS, DIS, dis, disRange, SOM, som, SPL, spl, HRF, hrf, HPK, BLD, bld, NOI, noi, tail, zOf, POL, RATE, rev };
});
