/* Is play really learning?: models. Runs in the browser and in node; no DOM, no text.
   Every setting is this page's own; published figures are kept apart in FIG. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.PlayModels = make(); })(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const Z95 = 1.959964;
  const fmt = (x, d) => { const s = Math.abs(x).toFixed(d == null ? 0 : d); return (x < 0 && Number(s) !== 0 ? '−' : '') + s.replace(/\B(?=(\d{3})+(?!\d))/, ','); };

  /* seeded random numbers: mulberry32 and Box–Muller */
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const normal = R => Math.sqrt(-2 * Math.log(1 - R())) * Math.cos(2 * Math.PI * R());

  /* ch2: a box with two levers. RULES: which lever (or both) lights the lamp. A press is 'l', 'r' or 'lr'. The demonstration was 'lr', and it lit. */
  const RULES = ['left', 'right', 'either', 'both'];
  const lights = (rule, press) => (press === 'lr' ? true : rule === 'either' || (rule === 'left' && press === 'l') || (rule === 'right' && press === 'r'));
  const rulesLeft = log => RULES.filter(r => log.every(e => lights(r, e.press) === e.lit));
  /* expected information, in bits, from one more press when the rules left are equally likely */
  function bits(left, press) { const n = left.length, k = left.filter(r => lights(r, press)).length; const h = m => (m ? m / n * Math.log2(n / m) : 0); return h(k) + h(n - k); }
  /* chance that somebody who picks one of the three presses at random has tried each lever alone within n presses */
  const settled = n => 1 - 2 * Math.pow(2 / 3, n) + Math.pow(1 / 3, n);

  /* ch3: a toy with 4 hidden functions among POOL things one could try. The player does not know the number K: before any showing, 1 to 4 are equally likely.
     A teacher who knows the toy and shows s things: likelihood 1 if K = s, q if K > s (q = how readily the player thinks a teacher leaves things out).
     Somebody who only stumbled on them: the same likelihood for every K >= s. The player has T tries in all and gives up earlier once the next try would work with a chance below STOP. */
  const TOY = { K: 4, pool: 12, stop: 0.04 };
  const choose = (n, k) => { if (k < 0 || k > n) return 0; let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; };
  function belief(s, teacher, q, t, f) { // P(K) after t tries of which f worked
    const N = TOY.pool - s, w = [0, 0, 0, 0, 0]; let sum = 0;
    for (let K = Math.max(1, s); K <= 4; K++) { const h = K - s, show = !s || !teacher || K === s ? 1 : q; w[K] = show * choose(N - t, h - f) / choose(N, h); sum += w[K]; }
    return w.map(x => x / sum);
  }
  const more = (s, teacher, q, t, f) => belief(s, teacher, q, t, f).reduce((a, p, K) => a + (K > s + f ? p : 0), 0);
  function nextWorks(s, teacher, q, t, f) { const left = TOY.pool - s - t; if (left <= 0) return 0; return belief(s, teacher, q, t, f).reduce((a, p, K) => a + p * Math.max(0, K - s - f), 0) / left; }
  /* exact: the toy really has 4; found = expected number found by the player, by = the same after each try, tries = average number of tries */
  function explore(s, teacher, q, T) {
    const N = TOY.pool - s, H = TOY.K - s; let st = new Map([[0, 1]]), found = 0, tries = 0; const by = [0];
    for (let t = 0; t < T; t++) {
      const nx = new Map(); let go = 0;
      for (const [f, p] of st) { if (t >= N || nextWorks(s, teacher, q, t, f) < TOY.stop) continue; go += p; const hit = (H - f) / (N - t); if (hit > 0) { nx.set(f + 1, (nx.get(f + 1) || 0) + p * hit); found += p * hit; } if (hit < 1) nx.set(f, (nx.get(f) || 0) + p * (1 - hit)); }
      tries += go; by.push(found); st = nx;
    }
    return { found, tries, by, known: s + found, more: more(s, teacher, q, 0, 0) };
  }

  /* ch4: does the machine run on single blocks or only on two together? In each round three things are seen with two new blocks: X alone, Y alone, both.
     The machine misbehaves with chance e each time. Under "single" each block is a starter with chance 1/2; under "together" these two are the right pair. */
  function roundLik(kind, e) { // likelihood of one round under each rule; kind 'pair': no, no, yes; kind 'one': yes, no, yes
    const seen = kind === 'pair' ? [0, 0, 1] : [1, 0, 1], L = pred => pred.reduce((a, p, i) => a * (p === seen[i] ? 1 - e : e), 1);
    return { single: (L([0, 0, 0]) + L([1, 0, 1]) + L([0, 1, 1]) + L([1, 1, 1])) / 4, pair: L([0, 0, 1]) };
  }
  function odd(prior, e, kind, n) { const r = roundLik(kind, e), o = prior / (1 - prior) * Math.pow(r.pair / r.single, n); return o / (1 + o); } // P(together) after n rounds
  function roundsTo(prior, e, kind) { for (let n = 0; n <= 60; n++) { const p = odd(prior, e, kind, n); if (kind === 'pair' ? p > 0.5 : p < 0.5) return n; } return null; }

  /* ch5: a learning trap. Four kinds of block arrive equally often: black or white, striped or plain. Only black striped ones cost c stars; the others give 1.
     The player tries everything until the first loss, then blames "black". Each later black block is still tried with chance e. One black plain block shows the true rule. */
  function trap(e, c, n) {
    let naive = 1, sus = 0, know = 0, sum = 0; const by = [0], kn = [0];
    for (let i = 0; i < n; i++) {
      sum += naive * (3 - c) / 4 + sus * (0.5 + e * (1 - c) / 4) + know * 0.75;
      const a = naive / 4, b = sus * e / 4; naive -= a; sus += a - b; know += b; by.push(sum); kn.push(know);
    }
    return { by, know: kn, total: sum };
  }
  /* first block after which the curious player is ahead for good, on average */
  function crossing(e, c, max) { const a = trap(0, c, max).by, b = trap(e, c, max).by; let k = null; for (let i = 1; i <= max; i++) { if (b[i] > a[i] + 1e-9) { if (k == null) k = i; } else k = null; } return k; }
  /* one life, drawn block by block */
  function life(e, c, n, seed) { const R = rng(seed); let s = 0, sum = 0; const by = [0]; for (let i = 0; i < n; i++) { const k = Math.floor(R() * 4), go = R(); if (k >= 2) sum += 1; else if (s === 0) { if (k === 0) { sum -= c; s = 1; } else sum += 1; } else if (s === 1) { if (go < e) { if (k === 0) sum -= c; else { sum += 1; s = 2; } } } else if (k === 1) sum += 1; by.push(sum); } return by; }

  /* ch7: three accounts of why children who pretend more score higher, and what each predicts for three kinds of study (difference in SD) */
  const D = 0.5;
  const PRED = { special: { watch: D, none: D, other: D }, many: { watch: D, none: D, other: 0 }, along: { watch: D, none: 0, other: 0 } };
  const WORLDS = ['special', 'many', 'along'];
  const seTwo = n => Math.sqrt(2 / n);
  function study(world, kind, n, seed) { const se = seTwo(n), v = PRED[world][kind] + se * normal(rng(seed)); return { kind, n, v, lo: v - Z95 * se, hi: v + Z95 * se }; }
  function weigh(log) { const l = WORLDS.map(w => log.reduce((a, r) => a - Math.pow((r.v - PRED[w][r.kind]) / seTwo(r.n), 2) / 2, 0)), m = Math.max(...l), e = l.map(x => Math.exp(x - m)), s = e.reduce((a, b) => a + b, 0); return e.map(x => x / s); }

  /* published figures drawn or quoted on the page; sources in BRIEF.md */
  const FIG = {
    toy: { found: [['a', 0.72], ['b', 1.30], ['c', 1.20], ['d', 1.15]], time: [119.2, 179.6, 132.7, 205.7], n: [25, 20, 20, 20], two: [0.50, 0.75, 1.31, 1.00] }, // Bonawitz et al. 2011
    candy: { adults: 86.3, children: 42.9, chance: 25 }, // Blanco & Sloutsky 2021, experiment 1
    guided: [['a', 0.63, 0.17, 1.09], ['b', 0.40, 0.05, 0.74], ['c', 0.24, 0.12, 0.35], ['d', 0.28, -0.22, 0.79], ['e', 0.21, -0.04, 0.46], ['f', 0.06, -0.21, 0.33], ['g', -0.03, -0.13, 0.08], ['h', -0.06, -0.16, 0.04], ['i', -0.06, -0.39, 0.27], ['j', -0.17, -1.09, 0.75]], // Skene et al. 2022, table 2, against direct instruction
    size: [['s', 0.41, 0.09, 0.73], ['l', 0.08, -0.14, 0.31]],
    share: [9, 58], // Lew-Levy et al. 2022, play as a share of observations, about ages 3 to 6, across twelve societies
  };
  return { fmt, rng, normal, Z95, RULES, lights, rulesLeft, bits, settled, TOY, belief, more, nextWorks, explore, roundLik, odd, roundsTo, trap, crossing, life, PRED, WORLDS, study, weigh, seTwo, FIG };
});
