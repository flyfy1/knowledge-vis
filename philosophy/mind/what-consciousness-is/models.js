/* What is consciousness? The page's five models. Runs in the browser and in Node (tests). No text here. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.MindModels = make(); })(typeof self !== 'undefined' ? self : this, () => {
'use strict';
const fmt = (x, d = 0) => { const s = Number(x).toFixed(d); return /^-0(\.0+)?$/.test(s) ? s.slice(1) : s; };
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
function rng(seed) { let a = (seed >>> 0) || 1; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function gauss(r) { let spare = null; return () => { if (spare != null) { const s = spare; spare = null; return s; } let u, v, q; do { u = 2 * r() - 1; v = 2 * r() - 1; q = u * u + v * v; } while (q >= 1 || q === 0); const m = Math.sqrt(-2 * Math.log(q) / q); spare = v * m; return u * m; }; }
/* inverse of the normal curve (Acklam), good to about 1e-9 */
function probit(p) {
  const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716, 2.506628277459239], b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572];
  const c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783], d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416];
  if (p < 0.02425) { const q = Math.sqrt(-2 * Math.log(p)); return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
  if (p > 1 - 0.02425) return -probit(1 - p);
  const q = p - 0.5, r = q * q; return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
}

/* ───────── ch4: a masking test on the reader ───────── */
const MASK = {
  gaps: [33, 67, 133],        // ms from the start of the arrow to the start of the mask
  each: 6, blanks: 6,         // trials per gap, trials with no arrow
  wait: 900, arrow: 17, mask: 133,
  size: 132,                  // CSS px, side of the square that changes (below 21,824 px² in total)
  bg: '#0f1219', fg: '#8b93a3'
};
function maskTrials(seed) {
  const r = rng(seed), T = [];
  for (const gap of MASK.gaps) for (let i = 0; i < MASK.each; i++) T.push({ gap, dir: i % 2 ? 'R' : 'L' });
  for (let i = 0; i < MASK.blanks; i++) T.push({ gap: MASK.gaps[i % 3], dir: null });
  for (let i = T.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [T[i], T[j]] = [T[j], T[i]]; }
  return T;
}
/* what is on the screen t ms after a trial begins; `end` is when the answer buttons open */
function maskSchedule(trial) {
  const a = MASK.wait, m = a + trial.gap, ev = [];
  if (trial.dir) ev.push({ what: 'arrow', from: a, to: a + MASK.arrow });
  ev.push({ what: 'mask', from: m, to: m + MASK.mask });
  return { ev, end: m + MASK.mask };
}
function luminance(hex) { const v = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(x => (x <= 0.04045 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4))); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; }
/* answers: [{gap, dir, said:'L'|'R', saw:boolean}] */
function maskScore(ans) {
  const blank = ans.filter(x => !x.dir), fa = blank.filter(x => x.saw).length, z = (k, n) => probit((k + 0.5) / (n + 1)), rows = {};
  for (const gap of MASK.gaps) {
    const q = ans.filter(x => x.dir && x.gap === gap), n = q.length, right = q.filter(x => x.said === x.dir).length, saw = q.filter(x => x.saw).length;
    rows[gap] = { n, right, saw, d: n && blank.length ? z(saw, n) - z(fa, blank.length) : null, c: n && blank.length ? -(z(saw, n) + z(fa, blank.length)) / 2 : null };
  }
  const guess = ans.filter(x => x.dir && !x.saw);
  return { rows, fa, blanks: blank.length, guesses: guess.length, guessRight: guess.filter(x => x.said === x.dir).length };
}
/* chance of k or more right out of n when each is a coin toss */
function atLeast(k, n) { let s = 0, c = 1; for (let i = 0; i <= n; i++) { if (i >= k) s += c; c = c * (n - i) / (i + 1); } return s / Math.pow(2, n); }

