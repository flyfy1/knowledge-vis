/* Why concert halls sound good: the models. Pure functions, no DOM. Sounds are arrays of samples made from seeded noise, so pitch,
   level and decay do not depend on the reader's device. Every number in the prose comes from here through bindings.cjs;
   tests/models.cjs checks them against published figures and independent calculations. */
(function (root) {
'use strict';
const C = 343, TAU = 2 * Math.PI, K = 24 * Math.LN10 / C; // K = 0.161 s/m, the constant in Sabine's formula
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
function fmt(x, d) {
  if (!isFinite(x)) return '—';
  const v = Math.abs(x) < 0.5 * Math.pow(10, -(d || 0)) ? 0 : x;
  const s = Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 });
  return (v < 0 ? '−' : '') + s;
}
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const db = x => 10 * Math.log10(x);

/* ───────── lab 1: the first reflections in a plain box ─────────
   Source on the centre line, 2 m up; ear 1.2 m up; back wall 42 m from the orchestra. Each bounce keeps KEEP of the energy.
   Mirror images only: side walls to the third order, ceiling and back wall once. The floor of seats is left out. */
const KEEP = 0.9, SRC_Z = 2, EAR_Z = 1.2, BACK = 42;
function arrivals(W, H, D, off) { // off: 0 on the centre line, 1 at the side wall
  const x = off * W / 2, out = [], d0 = Math.hypot(x, D, SRC_Z - EAR_Z);
  for (let n = -3; n <= 3; n++) for (let k = 0; k < 2; k++) for (let b = 0; b < 2; b++) {
    const dx = n * W - x, dy = b ? 2 * BACK - D : D, dz = (k ? 2 * H - SRC_Z : SRC_Z) - EAR_Z, d = Math.hypot(dx, dy, dz), m = Math.abs(n) + k + b;
    out.push({ n, k, b, d, t: 1000 * (d - d0) / C, e: Math.pow(KEEP, m) * (d0 / d) * (d0 / d), lat: Math.abs(dx) / d, kind: m === 0 ? 'direct' : b ? 'other' : n && !k ? 'side' : k && !n ? 'ceil' : 'other' });
  }
  out.sort((p, q) => p.t - q.t);
  const refl = out.filter(p => p.kind !== 'direct'), early = out.filter(p => p.t <= 80);
  const sum = early.reduce((s, p) => s + p.e, 0), side = early.filter(p => p.t >= 5).reduce((s, p) => s + p.e * p.lat * p.lat, 0);
  return { all: out, d0, first: refl[0], gap: refl[0].t, early: early.length - 1, lateral: side / sum };
}
/* on the centre line the side walls answer first exactly when the hall is narrower than this */
const widthLimit = H => 2 * H - SRC_Z - EAR_Z;

/* ───────── reverberation time ───────── */
const sabine = (V, A) => K * V / A;
const eyring = (V, S, a) => K * V / (-S * Math.log(1 - a));
const ROOMS = { box: [3.17, 2.60, 1.95], class: [10, 8, 3.5], hall: [45, 23, 18] };
const geo = ([L, W, H]) => ({ V: L * W * H, S: 2 * (L * W + L * H + W * H), F: L * W });
/* Lab 2. RAYS seeded rays leave one point; each carries energy 1 and keeps (1 − a) of it at every wall.
   mirror: smooth walls, else each bounce goes off in a random (Lambert) direction. floor: all the absorption lies on the floor. */
