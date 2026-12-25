/* How children come to read minds: the page's models. Every story, name and score is invented; published numbers are marked.
   - ch1  who thinks what. One ball, two lidded places, two people. A person's belief changes only when they see a move.
          Four beliefs are kept: Mimi's, Bo's, what Bo thinks Mimi thinks, what Mimi thinks Bo thinks. Bo never notices the window.
   - ch2  the published age line of Wellman, Cross & Watson (2001): ln(p / (1 - p)) = -3.96 + 0.09 x months (362 primary
          conditions), and -3.51 + 0.09 x months (453 conditions). One change at a time, as odds ratios from their Table 2.
   - ch3  a staircase of five tasks. Children stand on steps 0..5 of one of two orders; answers then flip with a slip rate. The
          share of answer patterns that still looks like a perfect staircase is summed over all 32 patterns.
   - ch5  the two theories of Goodman et al. (2006), with their priors: alternate desire ~ Beta(1,10), change of belief without
          seeing ~ Beta(1,5). The marginal likelihoods are integrals over those two unknowns.
   - ch7  who lied? A mind-reading score and a tendency to lie correlate at r; a child lies when the tendency passes a cut.
          Chance that the child who lied has the higher score.
   UMD: window.MindModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.MindModels = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const fmt = (x, d) => { const s = Math.abs(x).toFixed(d || 0); const [i, f] = s.split('.'); const g = i.replace(/\B(?=(\d{3})+(?!\d))/g, ','); return (x < 0 && Number(s) !== 0 ? '−' : '') + g + (f ? '.' + f : ''); };
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const gauss = R => Math.sqrt(-2 * Math.log(1 - R())) * Math.cos(2 * Math.PI * R());
  const phi = x => Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI);
  function Phi(x) { // series near zero, continued fraction in the tails
    if (x < 0) return 1 - Phi(-x);
    if (x < 3) { let s = x, u = x; for (let k = 1; k < 80; k++) { u *= x * x / (2 * k + 1); s += u; } return 0.5 + phi(x) * s; }
    let f = 0; for (let k = 40; k > 0; k--) f = k / (x + f); return 1 - phi(x) / (x + f);
  }
  function PhiInv(p) { let a = -8, b = 8; for (let i = 0; i < 80; i++) { const m = (a + b) / 2; if (Phi(m) < p) a = m; else b = m; } return (a + b) / 2; }

  /* ───────── ch1: who thinks what ───────── */
  // places: 0 basket, 1 box. mimi: 'in' | 'out' | 'window'; bo: 'in' | 'out'
  const scene = () => ({ ball: 0, mimi: 'in', bo: 'in', m: 0, b: 0, bm: 0, mb: 0, moves: 0 });
  function move(s) {
    const to = 1 - s.ball, q = Object.assign({}, s, { ball: to, moves: s.moves + 1 });
    if (s.mimi !== 'out') { q.m = to; if (s.bo === 'in') q.mb = to; } // Mimi sees the ball, and sees whether Bo is watching
    if (s.bo === 'in') { q.b = to; if (s.mimi === 'in') q.bm = to; }  // Bo does not know about the window
    return q;
  }
  const place = (s, who, where) => Object.assign({}, s, { [who]: where });
  function classic() { let s = scene(); s = place(s, 'mimi', 'out'); s = move(s); return place(s, 'mimi', 'in'); }

  /* ───────── ch2: the age line ───────── */
  const LINE = { a: -3.96, b: 0.09, all: -3.51 };        // published
  const ODDS = { plain: 1, trick: 1.90, hands: 1.96, gone: 2.17, said: 1.92, au: 2.27, jp: 1 / 1.48 }; // published, one at a time
  const inv = z => 1 / (1 + Math.exp(-z));
  const right = (months, change, all) => inv((all ? LINE.all : LINE.a) + LINE.b * months + Math.log(ODDS[change || 'plain']));
  const half = (change, all) => -((all ? LINE.all : LINE.a) + Math.log(ODDS[change || 'plain'])) / LINE.b;

  /* ───────── ch3: the staircase ───────── */
  // tasks: 0 wants differ, 1 opinions differ, 2 seeing is knowing, 3 false belief, 4 hidden feeling
  const ORDER = { west: [0, 1, 2, 3, 4], china: [0, 2, 1, 3, 4] };
  const STAIR = { slip: 4, other: 30 };                   // TUNED
  const onStep = (order, k) => { const p = [0, 0, 0, 0, 0]; for (let i = 0; i < k; i++) p[ORDER[order][i]] = 1; return p; };
  const isStair = (p, order) => { let gap = false; for (const t of ORDER[order]) { if (!p[t]) gap = true; else if (gap) return false; } return true; };
  const isFour = p => { let gap = false; for (const t of [0, 2, 3, 4]) { if (!p[t]) gap = true; else if (gap) return false; } return true; };
  function stairs(o) { // slip, other in %; children equally spread over steps 0..5
    const e = o.slip / 100, q = o.other / 100; const r = { west: 0, china: 0, four: 0 };
    for (const [ord, w] of [['west', 1 - q], ['china', q]]) for (let k = 0; k <= 5; k++) {
      const base = onStep(ord, k);
      for (let bits = 0; bits < 32; bits++) {
        const p = base.map((v, i) => (bits >> i & 1 ? 1 - v : v)), flips = [0, 1, 2, 3, 4].reduce((s, i) => s + (bits >> i & 1), 0);
        const pr = w / 6 * Math.pow(e, flips) * Math.pow(1 - e, 5 - flips);
        if (isStair(p, 'west')) r.west += pr; if (isStair(p, 'china')) r.china += pr; if (isFour(p)) r.four += pr;
      }
    }
    return r;
  }
  function children(o, n, seed) { // a drawn group, sorted by number right
    const R = rng(seed), a = [];
    for (let i = 0; i < n; i++) { const ord = R() < o.other / 100 ? 'china' : 'west', k = Math.floor(R() * 6); a.push(onStep(ord, k).map(v => (R() < o.slip / 100 ? 1 - v : v))); }
    return a.sort((x, y) => x.reduce((s, v) => s + v, 0) - y.reduce((s, v) => s + v, 0));
  }
  const GUESS = 6 / 32;                                   // coin-tossing on all five

  /* ───────── ch5: two theories ───────── */
  const EPOCH = { seen: 20, lucky: 6, wrong: 1 };         // Goodman et al.'s own illustrative mix
  // integrals by the midpoint rule over desire e ~ Beta(1,10) and belief change g ~ Beta(1,5); e = u^3 puts points close together
  // near zero, where many right looks push it. Late rounds sit far out in the tail of g, so g is stepped evenly, not by quantiles.
  const NG = 180, EG = [], GG = [];
  for (let i = 0; i < NG; i++) { const u = (i + 0.5) / NG, e = u * u * u; EG.push({ e, w: Math.log(3 * u * u * 10 * Math.pow(1 - e, 9)) }); GG.push({ g: u, w: Math.log(5 * Math.pow(1 - u, 4)) }); }
  const newPlace = (e, g) => (1 - e) * g + e / 2;         // looks in the new place, although she did not see the move
  const LN = new Float64Array(NG * NG), LO = new Float64Array(NG * NG); // logs of new place and old place
  EG.forEach((a, i) => GG.forEach((b, k) => { const n = newPlace(a.e, b.g); LN[i * NG + k] = Math.log(n); LO[i * NG + k] = Math.log(1 - n); }));
  const LP = new Float64Array(NG * NG), LC = new Float64Array(NG);
  function average(a, extra) { // log of the summed weights, and the mean of exp(extra) under them; far-off terms are skipped
    let m = -Infinity, s = 0, x = 0; for (let i = 0; i < a.length; i++) if (a[i] > m) m = a[i];
    for (let i = 0; i < a.length; i++) if (a[i] > m - 40) { const p = Math.exp(a[i] - m); s += p; x += p * Math.exp(extra[i]); }
    return { ln: m + Math.log(s), mean: x / s };
  }
  const HALF = EG.map(a => Math.log(a.e / 2)), REST = EG.map(a => Math.log(1 - a.e / 2));
  function weigh(o, rounds) { // log10 odds of "seeing" over "copy", and the chance each gives to a look in the old place next
    const s = o.seen * rounds, l = o.lucky * rounds, w = o.wrong * rounds;
    for (let i = 0; i < NG; i++) {
      LC[i] = EG[i].w + (s + l) * REST[i] + w * HALF[i]; const k0 = EG[i].w + s * REST[i];
      for (let k = 0; k < NG; k++) { const q = i * NG + k; LP[q] = k0 + GG[k].w + l * LN[q] + w * LO[q]; }
    }
    const c = average(LC, HALF), p = average(LP, LO), lo = p.ln - Math.log(NG) - c.ln, post = inv(lo);
    return { lo: lo / Math.LN10, post, oldC: c.mean, oldP: p.mean, old: post * p.mean + (1 - post) * c.mean };
  }
  const AHEAD = 0.005;                                    // log10 odds; closer than 1.01 to 1 counts as level
  function overtakes(o, max) { for (let n = 1; n <= max; n++) if (weigh(o, n).lo > AHEAD) return n; return null; }

  /* ───────── ch7: which of the two lied? ───────── */
  const LIE = { r: 0.17, share: 64 };                     // r: Sai et al. 2021; share: 79 of 123 in Talwar & Lee 2008
  // score x and tendency y are standard normal with correlation r; lied when y > cut. P(score of a liar > score of a confessor)
  function whoLied(r, share) {
    const s = share / 100, cut = PhiInv(1 - s), k = Math.sqrt(1 - r * r), n = 1600, lo = -8, h = 16 / n; let F = 0, A = 0;
    for (let i = 0; i < n; i++) { const x = lo + (i + 0.5) * h, pl = 1 - Phi((cut - r * x) / k), f = phi(x) * h, c = f * (1 - pl) / (1 - s); A += f * pl / s * (F + c / 2); F += c; }
    return A;
  }
  // the urge-to-lie correlation that would make the plain yes/no answer correlate at r with the score (biserial correction)
  const ifYesNo = (r, share) => { const s = share / 100; return r * Math.sqrt(s * (1 - s)) / phi(PhiInv(1 - s)); };
  function pair(r, share, R) { // one child who lied, one who owned up
    const cut = PhiInv(1 - share / 100), k = Math.sqrt(1 - r * r); let a = null, b = null;
    while (a === null || b === null) { const x = gauss(R), y = r * x + k * gauss(R); if (y > cut) { if (a === null) a = x; } else if (b === null) b = x; }
    return { liar: a, honest: b };
  }

  /* ───────── published numbers drawn in the static diagrams ───────── */
  const FIG = {
    wp: [['a', 0], ['b', 57], ['c', 86]],                 // Wimmer & Perner 1983, both stories right, %
    box: { known3: 26, unknown3: 58, chance: 25 },        // Ghrear et al. 2021, three-year-olds, four boxes, model estimates, %
    peek: { all: 150, peeked: 123, denied: 79, named: 57, excuse: 28 }, // Talwar & Lee 2008
    young: [['a', 6, 18], ['b', 3, 12], ['c', 3, 12], ['d', 9, 10]],    // Evans & Lee 2013: denied, of those who peeked
    fair: [['a', 70], ['b', 58], ['c', 24]],              // Smith, Blake & Harris 2013: gave less than they said others should, %
  };
  return { fmt, rng, phi, Phi, PhiInv, scene, move, place, classic, LINE, ODDS, right, half, ORDER, STAIR, onStep, isStair, isFour, stairs, children, GUESS,
    EPOCH, AHEAD, newPlace, weigh, overtakes, LIE, whoLied, ifYesNo, pair, FIG };
});
