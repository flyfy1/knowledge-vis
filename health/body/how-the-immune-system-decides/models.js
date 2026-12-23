/* How the immune system works: the page's models. Every run is deterministic (closed form, fixed-step integration or a
   seeded generator), so the prose numbers can be bound at build time.
   - ch2  coverage of a random repertoire: N different receptors, each fits a random target with probability p.
          Expected fits N·p, chance that nothing fits e^(−N·p) (after Perelson and Oster 1979).
   - ch3  counting receptors built from gene pieces: heavy V·D·J times light (κV·κJ + λV·λJ), times 4^n for n random
          letters added at the heavy-chain joints (an upper bound). A join keeps the reading frame 1 time in 3.
   - ch4  deletion in the thymus: S self targets, a share f of them shown, each cell binds a target with probability p.
          Survival e^(−p·f·S); survivors that still bind an unshown self target 1 − e^(−p·(1−f)·S); a foreign target is
          covered with probability 1 − e^(−N·p·survival). N·p·e^(−p·f·S) peaks at p = 1/(f·S).
   - ch5  clonal selection in a two-dimensional "shape space": receptors are random points, affinity e^(−d²/2σ²) to the
          pathogen's point. dBi/dt = ρ·si·Bi − μ·(Bi − 1), si = ai·A/(K + ai·A); dA/dt = g·A·(1 − A/Amax) − k·A·Σ ai·Bi.
   - ch6  affinity maturation: 200 cells, three divisions a round, random mutations (mostly silent, harmful or fatal),
          then the best binders are kept and refill the 200 places.
   - ch7  target-cell-limited virus dynamics: dT = −βTV, dI = βTV − δI, dV = p(1−ε)I − cV, with ε switched on at day ti.
          Influenza parameters recalled from Baccam et al. 2006, not checked against its table (BRIEF.md).
   - ch11 arithmetic on shares and counts.
   Parameters are chosen for illustration unless a comment names a source.
   UMD: window.ImmuneModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.ImmuneModels = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* ───────── helpers ───────── */
  function fmt(x, d) {
    if (!isFinite(x)) return '—';
    d = d == null ? 0 : d;
    let s = Math.abs(x).toFixed(d);
    if (Number(s) === 0) s = (0).toFixed(d);
    const [i, f] = s.split('.');
    const ii = i.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (x < 0 && Number(s) !== 0 ? '−' : '') + ii + (f ? '.' + f : '');
  }
  const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  const sup = n => String(n).split('').map(c => SUP[c]).join('');
  // 1.8 × 10⁶ ; plain digits below 100,000
  function sci(x, d) {
    if (!(x > 0)) return '0';
    if (x < 1e5 && x >= 0.01) return fmt(x, x < 10 ? 1 : 0);
    let e = Math.floor(Math.log10(x)), m = x / Math.pow(10, e);
    const k = d == null ? 1 : d;
    if (Number(m.toFixed(k)) >= 10) { m /= 10; e++; }
    return m.toFixed(k) + ' × 10' + sup(e);
  }
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  // mulberry32
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const gauss = r => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());

  /* ───────── ch2: coverage ───────── */
  const COV = { N: 1e6, p: 1e-5 };
  function cov(P) { const q = Object.assign({}, COV, P || {}); const m = q.N * q.p; return { q, fits: m, miss: Math.exp(-m), hit: 1 - Math.exp(-m) }; }

  /* ───────── ch3: V(D)J ───────── */
  // functional human gene pieces, round figures inside the IMGT ranges (heavy V 38-46, D 23, J 6; kappa V 34-38, J 5; lambda V 29-33, J 4-5);
  // cells: B cells in one adult, 3e11 (2-4e11), Sender et al. 2023, PNAS, table 1
  const VDJ = { V: 40, D: 23, J: 6, kV: 36, kJ: 5, lV: 30, lJ: 4, n: 6, cells: 3e11 };
  function vdj(P) {
    const q = Object.assign({}, VDJ, P || {});
    const heavy = q.V * q.D * q.J, light = q.kV * q.kJ + q.lV * q.lJ, pairs = heavy * light, at = n => pairs * Math.pow(4, n);
    return { q, pieces: q.V + q.D + q.J + q.kV + q.kJ + q.lV + q.lJ, heavy, light, pairs, at, total: at(q.n),
      cross: Math.log(q.cells / pairs) / Math.log(4), frame: 1 / 3, twoTries: 1 - (2 / 3) * (2 / 3) };
  }

  /* ───────── ch4: thymus ───────── */
  const THY = { N: 1e6, S: 1e5, f: 0.9, p: 1e-5 };
  function thy(P) {
    const q = Object.assign({}, THY, P || {});
    const pass = Math.exp(-q.p * q.f * q.S), escape = 1 - Math.exp(-q.p * (1 - q.f) * q.S), left = q.N * pass, fits = left * q.p;
    return { q, pass, escape, left, fits, cover: 1 - Math.exp(-fits), best: 1 / (q.f * q.S) };
  }

  /* ───────── ch5: clonal selection ───────── */
  const CLO = { N: 400, ant: 0, sigma: 0.05, rho: 2.1, mu: 0.15, K: 100, g: 1.6, Amax: 1e8, k: 3e-4, days: 28, dt: 0.02, seed: 7 };
  const ANTS = [[0.36, 0.62], [0.71, 0.33], [0.22, 0.24], [0.8, 0.78]];
  function clo(P) {
    const q = Object.assign({}, CLO, P || {}), r = rng(q.seed), [ax, ay] = ANTS[q.ant % ANTS.length];
    const pts = []; for (let i = 0; i < q.N; i++) { const x = r(), y = r(); const d2 = (x - ax) ** 2 + (y - ay) ** 2; pts.push({ x, y, a: Math.exp(-d2 / (2 * q.sigma * q.sigma)) }); }
    const B = new Float64Array(q.N).fill(1); let A = 10, cleared = null, peakA = A, tPeak = 0;
    const steps = Math.round(q.days / q.dt), per = Math.round(0.5 / q.dt), frames = [];
    for (let s = 0; s <= steps; s++) {
      if (s % per === 0) { let tot = 0; for (const b of B) tot += b; frames.push({ t: s * q.dt, A, B: Array.from(B), tot }); }
      let kill = 0; for (let i = 0; i < q.N; i++) kill += pts[i].a * B[i];
      for (let i = 0; i < q.N; i++) { const z = pts[i].a * A, si = z / (q.K + z); B[i] += q.dt * (q.rho * si * B[i] - q.mu * (B[i] - 1)); }
      if (cleared == null) {
        A += q.dt * (q.g * A * (1 - A / q.Amax) - Math.min(q.k * kill, 30) * A);
        if (A > peakA) { peakA = A; tPeak = (s + 1) * q.dt; }
        if (A < 1) { A = 0; cleared = (s + 1) * q.dt; }
      }
    }
    const max = pts.map((_, i) => Math.max(...frames.map(f => f.B[i])));
    const order = pts.map((_, i) => i).sort((i, j) => pts[j].a - pts[i].a);
    const at = t => { const f = frames[clamp(Math.round(t / 0.5), 0, frames.length - 1)]; const top = Math.max(...f.B); return { ...f, grown: f.B.filter(b => b >= 10).length, top, topShare: top / f.tot }; };
    const pk = frames.reduce((a, f) => (f.tot > a.tot ? f : a));
    return { q, ant: [ax, ay], pts, frames, max, order, at, cleared, peakA, tPeak, grown: max.filter(m => m >= 10).length, topMax: Math.max(...max), pk };
  }

  /* ───────── ch6: affinity maturation ───────── */
  const MAT = { m: 0.3, keep: 0.2, rounds: 12, cells: 200, noise: 0.3, top: 3, seed: 11 };
  function mat(P) {
    const q = Object.assign({}, MAT, P || {}), r = rng(q.seed);
    let pop = Array.from({ length: q.cells }, () => gauss(r) * 0.25);
    const mean = a => a.reduce((s, x) => s + x, 0) / a.length;
    const rounds = [{ xs: pop.slice(), mean: mean(pop), best: Math.max(...pop) }]; let born = 0, fatal = 0;
    for (let k = 0; k < q.rounds; k++) {
      let cur = pop;
      for (let d = 0; d < 3; d++) {
        const next = [];
        for (const x of cur) for (let j = 0; j < 2; j++) {
          born++; let y = x;
          if (r() < q.m) { const u = r(), h = -Math.log(1 - r());
            if (u < 0.3) { fatal++; continue; }          // fatal: the receptor no longer folds
            else if (u < 0.65) y -= 0.5 * h;             // harmful
            else if (u < 0.69) y += 0.25 * h * (1 - y / q.top); } // helpful, less so near the ceiling; the other 31% change nothing
          next.push(y);
        }
        cur = next;
      }
      const scored = cur.map(x => [x + q.noise * gauss(r), x]).sort((a, b) => b[0] - a[0]);
      const kept = scored.slice(0, Math.max(10, Math.round(q.keep * scored.length))).map(z => z[1]);
      pop = Array.from({ length: q.cells }, () => kept[Math.floor(r() * kept.length)]);
      rounds.push({ xs: pop.slice(), mean: mean(pop), best: Math.max(...pop) });
    }
    const last = rounds[rounds.length - 1];
    return { q, rounds, fold: Math.pow(10, last.mean - rounds[0].mean), bestFold: Math.pow(10, last.best - rounds[0].mean), fatalShare: born ? fatal / born : 0 };
  }

  /* ───────── ch7: target-cell-limited virus dynamics ───────── */
  const VIR = { T0: 4e8, V0: 0.093, beta: 2.7e-5, delta: 4, p: 0.012, c: 3, eps: 0.5, ti: 1, days: 10, dt: 0.002, det: 1 };
  function vir(P) {
    const q = Object.assign({}, VIR, P || {});
    let y = [q.T0, 0, q.V0]; const out = [[0, 1, q.V0]]; let pk = q.V0, tpk = 0, low = null;
    const f = (y, e) => { const inf = q.beta * y[0] * y[2]; return [-inf, inf - q.delta * y[1], q.p * (1 - e) * y[1] - q.c * y[2]]; };
    const ad = (y, k, h) => y.map((v, i) => v + h * k[i]);
    const n = Math.round(q.days / q.dt), h = q.dt;
    for (let s = 0; s < n; s++) {
      const e = s * h >= q.ti - 1e-9 ? q.eps : 0;
      const a = f(y, e), b = f(ad(y, a, h / 2), e), c = f(ad(y, b, h / 2), e), d = f(ad(y, c, h), e);
      y = y.map((v, i) => Math.max(0, v + h * (a[i] + 2 * b[i] + 2 * c[i] + d[i]) / 6));
      const t = (s + 1) * h;
      if (y[2] > pk) { pk = y[2]; tpk = t; low = null; }
      if (low == null && t > tpk + 0.2 && y[2] < q.det) low = t;
      if ((s + 1) % 25 === 0) out.push([t, y[0] / q.T0, y[2]]);
    }
    return { q, out, R0: q.beta * q.p * q.T0 / (q.c * q.delta), Re: q.beta * q.p * (1 - q.eps) * q.T0 / (q.c * q.delta), peak: pk, tpk, low, saved: y[0] / q.T0 };
  }

  /* ───────── ch11: shares and counts ───────── */
  // an invented sample: counts in 10⁹ per litre
  const CBC = { a: { neu: 3.6, lym: 1.8, oth: 0.6 }, b: { neu: 7.2, lym: 1.8, oth: 0.6 } };
  const cbc = s => { const tot = s.neu + s.lym + s.oth; return { tot, neu: s.neu / tot, lym: s.lym / tot }; };
  const outOf = (k, share) => 1 - Math.pow(share == null ? 0.95 : share, k); // at least one of k independent results outside a 95% range

  return { fmt, sci, sup, clamp, rng, COV, cov, VDJ, vdj, THY, thy, CLO, ANTS, clo, MAT, mat, VIR, vir, CBC, cbc, outOf };
});
