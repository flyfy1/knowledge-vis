/* What tests measure: the page's models. Everyone in them is made up; none turns a reader's answers into a score.
   - norm   (ch1, ch5) an invented quiz of 60 questions. Ability t is normal; the chance of a right answer is 1/(1 + e^(ease − 1.3 t)) with a
            sign so that "hard" lowers it. The raw-score distribution is the binomial mixed over t. A standard score is the mid-rank of a raw
            score in the comparison group, sent through the inverse normal curve: 100 + 15 z.
   - band   (ch2) classical test theory: score = true part + error, both normal, reliability r = var(true)/var(score), mean 100, SD 15.
            SEM = 15 √(1 − r). Two sittings correlate r, so a difference has SD 15 √(2(1 − r)).
   - skills (ch4) Thomson's sampling idea: 2,000 independent small skills; each of six tests adds up some of them. Correlation of two tests =
            shared skills / √(n1 n2). one(R): the best single factor for a correlation table (least squares off the diagonal).
   - pred   (ch7) bivariate normal with correlation r.
   - types  (ch9) four scales, each cut at the middle; same side twice for a normal scale = 1/2 + asin(r)/π.
   PUB holds published figures; sources in BRIEF.md. UMD: window.TestModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.TestModels = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  function fmt(x, d) {
    if (!isFinite(x)) return '—';
    d = d == null ? 0 : d;
    let s = Math.abs(x).toFixed(d);
    if (Number(s) === 0) s = (0).toFixed(d);
    const [i, f] = s.split('.');
    return (x < 0 && Number(s) !== 0 ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : '');
  }
  function rng(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const pdf = z => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI);
  // normal distribution function: series near 0, continued fraction in the tails
  function Phi(z) {
    const a = Math.abs(z); if (a > 9) return z > 0 ? 1 : 0;
    let p;
    if (a < 3) { let s = a, t = a; for (let k = 1; k < 90; k++) { t *= a * a / (2 * k + 1); s += t; } p = 0.5 + pdf(a) * s; }
    else { let f = 0; for (let k = 80; k > 0; k--) f = k / (a + f); p = 1 - pdf(a) / (a + f); }
    return z > 0 ? p : 1 - p;
  }
  function inv(p) { let a = -8, b = 8; for (let i = 0; i < 70; i++) { const m = (a + b) / 2; if (Phi(m) < p) a = m; else b = m; } return (a + b) / 2; }

  /* ───────── ch1: raw score, rank, standard score ───────── */
  const NORM = { items: 60, slope: 1.3, hard: 0, group: 0 };
  function rawDist(hard, mean) {
    const n = NORM.items, out = new Array(n + 1).fill(0), L = [0]; for (let k = 1; k <= n; k++) L[k] = L[k - 1] + Math.log(k);
    const S = 240; let W = 0;
    for (let i = 0; i <= S; i++) { const z = -5 + 10 * i / S, w = pdf(z), t = z + mean, x = NORM.slope * t - hard, lp = -Math.log1p(Math.exp(-x)), lq = -Math.log1p(Math.exp(x)); W += w;
      for (let k = 0; k <= n; k++) out[k] += w * Math.exp(L[n] - L[k] - L[n - k] + k * lp + (n - k) * lq); }
    return out.map(v => v / W);
  }
  const midrank = (d, k) => { let c = 0; for (let i = 0; i < k; i++) c += d[i]; return c + d[k] / 2; };
  // P: hard (logits), group = mean ability of the comparison group in SD units (0 = the same as today's people)
  function norm(P) {
    const p = Object.assign({}, NORM, P || {}), d = rawDist(p.hard, p.group);
    const rank = d.map((_, k) => midrank(d, k)), scale = rank.map(q => 100 + 15 * inv(clamp(q, 1e-7, 1 - 1e-7)));
    const mean = d.reduce((s, v, k) => s + v * k, 0), sd = Math.sqrt(d.reduce((s, v, k) => s + v * (k - mean) ** 2, 0));
    const skew = d.reduce((s, v, k) => s + v * ((k - mean) / sd) ** 3, 0);
    return { d, rank, scale, mean, sd, skew, top: d[p.items] };
  }
  // the same people on the converted scale: each raw score fills its own slice of ranks, from edge to edge (outer edges cut at 45 and 155)
  function steps(d) { let c = 0; const at = q => clamp(100 + 15 * inv(clamp(q, 1e-9, 1 - 1e-9)), 45, 155); return d.map(v => { const a = at(c), b = at(c + v); c += v; return { a, b, h: b - a > 1e-6 ? v / (b - a) : 0 }; }); }
  const oldGroup = years => -PUB.flynn.full * years / 15;                         // a group tested that many years ago, 0.28 points weaker per year

  /* ───────── ch2: reliability and the band ───────── */
  function band(P) {
    const p = Object.assign({ x: 112, r: 0.82, cut: 115 }, P || {}), sem = 15 * Math.sqrt(1 - p.r), best = 100 + p.r * (p.x - 100), ts = 15 * Math.sqrt(p.r * (1 - p.r)), rs = 15 * Math.sqrt(1 - p.r * p.r), ds = 15 * Math.sqrt(2 * (1 - p.r));
    return { sem, lo: p.x - 1.96 * sem, hi: p.x + 1.96 * sem, best, ts, rs, ds,
      over: ts > 0 ? 1 - Phi((p.cut - best) / ts) : p.x >= p.cut ? 1 : 0,
      ten: ds > 0 ? 2 * (1 - Phi(10 / ds)) : 0 };
  }
  // several tests of one person: each score's 95% range, and the average's if the errors are unrelated
  function several(E) { const s = 1.96 * 15 * Math.sqrt(1 - E.r), m = E.x.reduce((a, b) => a + b, 0) / E.x.length, w = s / Math.sqrt(E.x.length); return { rows: E.x.map(x => [x, x - s, x + s]), avg: [m, m - w, m + w] }; }
  const FIVE = { r: 0.96, x: [107, 112, 110, 117, 114] };                          // invented (figure 2)
  const relFromSem = s => 1 - (s / 15) ** 2;

  /* ───────── ch4: one factor, or many small skills ───────── */
  function eigTop(A) { const n = A.length; let v = new Array(n).fill(1), l = 0; for (let it = 0; it < 400; it++) { const w = A.map(r => r.reduce((s, x, j) => s + x * v[j], 0)); l = Math.sqrt(w.reduce((s, x) => s + x * x, 0)); if (!l) return { l: 0, v }; v = w.map(x => x / l); } return { l, v }; }
  // best single factor: communalities on the diagonal, repeated until they settle (principal axis = least squares off the diagonal)
  function one(R) {
    const n = R.length; let h = R.map((r, i) => Math.max(...r.filter((_, j) => j !== i).map(Math.abs))), a = [];
    for (let it = 0; it < 600; it++) { const { l, v } = eigTop(R.map((r, i) => r.map((x, j) => (i === j ? h[i] : x)))); a = v.map(x => x * Math.sqrt(l)); const nh = a.map(x => Math.min(1, x * x)), d = Math.max(...nh.map((x, i) => Math.abs(x - h[i]))); h = nh; if (d < 1e-10) break; }
    if (a.reduce((s, x) => s + x, 0) < 0) a = a.map(x => -x);
    let miss = 0; for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) miss = Math.max(miss, Math.abs(R[i][j] - a[i] * a[j]));
    return { a, share: a.reduce((s, x) => s + x * x, 0) / n, miss };
  }
  // how the pool size matters: worst cell over 20 deals (used in lab 3's note)
  function poolWorst(all) { const keep = SK.all; SK.all = all; let w = 0; for (let s = 1; s <= 20; s++) w = Math.max(w, one(skills({ seed: s }).R).miss); SK.all = keep; return w; }
  const SK = { all: 2000, reach: [1.25, 1.1, 0.85, 1.2, 1.0, 0.75] };
  // reach: average share of a pool that a test uses; mix: share of its skills taken from the pool open to every test (rest: its own family's pool)
  function skills(P) {
    const p = Object.assign({ reach: 0.5, mix: 1, seed: 7 }, P || {}), R0 = rng(p.seed), N = SK.all;
    const sets = SK.reach.map((m, i) => { const q = clamp(p.reach * m, 0, 1), fam = i < 3 ? 1 : 2, s = new Uint8Array(3 * N); let n = 0;
      for (let k = 0; k < N; k++) { if (R0() < q * p.mix) { s[k] = 1; n++; } if (R0() < q * (1 - p.mix)) { s[fam * N + k] = 1; n++; } } return { s, n, q }; });
    const T = sets.map((a, i) => sets.map((b, j) => { if (i === j) return 1; let c = 0; for (let k = 0; k < a.s.length; k++) c += a.s[k] & b.s[k]; return a.n && b.n ? c / Math.sqrt(a.n * b.n) : 0; }));
    let lo = 1, hi = 0; T.forEach((r, i) => r.forEach((x, j) => { if (i !== j) { lo = Math.min(lo, x); hi = Math.max(hi, x); } }));
    return { R: T, q: sets.map(s => s.q), used: sets.map(s => s.n), lo, hi };
  }

  /* ───────── ch7: one score, one outcome ───────── */
  const same = r => 0.5 + Math.asin(r) / Math.PI;                                  // two people: the higher scorer also does better; also two sittings on one side of the middle
  function pred(P) {
    const p = Object.assign({ r: 0.54, q: 0.84 }, P || {}), z = inv(p.q), m = p.r * z, s = Math.sqrt(1 - p.r * p.r);
    let both = 0; const c = inv(0.9), N = 1200; for (let i = 0; i < N; i++) { const x = c + (8 - c) * (i + 0.5) / N; both += pdf(x) * (8 - c) / N * (s > 1e-9 ? 1 - Phi((c - p.r * x) / s) : 1); }
    return { z, m, s, mid: Phi(m), lo: Phi(m - 1.2815516 * s), hi: Phi(m + 1.2815516 * s), above: s > 1e-9 ? Phi(m / s) : 1, pair: same(p.r), var: p.r * p.r, top: both / 0.1 };
  }
  function crowd(n, seed) { const R = rng(seed), g = () => Math.sqrt(-2 * Math.log(1 - R())) * Math.cos(2 * Math.PI * R()); return Array.from({ length: n }, () => ({ a: g(), b: g() })); }

  /* ───────── ch9: cutting a scale into two letters ───────── */
  const HUMP = 0.95, BLUR = 0.7;                                                   // two-hump worlds (my settings): which hump you are in carries HUMP² of the true variance, or BLUR² when they overlap
  function types(P) {
    const p = Object.assign({ r: 0.84, two: false, near: 0.5 }, P || {}), e = Math.sqrt(1 - p.r), t = Math.sqrt(p.r), H = p.blur ? BLUR : HUMP;
    const parts = p.two || p.blur ? [[-H * t, t * Math.sqrt(1 - H * H), 0.5], [H * t, t * Math.sqrt(1 - H * H), 0.5]] : [[0, t, 1]];
    // first sitting x: mixture of normals; given x and the hump, the true part is normal, so the second sitting is too
    const comp = parts.map(([m, s, w]) => { const v = s * s + e * e, b = v > 0 ? s * s / v : 1; return { m, w, sd: Math.sqrt(v), b, s2: Math.sqrt(Math.max(1e-12, s * s * (1 - b) + e * e)) }; });
    const dens = x => comp.reduce((k, c) => k + c.w * pdf((x - c.m) / c.sd) / c.sd, 0);
    const flipAt = x => { let n = 0, d = 0; for (const c of comp) { const f = c.w * pdf((x - c.m) / c.sd) / c.sd, mu = c.m + c.b * (x - c.m); d += f; n += f * Phi((x > 0 ? -mu : mu) / c.s2); } return d > 0 ? n / d : 0; };
    let flip = 0, nearShare = 0, nearFlip = 0; const N = 2400, h = 12 / N;
    for (let i = 0; i < N; i++) { const x = -6 + (i + 0.5) * h, f = dens(x) * h, q = f * flipAt(x); flip += q; if (Math.abs(x) < p.near) { nearShare += f; nearFlip += q; } }
    const one_ = 1 - flip; return { same: one_, four: one_ ** 4, near: nearShare, nearFlip: nearFlip / nearShare, dens, flipAt };
  }

  const PUB = {
    spearman: { names: ['classics', 'french', 'english', 'maths', 'pitch', 'music'], R: [[1, .83, .78, .70, .66, .63], [.83, 1, .67, .67, .65, .57], [.78, .67, 1, .64, .54, .51], [.70, .67, .64, 1, .45, .51], [.66, .65, .54, .45, 1, .40], [.63, .57, .51, .51, .40, 1]] },
    flynn: { fluid: 0.41, spatial: 0.30, full: 0.28, crystal: 0.21 },
    norway: [[1962, 99.5], [1975, 102.3], [1989, 99.4], [1991, 99.7]],
    wisc: { r: 0.82, ten: 0.25 }, sem4: 2.16,
    school: [1.197, 2.056, 5.229], retest: 0.26, adopt: 4.41,
    corr: [['edu', .56, .48], ['grade', .54, .44], ['occ', .43, .36], ['job20', .31, null], ['job21', .22, .16], ['inc', .20, .16]],
    mbti: [0.81, 0.86],
  };
  return { clamp, fmt, rng, pdf, Phi, inv, NORM, rawDist, norm, steps, oldGroup, band, several, FIVE, relFromSem, poolWorst, eigTop, one, SK, skills, same, pred, crowd, HUMP, BLUR, types, PUB };
});
