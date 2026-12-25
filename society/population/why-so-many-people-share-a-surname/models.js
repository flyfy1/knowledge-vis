/* Models for "Why Do So Many People Share a Surname?". Pure functions, no DOM. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.SurnameModels = make(); })(typeof self !== 'undefined' ? self : this, () => {
'use strict';
const fmt = (x, d = 0) => { const s = Math.abs(x).toFixed(d), [a, b] = s.split('.'); return (x < 0 && Number(s) !== 0 ? '−' : '') + a.replace(/\B(?=(\d{3})+$)/g, ',') + (b ? '.' + b : ''); };
/* a share in percent with two useful digits: 0.052, 0.79, 4.7, 53 */
const pc = v => { const p = v * 100; return p === 0 ? '0' : fmt(p, p >= 10 ? 0 : p >= 1 ? 1 : p >= 0.1 ? 2 : 3); };
function rng(seed) { let a = (seed * 2654435761) >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/* Counts from two open official tables.
   us: U.S. Census Bureau, Frequently Occurring Last Names in the 2020 Census (public domain).
   tw: Department of Household Registration, Taiwan, dataset 126774, 30 June 2023 (Open Government Data License 1.0).
   cum[i] = people carrying the RANKS[i] most common names; need[p-1] = names needed to cover p per cent; sq = sum of squared counts. */
const RANKS = [1, 2, 3, 4, 5, 6, 8, 10, 15, 20, 30, 50, 75, 100, 150, 200, 300, 500, 750, 1000];
const DATA = {
  us: { total: 298898231, cum: [2369644, 4227878, 5789273, 7175356, 8558606, 9708116, 11923140, 14037436, 18292529, 21829610, 27807857, 36342457, 44031104, 50086264, 59781345, 67382716, 79425967, 95530793, 108959081, 118745344],
    need: [2, 4, 6, 9, 11, 15, 19, 24, 29, 35, 42, 49, 58, 68, 79, 91, 104, 118, 134, 150, 169, 189, 210, 233, 258, 284, 313, 345, 380, 418, 458, 502, 550, 602, 659, 721, 788, 861, 939, 1025, 1117, 1218, 1329, 1448, 1578, 1719, 1871, 2037, 2217, 2412, 2625, 2858, 3112, 3388, 3692, 4026, 4392, 4790, 5230, 5717, 6257, 6858, 7525, 8266, 9087, 10004, 11031, 12185, 13487, 14963, 16642, 18544, 20712, 23182, 26001, 29232, 32959, 37271, 42280, 48119, 54941, 62970, 72452, 83727, 97304],
    top: [2369644, 1858234, 1561395, 1386083, 1383250, 1149510, 1129186, 1085838, 1074448, 1039848], sq: 46749303601348 },
  tw: { total: 23373283, cum: [2618994, 4566514, 5969322, 7209202, 8409122, 9364157, 11037448, 12339778, 14437145, 16039988, 18279713, 20690593, 21916713, 22582373, 23023141, 23171500, 23283449, 23344085, 23361960, 23367766],
    need: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 7, 7, 7, 7, 8, 8, 8, 9, 9, 9, 10, 10, 11, 11, 11, 12, 13, 13, 14, 14, 15, 16, 16, 17, 18, 18, 19, 20, 21, 22, 22, 23, 24, 25, 27, 28, 29, 30, 32, 33, 35, 36, 38, 40, 42],
    top: [2618994, 1947520, 1402808, 1239880, 1199920, 955035, 935684, 737607, 684531, 617799], sq: 21103123964151 }
};
/* share covered by the RANKS[i] most common names */
const cover = (k, i) => DATA[k].cum[i] / DATA[k].total;
const need = (k, p) => DATA[k].need[p - 1];
/* South Korea, census of 1 November 2015, millions, rounded in the report; Kim is given as 21.5% */
const KOREA = { five: [10.69, 7.307, 4.192, 2.334, 2.152], base: 10.69 / 0.215 };
const five = { cn: 0.308, kr: KOREA.five.reduce((a, b) => a + b, 0) / KOREA.base, tw: cover('tw', 4), us: cover('us', 4) };

/* Two strangers: the chance that they share a name, leaving out matches through the `skip` most common names */
const meet = (k, skip = 0) => { let s = DATA[k].sq; for (let i = 0; i < skip; i++) s -= DATA[k].top[i] ** 2; return s / DATA[k].total ** 2; };
/* 1,000 introductions: 0 no match, 1 match through a name outside the top `skip`, 2 match through one of them */
function introduce(k, skip, seed) { const r = rng(seed + 11), all = meet(k), rest = meet(k, skip), out = []; for (let i = 0; i < 1000; i++) { const x = r(); out.push(x < rest ? 1 : x < all ? 2 : 0); } return out; }

