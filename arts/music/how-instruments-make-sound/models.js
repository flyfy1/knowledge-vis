/* How instruments make sound: the models. Pure functions, no DOM. Sounds are arrays of samples at a fixed 44,100 a second,
   so pitch and level do not depend on the reader's device. Every number in the prose comes from here through bindings.cjs;
   tests/models.cjs checks them against published figures and independent calculations. */
(function (root) {
'use strict';
const SR = 44100, C_AIR = 343, TAU = 2 * Math.PI;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
function fmt(x, d) {
  if (!isFinite(x)) return '—';
  const v = Math.abs(x) < 0.5 * Math.pow(10, -(d || 0)) ? 0 : x;
  const s = Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 });
  return (v < 0 ? '−' : '') + s;
}
const cents = r => 1200 * Math.log2(r);
const midiHz = m => 440 * Math.pow(2, (m - 69) / 12);
const NAMES = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'];
const noteName = m => NAMES[((m % 12) + 12) % 12] + (Math.floor(m / 12) - 1);
/* nearest note of the piano's scale (A4 = 440 Hz) and how far off, in hundredths of a semitone */
function nearest(f) { const x = 69 + 12 * Math.log2(f / 440), m = Math.round(x); return { m, name: noteName(m), off: 100 * (x - m), f: midiHz(m) }; }
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/* ───────── level: every sound leaves here with the same loudest-part level and never above PEAK ───────── */
const PEAK = 0.3, RMS = 0.07;
const rms = (y, a, b) => { a = Math.max(0, Math.round(a)); b = Math.min(y.length, Math.round(b)); let s = 0; for (let i = a; i < b; i++) s += y[i] * y[i]; return b > a ? Math.sqrt(s / (b - a)) : 0; };
const peak = y => { let p = 0; for (let i = 0; i < y.length; i++) { const v = Math.abs(y[i]); if (v > p) p = v; } return p; };
function level(y) {
  const w = Math.min(y.length, Math.round(0.15 * SR)), hop = Math.max(1, Math.round(w / 3)); let r = 0;
  for (let i = 0; i + w <= y.length; i += hop) r = Math.max(r, rms(y, i, i + w));
  const p = peak(y); if (!(p > 1e-12) || !(r > 1e-12)) return y;
  const g = Math.min(RMS / r, PEAK / p), out = new Float32Array(y.length), n = Math.round(0.012 * SR);
  for (let i = 0; i < y.length; i++) out[i] = y[i] * g * Math.min(1, (y.length - 1 - i) / n);
  return out;
}

/* ───────── ch2: one plucked string, several bodies ─────────
   A string plucked at the fraction beta of its length pushes its support with partials of strength sin(n·pi·beta)/n.
   The body multiplies each partial by its response at that frequency. The bodies here have one broad peak; only the place of
   the peak is measured (Waltham et al. 2013: guitar 100 Hz, yueqin 500 Hz, pipa 700 Hz). Width and floor are ours. */
const BETA = 0.22, BODIES = { flat: 0, guitar: 100, yueqin: 500, pipa: 700 }, BODY_Q = 2, BODY_FLOOR = 0.08;
function bodyGain(id, f) { const f0 = BODIES[id]; if (!f0) return 1; const x = BODY_Q * (f / f0 - f0 / f); return BODY_FLOOR + (1 - BODY_FLOOR) / Math.sqrt(1 + x * x); }
const force = (n, beta) => Math.abs(Math.sin(n * Math.PI * beta)) / n;
function stringOnBody(f1, id) {
  const p = []; for (let n = 1; n * f1 < 6000 && n <= 60; n++) { const s = force(n, BETA), f = n * f1; p.push({ n, f, s, o: s * bodyGain(id, f) }); }
  const top = k => p.reduce((a, b) => (b[k] > a[k] ? b : a)), sum = k => p.reduce((a, b) => a + b[k] * b[k], 0);
  return { p, topS: top('s'), topO: top('o'), share1: p[0].o * p[0].o / sum('o'), share1S: p[0].s * p[0].s / sum('s') };
}
/* a sum of dying sine waves: parts = [{f, a, tau, rise}] */
function partials(parts, dur, delay) {
  const N = Math.round(dur * SR), y = new Float32Array(N), d = delay || 0;
  for (const q of parts) {
    if (!(q.f > 0) || q.f >= SR / 2 || !q.a) continue;
    const w = TAU * q.f / SR, k = q.tau ? Math.exp(-1 / (q.tau * SR)) : 1, r = q.rise ? Math.exp(-1 / (q.rise * SR)) : 0; let e = q.a, u = 1;
    for (let i = d; i < N; i++) { const t = i - d; y[i] += e * (1 - u) * Math.sin(w * t); e *= k; u *= r; if (e < 1e-6) break; }
  }
  return y;
}
const soundBody = (f1, id) => level(partials(stringOnBody(f1, id).p.map(q => ({ f: q.f, a: q.o, tau: 1.1 / (1 + 0.22 * (q.n - 1)), rise: 0.001 })), 2.2));

