/* Models for "How money changed shape". No text for readers lives here. Settings marked OWN are this page's choices; the rest are quoted in BRIEF.md. */
(function (root) {
'use strict';
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
function fmt(x, d) {
  const n = Math.abs(x).toFixed(d || 0), [i, f] = n.split('.');
  return (x < 0 && Number(n) !== 0 ? '\u2212' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : '');
}
// small repeatable random numbers (mulberry32)
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/* ch1 - a fair of n merchants. D[i][j] = what i owes j. OWN: each ordered pair owes 10-100 with probability 0.7.
   lean (0-1) shifts debts so that the first half of the merchants mostly buy and the second half mostly sell. */
function fair(o) {
  const p = Object.assign({ n: 8, seed: 3, lean: 0 }, o), r = rng(p.seed * 7919 + p.n), D = [];
  for (let i = 0; i < p.n; i++) { D.push([]); for (let j = 0; j < p.n; j++) {
    const on = r() < 0.7, v = 10 * Math.ceil(r() * 10), a = i < p.n / 2, b = j < p.n / 2;
    const k = a === b ? 1 - p.lean : a ? 1 : 1 - p.lean;
    D[i].push(i === j || !on ? 0 : Math.round(v * k));
  } }
  return clear(D, p);
}
function clear(D, p) {
  const n = D.length, net = Array(n).fill(0); let gross = 0, pair = 0;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { gross += D[i][j]; net[i] -= D[i][j]; net[j] += D[i][j]; if (j > i) pair += Math.abs(D[i][j] - D[j][i]); }
  const all = net.reduce((s, v) => s + Math.max(0, v), 0);
  return { p, D, net, gross, pair, all, saved: gross ? 1 - all / gross : 0 };
}

/* ch4 - a mint that covers a shortfall by stretching the metal. Silver stock fixed at 1; M = coins (start 1), fineness = 1/M.
   Every recoinage the state buys an extra x (share of what the original coins could buy) with new coins at prices M^theta. */
function debase(o) {
  const p = Object.assign({ x: 0.1, theta: 0, n: 20 }, o), pts = [{ t: 0, M: 1, f: 1, P: 1 }];
  for (let t = 1; t <= p.n; t++) { const a = pts[t - 1], M = a.M + p.x * a.P; pts.push({ t, M, f: 1 / M, P: Math.pow(M, p.theta) }); }
  const hit = q => pts.findIndex(a => a.f <= q + 1e-9);
  return { p, pts, end: pts[p.n], half: hit(0.5), at: t => pts[t] };
}
// one recoinage by hand: every old coin melted, new coins of fineness f, same weight
const recoin = f => ({ coins: 1 / f, gain: 1 / f - 1 });

/* Measured fineness of the denarius, silver bullion %, Butcher & Ponting (first century); later points from the works named in BRIEF.md. */
const ROME = [
  { y: 14, f: 100 }, { y: 54, f: 100 }, { y: 64, f: 80 }, { y: 68, f: 90 }, { y: 70, f: 80 }, { y: 82, f: 100 }, { y: 85, f: 90 }, { y: 98, f: 90 }, { y: 100, f: 80 }
];
const ROME3 = [{ y: 268, f: 2.5 }, { y: 274, f: 5 }];

/* ch5 - two coins with one face value. The good coin holds 1 of silver, the bad one holds b.
   Holders differ in what it costs them to melt or export, spread evenly from 0 to 2c. OWN: 20% of holders look into it each month.
   face: must be taken at face; weight: anyone may price by silver; refuse: takers may turn the light coin down (OWN: 10% of light coins go to the mint a month). */
function gresham(o) {
  const p = Object.assign({ b: 0.8, c: 0.1, rule: 'face', look: 0.2, back: 0.1, n: 36 }, o);
  const hold = p.rule !== 'face' ? 0 : p.b >= 1 ? 0 : p.c <= 0 ? 1 : clamp((1 - p.b) / (2 * p.c), 0, 1);
  const pts = [{ t: 0, good: 1, bad: 1, share: 0.5 }];
  for (let t = 1; t <= p.n; t++) { const a = pts[t - 1], good = a.good * (1 - p.look * hold), bad = p.rule === 'refuse' && p.b < 1 ? a.bad * (1 - p.back) : a.bad; pts.push({ t, good, bad, share: good / (good + bad) }); }
  return { p, hold, pts, end: pts[p.n], at: t => pts[t], tenth: pts.findIndex(a => a.share < 0.1) };
}

/* ch7 - an office that issues notes. Unit: ten thousand strings. want = notes people are content to hold.
   Each year: taxes paid in notes bring back a share tau, the state spends g in new notes, and what exceeds want comes to the counter for coin.
   When the coin is gone the excess stays out and a note is worth want / notes. OWN rule; 125.6 and 36 are the Sichuan quota and reserve. */
function notes(o) {
  const p = Object.assign({ g: 20, tau: 0.1, R: 36, want: 125.6, n: 40 }, o);
  let N = 0, R = p.R, shut = -1; const pts = [{ t: 0, N, R, v: 1 }];
  for (let t = 1; t <= p.n; t++) {
    N = N * (1 - p.tau) + p.g;
    const ex = Math.max(0, N - p.want), pay = Math.min(ex, R); N -= pay; R -= pay;
    if (ex > pay + 1e-9 && shut < 0) shut = t;
    pts.push({ t, N, R, v: Math.min(1, p.want / Math.max(N, 1e-9)) });
  }
  return { p, pts, shut, end: pts[p.n], rest: p.tau > 0 ? p.g / p.tau : Infinity, safe: p.tau * p.want, at: t => pts[t] };
}
/* Zhongtong notes issued each year, in ding of 50 guan (Yuan shi, ch. 93); from 1287 the zhiyuan notes count five times. */
const YUAN = { from: 1260, z: [73352, 39139, 80000, 74000, 89208, 116208, 77252, 109488, 29880, 22896, 96768, 47000, 86256, 110192, 247440, 398194, 1419665, 1021645, 1023400, 788320, 1135800, 1094800, 969444, 610620, 629904, 2043080, 2181600, 83200 + 5 * 1001017, 5 * 921612, 5 * 1780093, 5 * 500250, 5 * 500000, 5 * 500000, 5 * 260000, 5 * 193706] };
const yuan = y => YUAN.z[y - YUAN.from];

/* ch9 - Hume's two countries, equal in size, 50 of gold each. s = what is left of A's gold after the shock.
   Prices follow gold (P = gold / 50). Gold leaves the dearer country: flow = e * (PA - PB) a year. OWN: e.
   mode: flow = prices follow; hide = both central banks keep money and prices where they are, so the gap never closes; */
function hume(o) {
  const p = Object.assign({ s: 0.2, e: 2.5, mode: 'flow', n: 60 }, o), a0 = 50 * p.s, pts = [{ t: 0, a: a0, b: 50, pa: a0 / 50, pb: 1 }];
  let out = -1; const gap0 = a0 / 50 - 1;
  for (let t = 1; t <= p.n; t++) {
    const q = pts[t - 1], fl = clamp(p.e * (p.mode === 'hide' ? gap0 : q.pa - q.pb), -q.b, q.a), a = q.a - fl, b = q.b + fl;
    if (out < 0 && (a < 1e-9 || b < 1e-9)) out = t;
    pts.push({ t, a, b, pa: p.mode === 'hide' ? q.pa : a / 50, pb: p.mode === 'hide' ? q.pb : b / 50 });
  }
  const gap = q => Math.abs(q.pa - q.pb);
  return { p, pts, out, settle: (a0 + 50) / 2, close: Math.abs(gap0) < 1e-9 ? 0 : pts.findIndex(q => gap(q) <= 0.1 * Math.abs(gap0) + 1e-12), at: t => pts[t] };
}

const Models = { clamp, fmt, rng, fair, clear, debase, recoin, ROME, ROME3, gresham, notes, YUAN, yuan, hume };
if (typeof module !== 'undefined' && module.exports) module.exports = Models; else root.MoneyModels = Models;
})(typeof window !== 'undefined' ? window : globalThis);
