/* What stress does: the page's models.
   - ch2  a minimal hypothalamus-pituitary-adrenal (HPA) loop. H (CRH), A (ACTH) and C (cortisol) are relative to rest = 1.
            dH/dt = [(b + s(t))·F(C) - H]/tH,  dA/dt = [H·F(C) - A]/tA,  dC/dt = [A - C]/tC,  F(C) = 1/(1 + g·C²)
          Cortisol brakes the loop at two places (hypothalamus and pituitary). b is fixed so that rest is C = 1 at the
          default brake g = 1, i.e. b = (1 + 1)² = 4. A weaker brake therefore raises the resting level as well.
          Adrenaline is one first-order pool with a half-life of 2.5 minutes, driven by the same stressor.
   - ch4  the same loop, run for weeks, with a slow variable R (receptor sensitivity): the brake becomes g·R and
            dR/dt = (1 - R)/tR - k·max(0, C - 1)·R
   - ch3  cue model of arousal and performance (after Easterbrook 1959): drive 1 - e^(-a/2) rises with arousal a, while each
          cue the task needs stays inside the narrowing attention beam with probability q(a). A task with k cues scores
          drive·q^k. Second part: the chance that a three-group study finds its middle group on top.
   - ch6  yoked rats: two theories of helplessness, trial by trial (expected probabilities, no random numbers).
   - ch7  appraisal with worry that uses up resources: T = Phi((D - R + r·T)/s), followed up and down a ramp of D.
   - ch8  one unmeasured confounder: Ding & VanderWeele bounding factor, E-value, and the attributable fraction.
   Parameters are chosen for the model unless a comment says otherwise; BRIEF.md lists them.
   UMD: window.StressModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.StressModels = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* ───────── helpers ───────── */
  function fmt(x, d) {
    if (x == null || !isFinite(x)) return '—';
    d = d == null ? 0 : d;
    let s = Math.abs(x).toFixed(d);
    if (Number(s) === 0) return s;
    const [i, f] = s.split('.');
    s = i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : '');
    return (x < 0 ? '-' : '') + s;
  }
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  // standard normal cdf (Abramowitz & Stegun 7.1.26, error below 1.5e-7) and density
  function Phi(z) {
    const x = Math.abs(z) / Math.SQRT2, t = 1 / (1 + 0.3275911 * x);
    const e = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
    return z >= 0 ? (1 + e) / 2 : (1 - e) / 2;
  }
  const phi = z => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI);
  function bisect(f, a, b) { // f(a) and f(b) have opposite signs
    const fa = f(a);
    for (let i = 0; i < 100; i++) { const m = (a + b) / 2; if ((f(m) > 0) === (fa > 0)) a = m; else b = m; }
    return (a + b) / 2;
  }

  /* ───────── ch2: HPA loop ───────── */
  const HPA = { g: 1, b: 4, tH: 8, tA: 10, tC: 95, half: 2.5, s: 80, dur: 15, start: 30, end: 420 };
  const F = (C, g) => 1 / (1 + g * C * C);
  // resting level: C = b·F(C)²
  function rest(g, b) { b = b == null ? HPA.b : b; return bisect(C => C - b * Math.pow(F(C, g), 2), 0, b + 1); }
  function step(y, g, drive, h, P) { // midpoint (RK2)
    const f = (H, A, C) => { const q = F(C, g); return [(drive * q - H) / P.tH, (H * q - A) / P.tA, (A - C) / P.tC]; };
    const k1 = f(y[0], y[1], y[2]), k2 = f(y[0] + h / 2 * k1[0], y[1] + h / 2 * k1[1], y[2] + h / 2 * k1[2]);
    y[0] += h * k2[0]; y[1] += h * k2[1]; y[2] += h * k2[2];
  }
  function restState(g, b) { const C = rest(g, b), q = F(C, g); return [(b == null ? HPA.b : b) * q, C, C]; }
  // one stressor of size s lasting dur minutes from minute `start`; open = true cuts the feedback during the run
  function pulse(o) {
    const P = Object.assign({}, HPA, o), h = 0.25, y = restState(P.g, P.b), C0 = y[2], tE = P.half / Math.LN2;
    const frozen = F(C0, P.g);
    let E = 1; const t = [], C = [], Ad = [];
    let peak = C0, tPeak = 0, peakE = 1, back = null, backE = null;
    for (let i = 0; i * h <= P.end; i++) {
      const T = i * h - P.start;
      if (i % 4 === 0) { t.push(T); C.push(y[2]); Ad.push(E); }
      if (y[2] > peak) { peak = y[2]; tPeak = T; }
      peakE = Math.max(peakE, E);
      if (T > P.dur) {
        if (back == null && T > tPeak && y[2] <= C0 + (peak - C0) * 0.1 && peak > C0 * 1.001) back = T;
        if (backE == null && E <= 1 + (peakE - 1) * 0.1) backE = T;
      }
      const on = T >= 0 && T < P.dur ? P.s : 0;
      if (P.open) { // the brake stays at its resting value whatever cortisol does
        const q = frozen;
        y[0] += h * ((P.b + on) * q - y[0]) / P.tH; y[1] += h * (y[0] * q - y[1]) / P.tA; y[2] += h * (y[1] - y[2]) / P.tC;
      } else step(y, P.g, P.b + on, h, P);
      E += h * (1 + on / 8 - E) / tE;
    }
    return { t, C, E: Ad, C0, peak, tPeak, ratio: peak / C0, back, peakE, backE };
  }

  /* ───────── ch4: weeks of load on the same loop ───────── */
  const LOAD = { n: 6, off: 0, weeks: 6, rec: 6, g: 1, s: 80, dur: 15, gap: 120, tR: 7 * 1440, k: 1 / (8 * 1440) };
  // n stressors a day, `gap` minutes apart from 08:00, on 7 - off days a week, for `weeks` weeks, then `rec` quiet weeks
  function load(o) {
    const P = Object.assign({}, HPA, LOAD, o), h = 3, y = restState(P.g, P.b);
    let R = 1; const day = [], Cm = [], Rs = [];
    const days = (P.weeks + P.rec) * 7, per = 1440 / h;
    let Rmin = 1, back = null;
    for (let d = 0; d < days; d++) {
      const on = d < P.weeks * 7 && (d % 7) < 7 - P.off;
      let sum = 0;
      for (let i = 0; i < per; i++) {
        const m = i * h, since = m - 480, j = Math.floor(since / P.gap);
        const hit = on && since >= 0 && j < P.n && since - j * P.gap < P.dur;
        step(y, P.g * R, P.b + (hit ? P.s : 0), h, P);
        R += h * ((1 - R) / P.tR - P.k * Math.max(0, y[2] - 1) * R);
        sum += y[2];
      }
      day.push(d + 1); Cm.push(sum / per); Rs.push(R);
      if (R < Rmin) Rmin = R;
      if (d >= P.weeks * 7 && back == null && R >= 0.95) back = d + 1 - P.weeks * 7;
    }
    const e = P.weeks * 7 - 1, wk = a => a.slice(e - 6, e + 1).reduce((p, q) => p + q, 0) / 7;
    const Rend = Rs[e];
    return { day, C: Cm, R: Rs, Rend, Rmin, Cend: wk(Cm), first: Cm[0], back: P.n * (7 - P.off) === 0 ? 0 : back, perWeek: P.n * (7 - P.off),
      restEnd: rest(P.g * Rend), test0: pulse({ g: P.g }), test1: pulse({ g: P.g * Rend }) };
  }

  /* ───────── ch3: cues, arousal and small studies ───────── */
  const CUE = { k: 3, a0: 7, w: 1.1, tau: 2, lo: 2, mid: 5, hi: 8, n: 20, sd: 25 };
  const keep = a => 1 / (1 + Math.exp((a - CUE.a0) / CUE.w));
  const perf = (a, k) => 100 * (1 - Math.exp(-a / CUE.tau)) * Math.pow(keep(a), k);
  function peakArousal(k) { // golden-section on a unimodal curve
    let a = 0, b = 10; const r = (Math.sqrt(5) - 1) / 2;
    for (let i = 0; i < 80; i++) { const c = b - r * (b - a), d = a + r * (b - a); if (perf(c, k) > perf(d, k)) b = d; else a = c; }
    return (a + b) / 2;
  }
  // P(middle group's average is the highest), three groups with true means m and standard error se
  function midWins(m, se) {
    const N = 2000, L = 8; let s = 0;
    for (let i = 0; i <= N; i++) {
      const z = -L + 2 * L * i / N, x = m[1] + se * z, w = i === 0 || i === N ? 0.5 : 1;
      s += w * phi(z) * Phi((x - m[0]) / se) * Phi((x - m[2]) / se);
    }
    return s * 2 * L / N;
  }
  function cue(o) {
    const P = Object.assign({}, CUE, o), se = P.sd / Math.sqrt(P.n);
    const m = [P.lo, P.mid, P.hi].map(a => perf(a, P.k));
    const pk = peakArousal(P.k);
    return { m, se, peak: pk, best: perf(pk, P.k), win: midWins(m, se), nul: midWins([0, 0, 0], se) };
  }

  /* ───────── ch6: yoked rats, two theories ───────── */
  const YOKE = { n1: 60, n2: 30, aOld: 0.027, aK: 0.12, act0: 0.9, s: 0.08, beta: 4.1, th: 0.87 };
  // group: 'none' (no shocks on day 1), 'exec' (its action ends the shock), 'yoked' (same shocks, action does nothing)
  // theory 'old': passivity is learned. E = expectation that acting works, starts high, falls when acting fails; needs cortex.
  // theory 'new': passivity is the default reaction to prolonged shock; it builds up (S) unless control (K) is detected; the
  //   prefrontal cortex detects control and brakes S.
  function yoke(o) {
    const P = Object.assign({ theory: 'new', pfc: true }, YOKE, o), out = {};
    for (const grp of ['none', 'exec', 'yoked']) {
      let E = 1, S = 0, K = 0;
      const act = () => P.act0 * (P.theory === 'old' ? E : 1 / (1 + Math.exp(P.beta * (S - P.th))));
      const learn = (works, shocked) => {
        if (!shocked) return;
        const p = act();
        if (P.theory === 'old') { if (P.pfc) E += P.aOld * p * ((works ? 1 : 0) - E); }
        else {
          if (P.pfc) K += P.aK * p * ((works ? 1 : 0) - K);
          S += P.s * (1 - K) * (1 - S) - P.s * K * S;
        }
      };
      const d1 = [], d2 = [];
      for (let i = 0; i < P.n1; i++) { d1.push(act()); learn(grp === 'exec', grp !== 'none'); }
      const start = act();
      // day 2: a new box where one move works for everybody; share escaping on each trial
      for (let i = 0; i < P.n2; i++) { d2.push(act()); }
      out[grp] = { d1, start, fail: 1 - start, S, K, E };
    }
    return out;
  }

  /* ───────── ch7: appraisal with worry ───────── */
  const APP = { R: 60, r: 35, s: 8, D0: 0, D1: 100 };
  // exact tipping points: where dD/dT = 0 on D(T) = R - r·T + s·z(T), i.e. phi(z) = s/r; without a fold both are D(T = 1/2)
  function folds(P) {
    const q = P.r / (P.s * Math.sqrt(2 * Math.PI));
    if (q <= 1) return { tip: P.R - P.r / 2, free: P.R - P.r / 2 };
    const z = Math.sqrt(2 * Math.log(q)), at = v => P.R - P.r * Phi(v) + P.s * v;
    return { tip: at(-z), free: at(z) };
  }
  const settle = (D, T, P) => { for (let i = 0; i < 4000; i++) { const n = Phi((D - P.R + P.r * T) / P.s); if (Math.abs(n - T) < 1e-10) { T = n; break; } T = n; } return T; };
  function appraise(o) {
    const P = Object.assign({}, APP, o), D = [], up = [], down = [];
    let T = 0;
    for (let i = 0; i <= 400; i++) { const d = P.D0 + (P.D1 - P.D0) * i / 400; D.push(d); T = settle(d, T, P); up.push(T); }
    for (let i = 400; i >= 0; i--) { T = settle(D[i], T, P); down[i] = T; }
    const { tip, free } = folds(P);
    return { D, up, down, tip, free, gap: tip - free, crit: P.s * Math.sqrt(2 * Math.PI) };
  }

  /* ───────── ch8: how strong would a hidden cause have to be? ───────── */
  const CONF = { rr: 1.23, adj: 1.17, p: 0.15, a: 1.5, b: 1.5 };
  const bias = (a, b) => a * b / (a + b - 1);
  const eValue = rr => (rr < 1 ? eValue(1 / rr) : rr + Math.sqrt(rr * (rr - 1)));
  const paf = (rr, p) => p * (rr - 1) / (1 + p * (rr - 1));
  function conf(o) {
    const P = Object.assign({}, CONF, o), B = bias(P.a, P.b);
    return { B, left: P.rr / B, e: eValue(P.rr), paf: paf(P.rr, P.p), explained: P.rr / B <= 1 + 1e-9 };
  }

  return { fmt, clamp, Phi, phi, bisect, HPA, F, rest, pulse, LOAD, load, CUE, keep, perf, peakArousal, midWins, cue, YOKE, yoke, APP, appraise, CONF, bias, eValue, paf, conf };
});