/* ───────── ch3: the shape of a plucked string at time u (in periods), by adding two travelling copies ───────── */
function pluckShape(x, u, beta) {
  const tri = z => { z = ((z % 2) + 2) % 2; const s = z > 1 ? -1 : 1, v = z > 1 ? 2 - z : z; return s * (v < beta ? v / beta : (1 - v) / (1 - beta)); };
  return 0.5 * (tri(x - 2 * u) + tri(x + 2 * u));
}

/* ───────── ch6: straight pipes ─────────
   A pressure pulse runs to and fro. An open end turns it upside down, a closed end does not. */
function laps(kind, n) { const out = []; let s = 1; for (let i = 0; i < n; i++) { out.push(s); const right = i % 2 === 0; s *= right || kind === 'open' ? -1 : 1; } return out; }
const cycleLaps = kind => (kind === 'open' ? 2 : 4);
/* an open end acts as if the pipe were 0.6 of its radius longer (UNSW) */
const effLen = (kind, L, a, on) => L + (on ? 0.6 * a * (kind === 'open' ? 2 : 1) : 0);
function pipe(kind, L, a, on) {
  const E = effLen(kind, L, a, on), f1 = C_AIR / (cycleLaps(kind) * E);
  return { E, f1, res: k => (kind === 'open' ? k : 2 * k - 1), f: k => f1 * (kind === 'open' ? k : 2 * k - 1) };
}
function soundPipe(kind, L, a, on, reg) {
  const f = pipe(kind, L, a, on).f(reg), parts = [];
  for (let k = 1; k <= 14; k++) if (kind === 'open' || k % 2) parts.push({ f: k * f, a: Math.pow(0.62, k - 1) , rise: 0.03 + 0.004 * k });
  const y = partials(parts, 1.7), r = rng(5); let lp = 0;
  for (let i = 0; i < y.length; i++) { const t = i / SR; lp += 0.12 * (2 * r() - 1 - lp); y[i] = (y[i] + 0.25 * lp * (0.3 + Math.exp(-t / 0.05))) * Math.min(1, (1.7 - t) / 0.12); }
  return level(y);
}

/* ───────── ch8: a round skin ───────── */
function bessel(m, x) { let s = 0; const K = 64; for (let i = 0; i <= K; i++) { const t = Math.PI * i / K; s += (i === 0 || i === K ? 0.5 : 1) * Math.cos(m * t - x * Math.sin(t)); } return s / K; }
function besselZero(m, k) { let x = m + 0.5, c = 0, a = bessel(m, x); for (;;) { const b = bessel(m, x + 0.1); if (a * b < 0 && ++c === k) { let lo = x, hi = x + 0.1; for (let i = 0; i < 50; i++) { const q = (lo + hi) / 2; if (bessel(m, q) * a > 0) lo = q; else hi = q; } return (lo + hi) / 2; } x += 0.1; a = b; } }
/* the nine lowest ways a round skin can move: m straight still lines, k still circles counting the rim */
const J01 = besselZero(0, 1);
const MODES = [[0, 1], [1, 1], [2, 1], [0, 2], [3, 1], [1, 2], [4, 1], [2, 2], [0, 3]].map(([m, k]) => { const j = besselZero(m, k), b = bessel(m + 1, j); return { m, k, id: `${m}${k}`, j, plain: j / J01, norm: b * b * (m ? 0.5 : 1) }; });
/* Frequencies in steps of a whole-number ladder. plain: calculated, ideal skin. timp: near 2:3:4:5 in measurement and theory with
   air and kettle (Christian et al. 1984). tabla: measured by Raman, as tabulated by Sathej and Adhikari. */
