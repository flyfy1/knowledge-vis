/* How a young brain grows: the page's models. No DOM here, so tests/models.cjs runs them in Node.
   1 connections made and removed, 2 how well a few brains show a peak, 3 two eyes compete, 4 a weak slope in a small trial, 5 a head start that fades.
   Sources: BRIEF.md. Everything marked "own choice" is the page's, not a measurement. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.GrowModels = make(); })(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const fmt = (x, d = 0) => { const s = Number(x).toFixed(d); return s.replace(/^-(0(\.0+)?)$/, '$1').replace('-', '−'); };
  const rng = seed => { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const gauss = r => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
  /* normal distribution function (Abramowitz & Stegun 7.1.26, error below 2e-7) */
  const phi = z => { const x = Math.abs(z) / Math.SQRT2, t = 1 / (1 + 0.3275911 * x), e = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return z < 0 ? (1 - e) / 2 : (1 + e) / 2; };

  /* ───────── 1 made and removed ─────────
     Unit: 100 = the adult density of the same region. Ages in years after birth.
     made(t) = base + A·exp(−(t−c)²/2s²) + H, removed(t) = k·S(t) + H, dS/dt = made − removed. base = k·100 of the region, so that untouched settings end at 100; the page's removal slider changes k alone.
     From the abstracts: the peaks (visual 8 months, about 40% lost by 11 years; frontal 1–2 years, about 50% above adult, birth about adult level, stable from 16;
     hearing near 3 months, ended by 12). Own choice: the bell shape of the burst, k, the start values of visual and hearing cortex, the height of the hearing peak. */
  const REG = {
    vis: { k: 0.27, c: 0.25, S0: 50, peak: 8 / 12, top: 100 / 0.6 },
    fro: { k: 0.16, c: 0.6, S0: 100, peak: 1.5, top: 150 },
    aud: { k: 0.2, c: 0.08, S0: 80, peak: 0.25, top: 150 }
  };
  const DT = 0.005, END = 20;
  function run(p, end = END) {
    const n = Math.round(end / DT), S = new Float64Array(n + 1); S[0] = p.S0; let made = 0, gone = 0, made16 = 0, gone16 = 0, pk = 0;
    const base = p.base == null ? p.k * 100 : p.base, m = t => base + p.A * Math.exp(-((t - p.c) ** 2) / (2 * p.s * p.s)) + (p.H || 0), r = s => p.k * s + (p.H || 0);
    for (let i = 0; i < n; i++) {
      const t = i * DT, s = S[i], k1 = m(t) - r(s), h = s + DT / 2 * k1, mm = m(t + DT / 2), rm = r(h); S[i + 1] = s + DT * (mm - rm); made += DT * mm; gone += DT * rm;
      if (S[i + 1] > S[pk]) pk = i + 1; if (i === Math.round(16 / DT) - 1) { made16 = made; gone16 = gone; }
    }
    return { S, dt: DT, made: m, removed: r, at: t => S[clamp(Math.round(t / DT), 0, n)], peakAge: pk * DT, peak: S[pk], made16, gone16 };
  }
  /* S is linear in A, so two runs give the A that reaches the wanted height; s is then found by bisection on the age of the peak */
  function fit(R) {
    const height = s => { const i = Math.round(R.peak / DT), a = run({ ...R, s, A: 0 }, R.peak + DT).S[i], b = run({ ...R, s, A: 1 }, R.peak + DT).S[i]; return (R.top - a) / (b - a); };
    let lo = 0.02, hi = R.peak; for (let i = 0; i < 40; i++) { const s = (lo + hi) / 2, o = run({ ...R, s, A: height(s) }, 4); if (o.peakAge < R.peak) lo = s; else hi = s; }
    const s = (lo + hi) / 2; return { k: R.k, c: R.c, S0: R.S0, s, A: height(s) };
  }
  const FIT = {}; for (const id of Object.keys(REG)) FIT[id] = fit(REG[id]);
  const PRE = {}; for (const id of Object.keys(REG)) PRE[id] = run(FIT[id]);

  /* ───────── 2 a few brains ─────────
     Each brain has one age and one count: the true curve × (1 + error). The estimated peak is the top of a smooth line through the points.
     Own choice: ages spread evenly on a log scale from birth to 16, the smoothing width, the size of the error. 'one' gives both regions the visual-cortex curve. */
  const A0 = 0.05, A1 = 16, GRID = Array.from({ length: 48 }, (_, i) => A0 * Math.pow(A1 / A0, i / 47)), BW = 0.55;
  function brains(id, n, err, r) { return Array.from({ length: n }, (_, i) => { const a = A0 * Math.pow(A1 / A0, (i + r()) / n); return { a, y: PRE[id].at(a) * Math.max(0.2, 1 + err * gauss(r)) }; }); }
  function smooth(P) { const L = P.map(p => Math.log(p.a)); return GRID.map(g => { const lg = Math.log(g); let w = 0, s = 0; for (let i = 0; i < P.length; i++) { const d = (L[i] - lg) / BW, k = Math.exp(-d * d / 2); w += k; s += k * P[i].y; } return s / w; }); }
  const topAge = P => { const y = smooth(P); let j = 0; y.forEach((v, i) => { if (v > y[j]) j = i; }); return GRID[j]; };
  function studies(truth, n, err, seed, reps = 400) {
    const r = rng(seed), ids = truth === 'two' ? ['aud', 'fro'] : ['vis', 'vis'], out = []; let first = 0, five = 0;
    for (let i = 0; i < reps; i++) { const a = topAge(brains(ids[0], n, err, r)), f = topAge(brains(ids[1], n, err, r)); out.push([a, f]); first += a < f ? 1 : a === f ? 0.5 : 0; if (f / a >= 5) five++; }
    return { out, first: first / reps, five: five / reps };
  }

  /* ───────── 3 two eyes ─────────
     64 cells in a row. D = (open eye's share − closed eye's share) with the sign of the right eye, so the two shares of a cell always add up to 1.
     q = D/0.88; dD/dt = rate · p(t) · (neighbours · (1 − q²) + push · (1 − q)): a sorted cell resists its neighbours, but a covered eye can still lose it while the window is open. Neighbours: near cells pull the same way, farther cells the other way (after Miller, Keller & Stryker 1989, much simplified).
     p(t): the window. Kittens (Hubel & Wiesel 1970): starts suddenly near the start of week 4, high until weeks 6–8, gone around the end of month 3. Own choice: all strengths. */
  const N = 64, KER = (() => { const k = []; for (let d = -14; d <= 14; d++) k.push(1.25 * (Math.exp(-d * d / 18) / 7.52 - Math.exp(-d * d / 98) / 17.0)); const m = k.reduce((a, b) => a + b, 0) / k.length; return k.map(v => v - m); })(), CAP = 0.88, WDT = 0.05, RATE = 1.5, PUSH = 1.2;
  const move = (d, near, push, p) => { const q = d / CAP; return clamp(d + WDT * RATE * p * (near * (1 - q * q) + push * (1 - q)), -CAP * 0.999, CAP * 0.999); };
  const windowAt = (w, end = 13) => { if (w < 3) return 0; const flat = 4 + (end - 4) / 3; return w < 4 ? w - 3 : w <= flat ? 1 : w < end ? (end - w) / (end - flat) : 0; };
  function eyes({ start = 4, days = 0, end = 13, total = 30, seed = 7 }) {
    const r = rng(seed), n = Math.round(total / WDT), stop = start + days / 7, map = []; let D = Float64Array.from({ length: N }, () => 0.1 * gauss(r));
    const m = D.reduce((a, b) => a + b, 0) / N; D = D.map(v => v - m);
    const share = () => { let s = 0; for (const v of D) s += (1 - v) / 2; return s / N; }, S = [share()]; map.push(Float64Array.from(D));
    for (let i = 0; i < n; i++) {
      const w = (i + 0.5) * WDT, p = windowAt(w, end), push = w >= start && w < stop ? PUSH : 0;
      if (p > 0) { const E = new Float64Array(N); for (let x = 0; x < N; x++) { let s = 0; for (let d = -14; d <= 14; d++) s += KER[d + 14] * D[(x + d + N) % N]; E[x] = move(D[x], 1.6 * s, push, p); } D = E; }
      S.push(share()); map.push(Float64Array.from(D));
    }
    return { S, map, dt: WDT, total, stop, at: w => S[clamp(Math.round(w / WDT), 0, n)], final: S[n] };
  }

  /* ───────── 4 a weak slope ─────────
     Published for the 49 people placed in foster care (Humphreys et al. 2022): slope −0.81 points a month, standard error 0.42, R² 0.06.
     Mean age of placement 22 months, range 7–33 (Nelson et al. 2023). The spread of ages (a bell of width 8 months cut at 7 and 33, so about 6.4) and the leftover spread (19 points) are chosen so that slope, standard error and R² roughly agree. */
  const PUB = { slope: -0.81, se: 0.42, r2: 0.06, n: 49, mean: 22, lo: 7, hi: 33 }, AGE_SD = 8, REST = 19;
  function group(slope, n, seed) {
    const r = rng(seed), P = []; while (P.length < n) { const a = PUB.mean + AGE_SD * gauss(r); if (a < PUB.lo || a > PUB.hi) continue; P.push({ a, y: slope * (a - PUB.mean) + REST * gauss(r) }); }
    return P;
  }
  function line(P) {
    const n = P.length, mx = P.reduce((s, p) => s + p.a, 0) / n, my = P.reduce((s, p) => s + p.y, 0) / n; let xx = 0, xy = 0, yy = 0; for (const p of P) { xx += (p.a - mx) ** 2; xy += (p.a - mx) * (p.y - my); yy += (p.y - my) ** 2; }
    const b = xy / xx, sse = yy - b * xy, se = Math.sqrt(sse / (n - 2) / xx); return { b, se, mx, my, r2: xy * xy / (xx * yy), clear: Math.abs(b / se) > tcrit(n - 2), low: b - tcrit(n - 2) * se, high: b + tcrit(n - 2) * se };
  }
  const tcrit = df => { const z = 1.959964; return z + (z ** 3 + z) / (4 * df) + (5 * z ** 5 + 16 * z ** 3 + 3 * z) / (96 * df * df); };
  function repeat(slope, n, seed, reps = 1000) { let clear = 0, neg = 0; for (let i = 0; i < reps; i++) { const L = line(group(slope, n, seed * 7919 + i * 104729)); if (L.clear && L.b < 0) clear++; if (L.b < 0) neg++; } return { clear: clear / reps, neg: neg / reps }; }
  /* two people drawn at random, placed `gap` months apart: how often does the earlier one score higher? */
  const earlierWins = (slope, gap) => phi(-slope * gap / (Math.SQRT2 * REST));

  /* ───────── 5 a head start ─────────
     What the surroundings teach rises by 1 standard deviation a year (about what US children gain between kindergarten and first grade, as cited by Bailey et al. 2017).
     dSkill/dt = g·(E − Skill). The gap between two groups in the same surroundings is then gap₀·e^(−g·t): the others catch up. A lasting difference q in the surroundings adds q·(1 − e^(−g·t)). */
  const FADE = { avg: { start: 0.23, pts: [[0, 0.23, 0], [1, 0.10, 0], [2, 0.05, 1]] }, perry: { start: 0.75, pts: [[0, 0.75, 0], [3, 0.08, 0]] } };
  const gap = (t, start, g, q) => start * Math.exp(-g * t) + q * (1 - Math.exp(-g * t));
  /* both skills by the exact solution; the untreated group starts on the moving balance, so it rises by exactly 1 a year */
  const skill = (t, start, g, q, treated) => t + (treated ? gap(t, start, g, q) : 0);

  return { clamp, fmt, rng, gauss, phi, REG, FIT, PRE, run, brains, smooth, GRID, topAge, studies, windowAt, eyes, N, CAP, PUB, AGE_SD, REST, group, line, repeat, earlierWins, tcrit, FADE, gap, skill };
});
