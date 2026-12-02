/* Why we choose badly, predictably: the page's models.
   - ch1  anchoring and adjustment. Each person holds an unanchored belief B (log-normal around a median m); shown an
          anchor A, they answer E = w·A + (1 − w)·B. A monotone map keeps the median, so each group's median is
          w·A + (1 − w)·m and the anchoring index (median gap ÷ anchor gap) equals w exactly. Fitted to Tversky and
          Kahneman 1974 (anchors 10 and 65, medians 25 and 45): w = 20/55, m = (25 − 10w)/(1 − w).
   - ch2  discounting. Exponential D(t) = e^(−k·t), hyperbolic D(t) = 1/(1 + k·t), quasi-hyperbolic (β, δ) with D(0) = 1 and
          D(t) = β·δ^t. Smaller-sooner A at t against larger-later B at t + d. For the hyperbolic curve the choice flips
          at t* = (A(1 + k·d) − B)/(k(B − A)).
   - ch3  defaults. The value of joining, v, is normal (mean μ, sd 1); acting costs c. Opt-in: join if v > c. Opt-out:
          stay unless v < −c. Active choice (no default): join if v > 0. Fitted to Madrian and Shea 2001 (37% and 86%):
          μ − c = Φ⁻¹(0.37), μ + c = Φ⁻¹(0.86).
   - ch4  co-holding: savings S at r_s alongside card debt D at r_d costs min(S, D)·(r_d − r_s) a year; against it, the
          cash is insurance: it saves an expected p·L a year if an emergency (probability p) would otherwise cost L.
   - ch5  calibration. A normal belief whose stated 90% interval is s times the width it should be covers the truth
          with probability 2Φ(1.645·s) − 1; a calibrated person hits k of 10 with Binomial(10, 0.9).
   - ch6  the streak-selection bias (Miller and Sanjurjo 2018): in n fair flips, take the share of heads right after a
          run of k heads within each sequence that has such a flip, then average over sequences. Exact by enumeration.
   - ch7  publication bias. Studies of a true effect d₀ with n per group (SE = √(2/n), ten sizes equally likely);
          results significant in the predicted direction (d̂/SE > 1.96) are always published, the rest with probability q. Exact expected mean
          of published estimates, and the PET correction (weighted regression of d̂ on SE; the intercept is the
          estimate at SE = 0), both from truncated-normal moments per study size.
   Every parameter is chosen for the model (TUNED) unless a comment names a source; BRIEF.md lists the sources.
   UMD: window.ChoiceModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.ChoiceModels = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* ───────── helpers ───────── */
  function rng(seed) { // mulberry32
    let a = seed >>> 0;
    return function () { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function gauss(r) { let u = 0; while (u === 0) u = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r()); }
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
  const phi = x => Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI);
  function Phi(x) { // erfc by the Numerical Recipes Chebyshev fit (fractional error < 1.2e-7)
    const z = Math.abs(x) / Math.SQRT2, t = 1 / (1 + 0.5 * z);
    const r = t * Math.exp(-z * z - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277)))))))));
    return x >= 0 ? 1 - r / 2 : r / 2;
  }
  function PhiInv(p) { // bisection on Phi; |error| < 1e-9 for p in (1e-9, 1 − 1e-9)
    let lo = -9, hi = 9;
    for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (Phi(m) < p) lo = m; else hi = m; }
    return (lo + hi) / 2;
  }
  const median = a => { const s = a.slice().sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
  function binom(n, k) { let c = 1; for (let i = 1; i <= k; i++) c = c * (n - k + i) / i; return c; }

  /* ───────── ch1: anchoring and adjustment ───────── */
  // Tversky and Kahneman 1974: anchors 10 and 65, median answers 25 and 45 (share of African countries in the UN, %).
  const TK = { lo: 10, hi: 65, medLo: 25, medHi: 45 };
  const tkIndex = () => (TK.medHi - TK.medLo) / (TK.hi - TK.lo);
  const tkBelief = () => { const w = tkIndex(); return (TK.medLo - w * TK.lo) / (1 - w); };
  // the model default is the fit; sigma is the spread of log beliefs (TUNED)
  const CH1 = { w: tkIndex(), m: tkBelief(), sigma: 0.5, n: 400, truth: 28 };
  // 54 African members of 193 UN member states (UN, 2026) ≈ 28%
  function anchorMedians(P) {
    P = Object.assign({}, CH1, P);
    return { lo: P.w * TK.lo + (1 - P.w) * P.m, hi: P.w * TK.hi + (1 - P.w) * P.m, index: P.w };
  }
  function anchorSample(P, seed) {
    P = Object.assign({}, CH1, P);
    const r = rng(seed || 7), lo = [], hi = [];
    for (let i = 0; i < P.n; i++) {
      const B = clamp(P.m * Math.exp(P.sigma * gauss(r)), 1, 99), A = i % 2 ? TK.hi : TK.lo, E = P.w * A + (1 - P.w) * B;
      (A === TK.hi ? hi : lo).push(E);
    }
    return { lo, hi, medLo: median(lo), medHi: median(hi) };
  }
  // share of a group's answers above a value (population, exact): E > x ⇔ B > (x − wA)/(1 − w)
  function anchorShareAbove(P, anchor, x) {
    P = Object.assign({}, CH1, P);
    if (P.w >= 1) return anchor > x ? 1 : 0;
    const b = (x - P.w * anchor) / (1 - P.w);
    if (b <= 1) return 1; if (b >= 99) return 0;
    return 1 - Phi(Math.log(b / P.m) / P.sigma);
  }
  // the product puzzle: 8×7×…×1 = 40,320; medians 2,250 (descending) and 512 (ascending)
  const PRODUCT = { truth: 40320, desc: 2250, asc: 512 };

  /* ───────── ch2: exponential, hyperbolic and quasi-hyperbolic discounting ───────── */
  const CH2 = { A: 100, B: 110, d: 7, k: 0.05, delta: 0.999, beta: 0.7, kind: 'hyp' };
  function disc(P, t) {
    P = Object.assign({}, CH2, P);
    if (P.kind === 'exp') return Math.exp(-P.k * t); // the same k read as a constant rate per day
    if (P.kind === 'qh') return t <= 0 ? 1 : P.beta * Math.pow(P.delta, t);
    return 1 / (1 + P.k * t);
  }
  // value now of A at t and B at t + d; prefers B when vB > vA
  function choiceAt(P, t) {
    P = Object.assign({}, CH2, P);
    const vA = P.A * disc(P, t), vB = P.B * disc(P, t + P.d);
    return { vA, vB, later: vB > vA };
  }
  // the decision horizon after which the larger-later option wins (hyperbolic: closed form)
  function reversal(P) {
    P = Object.assign({}, CH2, P);
    if (P.kind === 'hyp') { const t = (P.A * (1 + P.k * P.d) - P.B) / (P.k * (P.B - P.A)); return t; }
    if (P.kind === 'exp') return choiceAt(P, 0).later ? -Infinity : Infinity; // never flips
    // quasi-hyperbolic: β drops out once both are in the future
    const fut = P.B * Math.pow(P.delta, P.d) > P.A;
    return choiceAt(P, 0).later ? -Infinity : fut ? 0 : Infinity;
  }
  // the yearly rate implied by being indifferent between A now and B after d days
  const impliedAnnual = (A, B, d) => Math.pow(B / A, 365 / d) - 1;
  // the hyperbolic k at which a person is just indifferent today
  const kIndiff = P => { P = Object.assign({}, CH2, P); return (P.B / P.A - 1) / P.d; };
  // DellaVigna and Malmendier 2006: monthly fee over 70 USD, 4.3 visits a month, 17.27 USD per expected visit over the
  // first six months (their computation); a 10-visit pass costs 10 USD a visit
  const GYM = { perVisit: 17.27, visits: 4.3, pass: 10 };

  /* ───────── ch3: defaults ───────── */
  const MS = { optIn: 0.37, optOut: 0.86 }; // Madrian and Shea 2001, new hires' participation
  function fitDefault() { const a = PhiInv(MS.optIn), b = PhiInv(MS.optOut); return { mu: (a + b) / 2, c: (b - a) / 2 }; }
  const CH3 = Object.assign({ regime: 'out' }, fitDefault());
  function defaults(P) {
    P = Object.assign({}, CH3, P);
    const optIn = Phi(P.mu - P.c), optOut = Phi(P.mu + P.c), active = Phi(P.mu);
    const rate = P.regime === 'in' ? optIn : P.regime === 'active' ? active : optOut;
    return {
      optIn, optOut, active, rate,
      swayed: optOut - optIn,          // whose outcome depends on the default
      unwilling: optOut - active,      // enrolled under opt-out although joining is worth less than nothing to them
      missing: active - optIn,         // left out under opt-in although joining is worth something to them
    };
  }

  /* ───────── ch4: co-holding savings and card debt ───────── */
  const CH4 = { S: 20000, D: 10000, rd: 0.18, rs: 0.015, p: 0.1, L: 3000 };
  function coHold(P) {
    P = Object.assign({}, CH4, P);
    const paid = Math.min(P.S, P.D), cost = paid * (P.rd - P.rs), cover = P.p * P.L, left = P.S - paid;
    return { paid, cost, cover, net: cost - cover, left };
  }

  /* ───────── ch5: calibration ───────── */
  const Z90 = PhiInv(0.95), Z80 = PhiInv(0.9);
  const hitRate = (s, z) => 2 * Phi((z == null ? Z90 : z) * s) - 1;
  const widthFor = (hit, z) => PhiInv((1 + hit) / 2) / (z == null ? Z90 : z);
  const binomCdf = (k, n, p) => { let s = 0; for (let i = 0; i <= k; i++) s += binom(n, i) * Math.pow(p, i) * Math.pow(1 - p, n - i); return s; };
  // ten questions; answers in the units shown (sources in BRIEF.md)
  const QUIZ = [
    { id: 'eiffel', v: 1889 }, { id: 'moon', v: 384400 }, { id: 'bones', v: 206 }, { id: 'newton', v: 1687 },
    { id: 'un', v: 193 }, { id: 'piano', v: 88 }, { id: 'everest', v: 8849 }, { id: 'sunlight', v: 499 },
    { id: 'libai', v: 701 }, { id: 'light', v: 299792 },
  ];
  function score(answers) { // answers: [{lo, hi}] in quiz order; blank → not counted
    let hits = 0, done = 0, logw = 0;
    answers.forEach((a, i) => { if (!a || !isFinite(a.lo) || !isFinite(a.hi)) return; const lo = Math.min(a.lo, a.hi), hi = Math.max(a.lo, a.hi); done++; if (QUIZ[i].v >= lo && QUIZ[i].v <= hi) hits++; });
    return { hits, done, pLow: done ? binomCdf(hits, done, 0.9) : NaN };
  }
  // CFO survey (Ben-David, Graham and Harvey 2013): 80% intervals held the realised return 36% of the time
  const CFO = { conf: 0.8, hit: 0.36 };

  /* ───────── ch6: the streak-selection bias ───────── */
  function streakBias(n, k) {
    let sum = 0, cnt = 0;
    for (let m = 0; m < (1 << n); m++) {
      let run = 0, opp = 0, hit = 0;
      for (let i = 0; i < n; i++) {
        const h = (m >> i) & 1;
        if (run >= k && i > 0) { opp++; if (h) hit++; }
        run = h ? run + 1 : 0;
      }
      if (opp) { sum += hit / opp; cnt++; }
    }
    return { expected: sum / cnt, sequences: cnt, total: 1 << n };
  }
  function streakSample(n, k, reps, seed) { // per-sequence shares for a grid of random sequences
    const r = rng(seed || 3), out = [];
    for (let j = 0; j < reps; j++) {
      const seq = []; let run = 0, opp = 0, hit = 0;
      for (let i = 0; i < n; i++) { const h = r() < 0.5 ? 1 : 0; seq.push(h); if (run >= k && i > 0) { opp++; if (h) hit++; } run = h ? run + 1 : 0; }
      out.push({ seq, share: opp ? hit / opp : NaN });
    }
    return out;
  }
  // Linda (Tversky and Kahneman 1983): share who ranked "bank teller and feminist" above "bank teller"
  const LINDA = 0.85;

  /* ───────── ch7: publication bias and the funnel ───────── */
  const CH7 = { d0: 0.1, q: 0.1, ns: [10, 15, 20, 30, 40, 60, 80, 120, 160, 200] };
  const seOf = n => Math.sqrt(2 / n);
  // for one study size: P(published) and E[d̂ | published]
  // only "significant in the predicted direction" (d̂/SE > 1.96) is sure to be published
  function pubCell(d0, se, q) {
    const a = (1.959964 * se - d0) / se; // standardised cut point
    const pUp = 1 - Phi(a), mUp = d0 * pUp + se * phi(a); // E[d̂ ; d̂ above the cut] = d0·P + se·φ(a)
    const pPub = pUp + q * (1 - pUp), mPub = (mUp + q * (d0 - mUp)) / pPub;
    return { pPub, mean: mPub, power: pUp };
  }
  function pubBias(P) {
    P = Object.assign({}, CH7, P);
    let W = 0, Wx = 0, Wy = 0, Wxx = 0, Wxy = 0, sP = 0, sPM = 0, sAll = 0;
    for (const n of P.ns) {
      const se = seOf(n), c = pubCell(P.d0, se, P.q), w = c.pPub / (se * se); // inverse-variance weights × how many get published
      W += w; Wx += w * se; Wy += w * c.mean; Wxx += w * se * se; Wxy += w * se * c.mean;
      sP += c.pPub; sPM += c.pPub * c.mean; sAll += 1;
    }
    const slope = (W * Wxy - Wx * Wy) / (W * Wxx - Wx * Wx), pet = (Wy - slope * Wx) / W;
    return { naive: sPM / sP, weighted: Wy / W, pet, slope, published: sP / sAll };
  }
  function funnelSample(P, N, seed) {
    P = Object.assign({}, CH7, P);
    const r = rng(seed || 5), out = [];
    for (let i = 0; i < N; i++) {
      const n = P.ns[Math.floor(r() * P.ns.length)], se = seOf(n), d = P.d0 + se * gauss(r), sig = d / se > 1.959964;
      out.push({ n, se, d, sig, pub: sig || r() < P.q });
    }
    return out;
  }
  // WLS of d on se over a sample; returns the intercept (PET) and the plain mean
  function petOf(pts) {
    let W = 0, Wx = 0, Wy = 0, Wxx = 0, Wxy = 0, s = 0;
    for (const p of pts) { const w = 1 / (p.se * p.se); W += w; Wx += w * p.se; Wy += w * p.d; Wxx += w * p.se * p.se; Wxy += w * p.se * p.d; s += p.d; }
    const slope = (W * Wxy - Wx * Wy) / (W * Wxx - Wx * Wx);
    return { pet: (Wy - slope * Wx) / W, mean: s / pts.length, k: pts.length };
  }
  // DellaVigna and Linos 2022: academic nudges 8.7 pp (33.4%), nudge units 1.4 pp (8.0%)
  const DL = { acad: 8.7, acadRel: 33.4, unit: 1.4, unitRel: 8.0 };

  return {
    rng, gauss, fmt, clamp, Phi, PhiInv, phi, median, binom,
    TK, tkIndex, tkBelief, CH1, anchorMedians, anchorSample, anchorShareAbove, PRODUCT,
    CH2, disc, choiceAt, reversal, impliedAnnual, kIndiff, GYM,
    MS, fitDefault, CH3, defaults,
    CH4, coHold,
    Z90, Z80, hitRate, widthFor, binomCdf, QUIZ, score, CFO,
    streakBias, streakSample, LINDA,
    CH7, seOf, pubCell, pubBias, funnelSample, petOf, DL,
  };
});