const SKINS = {
  plain: { f: { '01': MODES[0].plain, '11': MODES[1].plain, '21': MODES[2].plain, '02': MODES[3].plain, '31': MODES[4].plain, '12': MODES[5].plain, '41': MODES[6].plain, '22': MODES[7].plain, '03': MODES[8].plain }, step: 150, tau: q => (q.m ? 0.55 : 0.22) },
  timp: { f: { '11': 2, '21': 3, '31': 4, '41': 5 }, step: 75, tau: () => 1.1 },
  tabla: { f: { '01': 1.03, '11': 2, '21': 3, '02': 3, '31': 4, '12': 4, '41': 5.03, '22': 5.08, '03': 5.04 }, step: 150, tau: q => (q.m ? 0.8 : 0.6) },
};
/* a tap at the fraction rho of the radius sets each shape going in proportion to the shape's own size at that point */
function strike(skin, rho) {
  const S = SKINS[skin], out = [];
  for (const q of MODES) { const r = S.f[q.id]; if (!r) continue; out.push(Object.assign({}, q, { r, a: bessel(q.m, q.j * rho) / (q.norm * r) })); }
  const mx = Math.max(...out.map(q => Math.abs(q.a))), dead = mx < 1e-6;
  out.forEach(q => { q.a = dead ? 0 : q.a / mx; if (Math.abs(q.a) < 1e-9) q.a = 0; });
  const live = out.filter(q => Math.abs(q.a) >= 0.05);
  return { modes: out, live, dead, top: dead ? null : out.reduce((a, b) => (Math.abs(b.a) > Math.abs(a.a) ? b : a)), circ: !dead && live.every(q => q.m === 0) };
}
/* how far, on average and in cents, a set of frequencies stands from the nearest rungs of a ladder with step g.
   The lab does not offer steps under half the lowest plain tone: a fine enough ladder fits anything. */
const LADDER = [0.5, 1.5];
const ladderMiss = (fr, g) => (fr.length ? fr.reduce((s, f) => s + Math.abs(cents(f / g / Math.max(1, Math.round(f / g)))), 0) / fr.length : NaN);
/* the least average miss the lab can show for a skin: every striking point, every ladder on its slider, two tones or more */
function bestFit(skin) {
  let best = Infinity;
  for (let r = 0; r <= 95; r += 5) { const fr = strike(skin, r / 100).live.map(q => q.r); if (fr.length < 2) continue; for (let g = 50; g <= 150; g++) best = Math.min(best, ladderMiss(fr, g / 100)); }
  return best;
}
/* movement of the skin at (r, th): the still picture (t = null) is each point's usual reach */
function skinAt(modes, tab, ri, th, phase) { let s = 0; for (const q of modes) { if (!q.a) continue; const z = q.a * tab[q.id][ri] * (q.m ? Math.cos(q.m * th) : 1); s += phase == null ? z * z : z * phase[q.id]; } return phase == null ? Math.sqrt(s) : s; }
function soundDrum(skin, rho) {
  const S = SKINS[skin], h = strike(skin, rho); if (h.dead) return new Float32Array(Math.round(0.1 * SR));
  const y = partials(h.modes.map(q => ({ f: q.r * S.step, a: Math.abs(q.a) * Math.sqrt(q.r), tau: S.tau(q), rise: 0.0008 })), 1.8), r = rng(9);
  for (let i = 0; i < 400; i++) y[i] += 0.5 * (2 * r() - 1) * Math.exp(-i / 90);
  return level(y);
}

