/* How vinyl records work: the models. Pure functions, no DOM. Lengths in millimetres (radius on the disc) or micrometres
   (inside the groove); speeds of the needle in cm/s, peak values. Every number in the prose comes from here through
   bindings.cjs; tests/models.cjs checks them against the RIAA tables of 1978 and independent calculations. */
(function (root) {
'use strict';
const SR = 44100, TAU = 2 * Math.PI, G0 = 9.80665;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
function fmt(x, d) {
  if (!isFinite(x)) return '—';
  const v = Math.abs(x) < 0.5 * Math.pow(10, -(d || 0)) ? 0 : x;
  const s = Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 });
  return (v < 0 ? '−' : '') + s;
}
/* about two figures, for quantities that run over many sizes */
const sig = x => fmt(x, x >= 10 || x === 0 ? 0 : x >= 1 ? 1 : x >= 0.1 ? 2 : 3);
const cents = r => 1200 * Math.log2(r), dB = r => 20 * Math.log10(r), un = d => Math.pow(10, d / 20);

/* ───────── the disc: RIAA Bulletin E4 (1978) for a 12-inch record at 33 1/3 ───────── */
const RPM = 100 / 3, R_OUT = 292.1 / 2, R_IN = 120.65 / 2, BAND = R_OUT - R_IN, GROOVE = 56, RUNOUT = 0.41, REF = 5; // mm, mm, mm, µm, mm, cm/s
const TURN = 60 / RPM; // seconds a turn
const speed = (r, rpm) => TAU * r / 1000 * (rpm || RPM) / 60;            // m/s
const wave = (r, f, rpm) => speed(r, rpm) / f * 1e6;                     // µm
/* a sine of peak side speed v (cm/s) at f: swing each way in µm, peak acceleration in g */
const swing = (v, f) => v / 100 / (TAU * f) * 1e6;
const accel = (v, f) => v / 100 * TAU * f / G0;

/* ───────── ch2: one tone, or two added, in one groove ───────── */
const R1 = 100; // the lab's radius, mm
const tones = (f, v, two) => two ? [{ f, v }, { f: 3 * f, v: v / 2 }] : [{ f, v }];
/* place (µm) and speed (cm/s) of the needle after t seconds */
function needle(ts, t) { let y = 0, u = 0; for (const q of ts) { y += swing(q.v, q.f) * Math.sin(TAU * q.f * t); u += q.v * Math.cos(TAU * q.f * t); } return { y, u }; }
function reach(ts) { let y = 0, a = 0; const T = 1 / ts[0].f; for (let i = 0; i < 2000; i++) { const t = T * i / 2000; y = Math.max(y, Math.abs(needle(ts, t).y)); let s = 0; for (const q of ts) s -= q.v / 100 * TAU * q.f * Math.sin(TAU * q.f * t); a = Math.max(a, Math.abs(s) / G0); } return { y, a }; }

/* ───────── ch3: two walls ─────────
   Looking along the groove with the centre of the disc on the left. The left channel moves the inner wall along (1, 1)/√2,
   the right channel moves the outer wall along (1, −1)/√2, so equal signals add up to sideways movement (Bulletin E3). */
const S2 = Math.SQRT1_2;
const walls = (l, r) => ({ x: (l + r) * S2, y: (l - r) * S2 });
const unwall = (x, y) => ({ l: (x + y) * S2, r: (x - y) * S2 });
function stereo(l, r, deg) {
  const p = deg * Math.PI / 180, pts = []; let x = 0, y = 0;
  for (let i = 0; i <= 360; i++) { const a = TAU * i / 360, L = l * Math.sin(a), R = r * Math.sin(a - p), q = walls(L, R); pts.push({ x: q.x, y: q.y, L, R }); x = Math.max(x, Math.abs(q.x)); y = Math.max(y, Math.abs(q.y)); }
  return { pts, x, y };
}

/* ───────── ch5: a ball rolling over one wall ─────────
   The wall is a sine of height a and wavelength lam (µm); the centre of a hard ball of radius rho keeps the distance rho.
   Where the wall is bent more tightly than the ball, the ball rides over (the highest branch counts). */
