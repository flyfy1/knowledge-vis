/* Why dynasties rise and fall: the page's models. Parameters marked TUNED are this page's own illustration, not estimates.
   - ch1  lifespans of the 64 regimes from 221 BCE to 1912 in Wikipedia's table "List of major Chinese dynasties" (read 2026-12-23;
          group headings such as "Three Kingdoms" left out). Exact counting: survival staircase, mean, median, sd/mean, and the
          yearly risk of ending in an age band = endings in the band / regime-years lived in the band. The comparison curve
          e^(-t/mean) is the memoryless curve: a constant yearly risk with the same mean.
   - ch2  Turchin's demographic-fiscal model (Historical Dynamics, 2003), equations as printed in Wittmann and Kuehn 2024,
          PLOS ONE 19(4) e0298318, eq. (1):  N' = r N (1 - N/k(S)),  S' = rho N (1 - N/k(S)) - beta N,  k(S) = 1 + c S/(s0 + S).
          Default parameters (k0 = 1, r = 0.02, beta = 0.25, rho = 1, c = 3, s0 = 10, N0 = 0.5, S0 = 0) are those of the paper's Fig. 1.
          N population, S treasury, both in the model's own units. The state ends when S returns to 0. RK4. One rise and one
          fall come out of the equations; the "start again" switch (30 years without a state while the population falls back to
          its starting level) is added by this page. ch8 reuses it with a one-off war cost, also added by this page.
   - ch3  tax base (this page's own model, TUNED): land leaves the tax roll at a rate that rises with the burden b on the land
          still taxed. u = taxed land relative to the start. Quota fixed: b = 1/u; rate fixed: b = 1, revenue = u.
          u' = -g u b^kap.
   - ch4  waiting hopefuls (own model, TUNED): W' = E(t) - P(t) - W/L, newcomers E = 120 e^(gt), posts P = 100 e^(pt).
   - ch5  complexity (own model, TUNED, after Tainter's verbal argument): K problems can be solved at most; solved n needs total
          complexity C(n) = -h ln(1 - n/K), scaled so that the first problem costs 1.
   - ch7  coincidence: Gao et al. 2021 count 156 eruptions between 1 and 1915 CE and 68 dynastic ends; how often would a
          window of w years around a random year hold at least one eruption (1 - e^(-156 w/1915)), and a seeded reshuffle. */
