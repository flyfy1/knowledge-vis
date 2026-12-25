/* What is common knowledge?: the page's models. Exact enumeration over possible worlds; no text here. */
(root => {
'use strict';
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const fmt = (x, d = 0) => { if (!Number.isFinite(x)) return '∞'; const s = Math.abs(x).toFixed(d).split('.'); s[0] = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, ','); return (x < 0 && Number(x.toFixed(d)) !== 0 ? '−' : '') + s.join('.'); };
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const bits = m => { let c = 0; while (m) { c += m & 1; m >>= 1; } return c; };
const range = n => [...Array(n).keys()];

/* ch2: the island. A world is a bit mask: bit i = person i has blue eyes. The real world is the first k bits.
   Person i cannot tell world w from w with bit i flipped. */
const blueKnowers = (n, W, w) => { let L = 0; for (let i = 0; i < n; i++) if ((w >> i & 1) && !W.has(w ^ (1 << i))) L |= 1 << i; return L; };
function island(o) {
  const { n, k, said, nights } = { n: 6, k: 3, said: true, nights: 0, ...o }, real = (1 << k) - 1, all = range(1 << n);
  let W = new Set(said ? all.filter(w => w) : all), left = 0, when = null; const gone = {};
  if (said) gone[0] = 0;
  for (let d = 1; d <= nights && !left; d++) {
    const seen = blueKnowers(n, W, real), keep = new Set([...W].filter(w => blueKnowers(n, W, w) === seen));
    for (const w of W) if (!keep.has(w)) gone[w] = d;
    W = keep; if (seen) { left = seen; when = d; }
  }
  return { n, k, real, worlds: W, gone, left: bits(left), when, count: W.size, total: 1 << n, low: Math.min(...[...W].map(bits)), knows: bits(blueKnowers(n, W, real)) };
}
/* night on which the k blue-eyed people leave when the visitor truthfully says "at least j of you have blue eyes" */
const leaveNight = (k, j = 1) => k - j + 1;

/* ch3: who heard it? A world is [eyes, heard]. Nobody blue means nobody can have been told.
   aloud: everyone hears and sees everyone hear. privately: each is told alone and knows nothing about the others.
   doubt: said aloud, but the others are not sure that person 0 was awake. */
function worldsFor(n, mode) {
  const all = (1 << n) - 1, out = [];
  for (let e = 0; e <= all; e++) {
    if (mode === 'silent') out.push([e, 0]);
    else if (mode === 'aloud') { if (e) out.push([e, all]); }
    else if (mode === 'private') { if (e) for (let h = 0; h <= all; h++) out.push([e, h]); else out.push([0, 0]); }
    else { out.push([e, 0]); if (e) out.push([e, all], [e, all & ~1]); }
  }
  return out;
}
const cellKey = (i, w) => (w[0] & ~(1 << i)) * 2 + (w[1] >> i & 1);
function knowers(n, W) {                                     // for each world: who knows that their own eyes are blue
  const canBeNot = range(n).map(i => { const s = new Set(); for (const w of W) if (!(w[0] >> i & 1)) s.add(cellKey(i, w)); return s; });
  return W.map(w => { let L = 0; for (let i = 0; i < n; i++) if ((w[0] >> i & 1) && !canBeNot[i].has(cellKey(i, w))) L |= 1 << i; return L; });
}
/* number of times "everyone knows that" can be put in front of "somebody has blue eyes" and stay true */
function depth(n, W, real) {
  let front = W.filter(w => w[0] === real[0] && w[1] === real[1]), seen = new Set(front.map(w => w.join())), d = 0;
  const cells = range(n).map(i => { const m = new Map(); for (const w of W) { const key = cellKey(i, w); if (!m.has(key)) m.set(key, []); m.get(key).push(w); } return m; });
  while (front.length) {
    if (front.some(w => !w[0])) return d - 1;
    const next = []; for (const w of front) for (let i = 0; i < n; i++) { const c = cells[i].get(cellKey(i, w)); for (const v of c) { const s = v.join(); if (!seen.has(s)) { seen.add(s); next.push(v); } } }
    front = next; d++;
  }
  return Infinity;
}
function telling(o) {
  const { n, k, mode } = { n: 5, k: 3, mode: 'private', ...o }, all = (1 << n) - 1, real = [(1 << k) - 1, mode === 'silent' ? 0 : all];
  let W = worldsFor(n, mode); const d0 = depth(n, W, real), left = Array(n).fill(null); let out = 0;
  const at = W.length;
  for (let d = 1; d <= 2 * n + 2; d++) {
    const K = knowers(n, W), j = W.findIndex(w => w[0] === real[0] && w[1] === real[1]), seen = K[j] & ~out;
    W = W.filter((w, x) => (K[x] & ~out) === seen);
    for (let i = 0; i < n; i++) if (seen >> i & 1) left[i] = d;
    out |= seen;
  }
  return { n, k, left, depth: d0, start: at, first: left.some(x => x) ? Math.min(...left.filter(x => x)) : null, last: left.some(x => x) ? Math.max(...left.filter(x => x)) : null, gone: left.filter(x => x).length };
}

/* ch5: confirmations. Ann sees whether the path is open (chance q). If it is, a message goes out and each message
   is confirmed automatically; each is lost with chance p, and the exchange stops at the first loss.
   Going together on an open path is worth 1 to each, going alone costs c, staying is 0. */
function exchange(p, seed) { const r = rng(seed * 104729 + 17); let n = 0; while (n < 400 && r() >= p) n++; return n; }   // messages that arrived
const through = (p, n) => (1 - p) ** n;
const mean = p => (1 - p) / p;
/* a team whose last message brought no answer: chance that the message itself was lost */
const lostFirst = p => 1 / (2 - p);
/* the most hopeful consistent plan: start with everyone willing, remove whoever loses by moving, repeat. */
function plan(o) {
  const { p, c, q, T } = { p: 0.1, c: 1, q: 0.5, T: 60, ...o };
  // type A0: path closed. A(i), i>=1: sent i messages, got i-1. B(i): received i messages, i>=0.
  const A = Array(T + 1).fill(true), B = Array(T + 1).fill(true); A[0] = false; let rounds = 0, moved = true;
  // the state "m messages arrived" (open path) has chance q p (1-p)^m; A is type 1+floor(m/2), B is type ceil(m/2)
  while (moved) {
    moved = false; rounds++;
    for (let i = 0; i <= T; i++) if (B[i]) {                 // B(0): closed, or open with m=0; B(i): m=2i-1 (A is i) or m=2i (A is i+1)
      const gain = i === 0 ? q * p * (A[1] ? 1 : -c) - (1 - q) * c : ((A[i] ? 1 : -c) + (1 - p) * (i < T ? (A[i + 1] ? 1 : -c) : (A[i] ? 1 : -c))) / (2 - p);
      if (gain <= 1e-12) { B[i] = false; moved = true; }
    }
    for (let i = 1; i <= T; i++) if (A[i]) {                 // A(i): m=2i-2 (B is i-1) or m=2i-1 (B is i)
      const gain = ((B[i - 1] ? 1 : -c) + (1 - p) * (B[i] ? 1 : -c)) / (2 - p);
      if (gain <= 1e-12) { A[i] = false; moved = true; }
    }
    if (rounds > 5000) break;
  }
  const holds = A[T] && B[T], a = A.indexOf(true), b = B.indexOf(true);
  return { holds, a: holds ? a : null, b: holds ? b : null, need: holds ? Math.max(2 * a - 2, 2 * b - 1) : null, rounds };   // need: messages that must arrive before both move
}
/* open path: chance that both move / that exactly one moves, when Ann moves from type a and Bo from type b */
function outcome(p, a, b) { let both = 0, one = 0; for (let m = 0; m < 4000; m++) { const pr = p * (1 - p) ** m, x = 1 + Math.floor(m / 2) >= a, y = Math.ceil(m / 2) >= b; if (x && y) both += pr; else if (x || y) one += pr; } return { both, one }; }

/* ch7: two people, one ticket. Ann is told its row, Bo its column; stars mark the winning tickets. */
const BOARDS = {
  slow: { row: [0, 0, 0, 1, 1, 1, 2, 2, 2, 2, 2, 2], col: [0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2], star: [0, 5, 9, 11] },
  cross: { row: [0, 0, 1, 1], col: [0, 1, 0, 1], star: [0, 3] }
};
function invent(seed) { const r = rng(seed * 6007 + 3), row = [], col = [], star = [], used = {}; for (let i = 0; i < 12; i++) { let a, b; do { a = Math.floor(r() * 4); b = Math.floor(r() * 3); } while ((used[a * 3 + b] || 0) > 1); used[a * 3 + b] = (used[a * 3 + b] || 0) + 1; row.push(a); col.push(b); } const at = range(12).sort((x, y) => row[x] - row[y] || col[x] - col[y]), R = at.map(i => row[i]), Q = at.map(i => col[i]); range(12).forEach(i => { if (r() < 0.4) star.push(i); }); if (!star.length) star.push(5); return { row: R, col: Q, star }; }
function talk(B, real) {
  const N = B.row.length, win = new Set(B.star); let P = range(N); const said = [];
  const frac = (who, w, S) => { const g = who ? B.col : B.row, C = S.filter(x => g[x] === g[w]); return [C.filter(x => win.has(x)).length, C.length]; };
  const same = (a, b) => a[0] * b[1] === b[0] * a[1];
  for (let t = 0; t < 40; t++) {
    const who = t % 2, f = frac(who, real, P), keep = P.filter(w => same(frac(who, w, P), f));
    P = keep; said.push({ who, f, open: P, a: frac(0, real, P), b: frac(1, real, P) });
    const f0 = frac(0, real, P), f1 = frac(1, real, P);
    if (t >= 1 && same(f0, f1) && P.every(w => same(frac(0, w, P), f0) && same(frac(1, w, P), f1))) break;
  }
  const a = frac(0, real, P), both = range(N).filter(w => B.row[w] === B.row[real] && B.col[w] === B.col[real]);
  return { said, end: a, endB: frac(1, real, P), agree: same(a, frac(1, real, P)), pooled: [both.filter(x => win.has(x)).length, both.length], startA: frac(0, real, range(N)), startB: frac(1, real, range(N)) };
}

/* ch8: people who stop at level m. Someone who sees s blue-eyed people needs s + 1 steps to conclude "mine too" on night s + 1.
   Full reasoners take it for granted that everyone reasons fully. Each person is a full reasoner with chance d. */
function crowd(o) {
  const { n, k, m, d, seed } = { n: 12, k: 3, m: 2, d: 0.5, seed: 1, ...o }, r = rng(seed * 7919 + 101), full = range(n).map(() => r() < d), can = (i, steps) => full[i] || m >= steps, left = Array(n).fill(null);
  for (let i = 0; i < k; i++) if (can(i, k)) left[i] = k;
  const right = left.filter(x => x).length;
  if (!right) for (let i = k; i < n; i++) if (can(i, k + 1)) left[i] = k + 1;           // nobody moved on night k: a brown-eyed reasoner concludes "then mine are blue"
  return { full, left, right, wrong: left.filter((x, i) => x && i >= k).length };
}
function crowdOdds(o) { const { n, k, m, d } = { n: 12, k: 3, m: 2, d: 0.5, ...o }, x = m >= k ? 1 : d, y = m >= k + 1 ? 1 : d; return { all: x ** k, none: (1 - x) ** k, wrong: (1 - x) ** k * (1 - (1 - y) ** (n - k)) }; }

const api = { clamp, fmt, rng, bits, island, leaveNight, worldsFor, knowers, depth, telling, exchange, through, mean, lostFirst, plan, outcome, BOARDS, invent, talk, crowd, crowdOdds };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.CommonModels = api;
})(typeof window !== 'undefined' ? window : globalThis);