const RAYS = 1500, MANY = 12000; // MANY when the floor alone absorbs more than 0.8 of what hits it: 1,500 would leave too few survivors to read a slope
function decay(room, a, floor, mirror) {
  const dim = ROOMS[room], g = geo(dim), aF = floor ? Math.min(1, a * g.S / g.F) : a, N = floor && aF > 0.8 ? MANY : RAYS, mean = floor ? aF * g.F / g.S : a;
  const TS = sabine(g.V, mean * g.S), TE = eyring(g.V, g.S, mean), n = 140, span = (floor || mirror ? 1.15 : 0.75) * TS, dt = span / n, E = new Float64Array(n + 1), r = rng(7);
  const p = [0, 0, 0], v = [0, 0, 0]; let hits = 0, path = 0;
  for (let i = 0; i < N; i++) {
    p[0] = dim[0] * 0.3; p[1] = dim[1] * 0.45; p[2] = dim[2] * 0.4;
    const u = 2 * r() - 1, f = TAU * r(), s = Math.sqrt(1 - u * u); v[0] = s * Math.cos(f); v[1] = s * Math.sin(f); v[2] = u;
    let t = 0, w = 1, j = 0;
    while (j <= n && w > 1e-9) {
      let best = Infinity, ax = 0;
      for (let q = 0; q < 3; q++) { const m = v[q] > 0 ? (dim[q] - p[q]) / v[q] : v[q] < 0 ? -p[q] / v[q] : Infinity; if (m < best) { best = m; ax = q; } }
      const t1 = t + best / C; while (j <= n && j * dt < t1) { E[j] += w; j++; }
      if (t > 0) { hits++; path += best; }
      t = t1; const up = v[ax] > 0; for (let q = 0; q < 3; q++) p[q] = clamp(p[q] + v[q] * best, 0, dim[q]); p[ax] = up ? dim[ax] : 0;
      w *= 1 - (floor ? (ax === 2 && !up ? aF : 0) : a);
      if (mirror) v[ax] = -v[ax];
      else { const z = Math.sqrt(r()), h = TAU * r(), q = Math.sqrt(1 - z * z); v[ax] = up ? -z : z; v[(ax + 1) % 3] = q * Math.cos(h); v[(ax + 2) % 3] = q * Math.sin(h); }
    }
  }
  const curve = [...E].map((e, i) => ({ t: i * dt, L: e > 0 ? db(e / N) : -Infinity }));
  const lo = Math.max(-25, curve[n].L), pts = curve.filter(q => q.L <= -5 && q.L >= lo && isFinite(q.L)); // T from the slope between −5 and −25 dB
  let T = NaN; if (pts.length > 2) { const m = pts.length, sx = pts.reduce((s, q) => s + q.t, 0) / m, sy = pts.reduce((s, q) => s + q.L, 0) / m; let a1 = 0, b1 = 0; for (const q of pts) { a1 += (q.t - sx) * (q.L - sy); b1 += (q.t - sx) * (q.t - sx); } T = -60 * b1 / a1; }
  return { TS, TE, T, curve, span, mean, aF, mfp: path / hits, V: g.V, S: g.S };
}

