/* Why Achilles catches the tortoise: every number and verdict on the page. No text. */
(function (root) {
'use strict';
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
function fmt(x, d) {
  if (!isFinite(x)) return '–';
  let s = Math.abs(x).toFixed(d); const neg = x < 0 && Number(s) !== 0;
  const p = s.split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ','); s = p.join('.');
  return (neg ? '−' : '') + s;
}
/* a length or a time: plain when it is readable, a power of ten when it is tiny */
function small(x, d = 2) {
  if (x === 0 || Math.abs(x) >= 0.01) return fmt(x, d);
  let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e;
  if (Math.abs(m).toFixed(1) === '10.0') { m /= 10; e++; }
  return fmt(m, 1) + ' × 10⁻' + String(-e).split('').map(c => SUP[c]).join('');
}

/* ch2: Achilles runs to where the tortoise was, again and again. Closed forms plus remainder, never a loop to convergence. */
const CHASE = { a: 5, b: 0.5, lead: 9, n: 3 };
function chase(o) {
  const { a, b, lead, n } = { ...CHASE, ...o }, r = b / a, catches = a > b || lead === 0;
  const gapAt = k => lead * r ** k, timeAt = k => (lead / a) * (r === 1 ? k : (1 - r ** k) / (1 - r));
  const T = lead === 0 ? 0 : a > b ? lead / (a - b) : Infinity;
  const stages = []; for (let k = 0; k < n; k++) stages.push({ gap: gapAt(k), dt: gapAt(k) / a, x: a * timeAt(k + 1) });
  return { r, catches, stages, used: timeAt(n), gap: gapAt(n), left: catches ? T - timeAt(n) : Infinity, T, X: a * T, timeAt, gapAt };
}

/* ch4: a dropped ball that hits a plate infinitely often in a finite time */
const G = 9.8, BALL = { h: 1, e: 0.8, wire: 'flip', p: 0.5 };
function ball(o) {
  const { h, e, wire, p } = { ...BALL, ...o }, t1 = Math.sqrt(2 * h / G), end = t1 * (1 + e) / (1 - e), t = p * end;
  const rem = j => 2 * t1 * e ** j / (1 - e), hit = j => end - rem(j);                                   // time of the j-th hit
  const done = p >= 1, hits = done ? Infinity : t < t1 ? 0 : Math.max(1, Math.floor(Math.log(2 * t1 / ((1 - e) * (end - t))) / Math.log(1 / e) + 1e-9));
  const height = x => {
    if (x >= end) return 0; if (x <= t1) return h - G * x * x / 2;
    let j = Math.max(1, Math.floor(Math.log(2 * t1 / ((1 - e) * (end - x))) / Math.log(1 / e) + 1e-9));
    const s = x - hit(j), v = G * t1 * e ** j; return Math.max(0, v * s - G * s * s / 2);
  };
  const air = wire === 'flip' ? hits % 2 === 1 : wire === 'break';
  return { t1, end, t, hits, height, hit, done, state: done ? (wire === 'flip' ? 'open' : wire === 'make' ? 'on' : 'off') : air ? 'on' : 'off', atEnd: wire === 'flip' ? 'open' : wire === 'make' ? 'on' : 'off' };
}

/* ch5: average speed on both sides of one instant */
const MOTION = {
  steady: { t0: 1, x: t => 60 * t, v: 60 },
  slow: { t0: 1, x: t => 120 * (1 - Math.exp(-t / 2)), v: 60 * Math.exp(-0.5) },
  top: { t0: 2, x: t => 20 * t - 5 * t * t, v: 0 },
  wall: { t0: 1, x: t => (t <= 1 ? 60 * t : 60 - 15 * (t - 1)), v: null, before: 60, after: -15 }
};
function speed(kind, k) {
  const m = MOTION[kind], dt = 2 ** -k, a = m.x(m.t0 - dt), b = m.x(m.t0), c = m.x(m.t0 + dt);
  return { dt, before: (b - a) / dt, after: (c - b) / dt, dist: Math.abs(c - b), v: m.v, t0: m.t0 };
}

/* ch6: one pile, three theories. A line k means: a heap has at least k grains. */
const HEAP = { m: 50, w: 20, n: 40 }, FULL = 100;
function heap(o) {
  const { m, w, n } = { ...HEAP, ...o }, lo = clamp(m - w, 2, FULL), hi = clamp(m + w, 2, FULL), N = hi - lo + 1;
  const degree = x => clamp((x - lo + 1) / N, 0, 1);                                                      // share of the acceptable lines that x reaches
  const step = x => Math.min(1, 1 - degree(x) + degree(x - 1));                                          // Lukasiewicz: "if x is a heap, x − 1 is"
  return { lo, hi, N, line: n >= m, all: n >= hi, none: n < lo, degree: degree(n), degreeAt: degree, step, worst: 1 - 1 / N };
}
/* degree still guaranteed after n steps, each true to degree d, under two rules for joining premises */
const chain = (d, n) => ({ luk: Math.max(0, 1 - n * (1 - d)), prod: d ** n });

/* ch7: a ship of 20 planks */
const SHIP = { N: 20, r: 20, g: 1 };
function ship(o) {
  const { N, r, g } = { ...SHIP, ...o }, kept = N - r, biggest = Math.min(g, r), visits = r ? Math.ceil(r / g) : 0;
  const A = { matter: kept * 2 > N, relic: kept > 0, path: biggest * 2 < N, form: true, role: true };
  const B = { matter: r * 2 > N, relic: r > 0, path: false, form: r === N, role: false };
  return { kept, moved: r, biggest, visits, A, B, whole: r === N };
}

/* ch8: sentences about sentences. Each is [target, says]; target 0..2 is a speaker, 'F' is the plain fact 1 + 1 = 2. */
function talk(S) {
  const out = [];
  for (let k = 0; k < 2 ** S.length; k++) {
    const v = S.map((_, i) => !(k >> (S.length - 1 - i) & 1));
    if (S.every(([to, says], i) => v[i] === ((to === 'F' ? true : v[to]) === says))) out.push(v);
  }
  return out;
}
const TALKS = { liar: [[0, false]], self: [[0, true]], pair: [[1, true], [0, false]], duel: [[1, false], [0, false]], ring: [[1, false], [2, false], [0, false]], fact: [[1, true], ['F', true]] };

const api = { clamp, fmt, small, CHASE, chase, G, BALL, ball, MOTION, speed, HEAP, FULL, heap, chain, SHIP, ship, talk, TALKS };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.ParadoxModels = api;
})(typeof window !== 'undefined' ? window : globalThis);
