/* The raven paradox. The page's five models. Runs in the browser and in Node (tests). No text here.
   Every "factor" is: chance of the find if the rule is true, divided by its chance if the rule is false in the stated way. Above 1 it counts for the rule, below 1 against it. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.RavenModels = make(); })(typeof self !== 'undefined' ? self : this, () => {
'use strict';
const fmt = (x, d = 0) => { const s = Number(x).toFixed(d); return /^-0(\.0+)?$/.test(s) ? s.slice(1) : s; };
const group = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ',');
const trim = s => (s.includes('.') ? s.replace(/0+$/, '').replace(/\.$/, '') : s);
/* A factor for reading. num and den are whole numbers, so "exactly 1" is decided without rounding, and a factor that is only nearly 1 is never printed as 1. */
function times(num, den) {
  if (num === 0) return '0'; if (num === den) return '1';
  const x = num / den, gap = Math.abs((num - den) / den);
  if (gap < 0.05) return trim(x.toFixed(Math.min(14, Math.ceil(-Math.log10(gap)) + 1)));
  if (x >= 1000) return group(x); if (x >= 100) return fmt(x); if (x >= 10) return trim(fmt(x, 1)); if (x >= 0.1) return trim(fmt(x, 3));
  return trim(x.toFixed(Math.ceil(-Math.log10(x)) + 1));
}
const side = (num, den) => (num === 0 ? 'out' : num === den ? 'none' : num > den ? 'for' : 'against');
/* A percentage that never claims 0 or 100 unless it is exactly that. left: what is missing to 1, for values too near 1 to subtract. */
function pct(p, left = 1 - p) {
  if (p === 0) return '0'; if (left === 0) return '100';
  if (left < 0.00001) return '>99.999'; if (left < 0.0005) return trim((100 - left * 100).toFixed(Math.ceil(-Math.log10(left * 100)) + 1));
  if (p < 0.00001) return '<0.001'; if (p < 0.0005) return trim((p * 100).toFixed(Math.ceil(-Math.log10(p * 100)) + 1));
  return trim(fmt(p * 100, 1));
}

/* ───────── The world: ravens, other things that are not black, other things that are black ─────────
   If the rule is false, w of the ravens are not black. What about everything else? Two choices:
   'paint': the other things are the same in both worlds; only the ravens differ in colour.
   'total': the number of things that are not black is the same in both worlds, so w other things have the opposite colour. */
function world(R, N, K, w, keep = 'paint') {
  const no = { black: R - w, white: w, apple: N, cat: K }, yes = { black: R, white: 0, apple: N, cat: K };
  if (keep === 'total') { yes.apple = N + w; yes.cat = K - w; }
  return { yes, no, all: R + N + K };
}
/* What a find counts for, by the way it was drawn. pool: which kinds of thing can come up. */
const POOL = { ravens: ['black', 'white'], nonblack: ['white', 'apple'], all: ['black', 'white', 'apple', 'cat'], nonravens: ['apple'] };
const KINDS = ['black', 'white', 'apple', 'cat'];
function finds(R, N, K, w, how, keep = 'paint') {
  const W = world(R, N, K, w, how === 'all' ? keep : 'paint'), sum = o => POOL[how].reduce((a, k) => a + o[k], 0), sy = sum(W.yes), sn = sum(W.no), out = {};
  /* A pile that is known to hold no ravens tells nothing about ravens, whatever comes out of it. */
  for (const k of KINDS) { if (!POOL[how].includes(k)) { out[k] = null; continue; } const num = W.yes[k] * sn, den = W.no[k] * sy; out[k] = { num, den, side: side(num, den) }; }
  return out;
}

