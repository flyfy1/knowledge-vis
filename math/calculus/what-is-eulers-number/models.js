/* What is Euler's number: every model on the page. No text here. Works in the browser (window.EulerModels) and in node. */
(function (root, make) { const M = make(); if (typeof module === 'object' && module.exports) module.exports = M; else root.EulerModels = M; })(typeof self !== 'undefined' ? self : this, function () {
'use strict';
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
function fmt(x, d) {
  if (!isFinite(x)) return '—';
  if (d == null) return String(x).replace('-', '−').replace(/\B(?=(\d{3})+$)/g, ',');
  let s = Math.abs(x).toFixed(d); const neg = x < 0 && Number(s) !== 0;
  const p = s.split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+$)/g, ','); return (neg ? '−' : '') + p.join('.');
}
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/* ch2: n equal payments in a year at a yearly rate of 100% */
const compound = n => Math.exp(n * Math.log1p(1 / n));              // does not add a tiny number to 1, so it stays right
const compoundOn = (n, digits) => Math.pow(digits ? Number((1 + 1 / n).toPrecision(digits)) : 1 + 1 / n, n); // a calculator that must store 1 + 1/n
/* ch3: slope of bˣ measured with a small step, as on a calculator */
const slope = (b, x, h) => (Math.pow(b, x + h) - Math.pow(b, x)) / h;
/* ch5: sum 1/0! + 1/1! + … + 1/k!, with whole numbers only, to d decimals (cut, not rounded) */
function sumDigits(k, d) { const S = 10n ** BigInt(d + 20); let t = S, s = S; for (let i = 1n; i <= BigInt(k); i++) { t /= i; s += t; } const q = String(s / 10n ** 20n); return q[0] + '.' + q.slice(1); }
function partial(k) { let t = 1, s = 1; for (let i = 1; i <= k; i++) { t /= i; s += t; } return s; }
const agree = (a, b) => { const p = a.slice(2), q = b.slice(2); let i = 0; while (i < p.length && p[i] === q[i]) i++; return i; }; // matching decimals

/* ch6: letters into envelopes */
function noMatch(n) { let t = 1, s = 1; for (let k = 1; k <= n; k++) { t *= -1 / k; s += t; } return s; }        // chance that no letter is right
function matchChance(n, m) { if (m > n) return 0; let f = 1; for (let i = 2; i <= m; i++) f *= i; return noMatch(n - m) / f; }
function shuffle(n, R) { const a = Array.from({ length: n }, (_, i) => i); for (let i = n - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const fixed = a => a.reduce((s, v, i) => s + (v === i ? 1 : 0), 0);
/* ch6: best choice. Look at the first r of n, then take the first one better than all of those. */
function pick(n, r) { if (r <= 0) return 1 / n; let s = 0; for (let j = r + 1; j <= n; j++) s += 1 / (j - 1); return r / n * s; }
function bestLook(n) { let b = 0; for (let r = 1; r < n; r++) if (pick(n, r) > pick(n, b)) b = r; return b; }
function tryPick(n, r, R) { const a = shuffle(n, R); let top = -1; for (let i = 0; i < r; i++) top = Math.max(top, a[i]); for (let i = r; i < n; i++) if (a[i] > top) return a[i] === n - 1; return false; }

/* ch7: dy/dt = −k·yᵖ from y(0) = 1 with y(1) = q. Time unit: the gap between the two readings. */
function left(p, q, t) {
  if (p === 1) return Math.pow(q, t);
  const a = 1 - p, v = 1 + (Math.pow(q, a) - 1) * t; return v <= 0 && a > 0 ? 0 : Math.pow(v, 1 / a);
}
/* ch8: n steps of multiplying by 1 + (a + bi)/n */
function steps(a, b, n) { const P = [[1, 0]]; let x = 1, y = 0; const c = 1 + a / n, d = b / n; for (let k = 0; k < n; k++) { [x, y] = [x * c - y * d, x * d + y * c]; P.push([x, y]); } return P; }
const euler = (a, b) => [Math.exp(a) * Math.cos(b), Math.exp(a) * Math.sin(b)];
/* ch9: chance of k heads in n fair tosses */
function heads(n, k) { let s = 0; for (let i = 1; i <= k; i++) s += Math.log((n - k + i) / i); return Math.exp(s - n * Math.LN2); }

const TEA = { hot: 90, room: 20, at: 10, then: 65, ask: 30 }; // the reader's example cup, °C and minutes
const CAF = { mean: 4, lo: 2, hi: 8, wait: 8 }, IOD = { half: 8.02, wait: 30 }; // hours; days
return { clamp, fmt, rng, compound, compoundOn, slope, sumDigits, partial, agree, noMatch, matchChance, shuffle, fixed, pick, bestLook, tryPick, left, steps, euler, heads, TEA, CAF, IOD, E: Math.E };
});
