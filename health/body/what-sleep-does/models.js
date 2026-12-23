/* What sleep does: the page's calculations. Recorded nights and brain waves are in data.js (Sleep-EDF, see its header).
   - ch1  counts on the 39 recorded nights: minutes per stage, cycles, what an earlier alarm removes.
   - ch2  the stage each of the 39 sleepers was in at a given minute, and the lengths of their cycles.
          Cycle rule (after Feinberg and Floyd 1979): at least 15 min without REM, then a REM period; REM ends when 15 min pass
          without REM; REM periods after the first must hold at least 5 min of REM. An unfinished last cycle without REM is dropped.
   - ch4  share of an epoch covered by big slow waves (0.5-2 Hz, at least 75 microvolts), and a watch: minutes per true stage times the published
          table of what three devices called each stage (Robbins et al. 2024, Sensors 24:6532, table 2; mean and SD across wearers).
   - ch7  Van Dongen, Rogers and Dinges 2003 (Sleep Biol Rhythms 1:5-13): lapses above baseline = a (need x day - sleep so far),
          need 8.2 h. Sleep per hour in bed is their sleep efficiency (97, 91, 84%). The slope a is OUR least-squares fit to
          points we read off their figure 1a.
   - ch9  two groups, healthy and ill, with different spreads of sleep length. Sleep has no effect on death unless the reader adds one.
          The spreads are OUR choice, tuned so that the default curve resembles Yin et al. 2017.
   UMD: window.SleepModels in the browser (needs window.SleepData), module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./data.js'));
  else root.SleepModels = factory(root.SleepData);
})(typeof self !== 'undefined' ? self : this, function (DATA) {
  'use strict';

  /* ───────── helpers ───────── */
  function fmt(x, d) {
    if (x == null || !isFinite(x)) return '—';
    d = d == null ? 0 : d;
    const s = Math.abs(x).toFixed(d);
    return (x < 0 && Number(s) !== 0 ? '-' : '') + s;
  }
  const mean = a => a.reduce((p, q) => p + q, 0) / a.length;
  const quant = (a, p) => { const s = a.slice().sort((x, y) => x - y), i = (s.length - 1) * p, k = Math.floor(i); return s[k] + (i - k) * ((s[k + 1] == null ? s[k] : s[k + 1]) - s[k]); };
  function Phi(z) {
    const x = Math.abs(z) / Math.SQRT2, t = 1 / (1 + 0.3275911 * x);
    const e = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
    return z >= 0 ? (1 + e) / 2 : (1 - e) / 2;
  }

  /* ───────── recorded nights ───────── */
  const ST = ['w', 'a', 'b', 'c', 'r']; // wake, N1, N2, N3, REM
  const expand = r => r.replace(/([wabcr])(\d*)/g, (m, c, n) => c.repeat(n ? Number(n) : 1));
  const NIGHTS = DATA.NIGHTS.map(([id, age, on, runs]) => ({ id, age, on, s: expand(runs) }));
  // minutes per stage in a string of 30-second epochs
  function minutes(s) { const o = { w: 0, a: 0, b: 0, c: 0, r: 0 }; for (const x of s) o[x] += 0.5; o.sleep = o.a + o.b + o.c + o.r; o.light = o.a + o.b; return o; }
  function cycles(s) {
    const out = [], L = s.length; let start = 0, i = 0;
    for (;;) {
      const r = s.indexOf('r', i); if (r < 0) break;
      if (r - start < 30) { i = r + 1; continue; }
      let last = r, rem = 0;
      for (let e = r; e < L && e - last <= 30; e++) if (s[e] === 'r') { last = e; rem++; }
      if (rem < 10 && out.length) { i = last + 1; continue; }
      out.push({ start: start / 2, rem: r / 2, end: (last + 1) / 2, len: (last + 1 - start) / 2 });
      start = i = last + 1;
    }
    return out;
  }
  const CYC = NIGHTS.map(n => cycles(n.s)), ALLCYC = CYC.flatMap(c => c.map(x => x.len));
  // an alarm `early` minutes before the recorded end
  function cut(k, early) {
    const n = NIGHTS[k], keep = n.s.slice(0, Math.max(0, n.s.length - early * 2)), full = minutes(n.s), kept = minutes(keep);
    const lost = q => (full[q] ? 1 - kept[q] / full[q] : 0);
    return { full, kept, total: n.s.length / 2, end: keep.length / 2, lost: { sleep: lost('sleep'), c: lost('c'), r: lost('r'), light: lost('light') } };
  }
  // the same cut on every night that lasted at least `min` minutes: pooled minutes
  function cutAll(early, min) {
    const ks = NIGHTS.map((n, k) => k).filter(k => NIGHTS[k].s.length / 2 >= (min || 0)), t = { sleep: [0, 0], c: [0, 0], r: [0, 0] };
    for (const k of ks) { const x = cut(k, early); for (const q in t) { t[q][0] += x.full[q]; t[q][1] += x.kept[q]; } }
    return { n: ks.length, sleep: 1 - t.sleep[1] / t.sleep[0], c: 1 - t.c[1] / t.c[0], r: 1 - t.r[1] / t.r[0] };
  }
  // share of all minutes of stage q that fall in the first, middle and last third of the night
  function thirds(q) {
    const c = [0, 0, 0]; let all = 0;
    for (const n of NIGHTS) for (let i = 0; i < n.s.length; i++) if (n.s[i] === q) { c[Math.floor(3 * i / n.s.length)]++; all++; }
    return c.map(x => x / all);
  }
  const PER = NIGHTS.map(n => minutes(n.s)), sum = q => PER.reduce((p, o) => p + o[q], 0);
  const STATS = {
    n: NIGHTS.length, people: new Set(NIGHTS.map(n => n.id.slice(3, 5))).size,
    share: { a: sum('a') / sum('sleep'), b: sum('b') / sum('sleep'), c: sum('c') / sum('sleep'), r: sum('r') / sum('sleep') },
    deep: PER.map(o => o.c), sleep: PER.map(o => o.sleep), rem: PER.map(o => o.r),
    cyc: { n: ALLCYC.length, med: quant(ALLCYC, 0.5), p10: quant(ALLCYC, 0.1), p90: quant(ALLCYC, 0.9), near: ALLCYC.filter(x => Math.abs(x - 90) <= 5).length / ALLCYC.length, per: quant(CYC.map(c => c.length), 0.5) },
  };
  // counts of cycle lengths in 10-minute bins from 20 to 210
  const HIST = Array.from({ length: 19 }, (_, i) => ALLCYC.filter(x => x >= 20 + i * 10 && x < 30 + i * 10).length);

  // a Markov chain with one fixed table of next-stage odds, counted from the same nights and run for a night of average length:
  // which share of its N3 falls in each third?
  const CHAIN = (() => {
    const n = {}; ST.forEach(a => { n[a] = {}; ST.forEach(b => { n[a][b] = 0; }); });
    for (const x of NIGHTS) for (let i = 1; i < x.s.length; i++) n[x.s[i - 1]][x.s[i]]++;
    const P = ST.map(a => { const all = ST.reduce((p, b) => p + n[a][b], 0); return ST.map(b => n[a][b] / all); });
    const L = Math.round(mean(NIGHTS.map(x => x.s.length))), c = [0, 0, 0]; let p = [0, 1, 0, 0, 0], all = 0;
    for (let i = 0; i < L; i++) { c[Math.floor(3 * i / L)] += p[3]; all += p[3]; p = ST.map((_, j) => p.reduce((q, v, k) => q + v * P[k][j], 0)); }
    return c.map(x => x / all);
  })();

  /* ───────── ch2: an alarm at minute t ───────── */
  // which stage each sleeper still asleep in the recording was in at minute t; `n` counts nights that lasted that long
  function at(t) {
    const o = { w: 0, a: 0, b: 0, c: 0, r: 0, n: 0 };
    for (const x of NIGHTS) { const q = x.s[Math.round(t * 2)]; if (q) { o[q]++; o.n++; } }
    return o;
  }

  /* ───────── ch4: epochs to score, and a watch ───────── */
  const bytes = b64 => {
    if (typeof Buffer !== 'undefined') return Array.from(new Int8Array(Buffer.from(b64, 'base64')));
    const s = atob(b64); return Array.from(s, ch => { const v = ch.charCodeAt(0); return v > 127 ? v - 256 : v; });
  };
  const EPOCHS = DATA.EPOCHS.map(([k, t, e, o, g]) => ({ k, t, eeg: bytes(e).map(v => v * 2), eog: bytes(o).map(v => v * 4), emg: g }));
  // Share of the 30 s covered by big slow waves: keep 0.5-2 Hz (Fourier bins 15..60 of a 30 s epoch at 50 Hz), split the result
  // into waves at its upward zero crossings, and add up the waves that swing at least 75 microvolts from bottom to top.
  function slowTime(x) {
    const N = x.length, y = new Float64Array(N);
    for (let k = 15; k <= 60; k++) {
      const w = 2 * Math.PI * k / N; let a = 0, b = 0;
      for (let i = 0; i < N; i++) { a += x[i] * Math.cos(w * i); b += x[i] * Math.sin(w * i); }
      a *= 2 / N; b *= 2 / N;
      for (let i = 0; i < N; i++) y[i] += a * Math.cos(w * i) + b * Math.sin(w * i);
    }
    let from = -1, big = 0;
    for (let i = 1; i < N; i++) if (y[i - 1] < 0 && y[i] >= 0) {
      if (from >= 0) { let lo = 0, hi = 0; for (let j = from; j < i; j++) { lo = Math.min(lo, y[j]); hi = Math.max(hi, y[j]); } if (hi - lo >= 75) big += i - from; }
      from = i;
    }
    return big / N;
  }
  const spread = x => { const m = mean(x); return Math.sqrt(mean(x.map(v => (v - m) * (v - m)))); };
  // Robbins et al. 2024, table 2. Columns: true stage (wake, light, deep, REM). Rows: what the device said. [mean %, SD %]
  const DEV = {
    oura: { w: [[68.6, 18.4], [7.4, 4.6], [0.1, 0.2], [5.8, 7.3]], light: [[19.0, 11.6], [78.2, 7.6], [19.9, 14.1], [17.8, 13.1]], c: [[2.6, 3.6], [8.5, 6.5], [79.5, 14.5], [0.4, 0.9]], r: [[9.7, 10.9], [6.0, 5.0], [0.5, 1.6], [76.0, 15.2]] },
    fitbit: { w: [[67.7, 23.1], [6.8, 4.2], [1.5, 1.6], [6.1, 4.5]], light: [[23.3, 18.8], [78.0, 9.0], [34.8, 20.4], [24.5, 20.9]], c: [[0.8, 2.9], [7.5, 5.8], [61.7, 21.1], [1.8, 5.3]], r: [[8.2, 15.3], [7.7, 6.6], [2.1, 6.9], [67.6, 23.3]] },
    apple: { w: [[52.4, 21.5], [4.2, 3.5], [0.3, 0.7], [1.4, 2.0]], light: [[37.2, 18.2], [86.1, 6.2], [48.3, 20.0], [15.8, 14.4]], c: [[1.0, 1.9], [2.1, 3.2], [50.5, 20.6], [0.2, 1.1]], r: [[9.4, 12.8], [7.6, 4.7], [0.9, 2.0], [82.6, 14.8]] },
  };
  const ROWS = ['w', 'light', 'c', 'r'];
  // a night of `true` minutes seen by `dev`: average report, spread across 2,000 simulated wearers, and how many reported-deep minutes were deep
  function watch(m, dev) {
    const D = DEV[dev], tv = ROWS.map(q => m[q]), avg = {}, lo = {}, hi = {};
    let seed = 7; const U = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
    const Z = () => Math.sqrt(-2 * Math.log(U())) * Math.cos(2 * Math.PI * U());
    const sims = { w: [], light: [], c: [], r: [] };
    for (let i = 0; i < 2000; i++) {
      // draw each cell for this wearer, keep it between 0 and 100%, then rescale each column to 100%
      const cell = ROWS.map(q => D[q].map(([a, s]) => Math.min(100, Math.max(0, a + s * Z()))));
      const col = tv.map((_, j) => cell[0][j] + cell[1][j] + cell[2][j] + cell[3][j]);
      ROWS.forEach((q, r) => sims[q].push(tv.reduce((p, t, j) => p + t * cell[r][j] / col[j], 0)));
    }
    ROWS.forEach(q => { avg[q] = tv.reduce((p, t, j) => p + t * D[q][j][0] / 100, 0); lo[q] = quant(sims[q], 0.05); hi[q] = quant(sims[q], 0.95); });
    return { truth: m, avg, lo, hi, precise: avg.c ? m.c * D.c[2][0] / 100 / avg.c : 0, found: D.c[2][0] / 100 };
  }

  /* ───────── ch5: power of a small two-group study ───────── */
  const power = (g, n) => { const d = g * Math.sqrt(n / 2); return 1 - Phi(1.959964 - d) + Phi(-1.959964 - d); };

  /* ───────── ch7: two weeks of short nights ───────── */
  const VD = {
    need: 8.2, days: 14, eff: { 4: 0.97, 6: 0.91, 8: 0.84 },
    // group means in lapses per test above baseline, read by eye off figure 1a (about ±0.3)
    obs: { 4: [1.4, 2.0, 3.3, 4.4, 4.7, 6.2, 9.9, 9.9, 11.5, 11.7, 12.9, 14.9, 15.3, 13.9], 6: [1.4, 1.4, 2.7, 3.5, 4.2, 4.2, 6.7, 5.3, 7.2, 7.7, 7.6, 10.7, 9.3, 11.2], 8: [0, 0, -0.3, 0.7, 0.2, 0.6, 1.7, 1.1, 1.9, 1.5, 1.8, 3.2, 4.4, 4.2] },
  };
  const effAt = h => (h <= 6 ? VD.eff[4] + (VD.eff[6] - VD.eff[4]) * (h - 4) / 2 : VD.eff[6] + (VD.eff[8] - VD.eff[6]) * (h - 6) / 2);
  const slept = h => h * effAt(h);
  const SLOPE = (() => { let xy = 0, xx = 0; for (const h of [4, 6, 8]) VD.obs[h].forEach((y, i) => { const x = (VD.need - slept(h)) * (i + 1); xy += x * y; xx += x * x; }); return xy / xx; })();
  function debt(o) {
    const P = Object.assign({ bed: 6, need: VD.need }, o), s = slept(P.bed), short = Math.max(0, P.need - s);
    const y = Array.from({ length: VD.days + 1 }, (_, d) => SLOPE * short * d);
    return { slept: s, short, total: short * VD.days, y, end: y[VD.days], day7: y[7] };
  }

  /* ───────── ch9: sleep length and death, with a hidden cause ───────── */
  const UC = { q: 0.15, m: 3, beta: 0, seen: 0, mh: 7.15, sh: 0.92, mi: 7.4, si: 1.15 };
  const nd = (x, m, s) => Math.exp(-(x - m) * (x - m) / (2 * s * s)) / s;
  function ucurve(o) {
    const P = Object.assign({}, UC, o), hs = Array.from({ length: 13 }, (_, i) => 4 + i / 2);
    const real = h => Math.pow(1 + P.beta, Math.max(0, 7 - h)); // the only true effect of sleep in this world
    const f = h => { const a = (1 - P.q) * nd(h, P.mh, P.sh), b = P.q * (1 - P.seen) * nd(h, P.mi, P.si); return { ill: b / (a + b), risk: (a + b * P.m) / (a + b) * real(h) }; };
    const r7 = f(7).risk, at = h => f(h).risk / r7;
    return { hs, rr: hs.map(at), real: hs.map(real), ill: hs.map(h => f(h).ill), at, ill7: f(7).ill, ill9: f(9).ill, real5: real(5) };
  }
  // Yin et al. 2017: 6% per hour below 7, 13% per hour above 7
  const yin = h => (h < 7 ? Math.pow(1.06, 7 - h) : Math.pow(1.13, h - 7));

  return { fmt, mean, quant, Phi, ST, NIGHTS, minutes, cycles, CYC, ALLCYC, cut, cutAll, thirds, STATS, HIST, at, EPOCHS, slowTime, spread, CHAIN, DEV, ROWS, watch, power, VD, effAt, slept, SLOPE, debt, UC, ucurve, yin };
});