/* ───────── ch9: the start of one sound on the rest of another ───────── */
const F9 = 262, D9 = 1.2;
const VOICES = {
  pluck: () => partials(Array.from({ length: 16 }, (_, i) => ({ f: F9 * (i + 1), a: force(i + 1, 0.18), tau: 0.75 / (1 + 0.28 * i), rise: 0.0008 })), D9),
  blow: () => { const y = partials(Array.from({ length: 9 }, (_, i) => ({ f: F9 * (i + 1), a: Math.pow(0.6, i), rise: 0.022 + 0.01 * i })), D9), r = rng(21); let a = 0, b = 0; for (let i = 0; i < y.length; i++) { const x = 2 * r() - 1; a += 0.3 * (x - a); b += 0.03 * (a - b); y[i] += 0.55 * (a - b) * (0.06 + Math.exp(-i / SR / 0.045)); } return y; },
  bar: () => { const y = partials([[1, 1, 0.5], [2.756, 0.7, 0.22], [5.404, 0.5, 0.1], [8.933, 0.35, 0.05]].map(([k, a, tau]) => ({ f: F9 * k, a, tau, rise: 0.0004 })), D9), r = rng(33); for (let i = 0; i < 300; i++) y[i] += 0.8 * (2 * r() - 1) * Math.exp(-i / 60); return y; },
};
const FADE = Math.round(0.012 * SR); // cross-fade at the join
const cache = {};
const voice = id => cache[id] || (cache[id] = VOICES[id]());
/* joinMs: where the start of sound A hands over to sound B. A 12 ms cross-fade, and B is scaled to A's level at that place. */
function splice(att, body, joinMs, back) {
  const j = Math.round(joinMs / 1000 * SR), B = voice(body), W = Math.round(0.02 * SR), N = B.length; let y, gain = 1;
  if (att === 'none') { y = new Float32Array(N - j); for (let i = 0; i < y.length; i++) y[i] = B[i + j] * Math.min(1, i / FADE); }
  else {
    const A = voice(att); gain = rms(A, j - W, j + W) / rms(B, j - W, j + W); y = new Float32Array(N);
    for (let i = 0; i < N; i++) { const k = clamp((i - j) / FADE + 0.5, 0, 1); y[i] = A[i] * (1 - k) + gain * B[i] * k; }
  }
  y = level(y); if (back) y = Float32Array.from(y).reverse();
  if (back) for (let i = 0; i < FADE; i++) { y[i] *= i / FADE; y[y.length - 1 - i] *= Math.min(1, i / 60); }
  return { y, j: att === 'none' ? 0 : back ? N - j : j, gain };
}
/* time to climb from the start to nine tenths of the loudest 10 ms, in ms */
function riseMs(y) { const w = Math.round(0.01 * SR), h = Math.round(0.001 * SR), e = []; for (let i = 0; i + w <= y.length; i += h) e.push(rms(y, i, i + w)); const m = Math.max(...e); return Math.max(1, e.findIndex(v => v >= 0.9 * m)); }
function fft(re, im) {
  const n = re.length; for (let i = 1, j = 0; i < n; i++) { let b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; } }
  for (let len = 2; len <= n; len <<= 1) { const a = -TAU / len; for (let i = 0; i < n; i += len) for (let k = 0; k < len / 2; k++) { const c = Math.cos(a * k), s = Math.sin(a * k), p = i + k, q = p + len / 2, xr = re[q] * c - im[q] * s, xi = re[q] * s + im[q] * c; re[q] = re[p] - xr; im[q] = im[p] - xi; re[p] += xr; im[p] += xi; } }
}
/* balance point of the spectrum between two times: higher = brighter */
function centre(y, a, b) {
  const n = 4096, re = new Float64Array(n), im = new Float64Array(n), L = Math.min(n, b - a); for (let i = 0; i < L; i++) re[i] = (y[a + i] || 0) * (0.5 - 0.5 * Math.cos(TAU * i / (L - 1)));
  fft(re, im); let s = 0, w = 0; for (let k = 1; k < n / 2; k++) { const e = re[k] * re[k] + im[k] * im[k]; s += e; w += e * k * SR / n; } return s ? w / s : 0;
}

