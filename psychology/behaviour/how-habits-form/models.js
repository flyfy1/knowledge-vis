/* How habits form, and why they are hard to break: the page's models.
   - ch1  goal-directed against habitual control after outcome devaluation. A cached (model-free) value
          Q(N) = v·(1 − (1 − α)^N) after N rewarded presses, and a goal-directed (model-based) value p·v_now that
          looks the outcome up at test. The two are mixed by their reliability, as in Daw, Niv and Dayan 2005:
          weight on the habit w = σ²_MB / (σ²_MB + σ²_MF(N)), σ²_MF(N) = s0 / (1 + κ·N). Tested in extinction (no
          outcomes, so the cached value is never corrected); press rate = logistic((V − θ)/τ). Devaluation sets
          v_now = 0. Every parameter TUNED; the qualitative result (devaluation works after short training, not
          after long training) is Adams 1982 / Dickinson 1985 in rats.
   - ch2  temporal-difference learning with a tapped delay line (Schultz, Dayan and Montague 1997): after the cue,
          states k = 0…K, reward 1 at k = K. δ_k = r_k + V[k+1] − V[k] (γ = 1), V[k] += α·δ_k. The cue arrives at an
          unpredictable time, so the state before it is worth 0 and δ at the cue = V[0]. TUNED: K = 6, α.
   - ch3  habit strength per person A(t) = 1 − e^(−c·t) (Lally et al. 2010 fitted a − b·e^(−c·t)); days to 95% of
          the plateau t95 = ln 20 / c. t95 is log-normal: median 66 days (Lally et al. 2010) and σ chosen so that
          18 and 254 days, the study's shortest and longest, sit at the 2.5th and 97.5th percentiles (an
          assumption of this page): σ = ln(254/18) / (2·1.96).
   - ch4  persistence in extinction under ratio schedules. A learner keeps pressing while the current run of
          unrewarded presses is still plausible under the schedule it was trained on, and quits at the first run
          length k with P(run ≥ k | training) < α (a change-detection reading of the "discrimination hypothesis").
          Random ratio n (every press pays with probability 1/n): P(run ≥ k) = (1 − 1/n)^k. Fixed ratio n: the run
          before a reward is always n − 1; remembered with scalar (Weber) noise W, P(run ≥ k) =
          1 − Φ((k − (n − 1)) / (W·(n − 1))) for n > 1; continuous reward (n = 1) quits after the first miss.
   - ch5  context and intention: P(act) = 1 − (1 − h·m)(1 − g); h habit strength, m how well today's context matches
          the one the habit was learned in, g the chance that intention alone produces the act. The share of the
          act that intention still controls is ∂P/∂g = 1 − h·m. In a new place m grows back along the ch3 curve:
          m(t) = m0 + (1 − m0)(1 − e^(−c·t)), c from the ch3 median.
   - ch6  friction in a logit choice: P(habit option) = 1 / (1 + e^(−(H − f_A + f_B)/τ)), τ = 1. H habit pull, f_A extra
          effort put on the habitual option, f_B effort removed from the alternative. All in the model's own units.
   UMD: window.HabitModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.HabitModels = factory();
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
  function Phi(x) { // erfc by the Numerical Recipes Chebyshev fit (fractional error < 1.2e-7)
    const z = Math.abs(x) / Math.SQRT2, t = 1 / (1 + 0.5 * z);
    const r = t * Math.exp(-z * z - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277)))))))));
    return x >= 0 ? 1 - r / 2 : r / 2;
  }
  function PhiInv(p) { let lo = -9, hi = 9; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (Phi(m) < p) lo = m; else hi = m; } return (lo + hi) / 2; }
  const logistic = x => 1 / (1 + Math.exp(-x));

  /* ───────── ch1: goal-directed vs habitual control, outcome devaluation ───────── */
  // TUNED: learning rate, reliability of each controller, response threshold and slope
  const CH1 = { alpha: 0.05, s0: 20, kappa: 0.1, sMB: 1, theta: 0.5, tau: 0.1, short: 30, long: 500 };
  function habitWeight(N, P) { P = Object.assign({}, CH1, P); const sMF = P.s0 / (1 + P.kappa * N); return P.sMB / (P.sMB + sMF); }
  function cached(N, P) { P = Object.assign({}, CH1, P); return 1 - Math.pow(1 - P.alpha, N); }
  function devalue(N, P) {
    P = Object.assign({}, CH1, P);
    const w = habitWeight(N, P), q = cached(N, P);
    const vCtrl = w * q + (1 - w) * 1, vDev = w * q + (1 - w) * 0;
    const rCtrl = logistic((vCtrl - P.theta) / P.tau), rDev = logistic((vDev - P.theta) / P.tau);
    return { w, q, vCtrl, vDev, rCtrl, rDev, ratio: rDev / rCtrl };
  }
  // the smallest training length at which the devalued group still presses at half the control rate
  function halfPoint(P) { let lo = 1, hi = 1e5; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (devalue(m, P).ratio < 0.5) lo = m; else hi = m; } return (lo + hi) / 2; }

  /* ───────── ch2: TD prediction error ───────── */
  const CH2 = { K: 6, alpha: 0.3, trials: 60 };
  // run n trials; return δ on trial n (index 0 = cue onset, 1…K+1 = steps after the cue; reward at the step into k = K)
  function td(n, P) {
    P = Object.assign({ omit: false }, CH2, P);
    const V = new Array(P.K + 2).fill(0); // V[0…K], V[K+1] = 0 after the trial
    let last = null;
    for (let tr = 1; tr <= n; tr++) {
      const omit = tr === n && P.omit;
      const d = new Array(P.K + 2).fill(0);
      d[0] = V[0]; // the pre-cue state is worth 0
      for (let k = 0; k <= P.K; k++) {
        const r = (k === P.K && !omit) ? 1 : 0;
        d[k + 1] = r + V[k + 1] - V[k];
        V[k] += P.alpha * d[k + 1];
      }
      last = { delta: d, V: V.slice(0, P.K + 1) };
    }
    return { delta: last.delta, V: last.V, cue: last.delta[0], reward: last.delta[P.K + 1] };
  }
  // first trial on which the cue response exceeds the reward response
  function tdCross(P) { for (let n = 1; n < 2000; n++) { const r = td(n, P); if (r.cue > r.reward) return n; } return Infinity; }

  /* ───────── ch3: how long a habit takes (Lally et al. 2010) ───────── */
  const LALLY = { median: 66, lo: 18, hi: 254 }; // days to 95% of the plateau (Lally et al. 2010, EJSP 40(6))
  const Z975 = 1.959964;
  const CH3 = { median: LALLY.median, sigma: Math.log(LALLY.hi / LALLY.lo) / (2 * Z975), n: 40, myth: 21, horizon: 300 };
  const rate = t95 => Math.log(20) / t95;
  const strength = (t, t95) => 1 - Math.exp(-rate(t95) * t);
  // share of people whose t95 is at most `day`
  function shareBy(day, P) { P = Object.assign({}, CH3, P); return Phi(Math.log(day / P.median) / P.sigma); }
  // the day by which a share q of people are there
  function dayFor(q, P) { P = Object.assign({}, CH3, P); return P.median * Math.exp(P.sigma * PhiInv(q)); }
  // a fixed sample of people (t95 in days), sorted
  function people(P, seed) {
    P = Object.assign({}, CH3, P);
    const r = rng(seed || 11), out = [];
    for (let i = 0; i < P.n; i++) out.push(P.median * Math.exp(P.sigma * gauss(r)));
    return out.sort((a, b) => a - b);
  }
  // automaticity at day t of the median person
  const medianStrength = (t, P) => strength(t, Object.assign({}, CH3, P).median);

  /* ───────── ch4: reinforcement schedules and persistence ───────── */
  const CH4 = { n: 10, alpha: 0.05, weber: 0.25, max: 400 };
  function survive(k, kind, P) { // P(run of unrewarded presses ≥ k | training schedule)
    P = Object.assign({}, CH4, P);
    if (kind === 'vr') return Math.pow(1 - 1 / P.n, k);
    if (P.n <= 1) return k <= 0 ? 1 : 0;
    return 1 - Phi((k - (P.n - 1)) / (P.weber * (P.n - 1)));
  }
  // presses in extinction before quitting: the first k with survive(k) < alpha
  function quitAt(kind, P) {
    P = Object.assign({}, CH4, P);
    for (let k = 1; k <= 100000; k++) if (survive(k, kind, P) < P.alpha) return k;
    return Infinity;
  }
  function schedules(P) { const fr = quitAt('fr', P), vr = quitAt('vr', P); return { fr, vr, ratio: vr / fr }; }

  /* ───────── ch5: context and intention ───────── */
  const CH5 = { h: 0.8, g: 0.1, m0: 0.2, days: 0 };
  const act = (h, m, g) => 1 - (1 - h * m) * (1 - g);
  const intentShare = (h, m) => 1 - h * m;
  // the new place becomes a cue only through doing the act there: m(t + 1) = m(t) + c·P(act on day t)·(1 − m(t)),
  // c the ch3 median rate, so a person who acts every day follows the ch3 curve
  function trajectory(P) {
    P = Object.assign({ horizon: 180 }, CH5, P);
    const c = rate(CH3.median), m = [P.m0], p = [];
    for (let d = 0; d < P.horizon; d++) { const pd = act(P.h, m[d], P.g); p.push(pd); m.push(m[d] + c * pd * (1 - m[d])); }
    p.push(act(P.h, m[P.horizon], P.g));
    return { m, p };
  }
  function context(P) {
    P = Object.assign({}, CH5, P);
    const T = trajectory(Object.assign({}, P, { horizon: Math.max(P.days, 1) }));
    const m = T.m[P.days];
    return { old: act(P.h, 1, P.g), now: act(P.h, m, P.g), m, shareOld: intentShare(P.h, 1), shareNow: intentShare(P.h, m) };
  }
  // days after a move until the cue match is back to a given level
  function daysToMatch(target, P) { const T = trajectory(Object.assign({ horizon: 2000 }, P)); for (let d = 0; d < T.m.length; d++) if (T.m[d] >= target) return d; return Infinity; }

  /* ───────── ch6: friction ───────── */
  const CH6 = { H: 1, fA: 0, fB: 0, tau: 1 };
  function pick(P) { P = Object.assign({}, CH6, P); return logistic((P.H - P.fA + P.fB) / P.tau); }
  function friction(P) {
    P = Object.assign({}, CH6, P);
    const before = pick(Object.assign({}, P, { fA: 0, fB: 0 })), after = pick(P);
    return { before, after, drop: before - after, slope: after * (1 - after) / P.tau };
  }

  return {
    rng, gauss, fmt, clamp, Phi, PhiInv, logistic,
    CH1, habitWeight, cached, devalue, halfPoint,
    CH2, td, tdCross,
    LALLY, CH3, rate, strength, shareBy, dayFor, people, medianStrength,
    CH4, survive, quitAt, schedules,
    CH5, act, intentShare, trajectory, context, daysToMatch,
    CH6, pick, friction,
  };
});