/* The village: every generation has n people, and each new person takes the surname of one person drawn at random.
   start: array of counts. u: chance that a child gets a brand-new name instead. Returns one Map-like array of counts per generation. */
function village(n, start, gens, seed, u = 0) {
  const r = rng(seed); let who = []; start.forEach((c, i) => { for (let j = 0; j < c; j++) who.push(i); }); let next = start.length; const out = [];
  const tally = () => { const m = new Map(); for (const w of who) m.set(w, (m.get(w) || 0) + 1); return m; };
  out.push(tally());
  for (let g = 0; g < gens; g++) { const nw = new Array(n); for (let i = 0; i < n; i++) nw[i] = u && r() < u ? next++ : who[Math.floor(r() * n)]; who = nw; out.push(tally()); }
  return out;
}
const equalStart = (n, k) => Array.from({ length: k }, (x, i) => Math.floor(n / k) + (i < n % k ? 1 : 0));
const biggest = m => { let id = -1, c = 0; for (const [i, v] of m) if (v > c) { c = v; id = i; } return { id, c }; };
/* average chance, over all possible histories, that two people drawn at random (with replacement) share a name */
const sameName = (g0, n, t, u = 0) => { const a = (1 - 1 / n) * (1 - u) ** 2; if (a === 1) return g0; const fix = (1 / n) / (1 - a); return fix + (g0 - fix) * a ** t; };
/* typical (root mean square) change in a name's share p after t generations of a village of n: the average change is nil */
const wander = (p, n, t) => Math.sqrt(p * (1 - p) * (1 - (1 - 1 / n) ** t));
/* names present on average once arrivals and losses balance (Ewens 1972, theta = 2 n u) */
const settled = (n, u) => { if (!u) return 1; const th = 2 * n * u; let s = 0; for (let i = 0; i < n; i++) s += th / (th + i); return s; };

/* One man's name when the number of name-carrying children is random (Poisson, average m): chance that it is gone after g generations, for k carriers */
function gone(m, g, k = 1) { let q = 0; for (let i = 0; i < g; i++) q = Math.exp(m * (q - 1)); return q ** k; }

/* Whose name does the child get? 250 couples, 500 children, half sons and half daughters. Each child's parents are drawn at random.
   rule: 'father', 'coin', 'both' (father's first, then mother's; the first one is passed on), 'early' (whichever comes first in the alphabet). */
function families(rule, gens, seed, k = 100, M = 250) {
  const r = rng(seed); let A = Array.from({ length: 2 * M }, (x, i) => i % k), B = A.slice();     // A = name passed on, B = second name
  for (let i = A.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [A[i], A[j]] = [A[j], A[i]]; } B = A.slice();
  const out = [], snap = () => { const c = new Array(k).fill(0); for (const a of A) c[a]++; let left = 0; for (const v of c) if (v) left++; const seen = rule === 'both' ? new Set(A.concat(B)).size : left; out.push({ left, seen, c }); };
  snap();
  for (let g = 0; g < gens; g++) {
    const nA = new Array(2 * M), nB = new Array(2 * M);
    for (let i = 0; i < 2 * M; i++) { const f = A[Math.floor(r() * M)], m = A[M + Math.floor(r() * M)]; nA[i] = rule === 'coin' ? (r() < 0.5 ? f : m) : rule === 'early' ? Math.min(f, m) : f; nB[i] = m; }
    A = nA; B = nB; snap();
  }
  return out;
}
/* average of `runs` villages: names left, names seen, share of the first name in the alphabet, carriers per starting name */
function familyLines(rule, gens, runs) {
  const L = Array.from({ length: gens + 1 }, () => ({ left: 0, seen: 0, first: 0, top: 0 }));
  for (let s = 1; s <= runs; s++) families(rule, gens, s).forEach((o, g) => { L[g].left += o.left / runs; L[g].seen += o.seen / runs; L[g].first += o.c[0] / 500 / runs; L[g].top += Math.max(...o.c) / 500 / runs; });
  return L;
}
return { fmt, pc, rng, RANKS, DATA, cover, need, KOREA, five, meet, introduce, village, equalStart, biggest, sameName, wander, settled, gone, families, familyLines };
});