(function (root) {
  'use strict';
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  function fmt(x, d) {
    if (!isFinite(x)) return '∞';
    const v = Math.abs(x) < 0.5 * Math.pow(10, -(d || 0)) ? 0 : x;
    return v.toLocaleString('en-US', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 });
  }
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

  /* ───────── ch1: lifespans ───────── */
  // id: list of [start, end]; negative = BCE. Years between a BCE and a CE date are one fewer (there is no year 0).
  const REG = {
    qin: [[-221, -207]], whan: [[-202, 9]], xin: [[9, 23]], ehan: [[25, 220]], caowei: [[220, 266]], shuhan: [[221, 263]], sunwu: [[222, 280]],
    wjin: [[266, 316]], ejin: [[317, 420]], hanzhao: [[304, 329]], chenghan: [[304, 347]], laterzhao: [[319, 351]], fliang: [[320, 376]],
    fyan: [[337, 370]], fqin: [[351, 394]], lyan: [[384, 409]], lqin: [[384, 417]], wqin: [[385, 400], [409, 431]], lliang: [[386, 403]],
    sliang: [[397, 404], [408, 414]], nliang: [[397, 439]], syan: [[398, 410]], wliang: [[400, 421]], huxia: [[407, 431]], nyan: [[407, 436]],
    nwei: [[386, 535]], ewei: [[534, 550]], wwei: [[535, 557]], nqi: [[550, 577]], nzhou: [[557, 581]], liusong: [[420, 479]], sqi: [[479, 502]],
    liang: [[502, 557]], chen: [[557, 589]], sui: [[581, 619]], tang: [[618, 690], [705, 907]], wuzhou: [[690, 705]],
    laterliang: [[907, 923]], latertang: [[923, 937]], laterjin: [[936, 947]], laterhan: [[947, 951]], laterzhou: [[951, 960]],
    fshu: [[907, 925]], yangwu: [[907, 937]], machu: [[907, 951]], wuyue: [[907, 978]], min: [[909, 945]], southhan: [[917, 971]],
    jingnan: [[924, 963]], latershu: [[934, 965]], stang: [[937, 976]], northhan: [[951, 979]], liao: [[916, 1125]], wliao: [[1124, 1218]],
    nsong: [[960, 1127]], ssong: [[1127, 1279]], wxia: [[1038, 1227]], jin: [[1115, 1234]], yuan: [[1271, 1368]], nyuan: [[1368, 1635]],
    ming: [[1368, 1644]], sming: [[1644, 1662]], laterjinM: [[1616, 1636]], qing: [[1636, 1912]],
  };
  const yearsOf = iv => iv.reduce((s, [a, b]) => s + (b - a - (a < 0 && b > 0 ? 1 : 0)), 0);
  const SETS = {
    all: Object.keys(REG),
    unified: ['qin', 'whan', 'xin', 'ehan', 'wjin', 'sui', 'tang', 'nsong', 'yuan', 'ming', 'qing'],
    famous: ['whan', 'ehan', 'tang', 'nsong', 'ming', 'qing'],
  };
  const BANDS = [[0, 50], [50, 150], [150, 300]];
  // Two other reasonable ways to draw the list, quoted in the prose of ch1 (not in the lab).
  // calmer: all regimes except the Sixteen Kingdoms (304-439) and the Five Dynasties and Ten Kingdoms (907-979).
  // joined: the unifiers with Western + Eastern Han as one dynasty and Northern + Southern Song as one.
  const CLUSTERS = ['hanzhao', 'chenghan', 'laterzhao', 'fliang', 'fyan', 'fqin', 'lyan', 'lqin', 'wqin', 'lliang', 'sliang', 'nliang', 'syan', 'wliang', 'huxia', 'nyan',
    'laterliang', 'latertang', 'laterjin', 'laterhan', 'laterzhou', 'fshu', 'yangwu', 'machu', 'wuyue', 'min', 'southhan', 'jingnan', 'latershu', 'stang', 'northhan'];
  const riskIn = (a, lo, hi) => a.filter(x => x > lo && x <= hi).length / a.reduce((s, x) => s + Math.max(0, Math.min(x, hi) - lo), 0);
  function regroup(kind) {
    const y = k => yearsOf(REG[k]);
    const a = kind === 'calmer' ? SETS.all.filter(k => !CLUSTERS.includes(k)).map(y)
      : [...SETS.unified.filter(k => !['whan', 'ehan', 'nsong'].includes(k)).map(y), y('whan') + y('ehan'), y('nsong') + y('ssong')];
    return { a, n: a.length, mean: a.reduce((s, x) => s + x, 0) / a.length, early: riskIn(a, 0, 50), mid: riskIn(a, 50, 150), late: riskIn(a, 150, Infinity) };
  }
  function lives(set) {
    const a = SETS[set || 'all'].map(k => yearsOf(REG[k])).sort((x, y) => x - y), n = a.length;
    const mean = a.reduce((x, y) => x + y, 0) / n;
    const median = n % 2 ? a[(n - 1) / 2] : (a[n / 2 - 1] + a[n / 2]) / 2;
    const cv = Math.sqrt(a.reduce((s, x) => s + (x - mean) * (x - mean), 0) / n) / mean;
    const bands = BANDS.map(([lo, hi]) => {
      let ends = 0, lived = 0;
      for (const x of a) { lived += Math.max(0, Math.min(x, hi) - lo); if (x > lo && x <= hi) ends++; }
      return { lo, hi, ends, lived, risk: lived ? ends / lived : 0 };
    });
    return { a, n, mean, median, cv, bands, over200: a.filter(x => x >= 200).length, surv: t => a.filter(x => x > t).length / n, memo: t => Math.exp(-t / mean) };
  }

  /* ───────── ch2, ch8: demographic-fiscal model ───────── */
  const DF = { r: 0.02, beta: 0.25, rho: 1, c: 3, s0: 10, N0: 0.5, gap: 30, shock: 0, shockT: 160, restart: false, T: 800, dt: 0.1 };
  function fiscal(P) {
    const p = Object.assign({}, DF, P || {});
    const k = S => 1 + p.c * S / (p.s0 + S);
    const f = (N, S) => { const g = 1 - N / k(Math.max(0, S)); return [p.r * N * g, p.rho * N * g - p.beta * N]; };
    const f0 = N => p.r * N * (1 - N);
    let N = p.N0, S = 0, alive = true, born = 0, fellAt = 0, Nfell = 0, shocked = false;
    const pts = [{ t: 0, N, S, alive }], ends = [];
    let peakS = 0, peakST = 0, peakN = 0, peakNT = 0; const steps = Math.round(p.T / p.dt);
    for (let i = 1; i <= steps; i++) {
      const t = i * p.dt, d = p.dt;
      if (alive) {
        const S1 = S;
        const a = f(N, S), b = f(N + d / 2 * a[0], S + d / 2 * a[1]), c = f(N + d / 2 * b[0], S + d / 2 * b[1]), e = f(N + d * c[0], S + d * c[1]);
        N += d / 6 * (a[0] + 2 * b[0] + 2 * c[0] + e[0]); S += d / 6 * (a[1] + 2 * b[1] + 2 * c[1] + e[1]);
        let when = t;
        if (S <= 0) when = t - d + d * S1 / (S1 - S);
        if (p.shock > 0 && !shocked && ends.length === 0 && t >= p.shockT - 1e-9) { S -= p.shock; shocked = true; if (S <= 0) when = t; }
        if (ends.length === 0) { if (S > peakS) { peakS = S; peakST = t; } if (N > peakN) { peakN = N; peakNT = t; } }
        if (S <= 0) { S = 0; alive = false; ends.push({ at: when, life: when - born }); fellAt = t; Nfell = N; }
      } else if (p.restart) {
        const q = (t - fellAt) / p.gap;
        N = Nfell * Math.pow(p.N0 / Nfell, Math.min(1, q));
        if (q >= 1) { N = p.N0; S = 0; alive = true; born = t; }
      } else {
        const a = f0(N), b = f0(N + d / 2 * a), c = f0(N + d / 2 * b), e = f0(N + d * c); N += d / 6 * (a + 2 * b + 2 * c + e);
      }
      pts.push({ t, N, S, alive });
    }
    const life = ends.length ? ends[0].life : Infinity;
    return { p, k, pts, ends, life, peakS, peakST, peakN, peakNT, at: t => pts[clamp(Math.round(t / p.dt), 0, steps)] };
  }

  /* ───────── ch3: the shrinking tax roll ───────── */
  const TB = { g: 0.004, kap: 1, mode: 'quota', survey: 0, T: 300, dt: 0.1, stop: 10 };
  function roll(P) {
    const p = Object.assign({}, TB, P || {});
    const quota = p.mode === 'quota';
    const f = u => -p.g * u * (quota ? Math.pow(1 / u, p.kap) : 1);
    let u = 1, broke = null, dbl = null; const pts = [{ t: 0, u: 1, burden: 1, rev: 1 }];
    const steps = Math.round(p.T / p.dt);
    for (let i = 1; i <= steps; i++) {
      const t = i * p.dt, d = p.dt;
      if (broke == null) {
        const a = f(u), b = f(Math.max(1e-6, u + d / 2 * a)), c = f(Math.max(1e-6, u + d / 2 * b)), e = f(Math.max(1e-6, u + d * c));
        u = Math.max(1e-6, u + d / 6 * (a + 2 * b + 2 * c + e));
        if (p.survey > 0 && Math.abs(t - p.survey) < d / 2) u = 1;
        if (quota && dbl == null && 1 / u >= 2 - 1e-9) dbl = t;
        if (quota && 1 / u >= p.stop - 1e-9) broke = t;
      }
      pts.push({ t, u, burden: quota ? 1 / u : 1, rev: broke != null ? 0 : quota ? 1 : u, broke: broke != null });
    }
    return { p, pts, broke, dbl, at: t => pts[clamp(Math.round(t / p.dt), 0, steps)] };
  }

  /* ───────── ch4: hopefuls and posts ───────── */
  const EL = { E0: 120, P0: 100, L: 20, g: 0.007, gp: 0, T: 150, dt: 0.1 };
  function queue(P) {
    const p = Object.assign({}, EL, P || {});
    const E = t => p.E0 * Math.exp(p.g * t), Q = t => p.P0 * Math.exp(p.gp * t);
    const f = (t, W) => E(t) - Q(t) - W / p.L;
    let W = (p.E0 - p.P0) * p.L; const pts = [{ t: 0, W, E: E(0), P: Q(0) }], steps = Math.round(p.T / p.dt), d = p.dt;
    for (let i = 1; i <= steps; i++) {
      const t0 = (i - 1) * d, a = f(t0, W), b = f(t0 + d / 2, W + d / 2 * a), c = f(t0 + d / 2, W + d / 2 * b), e = f(t0 + d, W + d * c);
      W = Math.max(0, W + d / 6 * (a + 2 * b + 2 * c + e)); pts.push({ t: i * d, W, E: E(i * d), P: Q(i * d) });
    }
    const s = pts[0], z = pts[steps];
    return { p, pts, start: s, end: z, popX: z.E / s.E, waitX: z.W / s.W, odds0: s.P / (s.W + s.E), odds1: z.P / (z.W + z.E) };
  }

  /* ───────── ch5: marginal return on complexity ───────── */
  const CX = { K: 12, budget: 15 };
  function complexity(P) {
    const p = Object.assign({}, CX, P || {});
    const h = 1 / -Math.log(1 - 1 / p.K);
    const total = n => (n >= p.K ? Infinity : -h * Math.log(1 - n / p.K));
    const cost = n => total(n) - total(n - 1);
    let n = 0; while (n + 1 < p.K && total(n + 1) <= p.budget + 1e-9) n++;
    return { p, h, total, cost, solved: n, next: cost(n + 1), used: total(n), solve: C => p.K * (1 - Math.exp(-C / h)) };
  }

  /* ───────── ch7: coincidence ───────── */
  const CO = { eruptions: 156, years: 1915, ends: 68, found: 62, w: 13, trials: 2000, seed: 7 };
  function chance(P) {
    const p = Object.assign({}, CO, P || {});
    const lam = p.eruptions / p.years, hit = 1 - Math.exp(-lam * p.w), exp = p.ends * hit;
    const need = -Math.log(1 - p.found / p.ends) / lam; // window at which chance alone gives the found share
    return { p, lam, perWindow: lam * p.w, hit, exp, need };
  }
  function shuffle(P) {
    const p = Object.assign({}, CO, P || {}), R = rng(p.seed);
    const er = Array.from({ length: p.eruptions }, () => Math.floor(R() * p.years)).sort((a, b) => a - b);
    const back = Math.max(0, p.w - 3); // years before the end; the window also covers the year itself and the 2 years after (as in the paper: 10 before to 2 after = 13)
    const cover = new Uint8Array(p.years);
    for (const y of er) for (let e = y - Math.min(2, p.w - 1 - back); e <= y + back; e++) if (e >= 0 && e < p.years) cover[e] = 1;
    const hist = new Array(p.ends + 1).fill(0); let sum = 0, atLeast = 0;
    for (let i = 0; i < p.trials; i++) { let k = 0; for (let j = 0; j < p.ends; j++) if (cover[Math.floor(R() * p.years)]) k++; hist[k]++; sum += k; if (k >= p.found) atLeast++; }
    return { p, er, hist, mean: sum / p.trials, atLeast, covered: cover.reduce((a, b) => a + b, 0) / p.years };
  }

  const api = { clamp, fmt, rng, REG, SETS, BANDS, yearsOf, lives, CLUSTERS, regroup, DF, fiscal, TB, roll, EL, queue, CX, complexity, CO, chance, shuffle };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.DynastyModels = api;
})(typeof window !== 'undefined' ? window : globalThis);
