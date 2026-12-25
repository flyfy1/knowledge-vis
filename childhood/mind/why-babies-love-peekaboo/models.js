/* Why babies love peekaboo: the page's models. Sources are listed in BRIEF.md; settings of our own are marked OWN.
   - ch1  a made-up learner that counts when, and with whose face, the game comes back; surprise is -log2 p.
   - ch3  a fading memory of the new place against a habit of the old one (a reduced form of the published field model).
   - ch6  the looking-time sums of Bogartz et al. 2000: two explanations, one experiment.
   - ch7  one memory strength, two answers: looking asks less of it than reaching does.
   - ch8  the exploring result of Stahl and Feigenson 2015, worked back from the printed t values.
   None of them measures a baby. UMD: window.PeekModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.PeekModels = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* ───────── helpers ───────── */
  function fmt(x, d) {
    if (!isFinite(x)) return '—';
    d = d == null ? 0 : d;
    let s = Math.abs(x).toFixed(d);
    if (Number(s) === 0) s = (0).toFixed(d);
    const [i, f] = s.split('.');
    return (x < 0 && Number(s) !== 0 ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : '');
  }
  function rng(seed) { // mulberry32
    let a = seed >>> 0;
    return function () { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function Phi(x) { // erfc by the Numerical Recipes Chebyshev fit (fractional error < 1.2e-7)
    const z = Math.abs(x) / Math.SQRT2, t = 1 / (1 + 0.5 * z);
    const r = t * Math.exp(-z * z - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277)))))))));
    return x >= 0 ? 1 - r / 2 : r / 2;
  }

  /* ───────── ch1: when will the face come back? (all OWN) ───────── */
  // A round has eight beats. The learner starts with an even guess worth one round, then counts. It also starts 90% sure
  // that the same face returns, again worth one round.
  const GAME = { beats: 8, first: 12, seed: 6, other: 0.1, show: 40 };
  const TIMING = { fixed: [0, 0, 1, 0, 0, 0, 0, 0], mostly: [0, 0.15, 0.7, 0.15, 0, 0, 0, 0], any: new Array(8).fill(1 / 8) };
  const learner = () => ({ n: 0, beat: new Array(GAME.beats).fill(0), other: 0, log: [], last: null });
  const expects = L => L.beat.map(c => (1 / GAME.beats + c) / (1 + L.n));
  const expectsOther = L => (GAME.other + L.other) / (1 + L.n);
  const bits = p => -Math.log2(p);
  function play(L, type, r, other) { // one round: draw the beat, score the surprise, then learn from it
    let u = r(), k = 0; const T = TIMING[type]; while (k < T.length - 1 && u >= T[k]) { u -= T[k]; k++; }
    const p = expects(L)[k], q = other ? expectsOther(L) : 1 - expectsOther(L);
    L.last = { beat: k + 1, p, q, other: !!other, bits: bits(p) + bits(q) };
    L.log.push(L.last); L.n++; L.beat[k]++; if (other) L.other++;
    return L.last;
  }
  const entropy = type => TIMING[type].reduce((s, p) => s + (p ? p * bits(p) : 0), 0);

  /* ───────── ch3: the old place ───────── */
  // Clearfield et al. 2009 report about 80% going back after six finds and a 3-second wait; the constants are OWN, picked to
  // land there.
  const AB = { tau: 3, top: 0.65, keep: 0.65, noise: 0.25, end: 10 };
  const memory = (S, t) => S * Math.exp(-t / AB.tau);
  const habit = n => AB.top * (1 - Math.pow(AB.keep, n));
  const oldPlace = (S, t, n) => Phi((habit(n) - memory(S, t)) / AB.noise);
  function crossing(S, n) { const h = habit(n); return h <= 0 ? Infinity : S <= h ? 0 : AB.tau * Math.log(S / h); }

  /* ───────── ch6: two explanations of one looking time ───────── */
  // Looking = L ± CS (is the screen's movement new?) ± P (is the event impossible?). CS after 3 and 7 viewings of the full
  // turn: Bogartz, Shinskey, Schilling 2000, experiment 2. L, the straight line between, and P = 3.44 are OWN.
  const LOOK = { L: 15, P: 3.44, few: 3, many: 7, csFew: -3.44, csMany: 0.61, fMany: 0.22, tCrit: 2.011 };
  // The paper prints F(1, 48) = 0.22 for the group that saw the full turn 7 times, so its effect can't be told from zero.
  // Worked back (our reckoning): the smallest difference, full minus short, that such a group could tell from zero, in seconds.
  const blur = 2 * LOOK.tCrit * LOOK.csMany / Math.sqrt(LOOK.fMany);
  const verdict = (v, box) => { const k = look('knows', v, box).diff, f = look('familiar', v, box).diff, d = Math.abs(k - f); return d < 0.05 ? 'same' : d < blur ? 'small' : v === LOOK.many ? 'end' : 'part'; };
  const cs = v => LOOK.csFew + (LOOK.csMany - LOOK.csFew) * (v - LOOK.few) / (LOOK.many - LOOK.few);
  function look(why, views, box) { // seconds at the full turn and at the short turn
    const C = why === 'familiar' ? cs(views) : 0, P = why === 'knows' && box ? LOOK.P : 0;
    return { full: LOOK.L - C + P, short: LOOK.L + C - P, diff: 2 * P - 2 * C };
  }
  // Baillargeon 1987, experiment 1: seconds at the full and the short turn, 12 infants with the box and 12 without
  const B87 = { box: { full: 29.2, short: 17.7 }, none: { full: 15.1, short: 16.2 } };

  /* ───────── ch7: one memory, two answers (all OWN) ───────── */
  const TWO = { need: 0.3, noise: 0.15 };
  const eye = s => Phi((s - TWO.need) / TWO.noise);
  const hand = (s, extra) => Phi((s - TWO.need - extra) / TWO.noise);

  /* ───────── ch8: groups and single babies ───────── */
  // Exploring preference (this toy minus the new toy), 20 infants a group: t = -1.128 (ordinary), 2.395 (surprising),
  // Stahl and Feigenson 2015, experiment 4. Mean divided by spread is t / √n. Bell curves of equal spread are OWN.
  const TOY = { n: 20, tPlain: -1.128, tOdd: 2.395 };
  const plain = TOY.tPlain / Math.sqrt(TOY.n), odd = TOY.tOdd / Math.sqrt(TOY.n), gap = odd - plain;
  const higher = (k, f) => Phi(gap * f * Math.sqrt(k / 2)); // chance that the surprised side averages higher
  function draw(k, f, seed) { // one made-up experiment with k babies a side
    const r = rng(seed), g = () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
    const all = Array.from({ length: 40 }, g), mid = (plain + odd) / 2, a = [], b = [];
    for (let i = 0; i < k; i++) { a.push(mid - gap * f / 2 + all[i]); b.push(mid + gap * f / 2 + all[20 + i]); }
    const mean = x => x.reduce((s, v) => s + v, 0) / x.length;
    return { a, b, ma: mean(a), mb: mean(b) };
  }

  /* published numbers drawn on the diagrams */
  // Nomikou et al. 2017: share of phases with a smile, in %, at the 4-month and the 6-month visit
  const SMILE = { four: [37, 15, 5, 48], six: [46, 23, 9, 55] };
  // Kunin et al. 2024: average effect with its 95% interval
  const META = { odd: [0.290, 0.208, 0.372], fresh: [0.239, 0.109, 0.369] };

  return { fmt, rng, Phi, GAME, TIMING, learner, expects, expectsOther, bits, play, entropy, AB, memory, habit, oldPlace, crossing, LOOK, blur, verdict, cs, look, B87, TWO, eye, hand, TOY, plain, odd, gap, higher, draw, SMILE, META };
});
