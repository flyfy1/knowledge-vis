/* Why performance reviews go wrong: the page's models. Every setting marked OURS is this page's own illustration, not a measurement.
   - ch1  leniency. Person i in team j: true = a_j + u_ij, var(u) = 1, sd(a) = tau. Score = true + b_j + e, sd(b) = lambda, var(e) = 0.5 (OURS).
          Raw scores against scores with the team mean taken out; both correlations with "true" are closed forms.
   - ch3  shares. One rating = what raters share (P) + the rater's level (L) + the rater's own view and passing noise (1 - P - L).
          Two raters of the same person correlate at P. k raters: P / (P + rest / k) (Spearman-Brown).
   - ch4  two years, correlation rho, both normal: who stays in the top tenth, and the average drop.
          rho one year apart from the regression in Sturman et al. 2005, Table 2 (complexity at its mean).
   - ch5  everyone is equally good. A year is k independent results; each result is steady, a rare win or a jackpot. Sum by convolution.
   - ch6  forced bottom group: k lowest of n in each team by rating. true = sqrt(tau) T + sqrt(1 - tau) u; rating noise from reliability r.
   - ch7  rank and yank: talent density on a grid, one step a year (large-company limit). Ratings with reliability r, bottom f leaves,
          share v leaves at random, newcomers N(h, 1). Each newcomer who fills a fired person's place costs c in the
          first year; m is what the system does to everyone's work every year. c and m are OURS and only shift the result.
   - ch9  the pyramid of Pluchino, Rapisarda & Garofalo (2010): 160 posts on six levels, their ages, pay-off weights and thresholds.
          carry = correlation of skill between one level and the next (0 = their "Peter hypothesis"); 'cs' = their +/-1 rule.
          The rule "judged for the next job" (a hint that correlates 0.5 with skill there) is OURS.
   DATA: figures copied from the papers named in BRIEF.md. */
