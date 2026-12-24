/* Models for "Why can't you divide by zero?". Pure functions, no DOM, no language. Node: require(); browser: window.ZeroModels. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.ZeroModels = make(); })(typeof self !== 'undefined' ? self : this, function () {
'use strict';
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const minus = s => s.replace('-', '−');
/* x with d decimals, thousands separated, true minus sign */
function fmt(x, d = 0) {
  const s = Math.abs(x).toFixed(d), [a, b] = s.split('.');
  return (x < 0 && Number(s) !== 0 ? '−' : '') + a.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (b ? '.' + b : '');
}
/* shortest honest form: up to p significant digits; very large or small values as m × 10ⁿ, never 9.5e-7 */
const sup = n => String(n).replace(/[-\d]/g, d => (d === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]));
function short(x, p = 7) {
  const a = Math.abs(x);
  if (a !== 0 && (a >= 1e7 || a < 1e-4)) { const [m, e] = x.toExponential(Math.min(p, 4) - 1).split('e'); return minus(String(Number(m))) + ' × 10' + sup(Number(e)); }
  const [i, f] = String(Number(a.toPrecision(p))).split('.');
  return (x < 0 ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : '');
}

/* ch3: top = c·x^p, bottom = x^q, read at x = ±2^-k */
function race({ c = 1, p = 0, q = 1, k = 0 } = {}) {
  const x = 2 ** -k, d = p - q, even = Math.abs(d) % 2 === 0;
  const right = c * 2 ** (-k * d), left = even ? right : -right;
  const kind = d > 0 ? 'zero' : d === 0 ? 'meet' : even ? 'up' : 'split';
  return { x, right, left, topR: c * x ** p, topL: c * (-x) ** p, botR: x ** q, botL: (-x) ** q, kind, zeroOverZero: p > 0, at: t => c * t ** p / t ** q };
}

/* ch4: suppose 1 ÷ 0 = v; prod is what v × 0 is taken to be (0 as usual, or 1 so that ÷ undoes ×) */
function invent({ v = 0, prod = 0 } = {}) {
  const rec = t => (t === 0 ? v : 1 / t);
  const rows = [
    ['undo', prod, 1],                        // (1 ÷ 0) × 0 = 1
    ['zero', prod, 0],                        // v × 0 = 0
    ['split', prod, prod + prod],             // v × (0 + 0) = v × 0 + v × 0
    ['twice', rec(rec(0)), 0],                // 1 ÷ (1 ÷ 0) = 0
    ['share', rec(0 * 2), rec(0) * rec(2)],   // 1 ÷ (0 × 2) = (1 ÷ 0) × (1 ÷ 2)
    ['sign', rec(0), -rec(0) + 0]             // 1 ÷ (−0) = −(1 ÷ 0), and −0 is 0
  ].map(([id, l, r]) => ({ id, l, r, ok: Math.abs(l - r) < 1e-12 }));
  return { rows, broken: rows.filter(r => !r.ok).length };
}

/* ch6: four number systems. Values: a finite number, 'inf', '-inf', 'bot'; null = no answer; 'absent' = not a member */
const OPS = ['+', '-', '*', '/'];
function real(a, op, b) {
  if (typeof a !== 'number' || typeof b !== 'number') return 'absent';
  return op === '+' ? a + b : op === '-' ? a - b + 0 : op === '*' ? a * b + 0 : b === 0 ? null : a / b + 0;
}
function circle(a, op, b) {
  const A = a === 'inf', B = b === 'inf';
  if (!A && !B) return op === '/' && b === 0 ? (a === 0 ? null : 'inf') : real(a, op, b);
  if (op === '+' || op === '-') return A && B ? null : 'inf';
  if (op === '*') return a === 0 || b === 0 ? null : 'inf';
  return A && B ? null : A ? 'inf' : 0;
}
const toF = a => (a === 'inf' ? Infinity : a === '-inf' ? -Infinity : a === 'bot' ? NaN : a);
const fromF = x => (Number.isNaN(x) ? 'bot' : x === Infinity ? 'inf' : x === -Infinity ? '-inf' : x + 0);
function ieee(a, op, b) { const x = toF(a), y = toF(b); return fromF(op === '+' ? x + y : op === '-' ? x - y : op === '*' ? x * y : x / y); }
/* wheel of fractions over the rationals: pairs [top, bottom], any bottom allowed (Carlström 2001, section 1.2) */
const toW = a => (a === 'inf' ? [1, 0] : a === 'bot' ? [0, 0] : [a, 1]);
const fromW = ([x, y]) => (y === 0 ? (x === 0 ? 'bot' : 'inf') : x / y + 0);
function wheel(a, op, b) {
  const [x, y] = toW(a); let [z, w] = toW(b);
  if (op === '-') z = -z;
  if (op === '/') [z, w] = [w, z];
  return fromW(op === '+' || op === '-' ? [x * w + z * y, y * w] : [x * z, y * w]);
}
const SYSTEMS = { real, circle, ieee, wheel };

/* ch9: claimed gap d ÷ 10^e; how many top digits (base b) leave less than that? exact, with BigInt */
function nines({ d = 1, e = 6, b = 10 } = {}) {
  const N = 10n ** BigInt(e), D = BigInt(d), B = BigInt(b); let n = 0, p = 1n;
  while (p * D <= N) { p *= B; n++; }
  return { n, gap: d / 10 ** e, left: b ** -n, digit: b - 1 };
}

/* ch10: three candidate rules for minus times minus, tested on a × (b + c) = a × b + a × c */
const RULES = { plus: 1, minus: -1, none: 0 };
function times(a, b, rule = 'plus') { return a < 0 && b < 0 ? RULES[rule] * a * b + 0 : a * b + 0; }
function signs(rule = 'plus', R = 5) {
  let tried = 0, bad = 0;
  for (let a = -R; a <= R; a++) for (let b = -R; b <= R; b++) for (let c = -R; c <= R; c++) { tried++; if (times(a, b + c, rule) !== times(a, b, rule) + times(a, c, rule)) bad++; }
  return { tried, bad, left: times(-1, 1 + -1, rule), right: times(-1, 1, rule) + times(-1, -1, rule) };
}

/* ch11: three proofs that 1 = 2; every line is a pair of sides at the chosen x. div = what the step into this line divides by */
function proof(id, x = 1) {
  const L = { classic: [
    { l: x, r: x }, { l: x * x, r: x * x }, { l: x * x - x * x, r: x * x - x * x }, { l: (x + x) * (x - x), r: x * (x - x) },
    { l: x + x, r: x, div: x - x }, { l: 2 * x, r: x }, { l: 2, r: 1, div: x }],
  solve: [{ l: x - 3, r: 2 * x - 6 }, { l: 1 * (x - 3), r: 2 * (x - 3) }, { l: 1, r: 2, div: x - 3 }],
  root: [{ l: 1 - 3, r: 4 - 6 }, { l: 1 - 3 + 9 / 4, r: 4 - 6 + 9 / 4 }, { l: (1 - 3 / 2) ** 2, r: (2 - 3 / 2) ** 2 }, { l: 1 - 3 / 2, r: 2 - 3 / 2 }, { l: 1, r: 2 }] }[id];
  L.forEach(o => { o.ok = o.l === o.r; });
  const first = L.findIndex(o => !o.ok);
  return { lines: L, first, div: L[first].div };
}
return { clamp, fmt, short, race, invent, OPS, SYSTEMS, real, circle, ieee, wheel, nines, RULES, times, signs, proof };
});