/* ───────── lab 3: notes running into each other ───────── */
const leftover = (T, gap) => { const q = Math.pow(10, -6 * gap / T); return db(q / (1 - q)); }; // what earlier notes have left, against a fresh one, when the next begins
const c80 = T => db(Math.pow(10, 6 * 0.08 / T) - 1); // early against late energy for a pure exponential decay
const c80Room = T => { const q = Math.pow(10, -6 * 0.065 / T); return db((1 + T * (1 - q)) / (T * q)); }; // the same for the room that is played: direct sound 1, tail of energy T from 15 ms
const SR = 22050, PEAK = 0.3, RMS = 0.06;
const peak = y => { let p = 0; for (let i = 0; i < y.length; i++) { const v = Math.abs(y[i]); if (v > p) p = v; } return p; };
const rms = (y, a, b) => { a = Math.max(0, Math.round(a)); b = Math.min(y.length, Math.round(b)); let s = 0; for (let i = a; i < b; i++) s += y[i] * y[i]; return b > a ? Math.sqrt(s / (b - a)) : 0; };
/* one gain for all channels: loudest 0.3 s brought to RMS, never above PEAK; soft ends */
function level(chs, sr) {
  const n = chs[0].length, w = Math.min(n, Math.round(0.3 * sr)), hop = Math.round(w / 4); let r = 0, p = 0;
  for (const y of chs) { p = Math.max(p, peak(y)); for (let i = 0; i + w <= n; i += hop) r = Math.max(r, rms(y, i, i + w)); }
  const g = p ? Math.min(RMS / r, PEAK / p) : 0, f0 = Math.round(0.003 * sr), f1 = Math.min(Math.round(0.25 * sr), n >> 2);
  return chs.map(y => { const o = new Float32Array(n); for (let i = 0; i < n; i++) o[i] = g * y[i] * Math.min(1, i / f0, (n - 1 - i) / f1); return o; });
}
function fft(re, im, inv) {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) { let b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; } }
  for (let len = 2; len <= n; len <<= 1) {
    const h = len >> 1, a = (inv ? TAU : -TAU) / len, wr = Math.cos(a), wi = Math.sin(a);
    for (let i = 0; i < n; i += len) { let cr = 1, ci = 0; for (let k = 0; k < h; k++) { const x = i + k, y = x + h, tr = re[y] * cr - im[y] * ci, ti = re[y] * ci + im[y] * cr; re[y] = re[x] - tr; im[y] = im[x] - ti; re[x] += tr; im[x] += ti; const c = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = c; } }
  }
  if (inv) for (let i = 0; i < n; i++) { re[i] /= n; im[i] /= n; }
}
const TUNE = [62, 64, 67, 69, 71, 69, 67, 74], NOTES = TUNE.length; // eight notes of a pentatonic scale
function dryRun(gap, N) {
  const y = new Float64Array(N);
  TUNE.forEach((m, i) => { const f = 440 * Math.pow(2, (m - 69) / 12), s = Math.round(i * gap * SR); for (let h = 1; h <= 6; h++) { const w = TAU * f * h / SR, a = 1 / (h * h), k = Math.exp(-(6 + 3 * h) / SR); let e = a; for (let j = 0; s + j < N && e > 1e-5; j++) { y[s + j] += e * Math.sin(w * j) * Math.min(1, j / 60); e *= k; } } });
  return y;
}
/* the hall: the sound itself, 15 ms of nothing, then seeded noise that falls 60 dB in T seconds. Total energy of the noise = T × the direct energy (my setting) */
function hallTail(T, N) {
  const y = new Float64Array(N), r = rng(41), s = Math.round(0.015 * SR), k = Math.pow(10, -3 / (T * SR)); let e = 1, sum = 0;
  for (let i = s; i < N && e > 1e-4; i++) { y[i] = (2 * r() - 1) * e; sum += y[i] * y[i]; e *= k; }
  const g = Math.sqrt(T / sum); for (let i = s; i < N; i++) y[i] *= g; y[0] = 1; return y;
}
function soundRun(T, gap, dry) {
  const N = Math.round((NOTES * gap + clamp(0.7 * T, 0.5, 4.2)) * SR), y = dryRun(gap, N); if (dry) return level([y], SR)[0];
  let n = 1; while (n < 2 * N) n <<= 1; const re = new Float64Array(n), im = new Float64Array(n), h = hallTail(T, N);
  re.set(y); im.set(h); fft(re, im); // two real signals in one transform
  const pr = new Float64Array(n), pi = new Float64Array(n);
  for (let k = 0; k < n; k++) { const j = (n - k) & (n - 1), ar = (re[k] + re[j]) / 2, ai = (im[k] - im[j]) / 2, br = (im[k] + im[j]) / 2, bi = (re[j] - re[k]) / 2; pr[k] = ar * br - ai * bi; pi[k] = ar * bi + ai * br; }
  fft(pr, pi, true); return level([pr.subarray(0, N)], SR)[0];
}
/* level of a finished sound in windows of 20 ms, in dB against its loudest window */
function envelope(y, sr) { const w = Math.round(0.02 * sr), o = []; for (let i = 0; i + w <= y.length; i += w) o.push(rms(y, i, i + w)); const m = Math.max(...o) || 1; return o.map((v, i) => ({ t: (i + 0.5) * w / sr, L: Math.max(-70, 20 * Math.log10(v / m + 1e-9)) })); }

/* ───────── lab 4: one reflection at two ears ─────────
   Two points EARS apart, no head. A hiss from 500 to 2,000 Hz comes from straight ahead, and once more after a delay from a direction
   deg away from straight overhead towards one side. both: a second copy from the other side, 6 ms later. */