/* ───────── ch3: binocular rivalry, two populations that inhibit each other and tire ───────── */
const RIV = { tau: 0.02, tauA: 1.6, beta: 1.1, tauN: 0.1, theta: 0.2, k: 0.1, dt: 0.005 };
function rivalry({ left = 0.6, right = 0.6, fatigue = 0.5, noise = 0.04, seconds = 600, seed = 3, keep = 40 }) {
  const { tau, tauA, beta, tauN, theta, k, dt } = RIV, g = gauss(rng(seed)), f = x => 1 / (1 + Math.exp(-(x - theta) / k));
  let u = 0.9, v = 0.1, a = 0.3, b = 0.5, p = 0, q = 0, who = 0, since = 0; const s = noise * Math.sqrt(2 * dt / tauN), runs = [], tr = [], N = Math.round(seconds / dt), K = Math.round(keep / dt);
  for (let i = 0; i < N; i++) {
    p += -p * dt / tauN + s * g(); q += -q * dt / tauN + s * g();
    const du = (-u + f(left - beta * v - fatigue * a + p)) / tau, dv = (-v + f(right - beta * u - fatigue * b + q)) / tau;
    a += (u - a) * dt / tauA; b += (v - b) * dt / tauA; u += du * dt; v += dv * dt;
    const w = u - v > 0.2 ? 1 : v - u > 0.2 ? 2 : who;
    if (w !== who) { if (who) runs.push([who, i * dt - since]); who = w; since = i * dt; }
    if (i < K && i % 4 === 0) tr.push([i * dt, u, v]);
  }
  const tail = seconds - since, L = runs.filter(r => r[0] === 1).map(r => r[1]), R = runs.filter(r => r[0] === 2).map(r => r[1]), sum = x => x.reduce((m, y) => m + y, 0), mean = x => (x.length ? sum(x) / x.length : 0);
  const all = L.concat(R), m = mean(all), tl = sum(L) + (who === 1 ? tail : 0), trr = sum(R) + (who === 2 ? tail : 0);
  return { trace: tr, switches: Math.max(0, runs.length), left: mean(L), right: mean(R), share: tl / (tl + trr), mean: m, cv: all.length > 1 ? Math.sqrt(sum(all.map(x => (x - m) ** 2)) / all.length) / m : 0, runs: all };
}

/* ───────── ch6: ignition, one self-exciting pool and a brief stimulus ───────── */
const IGN = { tau: 0.05, theta: 0.4, on: 0.05, look: 0.5, noise: 0.04, dt: 0.002, trials: 400, lit: 0.5 };
function ignition({ strength = 0.22, feedback = 1, seed = 11, trials = IGN.trials, keep = 40 }) {
  const { tau, theta, on, look, noise, dt } = IGN, g = gauss(rng(seed)), N = Math.round(look / dt), sq = noise * Math.sqrt(2 * dt / tau), ends = [], tr = [];
  for (let t = 0; t < trials; t++) {
    let x = 0; const row = t < keep ? [0] : null;
    for (let i = 0; i < N; i++) { x += (-x + feedback * x * x / (x * x + theta * theta) + (i * dt < on ? strength : 0)) * dt / tau + sq * g(); if (x < 0) x = 0; if (row && (i + 1) % 5 === 0) row.push(x); }
    ends.push(x); if (row) tr.push(row);
  }
  const lit = ends.filter(x => x > IGN.lit).length / trials, top = Math.max(1, feedback) * 1.2, bins = new Array(16).fill(0); ends.forEach(x => { bins[clamp(Math.floor(x / top * 16), 0, 15)]++; });
  return { ends, traces: tr, lit, bins, top, between: ends.filter(x => x > 0.25 && x < 0.55).length / trials };
}
/* where the pool can rest: roots of x² - w·x + θ² = 0, plus zero */
function rests(w) { const D = w * w - 4 * IGN.theta * IGN.theta; return D <= 0 ? null : { tip: (w - Math.sqrt(D)) / 2, high: (w + Math.sqrt(D)) / 2 }; }

/* ───────── ch7: system integrated information, φs, for three on/off units (IIT 4.0, Albantakis et al. 2023) ─────────
   W[i][j] is the link from unit i to unit j; states are 0/1; a unit turns on with a logistic chance of its weighted inputs (−1/+1), slope k. */