/* spectrum for the picture: the strongest point in each of 110 equal steps of pitch from 150 to 6000 Hz */
function bands(y, a, len) {
  const n = 8192, re = new Float64Array(n), im = new Float64Array(n), K = 110, out = []; for (let i = 0; i < len; i++) re[i] = (y[a + i] || 0) * (0.5 - 0.5 * Math.cos(TAU * i / (len - 1)));
  fft(re, im); for (let b = 0; b < K; b++) { const f0 = 150 * Math.pow(40, b / K), f1 = 150 * Math.pow(40, (b + 1) / K); let m = 0; for (let k = Math.floor(f0 * n / SR); k <= Math.ceil(f1 * n / SR); k++) m = Math.max(m, Math.hypot(re[k], im[k])); out.push({ f: Math.sqrt(f0 * f1), a: m }); }
  return out;
}

/* ───────── ch3: Karplus and Strong's loop ─────────
   A list of N random numbers goes round; each time a number is read it is replaced by the mean of itself and its neighbour.
   The mean adds half a step of delay, so one lap lasts N + 1/2 samples (derived here, checked in the test). */
const ksPitch = N => SR / (N + 0.5);
const ksNeed = f => SR / f - 0.5;
function loop(N, dur, tune) {
  const T = Math.round(dur * SR), y = new Float32Array(T + N + 1), r = rng(12); let mean = 0;
  for (let i = 0; i < N; i++) { y[i] = 2 * r() - 1; mean += y[i] / N; } for (let i = 0; i < N; i++) y[i] -= mean;
  // tune: a second small filter (an all-pass) that waits a chosen part of one sample without changing any partial's strength
  let c = 0, use = N; if (tune) { const want = ksNeed(tune); use = Math.floor(want - 0.1); const d = want - use; c = (1 - d) / (1 + d); }
  if (!tune) { for (let i = N; i < y.length; i++) y[i] = 0.5 * (y[i - N] + (i > N ? y[i - N - 1] : 0)); }
  else { let px = 0, py = 0; for (let i = use; i < y.length; i++) { const x = 0.5 * (y[i - use] + (i > use ? y[i - use - 1] : 0)), v = c * x + px - c * py; px = x; py = v; y[i] = v; } }
  return { y, N: use, per: tune ? SR / tune : N + 0.5 };
}
/* what is in the list after k laps, and the strength of its partials */
function lapOf(L, k) { const s = Math.round(k * L.per), n = Math.round(L.per), out = []; for (let i = 0; i < n; i++) out.push(L.y[s + i] || 0); return out; }
function lapSpec(v, K) { const n = v.length, out = []; for (let k = 1; k <= K; k++) { if (k >= n / 2) { out.push(0); continue; } let a = 0, b = 0; for (let i = 0; i < n; i++) { a += v[i] * Math.cos(TAU * k * i / n); b += v[i] * Math.sin(TAU * k * i / n); } out.push(2 * Math.hypot(a, b) / n); } return out; }
/* what the averaging keeps of partial k of a loop sounding f1 after so many trips: cos(pi f / SR) each time */
const ksKeep = (f1, k, trips) => Math.pow(Math.cos(Math.PI * k * f1 / SR), trips);
const soundLoop = (N, tune) => level(loop(N, 2, tune).y.subarray(0, 2 * SR));

const M = { SR, C_AIR, PEAK, RMS, clamp, fmt, cents, midiHz, noteName, nearest, rng, rms, peak, level, BETA, BODIES, bodyGain, force, stringOnBody, partials, soundBody, pluckShape, laps, cycleLaps, effLen, pipe, soundPipe, bessel, besselZero, MODES, SKINS, strike, LADDER, ladderMiss, bestFit, skinAt, soundDrum, F9, D9, FADE, VOICES, voice, splice, riseMs, fft, centre, bands, ksPitch, ksNeed, loop, lapOf, lapSpec, ksKeep, soundLoop };
root.InstrumentModels = M;
if (typeof module !== 'undefined' && module.exports) module.exports = M;
})(typeof window !== 'undefined' ? window : globalThis);
