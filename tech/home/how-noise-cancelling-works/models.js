/* How noise cancelling works: the page's models as pure functions (UMD: page + node tests).
   No visible text here; every label lives in content.<lang>.md.
   Units: frequency in Hz, time in s (names ending in Us: microseconds), length in m, levels in dB.
   Reductions are positive when the sound gets quieter. Sources for every constant are listed in BRIEF.md. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.NoiseModels = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function fmt(x, d) {
    d = d == null ? 0 : d;
    if (!isFinite(x)) return String(x);
    const s = Math.abs(x).toFixed(d), parts = s.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (x < 0 && Number(s) !== 0 ? '−' : '') + parts.join('.');
  }
  const PI = Math.PI, SOUND = 343; // m/s, the value the sound-waves lesson uses
  const dB = r => 20 * Math.log10(r), undB = d => Math.pow(10, d / 20);

  /* ── ch1–ch3: one wave plus an imperfect opposite copy ──
     noise cos(ωt), copy −g·cos(ωt − φ): what is left has size |1 − g e^(−jφ)| */
  const residual = (g, phi) => Math.sqrt(Math.max(0, 1 + g * g - 2 * g * Math.cos(phi)));
  const phase = (f, tau) => 2 * PI * f * tau;
  const reduction = (f, tau, g) => -dB(Math.max(1e-6, residual(g == null ? 1 : g, phase(f, tau))));
  const phaseFor = d => 2 * Math.asin(undB(-d) / 2);           // radians, perfect size
  const freqFor = (d, tau) => phaseFor(d) / (2 * PI * tau);    // highest f that still gets d dB, perfect size
  const breakEven = tau => 1 / (6 * tau);                      // copy as loud as the noise: 60° late
  const quietRadius = (d, f) => phaseFor(d) / (2 * PI) * (SOUND / f) / 2; // copy from the opposite side: path changes by 2 × step

  /* Active insertion loss in 1/3-octave bands, three over-ear headphones, artificial head in a reverberation chamber
     (Zatorska, Łuczyński, Bartnik 2024, Acoustics 6(4), tables 1–3, https://www.mdpi.com/2624-599X/6/4/60 ;
     used under CC BY 4.0, https://creativecommons.org/licenses/by/4.0/ ; values copied from the tables and redrawn as dots). Only bands above 3 dB are listed there. [Hz, dB] */
  const MEASURED = {
    a: [[50, 26.4], [63, 21.7], [80, 18.4], [100, 20.3], [125, 19.8], [160, 24.4], [200, 17.7], [250, 13.7], [315, 11.7], [400, 13.0], [500, 12.2], [630, 9.9], [800, 8.1], [1000, 3.5]],
    b: [[50, 19.9], [63, 19.0], [80, 20.7], [100, 26.5], [125, 25.8], [160, 30.3], [200, 29.7], [250, 24.4], [315, 19.5], [400, 19.7], [500, 17.2], [630, 8.2]],
    c: [[50, 4.9], [63, 12.1], [80, 13.1], [100, 14.1], [125, 15.5], [160, 15.7], [200, 9.6], [250, 7.6]]
  };
  const SETTLE = { min: 6.7, max: 94.7 }; // ms, smallest and largest convergence time in the same three tables
  // mean absolute difference between the two-number model and one headphone's bands
  const misfit = (key, tau, g) => MEASURED[key].reduce((s, [f, d]) => s + Math.abs(reduction(f, tau, g) - d), 0) / MEASURED[key].length;
  // smallest misfit the two sliders can reach (their own grid), computed once per headphone
  const best = {};
  function bestFit(key) {
    if (best[key] == null) { let b = Infinity; for (let t = 20; t <= 400; t += 2) for (let g = 50; g <= 100; g++) b = Math.min(b, misfit(key, t * 1e-6, g / 100)); best[key] = b; }
    return best[key];
  }
  const D3 = { tau: 100e-6, g: 0.9 };

  /* ── ch4: the cone's share inside the cup ── */
  const GP = 1.4 * 101325; // adiabatic stiffness of air, Pa
  function cup(o) {
    const p = Object.assign({ V: 100e-6, spl: 94, dia: 0.04 }, o);
    const pr = 20e-6 * undB(p.spl), dV = p.V * pr / GP, area = PI * p.dia * p.dia / 4;
    return { p: pr, dV, move: dV / area, energy: p.V * pr * pr / (2 * GP) };
  }

  /* ── ch6: feedback loop, microphone beside the ear ──
     L(f) = K · 1/(1 + jf/f0) · e^(−j2πfτ);  what is left = |1/(1 + L)| */
  const LOOP = { k: 20, tau: 100e-6, f0: 50 };
  function loopAt(f, P) {
    const a = 1 / (1 + (f / P.f0) ** 2), re0 = P.k * a, im0 = -P.k * a * f / P.f0, th = -2 * PI * f * P.tau, c = Math.cos(th), s = Math.sin(th);
    return { re: re0 * c - im0 * s, im: re0 * s + im0 * c };
  }
  function sens(f, P) { const l = loopAt(f, P); return 1 / Math.hypot(1 + l.re, l.im); }
  // frequency where the loop is exactly half a turn late, and the largest gain it can stand
  function loopLimit(P) {
    let a = 1e-6, b = 1 / (2 * P.tau);
    for (let i = 0; i < 100; i++) { const m = (a + b) / 2; if (2 * PI * m * P.tau + Math.atan(m / P.f0) < PI) a = m; else b = m; }
    const f = (a + b) / 2; return { f, k: Math.hypot(1, f / P.f0) };
  }
  function loop(o) {
    const P = Object.assign({}, LOOP, o), lim = loopLimit(P), stable = P.k < lim.k;
    let peak = 0, fPeak = 0, fZero = null;
    for (let f = 20; f <= 20000; f *= 1.004) { const s = sens(f, P); if (s > peak) { peak = s; fPeak = f; } if (fZero == null && s >= 1) fZero = f; }
    return { stable, limit: lim, margin: dB(lim.k / P.k), low: -dB(sens(100, P)), peak: dB(peak), fPeak, fZero };
  }
  // time-stepped version of the same loop: cone pressure x, ear pressure e = d − x, one short knock at t = 0
  function loopSim(o, T, dt) {
    const P = Object.assign({}, LOOP, o); T = T || 0.02; dt = dt || 2e-6;
    const n = Math.round(T / dt), nd = Math.max(1, Math.round(P.tau / dt)), e = new Float64Array(n), w0 = 2 * PI * P.f0;
    let x = 0; const decay = Math.exp(-w0 * dt);
    for (let i = 0; i < n; i++) {
      const t = i * dt, d = t < 1e-4 ? 1 : 0;
      e[i] = Math.max(-1e9, Math.min(1e9, d - x));
      const late = i >= nd ? e[i - nd] : 0; x = x * decay + P.k * late * (1 - decay);
    }
    return { e, dt };
  }
  // ∫ ln|S| df split into the quieter part and the louder part (linear frequency axis)
  function waterbed(o, F, df) {
    const P = Object.assign({}, LOOP, o); let down = 0, up = 0; F = F || 400000; df = df || 2;
    for (let f = df / 2; f < F; f += df) { const v = Math.log(sens(f, P)) * df; if (v < 0) down -= v; else up += v; }
    return { down, up };
  }

  /* ── ch7: a filter that teaches itself (normalised LMS) ──
     The outside microphone hears x; the shell turns it into d = p * x at the ear. The controller only has x from
     `late` samples ago (late = 0: just in time). It keeps `taps` weights and nudges them after every sample. */
  const FS = 16000;
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function gauss(r) { return () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * PI * r()); }
  const AR = 0.9;
  function noise(kind, n, seed) {
    const r = rng(seed || 7), g = gauss(r), x = new Float64Array(n);
    if (kind === 'hum') { for (let i = 0; i < n; i++) { const t = i / FS; x[i] = Math.sin(2 * PI * 150 * t) + 0.6 * Math.sin(2 * PI * 300 * t + 1) + 0.3 * Math.sin(2 * PI * 450 * t + 2) + 0.01 * g(); } }
    else if (kind === 'rumble') { let q = 0; const s = Math.sqrt(1 - AR * AR); for (let i = 0; i < n; i++) { q = AR * q + s * g(); x[i] = q; } }
    else { for (let i = 0; i < n; i++) x[i] = g(); } // hiss
    return x;
  }
  const SHELL = [0.5, 0.3, 0.15, 0.05], SELF = 0.003; // SELF: the machine's own faint noise, about 50 dB down
  const LMS = { kind: 'rumble', late: 1, mu: 0.02, taps: 16, secs: 2, path: SHELL };
  function adapt(o) {
    const P = Object.assign({}, LMS, o), n = Math.round(P.secs * FS), x = noise(P.kind, n, P.seed), w = new Float64Array(P.taps), L = P.taps;
    const own = gauss(rng(99)), win = Math.round(0.02 * FS), curve = []; let sd = 0, se = 0, c = 0, td = 0, te = 0;
    for (let i = 0; i < n; i++) {
      let d = 0; for (let k = 0; k < P.path.length; k++) if (i >= k) d += P.path[k] * x[i - k];
      let y = 0, pw = 1e-3; for (let k = 0; k < L; k++) { const j = i - P.late - k; if (j < 0) break; y += w[k] * x[j]; pw += x[j] * x[j]; }
      const e = d - y + SELF * own(), s = P.mu * e / pw;
      for (let k = 0; k < L; k++) { const j = i - P.late - k; if (j < 0) break; w[k] += s * x[j]; }
      sd += d * d; se += e * e; c++;
      if (i >= n * 0.75) { td += d * d; te += e * e; }
      if (c === win) { curve.push([(i + 1) / FS, 10 * Math.log10(sd / Math.max(se, 1e-12))]); sd = se = 0; c = 0; }
    }
    return { curve, w: Array.from(w), final: 10 * Math.log10(td / Math.max(te, 1e-12)) };
  }
  // best possible reduction for first-order noise when the copy is `late` samples behind and the path is a pure delay
  // (Zhang & Qiu, eq. 8)
  const arBound = (a, late) => -10 * Math.log10(1 - Math.pow(a, 2 * late));

  /* ── ch8: whole headphone, octave bands. All spectra and shell values are the page's own illustration ── */
  const OCT = [63, 125, 250, 500, 1000, 2000, 4000, 8000];
  const SOUNDS = {
    cabin: [82, 82, 78, 72, 66, 60, 52, 45],
    voice: [40, 50, 58, 60, 54, 49, 44, 39],
    hiss: [30, 32, 36, 42, 50, 58, 62, 60]
  };
  const FIT = {
    good: { shell: [0, 2, 6, 12, 20, 26, 31, 32], g: 0.9 },
    loose: { shell: [0, 0, 1, 4, 9, 15, 20, 22], g: 0.65 }
  };
  function aWeight(f) {
    const q = f * f, r = 12194 ** 2 * q * q / ((q + 20.6 ** 2) * Math.sqrt((q + 107.7 ** 2) * (q + 737.9 ** 2)) * (q + 12194 ** 2));
    return dB(r) + 2.0;
  }
  const dBA = L => 10 * Math.log10(L.reduce((s, v, i) => s + Math.pow(10, (v + aWeight(OCT[i])) / 10), 0));
  const WORN = { sound: 'cabin', fit: 'good', on: true, tau: 100e-6 };
  function worn(o) {
    const P = Object.assign({}, WORN, o), fit = FIT[P.fit];
    const active = OCT.map(f => P.on ? Math.max(0, reduction(f, P.tau, fit.g)) : 0); // the design stops where it would add noise
    const out = SOUNDS[P.sound], ear = out.map((v, i) => v - fit.shell[i] - active[i]);
    const a = dBA(out), b = dBA(ear);
    return { shell: fit.shell, active, out, ear, before: a, after: b, drop: a - b };
  }
  // how far the voice stands above the cabin (dBA difference; negative: buried)
  const voiceOver = o => worn(Object.assign({}, o, { sound: 'voice' })).after - worn(Object.assign({}, o, { sound: 'cabin' })).after;

  /* ── ch9: transparency: leaked sound (leakDb below) plus a full-size copy τ later ── */
  const notch = tau => 1 / (2 * tau);
  const ripple = leakDb => { const a = undB(-leakDb); return dB((1 + a) / (1 - a)); }; // peak to dip
  /* ── ch10: equal-energy rule, 3 dB per halving ── */
  const hours = (L, ref, h) => (h || 40) * Math.pow(2, ((ref || 80) - L) / 3);

  return {
    fmt, SOUND, dB, undB, residual, phase, reduction, phaseFor, freqFor, breakEven, quietRadius,
    MEASURED, SETTLE, misfit, bestFit, D3, cup, LOOP, loopAt, sens, loopLimit, loop, loopSim, waterbed,
    FS, AR, SHELL, LMS, noise, adapt, arBound, OCT, SOUNDS, FIT, aWeight, dBA, WORN, worn, voiceOver, notch, ripple, hours
  };
});