const TIPS = { round: 18, narrow: 5 };
function trace(a, lam, rho, n) {
  const N = n || 1024, k = TAU / lam, K = 4 * N, Y = new Float64Array(N).fill(-Infinity), dx = lam / N;
  const at = j => { const x = lam * (j / K), s = a * Math.cos(k * x), g = -a * k * Math.sin(k * x), h = Math.hypot(1, g); return [x - rho * g / h, s + rho / h - rho]; };
  // a full wavelength plus the ball's reach on both sides
  const more = Math.ceil(K * Math.min(3, rho / lam + 0.1)); let p = at(-more);
  for (let j = -more + 1; j <= K + more; j++) {
    const q = at(j), A = p[0] <= q[0] ? p : q, B = p[0] <= q[0] ? q : p;
    for (let i = Math.max(0, Math.ceil(A[0] / dx)); i < N && i * dx <= B[0]; i++) { const w = B[0] > A[0] ? (i * dx - A[0]) / (B[0] - A[0]) : 0, v = A[1] + w * (B[1] - A[1]); if (v > Y[i]) Y[i] = v; }
    p = q;
  }
  return Y;
}
const HMAX = 10;
/* strength of harmonics 1 to HMAX of one period */
function harm(Y) { const N = Y.length, o = []; for (let h = 1; h <= HMAX; h++) { let c = 0, s = 0; for (let i = 0; i < N; i++) { const t = TAU * h * i / N; c += Y[i] * Math.cos(t); s += Y[i] * Math.sin(t); } o.push({ c: 2 * c / N, s: 2 * s / N, m: 2 * Math.hypot(c, s) / N }); } return o; }
/* one channel of a tone recorded sideways at level db (0 dB = 5 cm/s peak): each wall gets 1/√2 of it */
function inner(r, f, db, rho) {
  const v = REF * un(db) * S2, a = swing(v, f), lam = wave(r, f), Y = trace(a, lam, rho), h = harm(Y);
  let s = 0; for (let i = 1; i < HMAX; i++) s += Math.pow((i + 1) * h[i].m, 2); // the cartridge answers to speed, so harmonic n counts n times
  const k = TAU / lam;
  return { a, lam, Y, h, bend: 1 / (a * k * k), fits: 1 / (a * k * k) >= rho, dist: Math.sqrt(s) / h[0].m, keep: h[0].m / a, v };
}

/* ───────── ch6: the RIAA curve, Bulletin E1 ───────── */
const T1 = 3180e-6, T2 = 318e-6, T3 = 75e-6;
const rawPlay = f => { const w = TAU * f, h = t => Math.hypot(1, w * t); return h(T2) / (h(T1) * h(T3)); };
const play = f => rawPlay(f) / rawPlay(1000), cut = f => 1 / play(f);
const playDb = f => dB(play(f)), cutDb = f => dB(cut(f));
/* side swing (µm) of a tone that would have REF cm/s without the curve, and with it */
const swingFlat = f => swing(REF, f), swingCut = f => swing(REF * cut(f), f);

/* ───────── ch7: minutes against loudness ─────────
   The loud passages are a 100 Hz tone, the quiet ones the same tone 20 dB down; level 0 dB = 5 cm/s before the curve.
   A turn needs the groove's width plus its swing on both sides. */
const FB = 100, QUIET = -20;
const room = db => GROOVE + 2 * swingCut(FB) * un(db); // µm a turn
function side(min, db, loud, follow) {
  const turns = min * RPM, a = room(db), b = room(db + QUIET), per = follow ? loud * a + (1 - loud) * b : a, used = turns * per / 1000;
  return { turns, per, used, a, b, fits: used <= BAND + 1e-9, end: R_OUT - used, max: BAND * 1000 / per / RPM };
}
const grooveLength = min => min * RPM * TAU * (R_OUT + R_IN) / 2 / 1000; // metres
/* time on a side when the innermost speed is fixed: proportional to x(1 − x), x = inner radius / outer radius */
const bestShare = x => 4 * x * (1 - x);