const EARS = 0.18, F1 = 500, F2 = 2000, LAG2 = 0.006;
const earGap = deg => EARS * Math.sin(deg * Math.PI / 180) / C; // seconds
const auto = t => Math.abs(t) < 1e-9 ? 1 : (Math.sin(TAU * F2 * t) - Math.sin(TAU * F1 * t)) / (TAU * (F2 - F1) * t); // autocorrelation of the hiss
function taps(deg, delay, both, g) { // [amplitude, time] at the left and at the right
  const e = earGap(deg) / 2, L = [[1, 0], [g, delay + e]], R = [[1, 0], [g, delay - e]]; if (both) { L.push([g, delay + LAG2 - e]); R.push([g, delay + LAG2 + e]); } return { L, R };
}
const cross = (A, B, t) => { let s = 0; for (const [a, p] of A) for (const [b, q] of B) s += a * b * auto(t + p - q); return s; };
function alike(deg, delay, both, g) { const { L, R } = taps(deg, delay, both, g), n = Math.sqrt(cross(L, L, 0) * cross(R, R, 0)); let m = 0; for (let i = -200; i <= 200; i++) m = Math.max(m, Math.abs(cross(L, R, i * 5e-6)) / n); return Math.min(1, m); }
const SR2 = 44100; let hissMemo = null;
function hiss() { // band-limited seeded noise, 2^16 samples
  if (hissMemo) return hissMemo; const n = 65536, re = new Float64Array(n), im = new Float64Array(n), r = rng(19), lo = Math.ceil(F1 * n / SR2), hi = Math.floor(F2 * n / SR2);
  for (let k = lo; k <= hi; k++) { const f = TAU * r(); re[k] = Math.cos(f); im[k] = Math.sin(f); re[n - k] = re[k]; im[n - k] = -im[k]; } fft(re, im, true); return hissMemo = re;
}
function rawEars(deg, delay, both, g) {
  const s = hiss(), n = s.length, { L, R } = taps(deg, delay, both, g), at = t => { const x = ((t % n) + n) % n, i = Math.floor(x), f = x - i; return s[i] * (1 - f) + s[(i + 1) % n] * f; };
  return [L, R].map(ch => { const y = new Float64Array(n); for (const [a, t] of ch) for (let i = 0; i < n; i++) y[i] += a * at(i - t * SR2); return y; });
}
const soundEars = (deg, delay, both, g) => level(rawEars(deg, delay, both, g), SR2);

/* ───────── lab 5: a hall filling up ─────────
   Volume and bare surfaces from Sabine's own table for the new Boston hall (1900): 18,300 m³; 157 m² for walls, wood, glass and orchestra.
   Audience 0.96 per m² and 0.44 per person, wooden seat with its floor 0.038 per 0.46 m²: Sabine. Upholstered seats 0.75: my setting. */
const HOUSE = { V: 18300, bare: 157, crowd: 0.96, head: 0.44, wood: 0.038 / 0.46, soft: 0.75 };
function house(seats, people, area, soft) {
  const p = Math.min(people, seats), e = soft ? HOUSE.soft : HOUSE.wood, A = HOUSE.bare + area * (p * HOUSE.crowd + (seats - p) * e), all = HOUSE.bare + area * seats * HOUSE.crowd, none = HOUSE.bare + area * seats * e;
  return { p, A, T: sabine(HOUSE.V, A), full: sabine(HOUSE.V, all), empty: sabine(HOUSE.V, none), heads: sabine(HOUSE.V, HOUSE.bare + seats * HOUSE.head) };
}
/* how loud a voice must be, at 1 m in the open, to arrive at a given level at distance d */
const needAt1 = (L, d) => L + 20 * Math.log10(d);

const api = { C, K, clamp, fmt, rng, db, KEEP, BACK, SRC_Z, EAR_Z, arrivals, widthLimit, sabine, eyring, ROOMS, geo, RAYS, decay, leftover, c80, c80Room, SR, SR2, PEAK, RMS, peak, rms, level, fft, NOTES, dryRun, hallTail, soundRun, envelope, EARS, F1, F2, LAG2, earGap, auto, alike, rawEars, soundEars, HOUSE, house, needAt1 };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.HallModels = api;
})(typeof window !== 'undefined' ? window : globalThis);
