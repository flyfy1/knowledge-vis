/* Pascal's wager. The page's five models. Runs in the browser and in Node (tests). No text here. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.WagerModels = make(); })(typeof self !== 'undefined' ? self : this, () => {
'use strict';
const fmt = (x, d = 0) => { const s = Number(x).toFixed(d); return (/^-0(\.0+)?$/.test(s) ? s.slice(1) : s).replace('-', '−'); };
const group = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ',');
const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
const pow10 = n => '10' + [...String(n)].map(c => SUP[c]).join('');

/* ───────── ch3: a table with four finite cells ─────────
   act and it comes true: +gain. act and it does not: -cost. leave it and it comes true: -miss. leave it and it does not: 0. */
function bet({ p, gain, cost, miss = 0 }) {
  const act = p * gain - (1 - p) * cost, leave = -p * miss, sum = gain + cost + miss;
  return { act, leave, diff: act - leave, even: sum > 0 ? cost / sum : null };             // even: the chance at which acting and leaving score the same
}
const PRESETS = { queue: { p: 0.3, gain: 4, cost: 1, miss: 0 }, two: { p: 0.5, gain: 1, cost: 1, miss: 0 }, three: { p: 0.5, gain: 2, cost: 1, miss: 0 } };

/* ───────── ch4: one stake, a prize of 10^k or a prize without end; a chance of 10^-j or exactly 0 ─────────
   k = null: the prize is infinite. j = null: the chance is exactly 0. */
function big({ k, j }) {
  if (k === null) return j === null ? { kind: 'fin', ev: -1, even: null, take: false } : { kind: 'inf', ev: null, even: null, take: true };
  const G = 10 ** k, even = 1 / (G + 1);
  if (j === null) return { kind: 'fin', ev: -1, even, take: false };
  const p = 10 ** -j; return { kind: 'fin', ev: 10 ** (k - j) - (1 - p), even, take: j <= k };         // p(G + 1) > 1 exactly when 10^-j(10^k + 1) > 1, that is j <= k
}

/* ───────── ch5: five plans, three kinds of prize, four chances ─────────
   A plan wagers with chance q. Stake 2. Expected value of a plan = q·(p·prize − (1 − p)·2).
   finite: prize 1,000,000. plain: the prize is ∞, with ∞·r = ∞ for r > 0 and ∞·0 = 0. shrink: the prize is a number ω larger than every whole number that does get smaller when halved.
   chance eps: smaller than every 1/n, above 0; on this page exactly 1/ω. */
const STAKE = 2, FINITE = 1000000, PLANS = { sure: 1, coin: 1 / 2, die: 1 / 6, ticket: 1e-6, none: 0 }, PRIZES = ['finite', 'plain', 'shrink'], CHANCES = { half: 1 / 2, milli: 1 / 1000, eps: 'eps', zero: 0 };
function plan(q, prize, chance) {
  const p = CHANCES[chance];
  if (q === 0) return { w: 0, v: 0, t: 'num' };                                            // never wagers: 0, whatever the prize
  if (p === 0) return { w: 0, v: -q * STAKE, t: 'num' };                                   // the encyclopedia's convention: ∞ × 0 = 0
  if (prize === 'plain') return p === 'eps' ? { t: 'und' } : { t: 'inf' };                 // ∞ × (1/∞) has no agreed value
  if (prize === 'shrink') return p === 'eps' ? { w: 0, v: q * (1 - STAKE), t: 'num', near: true } : { w: q * p, v: -q * (1 - p) * STAKE, t: 'num' };
  return p === 'eps' ? { w: 0, v: -q * STAKE, t: 'num', near: true } : { w: 0, v: q * (p * FINITE - (1 - p) * STAKE), t: 'num' };
}
const above = (a, b) => (a.t === 'inf' ? b.t !== 'inf' : b.t === 'inf' ? false : a.w !== b.w ? a.w > b.w : a.v > b.v);
function plans(prize, chance) {
  const ids = Object.keys(PLANS), val = Object.fromEntries(ids.map(i => [i, plan(PLANS[i], prize, chance)]));
  if (ids.some(i => val[i].t === 'und')) return { val, top: null };                        // nothing can be ranked
  return { val, top: ids.filter(i => !ids.some(o => above(val[o], val[i]))) };
}

/* ───────── ch6: three teachings and a fourth row that follows none ─────────
   Weights are the reader's; "none of the three" always weighs 10. Every prize is infinite. */
const ROWS = ['a', 'b', 'c', 'n'], RULES = ['own', 'open', 'sincere', 'loss'], REST = 10;
function many({ a, b, c }, rule) {
  const s = a + b + c + REST, p = { a: a / s, b: b / s, c: c / s }, out = {};
  for (const r of ROWS) {
    let win = r === 'n' ? 0 : p[r], lose = 0;
    if (rule === 'open' && r !== 'a') win += p.a;                                          // A also receives everybody who lives well
    if (rule === 'sincere') { if (r === 'c') win = 0; if (r === 'n') win = p.c; }          // C turns away whoever joined for the prize, and receives those who did not bet
    if (rule === 'loss') lose = ['a', 'b', 'c'].reduce((x, o) => x + (o === r ? 0 : p[o]), 0);   // each teaching also brings infinite loss to everybody else
    out[r] = { win, lose, ev: win > 0 && lose > 0 ? 'und' : win > 0 ? 'inf' : lose > 0 ? 'neg' : 'fin' };
  }
  const best = Math.max(...ROWS.map(r => out[r].win));
  return { rows: out, tied: ROWS.filter(r => out[r].ev === 'inf'), und: ROWS.some(r => out[r].ev === 'und'), best, lead: best > 0 ? ROWS.filter(r => Math.abs(out[r].win - best) < 1e-12) : [] };
}

/* ───────── ch8: a stranger's promise of 10^n happy days, for a stake of one day ─────────
   Belief starts at 1 in 1,000 for a promise of one day and is divided by 10^alpha each time the promise grows tenfold. Work in powers of ten. */
const START = -3, CAP = 30000;
function promise({ n, alpha, cap }) {
  const N = 10 ** n, logV = cap ? Math.log10(CAP) + n - Math.log10(N + CAP) : n, logC = START - alpha * n;
  return { logC, logV, logE: logV + logC, take: logV + logC > 1e-12 };
}
function promisePeak({ alpha, cap }) {                                                     // the largest expected gain over promises from 1 to 10^30 days
  let best = { logE: -Infinity, n: 0 }; for (let i = 0; i <= 3000; i++) { const n = i / 100, e = promise({ n, alpha, cap }).logE; if (e > best.logE + 1e-12) best = { logE: e, n }; } return best;
}
const promiseCross = alpha => (alpha < 1 ? -START / (1 - alpha) : null);                   // without a cap: from this power of ten on, the promise is worth more than the stake

return { fmt, group, pow10, bet, PRESETS, big, STAKE, FINITE, PLANS, PRIZES, CHANCES, plan, plans, ROWS, RULES, REST, many, START, CAP, promise, promisePeak, promiseCross };
});