const FIG1 = { W: [[-0.2, 0.7, 0.2], [0.7, -0.2, 0], [0, -0.8, 0.2]], k: 4, s: [0, 1, 1] };
const setParts = a => { if (a.length === 1) return [[[a[0]]]]; const out = []; for (const p of setParts(a.slice(1))) { p.forEach((q, i) => out.push(p.map((r, j) => (i === j ? [a[0], ...r] : r)))); out.push([[a[0]], ...p]); } return out; };
function cuts(n) {
  if (n === 1) return [[[1]]];
  const seen = new Set(), out = [], all = [...Array(n).keys()];
  for (const parts of setParts(all)) { if (parts.length < 2) continue;
    for (let code = 0; code < 3 ** parts.length; code++) {
      const C = all.map(() => all.map(() => 0)); let c = code;
      for (const part of parts) { const dir = c % 3; c = Math.floor(c / 3); for (const i of part) for (const j of all) if (!part.includes(j)) { if (dir !== 1) C[j][i] = 1; if (dir !== 0) C[i][j] = 1; } }
      const key = C.join(); if (!seen.has(key)) { seen.add(key); out.push(C); }
    } }
  return out;
}
const CUTS = { 1: cuts(1), 2: cuts(2), 3: cuts(3) };
function phi({ W, k, s }, set) {
  const n = set.length, U = W.length, bg = [...Array(U).keys()].filter(i => !set.includes(i)), S = 1 << n, B = 1 << bg.length, bit = (x, i) => (x >> i) & 1;
  const full = (x, b) => { const o = new Array(U); set.forEach((u, i) => { o[u] = bit(x, i); }); bg.forEach((u, i) => { o[u] = bit(b, i); }); return o; };
  const on = (j, x) => { let e = 0; for (let i = 0; i < U; i++) e += W[i][j] * (x[i] ? 1 : -1); return 1 / (1 + Math.exp(-k * e)); }, pr = (j, x, y) => (y ? on(j, x) : 1 - on(j, x));
  const now = set.reduce((v, u, i) => v | (s[u] << i), 0), bnow = bg.reduce((v, u, i) => v | (s[u] << i), 0);
  // background: fixed at its present state for effects; weighted by how likely it was for causes
  const wb = new Array(B).fill(0); for (let b = 0; b < B; b++) for (let x = 0; x < S; x++) { const f = full(x, b); let p = 1; for (let j = 0; j < U; j++) p *= pr(j, f, s[j]); wb[b] += p; }
  const tot = wb.reduce((a, b) => a + b, 0);
  const Eon = set.map(u => Array.from({ length: S }, (_, x) => on(u, full(x, bnow)))), Con = set.map(u => Array.from({ length: S }, (_, x) => wb.reduce((m, w, b) => m + w / tot * on(u, full(x, b)), 0)));
  const joint = (T, x, y) => { let p = 1; for (let i = 0; i < n; i++) p *= bit(y, i) ? T[i][x] : 1 - T[i][x]; return p; };
  const cutT = (T, C) => T.map((row, i) => row.map((_, x) => { let m = 0, c = 0; for (let y = 0; y < S; y++) { let ok = true; for (let j = 0; j < n; j++) if (!C[j][i] && bit(y, j) !== bit(x, j)) ok = false; if (ok) { m += row[y]; c++; } } return m / c; }));
  const lg = (p, q) => (p > 0 && q > 0 ? Math.log2(p / q) : 0), EPS = 1e-10;
  const fwd = Array.from({ length: S }, (_, x) => joint(Con, x, now)), sf = fwd.reduce((a, b) => a + b, 0), back = fwd.map(p => p / sf), uc = sf / S;
  const eff = Array.from({ length: S }, (_, y) => joint(Eon, now, y)), ue = eff.map((_, y) => { let m = 0; for (let x = 0; x < S; x++) m += joint(Eon, x, y); return m / S; });
  const iic = back.map((p, x) => p * lg(fwd[x], uc)), iie = eff.map((p, y) => p * lg(p, ue[y])), mc = Math.max(...iic), me = Math.max(...iie), zero = { phi23: 0, phi: 0 };
  if (mc <= EPS || me <= EPS) return zero;
  const cs = iic.map((v, i) => (v > mc - EPS ? i : -1)).filter(i => i >= 0), es = iie.map((v, i) => (v > me - EPS ? i : -1)).filter(i => i >= 0); let best = null;
  const parts = CUTS[n].map(C => ({ C, w: C.flat().reduce((a, b) => a + b, 0), c: cutT(Con, C), e: cutT(Eon, C) }));
  for (const c of cs) for (const e of es) {
    let m = null;
    for (const P of parts) { const pc = back[c] * lg(fwd[c], joint(P.c, c, now)), pe = eff[e] * lg(eff[e], joint(P.e, now, e)), v = Math.max(0, Math.min(pc, pe)), nv = v / P.w; if (!m || nv < m.nv - EPS || (Math.abs(nv - m.nv) <= EPS && v > m.v + EPS)) m = { nv, v, C: P.C }; }
    const ii = Math.min(iic[c], iie[e], -Math.log2(back[c]), -Math.log2(eff[e])), r = { phi23: m.v, phi: Math.min(m.v, ii), cut: m.C };
    if (!best || r.phi23 > best.phi23 + EPS) best = r;
  }
  return best;
}
const SETS = [[0], [1], [2], [0, 1], [0, 2], [1, 2], [0, 1, 2]];
/* every candidate group, and the complexes under each rule: take the largest φs, remove its units, repeat among the rest */
function phiAll(net) { const rows = SETS.map(set => ({ set, ...phi(net, set) })), pick = key => { const out = []; let left = rows.filter(r => r[key] > 1e-9).sort((a, b) => b[key] - a[key]); while (left.length) { const t = left[0]; out.push(t); left = left.filter(r => !r.set.some(i => t.set.includes(i))); } return out; }; return { rows, c23: pick('phi23'), c26: pick('phi') }; }

