/* What a smartwatch can measure: the page's models.
   - ch3  rhythm(): the strongest rhythm between 40 and 200 a minute in 8 s of an optical pulse signal (Hann window, power at every whole
          rate). Optionally the spectrum of the arm's motion, scaled to the same height, is subtracted first. pulse() makes a synthetic
          signal: heartbeat, arm swing and a little seeded noise. The same rhythm() runs on real excerpts (data.js).
   - ch4  rmssd() of beat intervals, exact; missed() deletes a detected beat, which merges two intervals; the filter drops intervals more
          than 20% away from the median. Timing jitter of sd j adds 6 j^2 to the expected square of RMSSD (derived in the tests).
   - ch6  energy(): true energy = 5 kcal per litre of oxygen; oxygen use rises in a line from rest to the personal maximum as heart rate
          rises from rest to the personal maximum. The watch reads heart rate perfectly but assumes average fitness and maximum rate.
   - ch8  cuffless(): calibrated estimate = cuff value + k (true - cuff value) + error. k = 0.66 for the upper number from Walzel 2026.
   - ch9  bayes(): exact counts of true and false alerts; repeat(): chance of one or more false alerts in m independent windows.
   - ch11 band(): error of an average over n nights when part of the error stays the same every night.
   Parameters without a source comment are chosen by the author and are sliders on the page.
   UMD: window.WatchModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.WatchModels = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  function fmt(x, d) {
    if (!isFinite(x)) return '—';
    let s = Math.abs(x).toFixed(d || 0); if (Number(s) === 0) s = (0).toFixed(d || 0);
    const [i, f] = s.split('.');
    return (x < 0 && Number(s) !== 0 ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : '');
  }
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function normals(n, seed) { const r = rng(seed), o = []; while (o.length < n) { const u = Math.sqrt(-2 * Math.log(1 - r())), v = 2 * Math.PI * r(); o.push(u * Math.cos(v), u * Math.sin(v)); } return o.slice(0, n); }
  const quant = (sorted, q) => { const p = (sorted.length - 1) * q, i = Math.floor(p); return sorted[i] + (sorted[Math.min(i + 1, sorted.length - 1)] - sorted[i]) * (p - i); };

  /* ───────── ch3: pulse and arm ───────── */
  const FS = 32, N = 256, R0 = 40, R1 = 200, RATES = Array.from({ length: R1 - R0 + 1 }, (_, i) => R0 + i);
  let TAB = null;
  function table() {
    if (TAB) return TAB;
    const w = Array.from({ length: N }, (_, i) => 0.5 - 0.5 * Math.cos(2 * Math.PI * i / (N - 1)));
    TAB = RATES.map(r => { const c = new Float64Array(N), s = new Float64Array(N); for (let i = 0; i < N; i++) { const p = 2 * Math.PI * r / 60 * i / FS; c[i] = Math.cos(p) * w[i]; s[i] = Math.sin(p) * w[i]; } return [c, s]; });
    return TAB;
  }
  // power at each rate, scaled so that the strongest is 1
  function spectrum(x) {
    let mu = 0; for (let i = 0; i < N; i++) mu += x[i] / N;
    const p = table().map(([c, s]) => { let a = 0, b = 0; for (let i = 0; i < N; i++) { const v = x[i] - mu; a += v * c[i]; b += v * s[i]; } return a * a + b * b; });
    const m = Math.max(...p) || 1; return p.map(v => v / m);
  }
  const top = p => { let k = 0; for (let i = 1; i < p.length; i++) if (p[i] > p[k]) k = i; return RATES[k]; };
  function rhythm(ppg, acc, sub) {
    const P = spectrum(ppg), A = spectrum(acc), S = sub ? P.map((v, i) => v - A[i]) : P;
    return { P, A, S, rate: top(S), cadence: top(A) };
  }
  // heartbeat: a main wave plus a smaller second harmonic; arm: the same recipe at the arm's rate; amplitude of the heartbeat = 1
  function pulse(P) {
    const p = Object.assign({ hr: 70, arm: 110, swing: 0.4, noise: 0.15, seed: 7 }, P || {}), g = normals(N, p.seed), ppg = [], acc = [];
    for (let i = 0; i < N; i++) {
      const t = i / FS, h = 2 * Math.PI * p.hr / 60 * t, a = 2 * Math.PI * p.arm / 60 * t + 1;
      const m = Math.sin(a) + 0.3 * Math.sin(2 * a + 0.5);
      ppg.push(Math.sin(h) + 0.35 * Math.sin(2 * h + 0.8) + p.swing * m + p.noise * g[i]); acc.push(m);
    }
    return { ppg, acc, p };
  }

  /* ───────── ch4: heart rate variability ───────── */
  const mean = a => a.reduce((p, q) => p + q, 0) / a.length;
  const median = a => { const s = a.slice().sort((p, q) => p - q); return quant(s, 0.5); };
  // keep: optional list of booleans; a difference counts only when both of its intervals are kept
  function rmssd(rr, keep) {
    let s = 0, n = 0;
    for (let i = 1; i < rr.length; i++) if (!keep || (keep[i] && keep[i - 1])) { s += (rr[i] - rr[i - 1]) ** 2; n++; }
    return n ? Math.sqrt(s / n) : NaN;
  }
  // miss beat number k (1 = the beat between interval 0 and interval 1): the two intervals become one
  function missed(rr, ks) {
    const o = rr.slice(); for (const k of ks.slice().sort((a, b) => b - a)) o.splice(k - 1, 2, o[k - 1] + o[k]);
    return o;
  }
  const near20 = rr => { const m = median(rr); return rr.map(v => Math.abs(v - m) <= 0.2 * m); };
  // m beats missed, spread evenly and never next to each other
  const spread = (n, m) => Array.from({ length: m }, (_, i) => Math.max(1, Math.round((i + 0.5) * n / m)));
  function hrv(rr, m, filter) {
    const at = m ? spread(rr.length, m) : [], seen = missed(rr, at), keep = filter ? near20(seen) : seen.map(() => true);
    return { seen, keep, at, truth: rmssd(rr), shown: rmssd(seen, keep), hrTrue: 60000 / mean(rr), hrShown: 60000 / mean(seen.filter((_, i) => keep[i])), dropped: keep.filter(v => !v).length };
  }
  const jitter = (r, j) => Math.sqrt(r * r + 6 * j * j);

  /* ───────── ch6: heart rate to energy ───────── */
  // men of Shcherbina 2017, table 1: VO2max 52.8 (sd 8.48, or 16%) ml/kg/min, 80.1 kg. Tanaka 2001: maximum heart rate 208 - 0.7 age.
  // Resting rate and the spread of maximum heart rate are the author's settings; 3.5 ml/kg/min at rest and 5 kcal per litre are the usual round figures.
  const EE = { age: 40, kg: 80, vo2: 52.8, vo2cv: 16, rest: 65, maxSd: 10, n: 4000 };
  const kcalMin = (hr, vo2max, hrmax, rest, kg) => { const f = clamp((hr - rest) / (hrmax - rest), 0, 1); return 5 * kg * (3.5 + f * (vo2max - 3.5)) / 1000; };
  const ZV = normals(EE.n, 21), ZH = normals(EE.n, 22);
  function energy(P) {
    const p = Object.assign({ hr: 135, min: 45, knows: false }, EE, P || {}), hm = 208 - 0.7 * p.age;
    const err = [], real = []; let watchAvg = kcalMin(p.hr, p.vo2, hm, p.rest, p.kg) * p.min;
    for (let i = 0; i < p.n; i++) {
      const v = Math.max(15, p.vo2 * (1 + p.vo2cv / 100 * ZV[i])), m = Math.max(p.hr + 5, hm + p.maxSd * ZH[i]);
      const t = kcalMin(p.hr, v, m, p.rest, p.kg) * p.min, w = p.knows ? kcalMin(p.hr, v, hm, p.rest, p.kg) * p.min : watchAvg;
      real.push(t); err.push(100 * (w - t) / t);
    }
    const s = real.slice().sort((a, b) => a - b), a = err.map(Math.abs).sort((x, y) => x - y);
    return { p, watch: watchAvg, real, lo: quant(s, 0.05), hi: quant(s, 0.95), med: quant(a, 0.5), off20: a.filter(v => v > 20).length / a.length };
  }
  // published energy errors, percent: Shcherbina 2017, medians of the best and the worst of seven devices
  const EEPUB = { lo: 27.4, hi: 92.6 };

  /* ───────── ch8: calibrated cuffless estimate ───────── */
  const BP = { k: 0.66, kd: 0.49, sdPub: 8.10, isoMean: 5, isoSd: 8 };
  function cuffless(P) {
    const p = Object.assign({ cal: 118, change: 24, k: BP.k, day: 7, err: 5 }, P || {});
    const tru = p.cal + p.change, est = p.cal + p.k * p.change;
    const sd = Math.hypot((1 - p.k) * p.day, p.err);
    return { p, tru, est, miss: tru - est, sd, pass: sd <= BP.isoSd };
  }

  // Walzel 2026 regressed (watch - cuff) on (cuff - calibration): slope 0.34, correlation 0.43, sd of the differences 8.10. If the watch were
  // perfect, cuff noise e alone would give the slope e^2 (1 + 1/m) / sd(x)^2, m = cuff readings averaged into the calibration. Solved for e.
  const cuffNoise = (m, slope = 0.34, r = 0.43, sdDiff = BP.sdPub) => { const sx = r * sdDiff / slope; return Math.sqrt(slope * sx * sx / (1 + 1 / m)); };

  /* ───────── ch9: alerts ───────── */
  function bayes(prev, se, sp, n) {
    n = n || 10000; const ill = n * prev, well = n - ill, tp = ill * se, fp = well * (1 - sp), fn = ill - tp, tn = well - fp;
    return { n, ill, well, tp, fp, fn, tn, alerts: tp + fp, ppv: tp / (tp + fp), missedIf: fn / (fn + tn) };
  }
  const repeat = (sp, m) => 1 - Math.pow(sp, m);
  const PRE = {
    bp: { prev: 0.314, se: 0.412, sp: 0.923 }, bp30: { prev: 0.14, se: 0.412, sp: 0.923 }, bp60: { prev: 0.45, se: 0.412, sp: 0.923 },
    af60: { prev: 0.0034, se: 124 / 140, sp: 290 / 292 }, af65: { prev: 0.0144, se: 124 / 140, sp: 290 / 292 }
  };
  // exact (Clopper-Pearson) 95% interval for x successes in n, by bisection on the binomial tail
  function exact(x, n) {
    const tail = (p, k) => { let s = 0, t = Math.pow(1 - p, n); for (let i = 0; i <= k; i++) { s += t; t *= (n - i) / (i + 1) * p / (1 - p); } return s; };
    const solve = (f, up) => { let a = 1e-9, b = 1 - 1e-9; for (let i = 0; i < 100; i++) { const m = (a + b) / 2; if (f(m) > 0.025 === up) a = m; else b = m; } return (a + b) / 2; };
    return [x ? solve(p => 1 - tail(p, x - 1), false) : 0, solve(p => tail(p, x), true)];
  }

  /* ───────── ch11: averaging ───────── */
  const band = (n, noise, fixed) => Math.hypot(fixed, noise / Math.sqrt(n));

  return { fmt, clamp, rng, normals, quant, FS, N, R0, R1, RATES, spectrum, rhythm, pulse, mean, median, rmssd, missed, near20, spread, hrv, jitter,
    EE, EEPUB, kcalMin, energy, BP, cuffless, cuffNoise, bayes, repeat, PRE, exact, band };
});
