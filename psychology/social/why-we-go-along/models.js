/* Why we go along with others: the page's models.
   - ch1  Asch's line task. Each person has a private rate π of yielding on a critical trial; π ~ Beta(a, b), so the
          number of yields in 12 critical trials is beta-binomial. Fitted to Asch (1956): mean 36.8% of critical
          answers wrong, and about a quarter of people never yielded (P(K = 0) = 0.25). The concentration a + b is
          solved by bisection; the other conditions (one, two, three confederates; one ally) keep that concentration
          and move only the mean to Asch's (1955) published error rates.
   - ch2  how much a unanimous group should move you. Two candidate answers, prior 1:1. Your own look is right with
          probability qy; each independent source among the others is right with probability qo. If k of the N voices
          are independent sources (the rest copied someone), the posterior odds that the group is right are
          (qo/(1 − qo))^k · (1 − qy)/qy. Exact Bayes; copies carry no information.
   - ch5  diffusion of responsibility as a hazard. Alone, a bystander acts within the window with probability
          1 − e^(−Λ); with n bystanders each person's hazard is divided by n^a. Per person: 1 − e^(−Λ/n^a); someone
          (n independent real bystanders): 1 − e^(−Λ·n^(1−a)). Λ is fitted to Darley and Latané's (1968) 85% alone;
          a = 1 reproduces their 62% and 31% with two and five bystanders.
   - ch6  pluralistic ignorance on a threshold model (Granovetter 1978). A share d privately disagrees with a norm;
          each of them speaks up once the visible share of dissenters reaches their threshold (normal, mean μ, sd σ);
          a share b are committed and always speak. Visible dissent v' = b + (d − b)·Φ((v − μ)/σ), iterated from 0
          (no one has spoken) or from d (an anonymous poll has just shown the true share). Deterministic.
   - ch7  group polarisation by persuasive arguments (Burnstein and Vinokur). A pool of P arguments for and C against;
          each member knows each argument with probability s; a member's lean = (for − against known). Discussion
          pools what anyone in the group of g knows: each argument is known with probability 1 − (1 − s)^g.
          Expected lean before s(P − C), after (1 − (1 − s)^g)(P − C).
   Every parameter is chosen for the model (TUNED) unless a comment names a source; BRIEF.md lists the sources.
   UMD: window.GoAlongModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.GoAlongModels = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* ───────── helpers ───────── */
  function rng(seed) { // mulberry32
    let a = seed >>> 0;
    return function () { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function fmt(x, d) {
    if (!isFinite(x)) return '—';
    d = d == null ? 0 : d;
    let s = Math.abs(x).toFixed(d);
    if (Number(s) === 0) s = (0).toFixed(d);
    const [i, f] = s.split('.');
    const ii = i.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (x < 0 && Number(s) !== 0 ? '−' : '') + ii + (f ? '.' + f : '');
  }
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  function Phi(x) { // erfc by the Numerical Recipes Chebyshev fit (fractional error < 1.2e-7)
    const z = Math.abs(x) / Math.SQRT2, t = 1 / (1 + 0.5 * z);
    const r = t * Math.exp(-z * z - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277)))))))));
    return x >= 0 ? 1 - r / 2 : r / 2;
  }
  function lgamma(x) { // Lanczos, g = 7
    const c = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
    if (x < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * x)) - lgamma(1 - x);
    x -= 1; let a = c[0]; const t = x + 7.5;
    for (let i = 1; i < 9; i++) a += c[i] / (x + i);
    return 0.5 * Math.log(2 * Math.PI) + (x + 0.5) * Math.log(t) - t + Math.log(a);
  }
  const lbeta = (a, b) => lgamma(a) + lgamma(b) - lgamma(a + b);
  const lchoose = (n, k) => lgamma(n + 1) - lgamma(k + 1) - lgamma(n - k + 1);

  /* ───────── ch1: Asch ───────── */
  // Asch 1956 (Psychological Monographs 70(9)): 123 people, 12 critical trials each, 36.8% of critical answers went
  // with the wrong majority; about a quarter never did. Asch 1955 (Scientific American): one opponent 3.6%, two
  // 13.6%, three 31.8%; with one partner who answered correctly, errors fell to about a quarter (5.5%).
  const ASCH = { trials: 12, mean: 0.368, never: 0.25, cond: { one: 0.036, two: 0.136, three: 0.318, seven: 0.368, ally: 0.055 } };
  function bbPmf(k, n, a, b) { return Math.exp(lchoose(n, k) + lbeta(a + k, b + n - k) - lbeta(a, b)); }
  // concentration κ = a + b such that P(K = 0) equals the share who never yielded
  function aschKappa(mean, never, n) {
    mean = mean == null ? ASCH.mean : mean; never = never == null ? ASCH.never : never; n = n || ASCH.trials;
    let lo = 1e-3, hi = 1e3;
    for (let i = 0; i < 200; i++) { const k = Math.sqrt(lo * hi); if (bbPmf(0, n, mean * k, (1 - mean) * k) > never) lo = k; else hi = k; }
    return Math.sqrt(lo * hi);
  }
  const KAPPA = aschKappa();
  // distribution of yields out of 12 in a condition (mean error rate m), same spread between people
  function aschDist(m) {
    m = m == null ? ASCH.mean : m;
    const n = ASCH.trials, a = m * KAPPA, b = (1 - m) * KAPPA, p = [];
    for (let k = 0; k <= n; k++) p.push(bbPmf(k, n, a, b));
    const never = p[0], all = p[n], atLeast1 = 1 - p[0];
    let most = 0; for (let k = 9; k <= n; k++) most += p[k];
    let mean = 0; p.forEach((q, k) => { mean += q * k; });
    return { p, never, all, atLeast1, most, mean, rate: mean / n };
  }
  // share of the model population that yielded fewer times than you did
  function aschRank(k, m) { const D = aschDist(m); let below = 0; for (let i = 0; i < k; i++) below += D.p[i]; return below; }
  // the trial deck: line lengths in cm (standard, three comparisons, the correct index, the majority's index).
  // 12 critical trials in Asch's sense: the majority picks a wrong line. Lengths follow the style of Asch's cards.
  const DECK = [
    { s: 10, c: [8.75, 10, 8], right: 1, maj: 0 }, { s: 2, c: [2, 1, 1.5], right: 0, maj: 2 },
    { s: 3, c: [3.75, 4.25, 3], right: 2, maj: 0 }, { s: 5, c: [5, 4, 6.5], right: 0, maj: 2 },
    { s: 4, c: [3, 5, 4], right: 2, maj: 1 }, { s: 3, c: [3.75, 4.25, 3], right: 2, maj: 1 },
    { s: 8, c: [6.25, 8, 6.75], right: 1, maj: 2 }, { s: 5, c: [5, 4, 6.5], right: 0, maj: 1 },
    { s: 8, c: [6.25, 8, 6.75], right: 1, maj: 0 }, { s: 10, c: [8.75, 10, 8], right: 1, maj: 2 },
    { s: 6, c: [6, 7.25, 8], right: 0, maj: 1 }, { s: 7, c: [8, 7, 5.5], right: 1, maj: 0 },
  ];

  /* ───────── ch2: what a unanimous group tells you ───────── */
  const CH2 = { qy: 0.9, qo: 0.7, N: 7, k: 7 };
  function groupRight(P) {
    P = Object.assign({}, CH2, P);
    const k = clamp(Math.round(P.k), 0, P.N);
    const logOdds = k * Math.log(P.qo / (1 - P.qo)) + Math.log((1 - P.qy) / P.qy);
    const odds = Math.exp(logOdds);
    return { k, odds, p: odds / (1 + odds) };
  }
  // the smallest number of independent sources that makes the group more likely right than you
  function kToFlip(P) {
    P = Object.assign({}, CH2, P);
    for (let k = 0; k <= 200; k++) if (groupRight(Object.assign({}, P, { k, N: 200 })).p > 0.5) return k;
    return Infinity;
  }

  /* ───────── ch5: bystanders ───────── */
  // Darley and Latané 1968 (JPSP 8(4)): the share who reported the seizure before the victim's speech was cut off,
  // with 1, 2 and 5 bystanders (group sizes 2, 3 and 6 counting the victim): 85%, 62%, 31%.
  const DL = [{ n: 1, p: 0.85 }, { n: 2, p: 0.62 }, { n: 5, p: 0.31 }];
  const LAMBDA = -Math.log(1 - DL[0].p);
  const CH5 = { n: 5, a: 1 };
  function bystander(P) {
    P = Object.assign({}, CH5, P);
    const h = LAMBDA / Math.pow(P.n, P.a);
    return { each: 1 - Math.exp(-h), someone: 1 - Math.exp(-h * P.n), hazard: h };
  }
  // least-squares a for the three published points (Λ fixed by the first)
  function fitA() {
    let best = 0, err = Infinity;
    for (let i = 0; i <= 30000; i++) { const a = i / 10000; let e = 0; for (const d of DL) { const q = bystander({ n: d.n, a }).each - d.p; e += q * q; } if (e < err) { err = e; best = a; } }
    return { a: best, rmse: Math.sqrt(err / DL.length) };
  }

  /* ───────── ch6: pluralistic ignorance ───────── */
  const CH6 = { d: 0.7, mu: 0.35, sigma: 0.12, b: 0 };
  function step6(P, v) { return Math.min(P.d, P.b + (P.d - P.b) * Phi((v - P.mu) / P.sigma)); }
  function settle(P, v0) {
    P = Object.assign({}, CH6, P);
    let v = v0 == null ? 0 : v0; const path = [v];
    for (let i = 0; i < 400; i++) { const nv = step6(P, v); path.push(nv); if (Math.abs(nv - v) < 1e-12) { v = nv; break; } v = nv; }
    return { v, seen: 1 - v, path };
  }
  function silence(P) {
    P = Object.assign({}, CH6, P);
    const quiet = settle(P, P.b), poll = settle(P, P.d);
    return { d: P.d, quiet: quiet.v, poll: poll.v, seenQuiet: 1 - quiet.v, seenPoll: 1 - poll.v, pathQuiet: quiet.path, pathPoll: poll.path };
  }
  // the smallest committed share b that tips the room from silence to open dissent (bisection on the outcome)
  function tipping(P) {
    P = Object.assign({}, CH6, P);
    const high = b => settle(Object.assign({}, P, { b }), b).v > (P.d + 0) / 2;
    if (!high(P.d)) return Infinity;
    let lo = 0, hi = P.d; if (high(0)) return 0;
    for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (high(m)) hi = m; else lo = m; }
    return hi;
  }

  /* ───────── ch7: group polarisation ───────── */
  const CH7 = { pro: 12, con: 6, s: 0.3, g: 5 };
  function polar(P) {
    P = Object.assign({}, CH7, P);
    const known = 1 - Math.pow(1 - P.s, P.g);
    const before = P.s * (P.pro - P.con), after = known * (P.pro - P.con);
    const sdBefore = Math.sqrt(P.s * (1 - P.s) * (P.pro + P.con)), sdAfterGroup = Math.sqrt(known * (1 - known) * (P.pro + P.con));
    return { known, before, after, factor: before !== 0 ? after / before : (1 - Math.pow(1 - P.s, P.g)) / P.s, sdBefore, sdAfterGroup };
  }
  // one sampled group: each member's known arguments before, and the pooled set after
  function polarSample(P, seed) {
    P = Object.assign({}, CH7, P);
    const r = rng(seed || 19), M = P.pro + P.con, members = [];
    const pooled = new Array(M).fill(false);
    for (let i = 0; i < P.g; i++) {
      let lean = 0;
      for (let j = 0; j < M; j++) if (r() < P.s) { pooled[j] = true; lean += j < P.pro ? 1 : -1; }
      members.push(lean);
    }
    let after = 0; pooled.forEach((on, j) => { if (on) after += j < P.pro ? 1 : -1; });
    return { members, after };
  }

  // Milgram 1974 (Obedience to Authority): share who went to the last switch (450 V), 40 people per condition
  const MILGRAM = { remote: 26, voice: 25, proximity: 16, touch: 12, phone: 9, office: 19, peers: 4, of: 40 };
  // Moscovici, Lage and Naffrechoux 1969: share of "green" answers to blue slides
  const MOSCOVICI = { consistent: 8.42, inconsistent: 1.25, control: 0.25 };

  return {
    rng, fmt, clamp, Phi, lgamma, bbPmf,
    ASCH, aschKappa, KAPPA, aschDist, aschRank, DECK,
    CH2, groupRight, kToFlip,
    DL, LAMBDA, CH5, bystander, fitA,
    CH6, settle, silence, tipping,
    CH7, polar, polarSample,
    MILGRAM, MOSCOVICI,
  };
});