/* ───────── ch5: a leaky accumulator with noise; the average before threshold crossings ───────── */
const ACC = { I: 0.1, k: 0.5, c: 0.1, line: 0.3, dt: 0.005, back: 3, trials: 800, cap: 60 };
function readiness({ push = ACC.I, noise = ACC.c, line = ACC.line, seed = 21, trials = ACC.trials }) {
  const { k, dt, back, cap } = ACC, r = rng(seed), g = gauss(r), H = Math.round(back / dt), N = Math.round(cap / dt), sq = noise * Math.sqrt(dt), sumC = new Float64Array(H + 1), sumR = new Float64Array(H + 1), eg = [], egR = []; let used = 0, waits = [], low = 0, never = 0; const buf = new Float64Array(N + 1);
  for (let t = 0; t < trials; t++) {
    let x = 0, i = 0; buf[0] = 0; while (x < line && i < N) { x += (push - k * x) * dt + sq * g(); buf[++i] = x; }
    const pick = r(); if (x < line) { never++; continue; }
    waits.push(i * dt); if (i < H + 100) continue; used++;
    const j = H + Math.floor(pick * (i - H)); if (buf[i - Math.round(1 / dt)] <= buf[i - H]) low++;
    for (let q = 0; q <= H; q++) { sumC[q] += buf[i - H + q]; sumR[q] += buf[j - H + q]; }
    if (eg.length < 5) { eg.push(Array.from(buf.slice(i - H, i + 1))); egR.push(Array.from(buf.slice(j - H, j + 1))); }
  }
  const A = Array.from(sumC, v => (used ? v / used : 0)), R = Array.from(sumR, v => (used ? v / used : 0)), base = A.slice(0, Math.round(0.5 / dt)).reduce((a, b) => a + b, 0) / Math.round(0.5 / dt); let on = 0;
  for (let q = H; q >= 0; q--) if (A[q] < base + 0.1 * (A[H] - base)) { on = (H - q) * dt; break; }
  return { avg: A, rnd: R, eg, egR, used, never, wait: waits.length ? waits.reduce((a, b) => a + b, 0) / waits.length : null, onset: used ? on : null, notUp: used ? low / used : null };
}
return { fmt, clamp, rng, gauss, probit, MASK, maskTrials, maskSchedule, luminance, maskScore, atLeast, RIV, rivalry, IGN, ignition, rests, FIG1, CUTS, phi, phiAll, SETS, ACC, readiness };
});
