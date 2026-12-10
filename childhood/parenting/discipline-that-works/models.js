/* Discipline: what actually works — the page's models.
   - ch1  regression to the mean in a parent's diary. Today's and tomorrow's behaviour are standard normal with correlation ρ
          (higher = worse). The adult reacts on days beyond a threshold c. With no effect at all, the next day's expected
          score is ρ·E[z | z > c] = ρ·φ(c)/(1 − Φ(c)); the share of reacted-to days followed by a better day is
          P(z₂ < z₁ | z₁ > c), computed by numerical integration. Kahneman and Tversky's flight-instructor story is the
          classic case; the numbers here are the model's, not data.
   - ch2  the matching law (Herrnstein 1961) with the generalised form (Baum 1974): B₁/B₂ = b·(R₁/R₂)^a. In a family the
          reinforcers a tactic earns are proportional to how often it is used (each use is answered with probability pᵢ),
          so R₁/R₂ = (s/(1 − s))·(p₁/p₂). Matching on obtained reinforcers then has the fixed point
          s/(1 − s) = (p₁/p₂)^(a/(1 − a)) for a < 1, and exclusive choice of the richer option for a = 1
          (Herrnstein and Loveland 1975, ratio schedules). The share is approached by s ← s + η(target − s).
   - ch3  two learners. Each follows Bush–Mosteller reinforcement learning; in the continuous-time limit this is the
          replicator dynamics (Börgers and Sarin 1997). Child: escalate (x) or ask; escalating pays when the parent gives in
          (probability Y = (1 − p)·y, p = the share of episodes in which the parent holds the line whatever happens), asking
          pays with probability r. Parent: giving in buys relief worth g (relief minus the lost point); holding pays 1 if the
          child then stops (1 − x), else 0. dx = x(1 − x)(Y − r), dy = (1 − p)·y(1 − y)(g − (1 − x)). This coupling is the
          page's construction from those published pieces; g and r are illustrative, not fitted.
   - ch4  extinction after intermittent reward, the rate-estimation account (Gallistel and Gibbon 2000): the learner
          expects one reward every 1/p tries and gives up once the unrewarded run is k times that, so tries to extinction
          = k/p: the number of omitted rewards needed is the same whatever p was.
   - ch5  effect size as two overlapping normal curves at distance d: U₃ = Φ(d), probability of superiority Φ(d/√2),
          overlap 2Φ(−|d|/2); r ↔ d by d = 2r/√(1 − r²).
   - ch6  child-driven effects. Standardised early difficulty D₀, spanking S with corr(D₀, S) = λ, later behaviour
          D₁ = ρ·D₀ + β·S + e. The raw slope of D₁ on S is ρλ + β; adjusting for D₀ measured with reliability R gives the
          exact two-regressor least-squares slope.
   Every parameter is chosen for the model unless a comment names a source; BRIEF.md lists the sources.
   UMD: window.DisciplineModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.DisciplineModels = factory();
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
  function PhiInv(p) { let lo = -9, hi = 9; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (Phi(m) < p) lo = m; else hi = m; } return (lo + hi) / 2; }
  function simpson(f, a, b, n) { n = n || 800; if (n % 2) n++; const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; }

  /* ───────── ch1: punish the worst day ───────── */
  const CH1 = { rho: 0.5, c: 1 };
  function regress(P) {
    const rho = P.rho != null ? P.rho : CH1.rho, c = P.c != null ? P.c : CH1.c;
    const tail = 1 - Phi(c), mToday = phi(c) / tail, mNext = rho * mToday;
    const s = Math.sqrt(Math.max(1e-12, 1 - rho * rho));
    // P(z2 < z1 | z1 > c), z2 | z1 ~ N(ρ z1, 1 − ρ²)
    const better = simpson(z => phi(z) * Phi((z - rho * z) / s), c, c + 10, 2000) / tail;
    return { share: tail, mToday, mNext, drop: mToday - mNext, better, perWeek: 7 * tail };
  }
  // a seeded diary of n days, AR(1) with lag-1 correlation ρ
  function diary(P, n, seed) {
    const rho = P.rho != null ? P.rho : CH1.rho, r = rng(seed || 11), s = Math.sqrt(1 - rho * rho);
    const z = [gauss(r)]; for (let i = 1; i < n; i++) z.push(rho * z[i - 1] + s * gauss(r));
    return z;
  }

  /* ───────── ch2: matching ───────── */
  // Strict matching (Herrnstein 1961): share of behaviour = share of reinforcers obtained. Applied round after round with
  // reinforcers earned in proportion to use, s' = s·pW / (s·pW + (1 − s)·pA): the odds of whining multiply by pW/pA each
  // round (the discrete replicator map). The round-by-round use is the page's construction; pW, pA, s0 are illustrative.
  const CH2 = { pW: 0.3, pA: 0.2, s0: 0.1 };
  const p2 = P => ({ pW: P.pW != null ? P.pW : CH2.pW, pA: P.pA != null ? P.pA : CH2.pA, s0: P.s0 != null ? P.s0 : CH2.s0 });
  function matchNext(s, P) { const { pW, pA } = p2(P); const R1 = s * pW, R2 = (1 - s) * pA; return R1 + R2 > 0 ? R1 / (R1 + R2) : s; }
  function matchPath(P, rounds) { const Q = p2(P); const out = [Q.s0]; let s = Q.s0; for (let i = 0; i < rounds; i++) { s = matchNext(s, Q); out.push(s); } return out; }
  // closed form: odds_t = odds_0 · (pW/pA)^t; rounds until the share of whining first reaches `share`
  function matchRounds(P, share) {
    const { pW, pA, s0 } = p2(P); if (pW <= pA) return Infinity;
    const o0 = s0 / (1 - s0), oT = share / (1 - share);
    return Math.log(oT / o0) / Math.log(pW / pA);
  }
  // reinforcers per 10 conflicts in round t, and the share they make up
  function matchTally(P, t) { const { pW, pA } = p2(P); const s = matchPath(P, t)[t]; return { s, rW: 10 * s * pW, rA: 10 * (1 - s) * pA, rShare: s * pW / (s * pW + (1 - s) * pA) }; }

  /* ───────── ch3: two learners ───────── */
  const CH3 = { g: 0.7, r: 0.4, p: 0, x0: 0.25, y0: 0.5 }; // illustrative, not fitted
  function coField(x, y, P) {
    const g = P.g != null ? P.g : CH3.g, r = P.r != null ? P.r : CH3.r, p = P.p != null ? P.p : CH3.p;
    const Y = (1 - p) * y;
    return [x * (1 - x) * (Y - r), (1 - p) * y * (1 - y) * (g - (1 - x))];
  }
  function coStep(x, y, P, h) { // RK4
    const k1 = coField(x, y, P), k2 = coField(x + h / 2 * k1[0], y + h / 2 * k1[1], P), k3 = coField(x + h / 2 * k2[0], y + h / 2 * k2[1], P), k4 = coField(x + h * k3[0], y + h * k3[1], P);
    return [clamp(x + h / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]), 0, 1), clamp(y + h / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]), 0, 1)];
  }
  function coPath(x0, y0, P, T, h) {
    h = h || 0.1; T = T || 400; const pts = [[x0, y0]]; let x = x0, y = y0;
    for (let t = 0; t < T; t += h) { [x, y] = coStep(x, y, P, h); pts.push([x, y]); }
    return pts;
  }
  // where a start ends: 'co' (x→1, y→1), 'calm' (x→0), or 'mid'
  // integrate until the pair is within 0.02 of a corner (or time runs out); the corners are the only stable rest points
  function coEnd(x0, y0, P) {
    let x = x0, y = y0;
    for (let i = 0; i < 40000; i++) {
      [x, y] = coStep(x, y, P, 0.25);
      if (x > 0.98 && y > 0.98) return 'co';
      if (x < 0.02 && y < 0.98) return 'calm';
    }
    return x > 0.5 ? 'co' : 'calm';
  }
  function coBasin(P, n) { // share of an n×n grid of interior starts that ends in the coercive corner
    n = n || 21; let k = 0;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (coEnd((i + 0.5) / n, (j + 0.5) / n, P) === 'co') k++;
    return k / (n * n);
  }
  // linearised stability of the corners: (1,1) is stable iff (1 − p) > r and g > 0; (0,0) iff r > 0 and g < 1
  function coCorners(P) {
    const g = P.g != null ? P.g : CH3.g, r = P.r != null ? P.r : CH3.r, p = P.p != null ? P.p : CH3.p;
    // eigenvalues at (1,1): ∂ẋ/∂x = −(Y − r) = −((1 − p) − r), ∂ẏ/∂y = −(1 − p)(g − 0) ; at (0,0): (0 − r), (1 − p)(g − 1)
    return { co: { ex: -((1 - p) - r), ey: -(1 - p) * g, stable: (1 - p) > r && g > 0 },
             calm: { ex: -r, ey: (1 - p) * (g - 1), stable: r > 0 && g < 1 } };
  }
  // interior rest point (a saddle) when it exists: x* = 1 − g, y* = r/(1 − p)
  function coSaddle(P) {
    const g = P.g != null ? P.g : CH3.g, r = P.r != null ? P.r : CH3.r, p = P.p != null ? P.p : CH3.p;
    const y = r / (1 - p); return y < 1 ? { x: 1 - g, y } : null;
  }
  // holding the line at least this often makes escalation never pay: (1 − p) < r
  const coHoldThreshold = P => 1 - (P.r != null ? P.r : CH3.r);

  /* ───────── ch4: extinction after intermittent reward ───────── */
  const CH4 = { k: 3, n: 30 }; // k (omitted rewards before quitting) illustrative; Gallistel 2012 Fig. 2B: constant across p
  const extinctTries = (p, k) => (k == null ? CH4.k : k) / p;
  // a seeded run: n rewarded-phase tries with probability p, then extinction until the unrewarded run exceeds k / p̂
  function extinctRun(p, P, seed) {
    const k = P.k != null ? P.k : CH4.k, n = P.n || 30, r = rng(seed || 5);
    const tries = []; let got = 0;
    for (let i = 0; i < n; i++) { const w = r() < p; if (w) got++; tries.push(w ? 1 : 0); }
    const pHat = Math.max(got, 1) / n; const quit = Math.ceil(k / pHat);
    return { tries, pHat, quit };
  }

  /* ───────── ch5: what an effect size means ───────── */
  // presets: Gershoff & Grogan-Kaylor 2016 (d = 0.33, CI 0.29–0.38); Ferguson 2013 partial r = .07; Leijten et al. 2019
  // programme effects by level (universal −0.21, selective −0.27, indicated −0.55, treatment −0.69; shown as sizes)
  const CH5 = { sp: 0.33, spLo: 0.29, spHi: 0.38, fergAdj: 0.07, fergRaw: 0.14, uni: 0.21, sel: 0.27, ind: 0.55, cli: 0.69, abuseSp: 0.25, abuse: 0.38 };
  const overlap = d =>({ u3: Phi(d), ps: Phi(d / Math.SQRT2), ovl: 2 * Phi(-Math.abs(d) / 2), per100: 100 * (Phi(d) - 0.5) });
  const rToD = r => 2 * r / Math.sqrt(1 - r * r);
  const dToR = d => d / Math.sqrt(d * d + 4);

  /* ───────── ch6: child-driven effects ───────── */
  // Ferguson 2013 (Clin Psychol Rev 33(1), abstract): spanking and later externalising, bivariate r = .14, partial r = .07
  // controlling for time-1 externalising. The stability s (correlation of earlier and later problems) is the reader's.
  const CH6 = { rRaw: 0.14, rPart: 0.07, s: 0.6, rel: 1 };
  const partialR = (rxy, rxz, ryz) => (rxy - rxz * ryz) / Math.sqrt((1 - rxz * rxz) * (1 - ryz * ryz));
  // λ = corr(spanking, earlier problems) implied by the two published correlations and an assumed stability s
  function fitLam(rRaw, rPart, s) {
    let lo = -0.999, hi = 0.999; // partialR(rRaw, λ, s) falls as λ rises on the relevant range
    for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (partialR(rRaw, m, s) > rPart) lo = m; else hi = m; }
    return (lo + hi) / 2;
  }
  // P: s = observed stability, rel = reliability of the earlier measure. Observed λ and s are attenuated by √rel.
  function adjust(P) {
    const s = P.s != null ? P.s : CH6.s, rel = P.rel != null ? P.rel : CH6.rel, rRaw = CH6.rRaw, rPart = CH6.rPart;
    const lamObs = fitLam(rRaw, rPart, s), k = Math.sqrt(rel);
    const lam = lamObs / k, sT = s / k;
    const ok = Math.abs(lam) < 0.999 && sT < 0.999;
    const partTrue = ok ? partialR(rRaw, lam, sT) : NaN;
    // standardised structural slopes with the true earlier problems held fixed: D1 = ρ·D0 + β·S + e
    const beta = ok ? (rRaw - lam * sT) / (1 - lam * lam) : NaN, rho = ok ? (sT - lam * rRaw) / (1 - lam * lam) : NaN;
    return { lamObs, lam, sT, ok, rRaw, rPartObs: partialR(rRaw, lamObs, s), partTrue, beta, rho, shrink: 1 - rPart / rRaw, shrinkTrue: ok ? 1 - partTrue / rRaw : NaN };
  }
  // a seeded cohort drawn from the fitted structure (true earlier problems, spanking, later problems)
  function cohort(P, n, seed) {
    const A = adjust(P), r = rng(seed || 3), out = [];
    if (!A.ok) return out;
    const vE = Math.max(0.01, 1 - (A.rho * A.rho + A.beta * A.beta + 2 * A.rho * A.beta * A.lam));
    for (let i = 0; i < n; i++) {
      const d0 = gauss(r), s = A.lam * d0 + Math.sqrt(1 - A.lam * A.lam) * gauss(r);
      out.push({ d0, s, d1: A.rho * d0 + A.beta * s + Math.sqrt(vE) * gauss(r) });
    }
    return out;
  }

  return { rng, gauss, fmt, clamp, phi, Phi, PhiInv, simpson,
    CH1, regress, diary, CH2, matchNext, matchPath, matchRounds, matchTally,
    CH3, coField, coStep, coPath, coEnd, coBasin, coSaddle, coHoldThreshold, coCorners,
    CH4, extinctTries, extinctRun, CH5, overlap, rToD, dToR, CH6, partialR, fitLam, adjust, cohort };
});
