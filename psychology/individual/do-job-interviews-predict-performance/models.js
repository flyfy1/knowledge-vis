/* Do job interviews predict performance: the page's models. Every setting marked OURS is this page's own illustration, not a measurement.
   Scores and later performance are standard normal throughout, and every relation is a straight line.
   - ch1  picks. Of applicants taken from the top share on a score that correlates r with performance: how many beat the median applicant.
   - ch4  questions. One answer = job skill (j) + something lasting that is not about the job (h) + passing noise. Different questions for
          different people add luck of the draw (OURS 0.3); marking without a written scale adds rater noise (OURS 0.3). The mean of n answers.
   - ch6  hired. Applicants: interview score x, performance y, r = 0.42. Hired from the top share on x itself (direct) or on another
          basis z with corr(z, x) = q (indirect). OURS: z says nothing about y beyond what it shares with x, so corr(z, y) = q r and the usual
          correction (Thorndike case II) is exact with the study's own spread; the lab compares it with a borrowed factor U.
   - ch7  rooms. One score = what the person shows in every conversation (t) + this conversation only (c) + this interviewer only (1 - t - c).
          Panel: c is common to all. Separate conversations: c is fresh each time. t = 0.44 and t + c = 0.74 are published agreements.
   - ch8  rounds. Two equally good groups; one is marked b standard deviations lower in every round; rounds independent (OURS).
   - ch9  rule. Three signs with published mean validities 0.42, 0.33, 0.19; the links among them are OURS. Reader's weights, equal weights and
          weights fitted by least squares to n past people, all judged on the whole population of new applicants.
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
  const phi = z => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI);
  // Marsaglia's series inside, a continued fraction in the tails
  function Phi(z) {
    if (z < -8) return 0; if (z > 8) return 1;
    if (Math.abs(z) < 4) { let s = z, t = z; for (let i = 3; Math.abs(t) > 1e-17; i += 2) { t *= z * z / i; s += t; } return 0.5 + s * phi(z); }
    const a = Math.abs(z); let f = a; for (let k = 60; k > 0; k--) f = a + k / f; const q = phi(a) / f; return z > 0 ? 1 - q : q;
  }
  function ppf(p) { if (p <= 0) return -9; if (p >= 1) return 9; let lo = -9, hi = 9; for (let i = 0; i < 70; i++) { const m = (lo + hi) / 2; Phi(m) < p ? lo = m : hi = m; } return (lo + hi) / 2; }
  function quad(f, a, b, n) { const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; }
  // chance that the better of two people also has the higher score, when score and truth correlate at c
  const right = c => 0.5 + Math.asin(clamp(c, -1, 1)) / Math.PI;

  /* ch1 */
  function aboveMedian(r, top) { const c = ppf(1 - top), k = r / Math.sqrt(1 - r * r); return quad(x => phi(x) * Phi(k * x), c, 9, 2000) / top; }
  function alsoTop(r, top, q) { const c = ppf(1 - top), d = ppf(1 - q), s = Math.sqrt(1 - r * r); return quad(x => phi(x) * Phi((r * x - d) / s), c, 9, 2000) / top; }

  /* ch4 */
  const ASK = { j: 0.2, h: 0.1, n: 5, same: false, scale: false, luck: 0.3, mark: 0.3 };
  function asked(o) {
    const P = Object.assign({}, ASK, o), noise = 1 - P.j - P.h, own = noise + (P.same ? 0 : P.luck) + (P.scale ? 0 : P.mark);
    const at = (n, e) => Math.sqrt(P.j / (P.j + P.h + e / n)), acc = at(P.n, own);
    return { P, acc, full: at(P.n, noise), cap: Math.sqrt(P.j / (P.j + P.h)), next: at(P.n + 1, own) - acc, right: right(acc), curve: n => at(n, own), best: n => at(n, noise) };
  }

  /* ch6 */
  const HIRE = { r: 0.42, sr: 0.2, mode: 'direct', q: 0.3, U: 1.47 };
  // spread left after keeping the top share of a normal variable
  function left(sr) { if (sr >= 1) return 1; const c = ppf(1 - sr), l = phi(c) / sr; return Math.sqrt(1 + c * l - l * l); }
  const fix = (r, U) => r * U / Math.sqrt(1 + r * r * (U * U - 1));
  const spreadX = (sr, q) => { const u = left(sr); return Math.sqrt(1 - q * q * (1 - u * u)); };
  function hired(o) {
    const P = Object.assign({}, HIRE, o), q = P.mode === 'direct' ? 1 : P.q, p = q * P.r, u = left(P.sr), k = 1 - u * u;
    const vx = 1 - q * q * k, vy = 1 - p * p * k, cov = P.r - p * q * k, seen = cov / Math.sqrt(vx * vy), ux = Math.sqrt(vx);
    return { P, seen, ux, own: fix(seen, 1 / ux), lent: fix(seen, P.U), cols: columns(P, q) };
  }
  // the ten tenths by interview score: average performance, middle 80%, and the share of the tenth that was hired
  function columns(P, q) {
    const c = ppf(1 - P.sr), out = [];
    for (let i = 0; i < 10; i++) {
      const a = Math.max(-8, ppf(i / 10)), b = Math.min(8, ppf((i + 1) / 10)), m = 10 * quad(x => x * phi(x), a, b, 200), v = 10 * quad(x => x * x * phi(x), a, b, 200) - m * m;
      let h; if (P.sr >= 1) h = 1; else if (q > 0.9999) h = clamp(10 * (Phi(b) - Phi(Math.max(a, Math.min(b, c)))), 0, 1); else h = 10 * quad(x => phi(x) * Phi((q * x - c) / Math.sqrt(1 - q * q)), a, b, 200);
      const sd = Math.sqrt(1 - P.r * P.r + P.r * P.r * v); out.push({ mean: P.r * m, lo: P.r * m - 1.2816 * sd, hi: P.r * m + 1.2816 * sd, hired: h });
    }
    return out;
  }

  /* ch7 */
  const ROOM = { t: 0.44, c: 0.3, k: 3, goal: 0.9 };
  function rooms(o) {
    const P = Object.assign({}, ROOM, o), c = Math.min(P.c, 1 - P.t), own = 1 - P.t - c;
    const panel = k => Math.sqrt(P.t / (P.t + c + own / k)), apart = k => Math.sqrt(P.t / (P.t + (c + own) / k)), cap = Math.sqrt(P.t / (P.t + c));
    const T = P.goal * P.goal, need = Math.max(1, Math.ceil((T / (1 - T)) * (1 - P.t) / P.t - 1e-9)), room = P.t * (1 / T - 1) - c, needP = room > 1e-9 ? Math.max(1, Math.ceil(own / room - 1e-9)) : own < 1e-9 && Math.abs(room) < 1e-9 ? 1 : Infinity;
    return { P, c, own, panel, apart, cap, agreeP: P.t + c, agreeS: P.t, need, needP };
  }

  /* ch8 */
  const ROUND = { b: 0.2, s: 0.3, n: 2 };
  function rounds(o) {
    const P = Object.assign({}, ROUND, o), z = ppf(1 - P.s), low = 1 - Phi(z + P.b), a = [1000], b = [1000];
    for (let i = 0; i < P.n; i++) { a.push(a[i] * P.s); b.push(b[i] * low); }
    return { P, low, a, b, ratio: Math.pow(P.s / low, P.n), one: P.s / low, share: (P.b * P.b / 4) / (1 + P.b * P.b / 4) };
  }

  /* ch9 */
  const V = [0.42, 0.33, 0.19], S = [[1, 0.2, 0.3], [0.2, 1, 0.1], [0.3, 0.1, 1]];
  const RULE = { w: [5, 3, 8], whim: 0.5, n: 100 };
  function solve3(A, b) {
    const M = A.map((r, i) => r.concat(b[i])); for (let i = 0; i < 3; i++) { let p = i; for (let j = i + 1; j < 3; j++) if (Math.abs(M[j][i]) > Math.abs(M[p][i])) p = j; [M[i], M[p]] = [M[p], M[i]]; for (let j = 0; j < 3; j++) if (j !== i) { const f = M[j][i] / M[i][i]; for (let k = i; k < 4; k++) M[j][k] -= f * M[i][k]; } }
    return M.map((r, i) => r[3] / r[i]);
  }
  const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
  const spread = w => Math.sqrt(Math.max(0, dot(w, S.map(r => dot(r, w)))));
  // correlation with performance over all new applicants; whim = weight that changes from person to person, in standard deviations of the score
  const judge = (w, whim) => { const s = spread(w); return s < 1e-9 ? 0 : dot(w, V) / s / Math.sqrt(1 + (whim || 0) * (whim || 0)); };
  const BEST = solve3(S, V), R2 = dot(BEST, V);
  const L = (() => { const l21 = S[1][0], l22 = Math.sqrt(1 - l21 * l21), l31 = S[2][0], l32 = (S[2][1] - l31 * l21) / l22; return [[1, 0, 0], [l21, l22, 0], [l31, l32, Math.sqrt(1 - l31 * l31 - l32 * l32)]]; })();
  function person(g) { const e = [g(), g(), g()], x = L.map(r => dot(r, e)); return { x, y: dot(BEST, x) + Math.sqrt(1 - R2) * g(), e: g() }; }
  function fit(n, seed) {
    const g = gauss(rng(seed)), P = Array.from({ length: n }, () => person(g)), mx = [0, 1, 2].map(i => P.reduce((s, p) => s + p.x[i], 0) / n), my = P.reduce((s, p) => s + p.y, 0) / n;
    const A = [0, 1, 2].map(i => [0, 1, 2].map(j => P.reduce((s, p) => s + (p.x[i] - mx[i]) * (p.x[j] - mx[j]), 0))), b = [0, 1, 2].map(i => P.reduce((s, p) => s + (p.x[i] - mx[i]) * (p.y - my), 0)); return solve3(A, b);
  }
  const avg = {}; function fitMean(n) { if (avg[n] == null) { let s = 0; for (let i = 0; i < 200; i++) s += judge(fit(n, 1000 + i)); avg[n] = s / 200; } return avg[n]; }
  function rule(o, seed) {
    const P = Object.assign({}, RULE, o), w = fit(P.n, seed || 1);
    return { P, you: judge(P.w, P.whim), steady: judge(P.w, 0), equal: judge([1, 1, 1]), fitted: judge(w), mean: fitMean(P.n), best: Math.sqrt(R2), w };
  }
  // thirty new applicants in order of later performance, and the six each rule would take
  function field(o, seed) {
    const P = Object.assign({}, RULE, o), g = gauss(rng(5000 + (seed || 1))), A = Array.from({ length: 30 }, () => person(g)).sort((a, b) => a.y - b.y), w = fit(P.n, seed || 1), sd = spread(P.w);
    const take = f => { const v = A.map(f), c = v.slice().sort((a, b) => b - a)[5]; return v.map(x => x >= c); };
    return { n: 30, you: sd < 1e-9 ? A.map(() => false) : take(p => dot(P.w, p.x) / sd + P.whim * p.e), equal: take(p => dot([1, 1, 1], p.x)), fitted: take(p => dot(w, p.x)) };
  }

  const DATA = {
    mcdaniel: { s: [0.28, 0.37, 0.51], u: [0.21, 0.27, 0.38], U: 1.47 },
    sackett: { s: { m: 0.42, sd: 0.19, lo: 0.18, hi: 0.66 }, u: { m: 0.19, sd: 0.16, lo: -0.01 } },
    dana: { one: [0.65, 0.61, 0.31], two: [0.37, 0.26, 0.28] },
    kuncel: { rule: 0.44, head: 0.28 }, quillian: { call: 1.53, offer: 2.45 }
  };
  const api = { clamp, fmt, rng, gauss, phi, Phi, ppf, quad, right, aboveMedian, alsoTop, ASK, asked, HIRE, left, fix, spreadX, hired, ROOM, rooms, ROUND, rounds, V, S, RULE, BEST, judge, fit, fitMean, rule, field, person, DATA };
  root.InterviewModels = api; if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