/* ───────── ch8: a hole off centre ───────── */
const offRadius = (r, e, th) => e * Math.cos(th) + Math.sqrt(r * r - Math.pow(e * Math.sin(th), 2)); // spindle to needle, mm
const wobble = (r, e, th) => offRadius(r, e, th) / r; // speed against the true speed
const wobbleTop = (r, e) => cents((r + e) / r), wobbleLow = (r, e) => cents((r - e) / r);

/* ───────── sound: every buffer leaves with the same level and never above PEAK ───────── */
const PEAK = 0.3, RMS = 0.07;
const rms = (y, a, b) => { let s = 0; for (let i = a; i < b; i++) s += y[i] * y[i]; return b > a ? Math.sqrt(s / (b - a)) : 0; };
const peak = y => { let p = 0; for (let i = 0; i < y.length; i++) { const v = Math.abs(y[i]); if (v > p) p = v; } return p; };
function level(y, k) {
  const n = Math.round(0.03 * SR), g = Math.min(RMS / rms(y, 0, y.length), PEAK / peak(y)) * (k || 1), out = new Float32Array(y.length);
  for (let i = 0; i < y.length; i++) out[i] = y[i] * g * Math.min(1, i / n, (y.length - 1 - i) / n);
  return out;
}
/* sum of sines: parts [{f, a}], dur s */
function sines(parts, dur) { const N = Math.round(dur * SR), y = new Float32Array(N); for (const q of parts) if (q.f < SR / 2) { const w = TAU * q.f / SR; for (let i = 0; i < N; i++) y[i] += q.a * Math.sin(w * i); } return y; }
/* high tones are played at a lower level: the ear is most sensitive between about 2,000 and 5,000 Hz */
const soft = f => Math.pow(0.4, clamp(Math.log2(f / 750), 0, 2) / 2); // glides from 1 at 750 Hz to 0.4 at 3,000 Hz
const soundGroove = (f, two) => level(sines(tones(f, 1, two).map(q => ({ f: q.f, a: q.v })), 1.6), soft(f));
/* a made-up chord with a low note and a bright top; 'groove' gives the needle's speed unprocessed */
const CHORD = [{ f: 82, a: 1 }, { f: 165, a: 0.8 }, { f: 330, a: 0.7 }, { f: 494, a: 0.6 }, { f: 659, a: 0.55 }, { f: 1319, a: 0.3 }, { f: 2637, a: 0.16 }, { f: 5274, a: 0.08 }, { f: 7911, a: 0.05 }];
const soundCurve = on => level(sines(CHORD.map(q => ({ f: q.f, a: q.a * (on ? 1 : cut(q.f)) })), 2), on ? 1 : 0.7);
/* two turns of a steady 440 Hz tone with two weaker overtones, played through the wobble */
function soundWobble(r, e) { const N = Math.round(2 * TURN * SR), y = new Float32Array(N); let p = 0; for (let i = 0; i < N; i++) { y[i] = Math.sin(p) + 0.4 * Math.sin(2 * p) + 0.2 * Math.sin(3 * p); p += TAU * 440 * wobble(r, e, TAU * i / SR / TURN) / SR; } return level(y); }

/* ───────── sales: RIAA, United States, wholesale value, 2025 ───────── */
const SALES = { vinyl: { units: 46.8, money: 1042.9 }, cd: { units: 29.5, money: 312.4 } };

const M = { SR, TAU, clamp, fmt, sig, cents, dB, un, RPM, R_OUT, R_IN, BAND, GROOVE, RUNOUT, REF, TURN, speed, wave, swing, accel, R1, tones, needle, reach, walls, unwall, stereo, TIPS, trace, harm, HMAX, inner, T1, T2, T3, play, cut, playDb, cutDb, swingFlat, swingCut, FB, QUIET, room, side, grooveLength, bestShare, offRadius, wobble, wobbleTop, wobbleLow, PEAK, RMS, rms, peak, level, CHORD, soundGroove, soundCurve, soundWobble, SALES };
if (typeof module !== 'undefined' && module.exports) module.exports = M; else root.VinylModels = M;
})(typeof window !== 'undefined' ? window : globalThis);
