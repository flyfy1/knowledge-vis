/* Are some infinities bigger than others?: the models. Pure functions, no DOM, no text. Used by app.js, bindings.cjs and tests. */
(function (root, make) {
  if (typeof module === 'object' && module.exports) module.exports = make(); else root.InfinityModels = make();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
function fmt(x, d = 0) {
  if (typeof x === 'bigint') return String(x).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  const [a, b] = Math.abs(x).toFixed(d).split('.');
  return (x < 0 && Number(Math.abs(x).toFixed(d)) !== 0 ? '−' : '') + a.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (b ? '.' + b : '');
}
const gcd = (a, b) => { while (b) [a, b] = [b, a % b]; return a; };

/* ── the queue: number every pair (row c, seat s) along the slanted lines ── */
const queue = (c, s) => (c + s - 2) * (c + s - 1) / 2 + c;
function unqueue(k) { let d = 1; while (d * (d + 1) / 2 < k) d++; const c = k - d * (d - 1) / 2; return [c, d + 1 - c]; }

/* ── chapter 2: the full hotel ──
   arrive: one = a single guest, coach = one endless coach, many = endlessly many endless coaches
   rule:   up = everyone moves one room up, dbl = room n goes to 2n, pow = powers of primes */
const PRIMES = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31];
const oldRoom = (rule, n) => (rule === 'up' ? n + 1 : rule === 'dbl' ? 2 * n : Math.pow(2, n));
function newRoom(arrive, rule, c, s) {
  const k = arrive === 'one' ? 1 : arrive === 'coach' ? s : queue(c, s);
  if (rule === 'up') return k === 1 ? 1 : null;
  if (rule === 'dbl') return 2 * k - 1;
  return arrive === 'many' ? Math.pow(primeAt(c + 1), s) : Math.pow(3, arrive === 'one' ? 1 : s);
}
function primeAt(i) { let n = 1; for (let k = 0; k < i;) { n++; let p = true; for (let d = 2; d * d <= n; d++) if (n % d === 0) { p = false; break; } if (p) k++; } return n; }
/* who is in rooms 1..R, by moving everyone who could end up there */
function hotel({ arrive = 'coach', rule = 'dbl', R = 200 } = {}) {
  const rooms = Array.from({ length: R + 1 }, () => []);
  let homeless = 0;
  for (let n = 1; n <= R; n++) { const r = oldRoom(rule, n); if (r <= R) rooms[r].push({ old: n }); }
  const C = arrive === 'many' ? 60 : 1, S = arrive === 'one' ? 1 : R;
  for (let c = 1; c <= C; c++) for (let s = 1; s <= S; s++) { const r = newRoom(arrive, rule, c, s); if (r === null) homeless++; else if (r <= R) rooms[r].push({ c, s }); }
  const list = rooms.slice(1);
  return { rooms: list, doubled: list.filter(x => x.length > 1).length, empty: list.filter(x => !x.length).length, ok: homeless === 0 };
}

/* ── chapter 3: pairing rules ── */
const TARGETS = {
  even: { at: k => 2 * k, has: x => x > 0 && x % 2 === 0 },
  sq: { at: k => k * k, has: x => x > 0 && Number.isInteger(Math.sqrt(x)) },
  int: { at: k => (k % 2 ? (1 - k) / 2 || 0 : k / 2), has: () => true }            // 0, 1, −1, 2, −2 …
};
const RULES = {
  self: n => n,
  next: (n, T) => { let x = n; while (!T.has(x)) x++; return x; },
  dbl: n => 2 * n,
  quad: n => 4 * n,
  sq: n => n * n,
  zig: n => TARGETS.int.at(n)
};
function pairing({ target = 'even', rule = 'self', M = 1000, K = 30 } = {}) {
  const T = TARGETS[target], hit = new Map(), links = []; let lonely = 0;
  for (let n = 1; n <= M; n++) { const x = RULES[rule](n, T); if (T.has(x)) { hit.set(x, (hit.get(x) || 0) + 1); links.push(x); } else { lonely++; links.push(null); } }
  let missed = 0; for (let k = 1; k <= K; k++) if (!hit.has(T.at(k))) missed++;
  const doubled = [...hit.values()].filter(v => v > 1).length;
  return { links, lonely, missed, doubled, perfect: !lonely && !missed && !doubled };
}
/* how many of the first N whole numbers are in the target (for the whole-number target: the reverse question) */
function share(target, N) { return target === 'even' ? Math.floor(N / 2) / N : target === 'sq' ? Math.floor(Math.sqrt(N) + 1e-9) / N : N / (2 * N + 1); }

/* ── chapter 4: walk every fraction. Row q (denominator), column p (numerator). ── */
function walk({ p = 3, q = 5, path = 'diag', skip = true } = {}) {
  const g = gcd(p, q), P = skip ? p / g : p, Q = skip ? q / g : q;
  if (path === 'row') return Q === 1 ? { pos: P, cells: P, skipped: 0, P, Q, prev: P > 1 ? [P - 1, 1] : null, next: [P + 1, 1] } : { pos: null, cells: null, skipped: null, P, Q, prev: null, next: null };
  let pos = 0, cells = 0, prev = null, before = null, next = null, at = 0;
  for (let d = 2; !next; d++) for (let a = 1; a < d && !next; a++) {
    const b = d - a, use = !skip || gcd(a, b) === 1;
    if (!at) cells++;
    if (!use) continue;
    if (at) { next = [a, b]; break; }
    pos++; if (a === P && b === Q) { at = pos; before = prev; } prev = [a, b];
  }
  return { pos: at, cells, skipped: cells - at, P, Q, prev: before, next };
}

/* ── chapter 5: corner a number that is not on the list. All in whole numbers (BigInt), nothing rounded. ── */
const big = BigInt;
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const LISTS = {
  /* every fraction between 0 and 1, by denominator */
  frac(n) { const L = []; for (let q = 2; L.length < n; q++) for (let p = 1; p < q && L.length < n; p++) if (gcd(p, q) === 1) L.push({ a: big(p), b: big(q), kind: 'frac' }); return L; },
  /* every decimal that stops, by length */
  stop(n) { const L = []; for (let len = 1; L.length < n; len++) { const D = 10 ** len; for (let k = 1; k < D && L.length < n; k++) if (k % 10) L.push({ a: big(k), b: big(D), len, kind: 'stop' }); } return L; },
  /* the page's own made-up decimals, 40 digits each, fixed seed */
  rand(n) { const r = rng(20261225), L = []; for (let i = 0; i < n; i++) { let s = ''; for (let k = 0; k < 40; k++) s += Math.floor(r() * 10); L.push({ a: big(s), b: 10n ** 40n, kind: 'rand' }); } return L; }
};
/* cut into three equal closed parts; keep one that the number is not in. Which one, when several are free, is a fixed throw of dice. */
function corner(list, steps, seed = 7) {
  let a = 0n, den = 1n; const S = [], dice = rng(seed);
  for (let n = 0; n < steps; n++) {
    const x = list[n], D = den * 3n, t = Math.floor(dice() * 3); let j = 0;
    for (let k = 0; k < 3; k++) { j = (t + k) % 3; const lo = 3n * a + big(j), below = x.a * D < lo * x.b, above = x.a * D > (lo + 1n) * x.b; if (below || above) break; }
    const inside = x.a * den >= a * x.b && x.a * den <= (a + 1n) * x.b;
    S.push({ a, den, j, x, inside, at: inside ? Number((x.a * den - a * x.b) * 1000000n / x.b) / 1e6 : x.a * den < a * x.b ? -1 : 2 });
    a = 3n * a + big(j); den = D;
  }
  return { steps: S, a, den };
}
const digits = (a, den, d) => { const s = String(a * 10n ** big(d) / den).padStart(d, '0'); return s.slice(-d); };
function known(a, den) { const L = digits(a, den, 40), H = a + 1n === den ? '9'.repeat(40) : digits(a + 1n, den, 40); let k = 0; while (k < 40 && L[k] === H[k]) k++; return L.slice(0, k); }
const DEEP = 84;                                                             // 3^84 > 10^40: the missing number to 40 digits
function hunt({ list = 'frac', extra = 0, n = 5 } = {}) {
  let L = LISTS[list](DEEP + 12); const added = [], seed = i => 11 + 97 * Object.keys(LISTS).indexOf(list) + 13 * i;
  for (let i = 0; i < extra; i++) { const c = corner(L, DEEP, seed(i)), x = { a: 2n * c.a + 1n, b: 2n * c.den, kind: 'added', i: i + 1 }; added.unshift(x); L = [x, ...L]; }
  const now = corner(L, n, seed(extra)), deep = corner(L, DEEP, seed(extra));
  return { L, added, now, known: known(now.a, now.den), missing: digits(deep.a, deep.den, 12), deep };
}
function show(x) { return x.kind === 'frac' ? x.a + '/' + x.b : x.kind === 'stop' ? '0.' + String(x.a).padStart(x.len, '0') : '0.' + digits(x.a, x.b, 6) + '…'; }

/* ── chapter 6: numbering what is built from countable pieces ── */
const word = n => { let s = ''; while (n > 0) { n--; s = 'ab'[n % 2] + s; n = Math.floor(n / 2); } return s; };           // a, b, aa, ab, ba, bb, aaa …
const unword = s => [...s].reduce((n, c) => n * 2 + (c === 'a' ? 1 : 2), 0);
const subset = n => { const L = []; for (let m = n - 1, i = 1; m > 0; m = Math.floor(m / 2), i++) if (m % 2) L.push(i); return L; };
const unsubset = L => L.reduce((n, i) => n + 2 ** (i - 1), 1);
const BUILD = {
  join: { item: n => (n % 2 ? ['r', (n + 1) / 2] : ['b', n / 2]), back: ([k, v]) => (k === 'r' ? 2 * v - 1 : 2 * v) },
  pair: { item: unqueue, back: ([c, s]) => queue(c, s) },
  text: { item: word, back: unword },
  few: { item: subset, back: unsubset }
};
function roundTrip(op, N) { const seen = new Set(); for (let n = 1; n <= N; n++) { const x = BUILD[op].item(n), k = JSON.stringify(x); if (seen.has(k) || BUILD[op].back(x) !== n) return false; seen.add(k); } return true; }
const ENDLESS = { even: k => 2 * k, odd: k => 2 * k - 1, three: k => 3 * k, sq: k => k * k };
/* the number the last rule would give an endless collection, after its first j members */
const partial = (pat, j) => { let s = 1n; for (let k = 1; k <= j; k++) s += 2n ** big(ENDLESS[pat](k) - 1); return s; };

return { clamp, fmt, gcd, queue, unqueue, PRIMES, primeAt, oldRoom, newRoom, hotel, TARGETS, RULES, pairing, share, walk, LISTS, corner, digits, known, hunt, show, DEEP, BUILD, roundTrip, ENDLESS, partial };
});