/* ───────── ch4: what one find is worth, and how many are needed ───────── */
const RS = [100, 1000, 10000, 100000], NS = [100, 1000, 10000, 100000, 1000000, 10000000, 100000000, 1000000000], FS = [1, 2, 5, 10, 20, 50, 90], SURE = [0.9, 0.95, 0.99, 0.999];
function worth(R, N, f) {                                                   // f in per cent
  const w = R * f / 100, raven = [R, R - w], apple = [N + w, N], lr = -Math.log1p(-w / R), la = Math.log1p(w / N), d = (R - w) - N;
  return { w, raven, apple, lr, la, perRaven: lr / la, more: d < 0 ? 'raven' : d > 0 ? 'apple' : 'same', met: (N + w) / R * la / lr };
}
/* The black things that are not ravens, met for every raven if the rule is true, with as many non-black things in both worlds: what they weigh against the rule, in black ravens. */
const blackOthers = (R, K, f) => { const w = R * f / 100; return (K - w) / R * Math.log1p(w / (K - w)) / -Math.log1p(-w / R); };
const need = (sure, l) => Math.ceil(Math.log(sure / (1 - sure)) / l - 1e-9);   // from even odds
const belief = (n, l) => 1 / (1 + Math.exp(-n * l));

/* ───────── ch6: Good's two worlds (1967) ───────── */
const GOOD = { black: 100, other: 1000000 }, GB = [10, 50, 100, 200, 500, 1000, 5000, 20000], GW = [1, 10, 100, 1000];
function good(B, W, how = 'all') {
  const a = GOOD.black, ta = a + GOOD.other, tb = B + W + GOOD.other;
  const crow = [a * tb, (B + W) * ta], black = [B + W, B], both = [a * tb, B * ta];
  const use = how === 'all' ? both : black;
  return { crow: how === 'all' ? crow : [1, 1], black, both: use, side: side(use[0], use[1]) };
}

/* ───────── ch7: a budget for checking ─────────
   w cases break the rule. One look on the side the rule names finds one with chance w/R; one look at the things without the second mark, with chance w/(N + w).
   A look on the first side costs `cost`, a look on the other side costs 1. */
const CASES = { ravens: { R: 100, N: 1000000, w: 10 }, trip: { R: 400, N: 15, w: 4 } }, COSTS = [1, 2, 5, 10, 100, 1000, 10000, 20000, 100000], BUDGETS = [1, 10, 100, 1000, 10000, 100000, 1000000];
function budget(kase, cost, money) {
  const { R, N, w } = CASES[kase], n1 = Math.floor(money / cost), n2 = Math.floor(money), l1 = -Math.log1p(-w / R), l2 = -Math.log1p(-w / (N + w));
  const p1 = -Math.expm1(-n1 * l1), p2 = -Math.expm1(-n2 * l2), d = n1 * l1 - n2 * l2;
  return { n1, n2, p1, p2, left1: Math.exp(-n1 * l1), left2: Math.exp(-n2 * l2), even: l1 / l2, ahead: Math.abs(d) < 1e-12 ? 'same' : d > 0 ? 'first' : 'second' };
}

/* ───────── ch8: reports of white ravens ─────────
   Strict rule: every raven is black. Loose rule: one raven in Q is white. Even odds at the start.
   A look at a raven gets the colour wrong once in E looks (E = 0: never). n black reports, then k white ones, each about a different raven by a different person. */
const SEEN = [0, 10, 100, 1000, 10000], QS = [100, 1000, 10000], ES = [0, 10000, 1000, 100, 10];
function reports(n, Q, E, k) {
  const q = 1 / Q, e = E ? 1 / E : 0, b = Math.log((1 - e) / ((1 - q) * (1 - e) + q * e));
  const wn = e, wd = q * (1 - e) + (1 - q) * e, odds = E ? [Q, E + Q - 2] : [0, 1];   // odds: the same factor, wn / wd, in whole numbers
  if (k > 0 && e === 0) return { strict: 0, loose: 1, white: 0, odds };
  const l = n * b + (k ? k * Math.log(wn / wd) : 0);
  return { strict: 1 / (1 + Math.exp(-l)), loose: 1 / (1 + Math.exp(l)), white: wn / wd, odds };
}

return { fmt, group, trim, times, side, pct, world, POOL, KINDS, finds, RS, NS, FS, SURE, worth, blackOthers, need, belief, GOOD, GB, GW, good, CASES, COSTS, BUDGETS, budget, SEEN, QS, ES, reports };
});