(function (root) {
  'use strict';
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  function fmt(x, d) {
    let s = Number(x).toFixed(d || 0); if (Number(s) === 0) s = s.replace('-', '');
    const p = s.split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ','); return p.join('.');
  }
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const gauss = R => () => Math.sqrt(-2 * Math.log(1 - R())) * Math.cos(2 * Math.PI * R());

  /* special functions */
  function lgam(z) { const g = [676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7]; if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - lgam(1 - z); z -= 1; let x = 0.99999999999980993; for (let i = 0; i < 8; i++) x += g[i] / (z + i + 1); const t = z + 7.5; return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x); }
  function gammaP(a, x) {
    if (x <= 0) return 0;
    if (x < a + 1) { let s = 1 / a, d = s; for (let n = 1; n < 2000; n++) { d *= x / (a + n); s += d; if (d < s * 1e-15) break; } return s * Math.exp(-x + a * Math.log(x) - lgam(a)); }
    let b = x + 1 - a, c = 1e300, d = 1 / b, h = d; for (let i = 1; i < 2000; i++) { const an = -i * (i - a); b += 2; d = an * d + b; if (Math.abs(d) < 1e-300) d = 1e-300; c = b + an / c; if (Math.abs(c) < 1e-300) c = 1e-300; d = 1 / d; const e = d * c; h *= e; if (Math.abs(e - 1) < 1e-15) break; }
    return 1 - Math.exp(-x + a * Math.log(x) - lgam(a)) * h;
  }
  const Phi = z => (z >= 0 ? 0.5 + 0.5 * gammaP(0.5, z * z / 2) : 0.5 - 0.5 * gammaP(0.5, z * z / 2));
  const phi = z => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI);
  function solve(F, p, lo, hi) { for (let i = 0; i < 70; i++) { const m = (lo + hi) / 2; F(m) < p ? lo = m : hi = m; } return (lo + hi) / 2; }
  const ppf = p => (p <= 0 ? -9 : p >= 1 ? 9 : solve(Phi, p, -9, 9));
  // Simpson's rule
  function quad(f, a, b, n) { const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; }
  // chance that the better of two people (drawn from different teams) also has the higher score, when score and truth correlate at c
  const right = c => 0.5 + Math.asin(clamp(c, -1, 1)) / Math.PI;

  /* ch1 */
  const LEN = { lam: 0.8, tau: 0.3, n: 8, noise: 0.5, teams: 8 };
  function lenient(o) {
    const P = Object.assign({}, LEN, o), vt = P.tau * P.tau + 1, raw = Math.sqrt(vt / (vt + P.lam * P.lam + P.noise)), cen = Math.sqrt((1 - 1 / P.n) / (vt * (1 + P.noise)));
    return { P, raw, cen, rawRight: right(raw), cenRight: right(cen), gap: 2 * P.lam / Math.sqrt(Math.PI), better: cen > raw };
  }
  function lenientDraw(o, seed) {
    const P = Object.assign({}, LEN, o), g = gauss(rng(seed)), out = [];
    for (let j = 0; j < P.teams; j++) { const a = P.tau * g(), b = P.lam * g(), t = []; for (let i = 0; i < P.n; i++) { const th = a + g(); t.push({ th, s: th + b + Math.sqrt(P.noise) * g() }); } const m = t.reduce((q, r) => q + r.s, 0) / P.n; t.forEach(r => { r.c = r.s - m; }); out.push({ a, b, m, t }); }
    return out;
  }

  /* ch3 */
  const SHARE = { p: 0.52, k: 1, l: 0.2, cal: false };
  const panel = (p, k) => p / (p + (1 - p) / k);
  function shares(o) {
    const P = Object.assign({}, SHARE, o), l = Math.min(P.l, 1 - P.p), rest = 1 - P.p - l, err = (rest + (P.cal ? 0 : l)) / P.k, rel = P.p / (P.p + err), c = Math.sqrt(rel);
    return { P, l, rest, agree: P.p / (P.p + rest + (P.cal ? 0 : l)), rel, corr: c, right: right(c) };
  }
  // n people: place by what raters share, and place by the average of k ratings, each from a different rater
  function shareDraw(o, n, seed) {
    const S = shares(o), g = gauss(rng(seed)), a = [];
    for (let i = 0; i < n; i++) { const t = Math.sqrt(S.P.p) * g(); let e = 0; for (let j = 0; j < 12; j++) { const L = Math.sqrt(S.l) * g(), V = Math.sqrt(S.rest) * g(); if (j < S.P.k) e += (S.P.cal ? 0 : L) + V; } a.push({ t, s: t + e / S.P.k }); }
    const by = f => a.map((q, i) => i).sort((x, y) => a[y][f] - a[x][f]); by('t').forEach((i, r) => { a[i].rt = r; }); by('s').forEach((i, r) => { a[i].rs = r; });
    return a;
  }

  /* ch4 */
  function twoYears(rho, top) { const z = ppf(1 - top), s = Math.sqrt(1 - rho * rho), mean = phi(z) / top; return { z, mean, next: rho * mean, stay: quad(x => phi(x) * Phi((rho * x - z) / s), z, 9, 400) / top }; }

  // Sturman et al. 2005, Table 2: correlation = b0 + b1 t + b2 t^2 (+ b3 for objective measures), t in years
  const lagged = (b, t, objective) => b[0] + b[1] * t + b[2] * t * t + (objective ? b[3] : 0);
  // one Pareto result a year with tail exponent a: share of the top fraction q
  const paretoTop = (a, q) => Math.pow(q, (a - 1) / a);

  /* ch5: grid distributions; the last cell holds everything beyond the grid */
  const PA = 1.8; // tail exponent of the jackpots, OURS
  const KIND = {
    steady: { F: x => gammaP(25, 25 * x), top: 3 },
    wins: { F: x => (x <= 0 ? 0 : 1 - Math.exp(-x)), top: 12 },
    jackpot: { F: x => { const m = (PA - 1) / PA; return x <= m ? 0 : 1 - Math.pow(x / m, -PA); }, top: 40 }
  };
  function toPmf(F, h, N) { const p = new Float64Array(N); let a = 0; for (let i = 0; i < N - 1; i++) { const b = F((i + 1) * h); p[i] = b - a; a = b; } p[N - 1] = 1 - a; return p; } // cell i covers [ih, (i+1)h]
  function conv(a, b) {
    const N = a.length, o = new Float64Array(N); let na = N - 1, nb = N - 1; while (na > 1 && a[na - 1] < 1e-14) na--; while (nb > 1 && b[nb - 1] < 1e-14) nb--;
    for (let i = 0; i < na; i++) { const x = a[i]; if (x < 1e-15) continue; const top = Math.min(nb, N - 1 - i); for (let j = 0; j < top; j++) o[i + j] += x * b[j]; }
    let s = 0; for (let i = 0; i < N - 1; i++) s += o[i]; o[N - 1] = Math.max(0, 1 - s); return o;
  }
  const memo = {};
  function year(o) {
    const P = Object.assign({ kind: 'wins', k: 1 }, o), id = P.kind + P.k; if (memo[id]) return memo[id];
    const S = KIND[P.kind], N = 1500, tail = P.kind === 'jackpot' ? P.k * 1 + 14 * Math.pow(P.k, 1 / PA) : P.k + (S.top - 1) * Math.sqrt(P.k), h = tail / (N - 1);
    // cell i of a sum of k starts at i*h; its middle is (i + k/2)*h
    let r = null, b = toPmf(S.F, h, N), n = P.k; while (n) { if (n & 1) r = r ? conv(r, b) : b; n >>= 1; if (n) b = conv(b, b); }
    const mid = i => (i + P.k / 2) * h, cut = q => { let s = 0; for (let i = 0; i < N - 1; i++) { if (s + r[i] >= q) return { i, part: (q - s) / r[i] }; s += r[i]; } return { i: N - 2, part: 1 }; };
    // everything below the cut is on the grid, and the mean of a year is k exactly
    const share = top => { const c = cut(1 - top); let m = 0; for (let i = 0; i < c.i; i++) m += r[i] * mid(i); m += r[c.i] * c.part * mid(c.i); return 1 - m / P.k; };
    const quant = q => { const c = cut(q); return (c.i + c.part + (P.k - 1) / 2) * h; };
    return (memo[id] = { P, h, pmf: r, mid, top5: share(0.05), top1: share(0.01), med: quant(0.5) / P.k, p95: quant(0.95) / P.k, quant });
  }

  /* ch6 */
  const QUOTA = { n: 10, k: 1, r: 0.65, tau: 0 };
  function quota(o) {
    const P = Object.assign({}, QUOTA, o), q = P.k / P.n, z = ppf(q), w = 1 - P.tau, s2 = (1 - P.r) / P.r, sd = Math.sqrt(w + s2), beta = w / (w + s2), rs = Math.sqrt(P.tau + w * (1 - beta));
    const C = []; for (let j = 0; j < P.k; j++) C.push(Math.exp(lgam(P.n) - lgam(j + 1) - lgam(P.n - j)));
    const low = F => { let s = 0; for (let j = 0; j < P.k; j++) s += C[j] * Math.pow(F, j) * Math.pow(1 - F, P.n - 1 - j); return s; };
    const under = c => quad(x => phi(x) * low(Phi(x)) * (rs < 1e-9 ? (beta * sd * x < c ? 1 : 0) : Phi((c - beta * sd * x) / rs)), -8, 8, 640) / q;
    const none = P.tau < 1e-9 ? Math.pow(1 - q, P.n) : quad(T => phi(T) * Math.pow(1 - Phi((z - Math.sqrt(P.tau) * T) / Math.sqrt(w)), P.n), -8, 8, 640);
    const hit = under(z); return { P, q, z, hit, above: 1 - under(0), none };
  }
  function quotaDraw(o, seed) {
    const P = Object.assign({}, QUOTA, o), g = gauss(rng(seed)), s2 = (1 - P.r) / P.r, all = [];
    for (let j = 0; j < 10; j++) { const T = Math.sqrt(P.tau) * g(), t = []; for (let i = 0; i < P.n; i++) { const th = T + Math.sqrt(1 - P.tau) * g(); t.push({ j, i, th, s: th + Math.sqrt(s2) * g() }); } t.slice().sort((a, b) => a.s - b.s).slice(0, P.k).forEach(p => { p.lab = true; }); all.push(...t); }
    all.slice().sort((a, b) => a.th - b.th).slice(0, 10 * P.k).forEach(p => { p.low = true; });
    return { all, hit: all.filter(p => p.lab && p.low).length, quota: 10 * P.k, empty: [...Array(10)].filter((_, j) => !all.some(p => p.j === j && p.low)).length };
  }

  /* ch7 */
  const YANK = { f: 0.1, r: 0.65, v: 0.1, h: 0, c: 0.5, m: 0, years: 20 };
  const GN = 401, GA = -6, GH = 0.03, X = Array.from({ length: GN }, (_, i) => GA + i * GH);
  const memoY = {};
  function yank(o) {
    const P = Object.assign({}, YANK, o), id = JSON.stringify(P); if (memoY[id]) return memoY[id];
    const s = Math.max(1e-6, Math.sqrt((1 - P.r) / P.r)), zf = P.f > 0 ? ppf(P.f) : -9, hire = X.map(x => phi(x - P.h) * GH);
    // chance of a rating below the cut, on a fine table, because it is asked for thousands of times
    let d = X.map(x => phi(x) * GH), e = d.slice(); const gain = [0], path = [0], fired = []; let wrong = 0; const mean = a => a.reduce((q, y, i) => q + y * X[i], 0);
    for (let t = 0; t < P.years; t++) {
      if (P.f > 0) {
        const below = c => { let q = 0; for (let i = 0; i < GN; i++) q += d[i] * tab((c - X[i]) / s); return q; }; let lo = -12, hi = 12; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; below(m) < P.f ? lo = m : hi = m; } const c = (lo + hi) / 2;
        const out = d.map((y, i) => y * tab((c - X[i]) / s)), tot = out.reduce((a, b) => a + b, 0), m0 = mean(d); if (!t) wrong = P.r > 0.9999 ? 0 : 1 - quad(y => phi(y) * Phi((zf / Math.sqrt(P.r) - y) / s), -9, zf, 2000) / P.f; fired.push(out.reduce((a, y, i) => a + (X[i] > m0 ? y : 0), 0) / tot);
        d = d.map((y, i) => (y - out[i]) * (1 - P.v) + hire[i] * (tot + (1 - tot) * P.v));
      } else { d = d.map((y, i) => y * (1 - P.v) + hire[i] * P.v); fired.push(0); }
      e = e.map((y, i) => y * (1 - P.v) + hire[i] * P.v); const g = mean(d) - mean(e); gain.push(g); path.push(g - P.f * P.c + P.m);
    }
    return (memoY[id] = { P, gain, net: path, fired, first: gain[1], last: gain[P.years], five: gain[5], share5: gain[P.years] ? gain[5] / gain[P.years] : 0, good: fired[0], wrong, cost: P.f * P.c });
  }
  const TAB = Array.from({ length: 3201 }, (_, i) => Phi(-8 + i * 0.005));
  const tab = z => { if (z <= -8) return 0; if (z >= 8) return 1; const u = (z + 8) / 0.005, i = Math.floor(u); return TAB[i] + (TAB[i + 1] - TAB[i]) * (u - i); };

  /* ch8: chance that a random member of the higher group scores above a random member of the lower group */
  const above = d => Phi(d / Math.SQRT2);

  /* ch9 */
  const LEVELS = [[1, 1], [5, 0.9], [11, 0.8], [21, 0.6], [41, 0.4], [81, 0.2]]; // posts, weight; top first
  const HINT = 0.5, MAXE = 10 * LEVELS.reduce((a, l) => a + l[0] * l[1], 0);
  function pyramid(rule, carry, years, seed) {
    const g = gauss(rng(seed)), R = rng(seed + 7919), draw = () => clamp(7 + 2 * g(), 1, 10), age = () => { let a; do a = Math.round(25 + 5 * g()); while (a < 18 || a > 60); return a; };
    const nextSkill = c => { if (carry === 'cs') return clamp(c + 2 * R() - 1, 1, 10); return clamp(7 + carry * (c - 7) + Math.sqrt(1 - carry * carry) * 2 * g(), 1, 10); };
    const person = (c, a) => { const p = { c, a, nx: nextSkill(c), h: 0 }; p.h = HINT * (p.nx - 7) / 2 + Math.sqrt(1 - HINT * HINT) * g(); return p; };
    const L = LEVELS.map(l => Array.from({ length: l[0] }, () => person(draw(), age()))), eff = () => 100 * L.reduce((s, l, i) => s + LEVELS[i][1] * l.reduce((q, p) => q + p.c, 0), 0) / MAXE, path = [eff()];
    const pick = l => { if (rule === 'random') return Math.floor(R() * l.length); let b = 0; for (let i = 1; i < l.length; i++) { const x = l[i], y = l[b]; if (rule === 'best' ? x.c > y.c : rule === 'worst' ? x.c < y.c : x.h > y.h) b = i; } return b; };
    for (let t = 0; t < years; t++) {
      for (let i = 0; i < 6; i++) L[i] = L[i].filter(p => p.c >= 4 && p.a <= 60);
      for (let i = 0; i < 6; i++) while (L[i].length < LEVELS[i][0]) { if (i === 5) L[5].push(person(draw(), age())); else { const from = L[i + 1]; if (!from.length) break; const p = from.splice(pick(from), 1)[0]; L[i].push(person(p.nx, p.a)); } }
      path.push(eff()); L.forEach(l => l.forEach(p => { p.a++; }));
    }
    return path;
  }
  // expected efficiency at the start: every post filled from the same clipped normal, so the weights cancel
  const START = 10 * quad(g => phi(g) * clamp(7 + 2 * g, 1, 10), -9, 9, 4000);
  const RULES = ['best', 'random', 'worst', 'fit'], memoP = {};
  function promote(o) {
    const P = Object.assign({ carry: 0, years: 200, reps: 40 }, o), id = JSON.stringify(P); if (memoP[id]) return memoP[id];
    const out = { P, path: {}, end: {}, gain: {} };
    for (const r of RULES) { const s = new Float64Array(P.years + 1); for (let q = 0; q < P.reps; q++) pyramid(r, P.carry, P.years, 101 + q).forEach((v, i) => { s[i] += v / P.reps; }); out.path[r] = s; const from = Math.floor(P.years * 0.6); let m = 0; for (let i = from; i <= P.years; i++) m += s[i]; out.end[r] = m / (P.years + 1 - from); } out.start = START; // not the drawn start, whose luck would add up to a point to every gain
    for (const r of RULES) out.gain[r] = out.end[r] - out.start; return (memoP[id] = out);
  }

  /* published figures */
  const DATA = {
    scullen: { a: [21, 62, 11], b: [25, 53, 18] },            // ratee (general + dimension), idiosyncratic rater, random error
    hoffman: { person: 10.6, general: 3.5, rater: 57.6, source: 22 } /* person = general 3.5 + dimension 7.1 */,
    jackson: { person: 49.72, rater: 49.88, level: [16.63, 21.91], view: [25.89, 34.10] },
    irr: { v96: 0.52, z24: 0.65, s24: 0.65, research: 0.61, admin: 0.45 },
    sturman: { all: [0.573, -0.122, 0.012], split: [0.776, -0.227, 0.033, -0.220] }, oboyle: { top1: 10, top5: 26 }, fred: { mid: 91, sd: 13.7 },
    gender: { roth: 0.11, joshi: 0.04, pay: 0.56 }, race: 0.27,
    benson: { firms: 131, workers: 38843, promoted: 1553, prob: 32, sales: 6.1, up: 30 },
    peter: { cs: { best: 9, worst: -5, random: 2 }, ph: { best: -10, worst: 12, random: 1 }, start: 69.68 }
  };

  const M = { clamp, fmt, rng, gauss, lgam, gammaP, Phi, phi, ppf, solve, quad, right, LEN, lenient, lenientDraw, SHARE, panel, shares, shareDraw, twoYears, lagged, paretoTop, START, PA, KIND, conv, year, QUOTA, quota, quotaDraw, YANK, yank, above, LEVELS, HINT, RULES, pyramid, promote, DATA };
  root.RatingModels = M;
  if (typeof module !== 'undefined' && module.exports) module.exports = M;
})(typeof window !== 'undefined' ? window : globalThis);
