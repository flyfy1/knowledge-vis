/* Why learning a language is hard for adults: the page's models. Every setting is this page's own unless a source is named.
   - ear    a /ra/-/la/ series made in the browser. Formant values: Ingvalson, Holt and McClelland 2012, "Synthesized speech
            stimuli" (PMC3538861): 16 steps, only the onset of the third formant changes, 1601 to 3400 Hz in equal mel steps.
            The labelling curve and its use of F3 are ours. Discrimination from labelling: label A, B and X, answer from the labels
            if A and B differ, otherwise guess; that gives 1/2 + (pA - pB)^2/2 (tests list every case).
   - voices a listener with two cues. Cue 2 carries only the habits of individual voices; cue 3 separates the sounds in every
            voice. Weights learn by the delta rule of logistic regression. Accuracy on voices never heard is exact.
   - words  coverage from a real frequency list (words.js, made by tools/words.py).
   - age    the learning curve of Hartshorne, Tenenbaum and Pinker 2018 (equations 1 and 2; change at 17.4 years is theirs; r, alpha
            and delta were not printed in the main text, so they are ours), against a rate that falls from birth.
   - read   how much reading it takes to meet the next thousand words a given number of times.
   UMD: window.LanguageModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./words.js'));
  else root.LanguageModels = factory(root.LangWords);
})(typeof self !== 'undefined' ? self : this, function (W) {
  'use strict';
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  function fmt(x, d) {
    if (!isFinite(x)) return '—';
    d = d == null ? 0 : d; let s = Math.abs(x).toFixed(d); if (Number(s) === 0) s = (0).toFixed(d);
    const [i, f] = s.split('.'); return (x < 0 && Number(s) !== 0 ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : '');
  }
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const gauss = R => { let s; return () => { if (s != null) { const v = s; s = null; return v; } const u = Math.sqrt(-2 * Math.log(1 - R())), a = 2 * Math.PI * R(); s = u * Math.sin(a); return u * Math.cos(a); }; };
  // normal distribution function (Abramowitz and Stegun 26.2.17, error below 1e-7)
  function Phi(z) { const t = 1 / (1 + 0.2316419 * Math.abs(z)), p = Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI) * t * (0.319381530 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429)))); return z >= 0 ? 1 - p : p; }

  /* ───────── ear ───────── */
  const EAR = { steps: 16, f3lo: 1601, f3hi: 3400, a: 3, b: 14, use: 1, mid: 8.5, slope: 1.1 };
  const mel = f => 2595 * Math.log10(1 + f / 700), hz = m => 700 * (10 ** (m / 2595) - 1);
  const f3At = k => hz(mel(EAR.f3lo) + (mel(EAR.f3hi) - mel(EAR.f3lo)) * (k - 1) / (EAR.steps - 1));
  // formant frequency at time t (ms from the start of the sound); hold, then a straight line to the vowel
  const glide = (t, a, b, hold, move) => t <= hold ? a : t >= hold + move ? b : a + (b - a) * (t - hold) / move;
  const tracks = k => [t => glide(t, 478, 705, 85, 95), t => glide(t, 1088, 1035, 85, 95), t => glide(t, f3At(k), 2530, 65, 115), () => 3850];
  const labelL = (k, use) => 1 / (1 + Math.exp(-EAR.slope * use * (k - EAR.mid)));
  const abx = (p, q) => 0.5 + (p - q) * (p - q) / 2;
  function ear(o) { const P = Object.assign({}, EAR, o || {}), pa = labelL(P.a, P.use), pb = labelL(P.b, P.use); return { P, fa: f3At(P.a), fb: f3At(P.b), pa, pb, hit: abx(pa, pb) }; }
  // chance of at least k right out of n by guessing
  function guess(k, n) { let s = 0; for (let i = k; i <= n; i++) { let c = 1; for (let j = 0; j < i; j++) c = c * (n - j) / (j + 1); s += c; } return s / 2 ** n; }
  // sound: a pulse train at 110 Hz through four resonators in parallel. only3 leaves the third formant alone.
  function synth(k, only3, rate) {
    const sr = rate || 22050, n = Math.round(0.32 * sr), out = new Float32Array(n), T = tracks(k), BW = [70, 100, 160, 250], G = [1, 0.75, 0.42, 0.12], y1 = [0, 0, 0, 0], y2 = [0, 0, 0, 0]; let ph = 1, g1 = 0, g2 = 0, last = 0;
    for (let i = 0; i < n; i++) {
      const ms = 1000 * i / sr; ph += 110 / sr; let x = 0; if (ph >= 1) { ph -= 1; x = 1; }
      g1 = x + 0.9 * g1; g2 = g1 + 0.6 * g2; const src = g2 - 0.7 * last; last = g2; let v = 0;
      for (let j = 0; j < 4; j++) {
        const c = -Math.exp(-2 * Math.PI * BW[j] / sr), b = 2 * Math.exp(-Math.PI * BW[j] / sr) * Math.cos(2 * Math.PI * T[j](ms) / sr), y = (1 - b - c) * src + b * y1[j] + c * y2[j]; y2[j] = y1[j]; y1[j] = y;
        if (!only3 || j === 2) v += (j % 2 ? -1 : 1) * G[j] * clamp(ms / [35, 70, 20, 125][j], 0, 1) * y;
      }
      out[i] = v * clamp(ms / 8, 0, 1) * clamp((320 - ms) / 40, 0, 1);
    }
    let e = 0, m = 0; for (const v of out) { e += v * v; m = Math.max(m, Math.abs(v)); } const s = Math.min(0.09 / Math.sqrt(e / n), 0.9 / m); for (let i = 0; i < n; i++) out[i] *= s; return out;
  }

  /* ───────── voices ───────── */
  const VOICE = { voices: 5, quirk: 1, d: 0.8, w2: 1.5, w3: 0.1, lr: 0.03, trials: 600, learners: 80 };
  const newVoice = (w2, w3, P) => Phi(w3 * P.d / Math.sqrt(w2 * w2 + w3 * w3 + w2 * w2 * P.quirk * P.quirk));
  const oldVoice = (w2, w3, s, P) => Phi((w2 * s + w3 * P.d) / Math.hypot(w2, w3));
  function train(o, seed) {
    const P = Object.assign({}, VOICE, o || {}), fresh = new Float64Array(P.trials + 1), same = new Float64Array(P.trials + 1);
    for (let l = 0; l < P.learners; l++) {
      const R = rng((seed || 1) * 7919 + l), N = gauss(R), S = Array.from({ length: P.voices }, () => P.quirk * N()); let w2 = P.w2, w3 = P.w3;
      for (let i = 0; i <= P.trials; i++) {
        fresh[i] += newVoice(w2, w3, P) / P.learners; same[i] += S.reduce((t, s) => t + oldVoice(w2, w3, s, P), 0) / P.voices / P.learners; if (i === P.trials) break;
        const y = R() < 0.5 ? -1 : 1, s = S[Math.floor(R() * P.voices)], c2 = y * s + N(), c3 = y * P.d + N(), e = (y + 1) / 2 - 1 / (1 + Math.exp(-(w2 * c2 + w3 * c3))); w2 += P.lr * e * c2; w3 += P.lr * e * c3;
      }
    }
    return { P, fresh, same, start: fresh[0], end: fresh[P.trials], endSame: same[P.trials], best: Phi(P.d) };
  }

  /* ───────── words ───────── */
  // share of running words covered by the commonest k words; straight line between the table's points on a log axis
  function cover(k, key) { const R = W.ranks, V = W[key]; if (k <= 1) return V[0]; let i = 1; while (i < R.length - 1 && R[i] < k) i++; const t = Math.log(k / R[i - 1]) / Math.log(R[i] / R[i - 1]); return V[i - 1] + (V[i] - V[i - 1]) * clamp(t, 0, 1); }
  function passage(k) { let all = 0, hid = 0; for (const [, r] of W.passage) if (r >= 0) { all++; if (r > k) hid++; } return { all, hid, known: 1 - hid / all }; }
  const everyNth = c => c >= 1 ? Infinity : 1 / (1 - c);
  // published, by word family and with names counted as known
  const PUB = {
    tv: [[3000, 95.45], [7000, 98.27]],                                             // Webb and Rodgers 2009, abstract
    blood: [81.54, 88.17, 91.63, 94.17, 95.50, 96.43, 97.06, 97.52, 97.94],          // Nation 2014, table 5: one novel, Captain Blood
    novels: [null, 171411, 300219, 534697, 1061382, 1450068, 2035809, 2427807, 2956908], // Nation 2014, table 1: tokens for about 12 meetings
  };

  /* ───────── age ───────── */
  const AGE = { tc: 17.4, r: 0.25, alpha: 0.25, delta: 5, years: 30 };
  const rate = (t, P) => t <= P.tc ? P.r : P.r / (1 + Math.exp(P.alpha * (t - P.tc - P.delta)));
  function dose(a, b, P) { // integral of the rate from age a to b, closed form
    const late = t => (P.r / P.alpha) * (Math.log(1 + Math.exp(P.alpha * P.delta)) - Math.log(1 + Math.exp(-P.alpha * (t - P.tc - P.delta)))), F = t => t <= P.tc ? P.r * t : P.r * P.tc + late(t); return F(b) - F(a);
  }
  const doseSlope = (a, b, G) => (G.r / G.k) * (Math.exp(-G.k * a) - Math.exp(-G.k * b));
  const level = d => 1 - Math.exp(-d);
  const STARTS = Array.from({ length: 41 }, (_, i) => i);
  function age(o) {
    const P = Object.assign({}, AGE, o || {}), cliff = STARTS.map(a => level(dose(a, a + P.years, P))); let G = null;
    const err = g => STARTS.reduce((s, a, i) => s + (level(doseSlope(a, a + P.years, g)) - cliff[i]) ** 2, 0);
    for (let r = 0.02; r <= 3; r += 0.04) for (let k = 0.005; k <= 0.3; k += 0.005) { const e = err({ r, k }); if (!G || e < G.e) G = { r, k, e }; }
    for (let h = 0.02; h > 1e-4; h /= 2) for (let m = 0; m < 12; m++) for (const [dr, dk] of [[h, 0], [-h, 0], [0, h / 8], [0, -h / 8], [h, h / 8], [-h, -h / 8], [h, h / 16], [-h, -h / 16]]) { const g = { r: G.r + dr, k: Math.max(1e-4, G.k + dk) }, e = err(g); if (e < G.e) G = { r: g.r, k: g.k, e }; }
    const slope = STARTS.map(a => level(doseSlope(a, a + P.years, G))), gap = Math.max(...slope.map((v, i) => Math.abs(v - cliff[i]))); let near = 0; for (const a of STARTS) if (cliff[a] >= cliff[0] - 0.05) near = a;
    return { P, G, cliff, slope, gap, near, at: a => level(dose(a, a + P.years, P)), rate: t => rate(t, P), slopeRate: t => G.r * Math.exp(-G.k * t) };
  }

  /* ───────── read ───────── */
  const READ = { known: 3, times: 12, minutes: 30, wpm: 150 };
  function read(o) {
    const P = Object.assign({}, READ, o || {}), pm = W.band[P.known], words = P.times / pm * 1e6, days = words / (P.minutes * P.wpm), k = P.known * 1000, gain = key => cover(k + 1000, key) - cover(k, key);
    return { P, pm, words, days, hours: words / P.wpm / 60, gain: gain('book'), now: cover(k, 'book'), next: cover(k + 1000, 'book'), pub: P.known < 9 ? PUB.novels[P.known] : null };
  }

  /* ───────── hours: Foreign Service Institute, page opened 2026-12-24 ───────── */
  const FSI = { inClass: 23, self: 17, weeks: { one: [24, 30], two: 36, three: 44, four: 88 }, printed: { one: [552, 690], two: 828, three: 1012, four: 2200 } };
  const total = w => w * (FSI.inClass + FSI.self), yearsAt = (hours, perDay) => hours / (perDay * 365);

  return { fmt, clamp, rng, Phi, EAR, f3At, tracks, labelL, abx, ear, guess, synth, VOICE, train, newVoice, W, cover, passage, everyNth, PUB, AGE, rate, dose, doseSlope, level, age, READ, read, FSI, total, yearsAt };
});
