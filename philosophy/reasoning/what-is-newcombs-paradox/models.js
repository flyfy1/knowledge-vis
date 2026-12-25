/* Newcomb's paradox. The page's five models. Runs in the browser and in Node (tests). No text here. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.NewcombModels = make(); })(typeof self !== 'undefined' ? self : this, () => {
'use strict';
const fmt = (x, d = 0) => { const s = Number(x).toFixed(d); return (/^-0(\.0+)?$/.test(s) ? s.slice(1) : s).replace('-', '−'); };
const group = x => (x < 0 ? '−' : '') + String(Math.abs(Math.round(x))).replace(/\B(?=(\d{3})+$)/g, ',');
const average = x => { const r = Math.round(x * 10), d = r % 10; return group((r - d) / 10) + (d ? '.' + d : ''); };                    // one decimal, rounded before grouping
const seeded = seed => { let s = seed % 2147483647; if (s <= 0) s += 2147483646; return () => (s = (s * 48271) % 2147483647) / 2147483647; };

/* ───────── ch1: a predictor that only counts ─────────
   History is a list of 'one' and 'both'. It looks for earlier moments that followed the same last two choices, then the same last choice, then at everything,
   and guesses what came next more often. With nothing to go on, or a tie everywhere, it guesses 'one'. It never sees the choice it is guessing. */
const FULL = 1000, OPEN = 1, NEED = { 2: 2, 1: 2, 0: 1 }, JUDGE = 20;   // JUDGE: rounds before a hit rate is shown as a percentage
function guess(hist) {
  for (const k of [2, 1, 0]) {
    if (hist.length < k) continue;
    const tail = hist.slice(hist.length - k).join(); let one = 0, both = 0;
    for (let i = k; i < hist.length; i++) if (hist.slice(i - k, i).join() === tail) { if (hist[i] === 'one') one++; else both++; }
    if (one + both >= NEED[k] && one !== both) return { say: one > both ? 'one' : 'both', k, hit: Math.max(one, both), of: one + both };
  }
  return { say: 'one', k: null, hit: 0, of: 0 };
}
const pay = (choice, full) => (full ? FULL : 0) + (choice === 'both' ? OPEN : 0);
function game() {                                                              // the guess for the next round exists before the choice is made
  const g = { hist: [], rounds: [], next: guess([]) };
  g.play = choice => {
    const p = g.next, full = p.say === 'one', other = choice === 'one' ? 'both' : 'one';
    const r = { choice, guess: p, full, hit: p.say === choice, got: pay(choice, full), else_: pay(other, full) };
    g.rounds.push(r); g.hist.push(choice); g.next = guess(g.hist); return r;
  };
  return g;
}
function tally(rounds) {
  const pick = c => rounds.filter(r => r.choice === c), avg = L => (L.length ? L.reduce((a, r) => a + r.got, 0) / L.length : null), one = pick('one'), both = pick('both');
  return { n: rounds.length, hits: rounds.filter(r => r.hit).length, total: rounds.reduce((a, r) => a + r.got, 0), one: one.length, both: both.length, avgOne: avg(one), avgBoth: avg(both), left: one.length * OPEN };
}
function auto(kind, n, seed) { const g = game(), rnd = seeded(seed); for (let i = 0; i < n; i++) g.play(kind === 'coin' ? (rnd() < 0.5 ? 'one' : 'both') : kind); return g; }

/* ───────── ch4: average result among people who chose the same way ─────────
   a: how often the predictor is right, the same for both choices. Money counts in proportion. */
const BIG = 1000000, SMALL = 1000, SMALLS = [1000, 10000, 100000, 250000, 500000, 750000, 1000000];
function odds(a, small = SMALL, big = BIG) {
  const one = a * big, both = (1 - a) * big + small, even = (1 + small / big) / 2, d = one - both;
  return { one, both, even, best: Math.abs(d) < 1e-6 ? 'tie' : d > 0 ? 'one' : 'both' };
}

/* ───────── ch5: the same table under two rules ─────────
   s: how likely you think it is, before choosing, that you will take one box. q: how likely the closed box is to be full, all told. */
function rules(a, s, small = SMALL, big = BIG) {
  const q = s * a + (1 - s) * (1 - a), sign = odds(a, small, big);
  return { q, sign, cause: { one: q * big, both: q * big + small, best: 'both' } };
}

/* ───────── ch6: a hidden trait behind a habit and a nuisance ─────────
   Half of the people have the trait. It pulls towards the habit with chance k (without it: 1 - k), beyond the wish: at k = 0.5 there is no such hidden push. The nuisance follows the trait: 8 in 10 with it, 1 in 10 without.
   r: how well a person can feel the trait before choosing. This person feels it. The habit is worth 2, the nuisance costs 10. */
const TRAIT = { joy: 2, harm: 10, withT: 0.8, noT: 0.1 };
function habit(k, r) {
  const given = (x, y) => (r * x + (1 - r) * y === 0 ? r : r * x / (r * x + (1 - r) * y)), nuis = t => t * TRAIT.withT + (1 - t) * TRAIT.noT;
  const tDo = given(k, 1 - k), tNot = given(1 - k, k), pDo = nuis(tDo), pNot = nuis(tNot), p = nuis(r);
  const signDo = TRAIT.joy - TRAIT.harm * pDo, signNot = -TRAIT.harm * pNot, d = signDo - signNot;
  return { pDo, pNot, p, signDo, signNot, causeDo: TRAIT.joy - TRAIT.harm * p, causeNot: -TRAIT.harm * p, sign: Math.abs(d) < 1e-9 ? 'tie' : d > 0 ? 'do' : 'not' };
}

/* ───────── ch9: Death in Damascus ─────────
   p: how strongly you lean towards staying. Death has already gone to one of the two cities, guessing your choice with accuracy a.
   Surviving is worth L, the journey costs c. gap: staying minus fleeing, by the causal rule, at the present lean. */
const LIFE = 100, PUSH = 0.8;
function lean(p, a, c, L = LIFE) {
  const here = p * a + (1 - p) * (1 - a), stay = L * (1 - here), flee = L * here - c;
  return { here, stay, flee, gap: stay - flee };
}
function rest(a, c, L = LIFE) {                                                // the lean at which both cities look equally good; null when it lies outside 0..1
  if (a === 0.5) return c === 0 ? { kind: 'any', p: null } : { kind: 'stay', p: 1 };
  const p = ((1 + c / L) / 2 - (1 - a)) / (2 * a - 1);
  return p > 1 + 1e-9 ? { kind: 'stay', p: 1 } : { kind: 'mix', p: Math.min(1, p) };
}
function think(p, a, c, how, L = LIFE) {
  const g = lean(p, a, c, L).gap; if (Math.abs(g) < 1e-9) return p;
  return how === 'jump' ? (g > 0 ? 1 : 0) : Math.min(1, Math.max(0, p + PUSH * g / L));
}

/* ch7: the best a predictor can do against a coin it cannot foresee, and against somebody who is told the prediction and does the opposite */
const bestAgainstCoin = b => Math.max(b, 1 - b);
const contrary = said => (said === 'one' ? 'both' : 'one');

return { fmt, group, average, seeded, FULL, OPEN, JUDGE, guess, pay, game, tally, auto, BIG, SMALL, SMALLS, odds, rules, TRAIT, habit, LIFE, PUSH, lean, rest, think, bestAgainstCoin, contrary };
});
