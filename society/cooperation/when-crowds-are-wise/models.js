/* When crowds are wise: the page's models. Sources are listed in BRIEF.md; settings of our own are marked OWN.
   - ch2  a jar of beans: the reader's guess joins invented guesses; the squared-error identity (exact).
   - ch3  the 19 centiles Galton printed in 1907, plus absurd cards: mean, median, trimmed mean (exact).
   - ch4  errors with a shared part: spread of a crowd's average, and how many independent people it is worth (exact).
   - ch5  24 people who move towards the people they can hear: ring, random regular net, star (iterated averaging).
   - ch7  voters who also predict the vote: the surprisingly popular answer (exact, ideal voters, endless crowd).
   UMD: window.CrowdModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CrowdModels = factory();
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
  const gauss = r => () => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
  function Phi(x) { // erfc by the Numerical Recipes Chebyshev fit (fractional error < 1.2e-7)
    const z = Math.abs(x) / Math.SQRT2, t = 1 / (1 + 0.5 * z);
    const r = t * Math.exp(-z * z - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277)))))))));
    return x >= 0 ? 1 - r / 2 : r / 2;
  }
  function PhiInv(p) { let lo = -9, hi = 9; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (Phi(m) < p) lo = m; else hi = m; } return (lo + hi) / 2; }
  const mean = a => a.reduce((s, x) => s + x, 0) / a.length;
  const sorted = a => a.slice().sort((x, y) => x - y);
  function median(a) { const s = sorted(a), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; }
  function trimmed(a, share) { const s = sorted(a), k = Math.floor(share * s.length + 1e-9); return mean(s.slice(k, s.length - k)); }

  /* ───────── the identity ───────── */
  // average squared miss = squared miss of the average + average squared distance from the average
  function split(guesses, truth) {
    const avg = mean(guesses);
    return { avg, crowd: (avg - truth) ** 2, each: mean(guesses.map(g => (g - truth) ** 2)), spread: mean(guesses.map(g => (g - avg) ** 2)) };
  }
  const EXAMPLE = { truth: 100, wide: [90, 100, 140], tight: [108, 110, 112] };

  /* ───────── Galton 1907 ───────── */
  const GALTON = {
    cards: 787, rejected: 13,
    printed: { median: 1207, weight: 1198, miss: 9 },            // Nature, 7 March 1907
    cardsSay: { median: 1208, weight: 1197, rank: 394 },         // his worksheets and the organiser's letter, read by Wallis 2014
    mean: 1197, q1: 1162, q3: 1236, sd: 61.895,                  // mean: Galton's letter of 28 March 1907; sd: Pearson 1924, in Wallis
    centiles: [1074, 1109, 1126, 1148, 1162, 1174, 1181, 1188, 1197, 1207, 1214, 1219, 1225, 1230, 1236, 1243, 1254, 1267, 1293], // 5°, 10°, … 95°
  };
  const lb = (cwt, qr, p) => cwt * 112 + qr * 28 + p; // hundredweight, quarters, pounds
  const ODD = { few: 120, many: 12000 }; // OWN: a zero too few, a zero too many
  function cards(k, kind) {
    const all = GALTON.centiles.concat(Array(k).fill(ODD[kind]));
    return { all, mean: mean(all), median: median(all), trim: trimmed(all, 0.2) };
  }

  const trimLeaks = k => Math.floor(0.2 * (GALTON.centiles.length + k) + 1e-9) < k; // trimming a fifth no longer removes every miswritten card

  /* ───────── ch2: beans ───────── */
  const JARS = [137, 214, 96, 178]; // OWN
  const CROWD = { bias: 0.95, spread: 0.38, max: 600 }; // OWN: typical guess 5% low, misses grow with the number
  function others(jar, n) {
    const g = gauss(rng(700 + jar * 31)), T = JARS[jar];
    return Array.from({ length: n }, () => Math.max(5, Math.min(CROWD.max, Math.round(T * CROWD.bias * Math.exp(CROWD.spread * g())))));
  }
  function beans(jar, n, mine) {
    const truth = JARS[jar], all = others(jar, n).concat([mine]), s = split(all, truth);
    const miss = Math.abs(s.avg - truth), closer = all.filter(x => Math.abs(x - truth) < miss - 1e-9).length;
    // shown to one decimal; the spread is shown as the difference, so that the three numbers on the page add up
    const each = Math.round(s.each * 10) / 10, crowd = Math.round(s.crowd * 10) / 10;
    return { truth, all, avg: s.avg, miss, closer, n: all.length, mine: Math.abs(mine - truth), raw: s, shown: { each, crowd, spread: Math.round((each - crowd) * 10) / 10 } };
  }

  /* ───────── ch4: errors with a shared part ───────── */
  const SIGMA = 20; // OWN: one person's typical miss, before any common push
  // miss of person i = push + √ρ·(luck everybody shares) + √(1−ρ)·(luck of one's own)
  const worth = (n, rho) => n / (1 + (n - 1) * rho);
  function shared(n, rho, push) {
    const sd = SIGMA * Math.sqrt(rho + (1 - rho) / n);
    return { sd, worth: worth(n, rho), cap: rho > 0 ? 1 / rho : Infinity, miss: Math.hypot(sd, push), floor: Math.hypot(SIGMA * Math.sqrt(rho), push), one: Math.hypot(SIGMA, push) };
  }
  const Q = Array.from({ length: 100 }, (_, i) => PhiInv((i + 0.5) / 100)); // a hundred repeats, spread evenly over the bell curve

  /* ───────── ch5: talk first ───────── */
  const TALK = { n: 24, truth: 100, hold: 0.5 }; // OWN: everyone keeps half of their own number each round
  const FIRST = (() => { const g = gauss(rng(77)), a = Array.from({ length: TALK.n - 1 }, () => 18 * g()), m = mean(a); return a.map(v => Math.round(106 + v - m)); })(); // OWN: the other 23, about 6 too high on average
  function net(kind) {
    const n = TALK.n, N = Array.from({ length: n }, () => []);
    if (kind === 'star') { for (let i = 1; i < n; i++) { N[0].push(i); N[i].push(0); } return N; }
    if (kind === 'ring') { for (let i = 0; i < n; i++) N[i].push((i + 1) % n, (i + n - 1) % n); return N; }
    const r = rng(5); // a random net in which everybody hears four others: shuffle, pair up, retry until simple and connected
    for (;;) {
      const s = []; for (let i = 0; i < n; i++) s.push(i, i, i, i);
      for (let i = s.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [s[i], s[j]] = [s[j], s[i]]; }
      const A = Array.from({ length: n }, () => new Set()); let ok = true;
      for (let i = 0; i < s.length && ok; i += 2) { if (s[i] === s[i + 1] || A[s[i]].has(s[i + 1])) ok = false; else { A[s[i]].add(s[i + 1]); A[s[i + 1]].add(s[i]); } }
      if (!ok) continue;
      const seen = new Set([0]), q = [0]; while (q.length) for (const v of A[q.pop()]) if (!seen.has(v)) { seen.add(v); q.push(v); }
      if (seen.size === n) return A.map(x => [...x].sort((a, b) => a - b));
    }
  }
  const NETS = { ring: net('ring'), web: net('web'), star: net('star') };
  function holds(start, how) { // share of one's own number kept each round
    if (how !== 'near') return start.map(() => TALK.hold);
    const miss = start.map(x => Math.abs(x - TALK.truth)); // OWN: from 0.9 for the nearest to 0.1 for the farthest, 0.5 on average
    const rank = miss.map(m => (miss.filter(v => v < m).length + (miss.filter(v => v === m).length - 1) / 2) / (TALK.n - 1));
    return rank.map(r => 1 - TALK.hold * (0.2 + 1.6 * r));
  }
  function talk(kind, how, one, rounds) {
    const start = [one].concat(FIRST), N = NETS[kind], w = holds(start, how); let x = start.slice();
    for (let t = 0; t < rounds; t++) x = x.map((v, i) => w[i] * v + (1 - w[i]) * mean(N[i].map(j => x[j])));
    const sd = a => { const m = mean(a); return Math.sqrt(mean(a.map(v => (v - m) ** 2))); }, miss = a => mean(a.map(v => Math.abs(v - TALK.truth)));
    const snap = v => Math.round(v * 1e9) / 1e9; // so that an average that stays put also prints the same
    return { start, now: x, avg0: snap(mean(start)), avg: snap(mean(x)), sd0: sd(start), sd: sd(x), miss0: miss(start), miss: miss(x) };
  }

  function talkSays(kind, how, one, rounds) { // which sentence fits, judged by the figures as printed
    const v = talk(kind, how, one, rounds), a = fmt(v.avg0, 1), b = fmt(v.avg, 1);
    if (!rounds) return 'start'; if (a === b) return 'flat';
    const near = Math.abs(v.avg - TALK.truth) < Math.abs(v.avg0 - TALK.truth);
    return kind === 'star' ? (near ? 'starToward' : 'starAway') : 'toward'; // with these people the net without a centre never moves away (checked in tests)
  }

  /* ───────── ch6: one expert or many ───────── */
  // an expert whose typical miss is a share k of everybody else's beats any crowd whose likeness is above k²
  const expertLine = k => k * k;

  /* ───────── ch7: the surprisingly popular answer ───────── */
  // prior: chance that "yes" is true before anybody looks; a, b: share who lean to yes if yes is true, if no is true (a > b)
  function popular(prior, a, b, yesTrue) {
    const postY = prior * a / (prior * a + (1 - prior) * b), postN = prior * (1 - a) / (prior * (1 - a) + (1 - prior) * (1 - b));
    const lean = yesTrue ? a : b;                       // share whose private hint says yes
    const votes = [postY > 0.5, postN > 0.5];           // what a person with a yes hint, with a no hint, votes
    const share = w => w * votes[0] + (1 - w) * votes[1]; // share of yes votes if a share w holds a yes hint
    const guess = p => p * share(a) + (1 - p) * share(b);
    const actual = share(lean), gy = guess(postY), gn = guess(postN), predicted = lean * gy + (1 - lean) * gn;
    return { postY, postN, split: votes[0] !== votes[1], actual, gy, gn, predicted, majority: actual > 0.5 ? 'yes' : actual < 0.5 ? 'no' : 'tie', surprise: Math.abs(actual - predicted) < 1e-12 ? 'none' : actual > predicted ? 'yes' : 'no' };
  }

  function popularSays(v, yesTrue) {
    if (v.surprise === 'none') return 'same'; if (v.majority === 'tie') return 'tie';
    return v.majority === (yesTrue ? 'yes' : 'no') ? 'both' : 'save';
  }

  /* ───────── ch8: published counts (Dreber et al. 2015) ───────── */
  const MARKET = { studies: 44, done: 41, right: 29, survey: [23, 40], replicated: 16 };

  return { fmt, rng, gauss, Phi, PhiInv, mean, median, trimmed, split, EXAMPLE, GALTON, lb, ODD, cards, trimLeaks, JARS, CROWD, others, beans, SIGMA, worth, shared, Q, TALK, FIRST, NETS, holds, talk, talkSays, expertLine, popular, popularSays, MARKET };
});
