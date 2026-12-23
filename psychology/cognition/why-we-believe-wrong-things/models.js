/* Why we believe wrong things: the page's models.
   - ch1  Wason's 2-4-6 task. Ten candidate rules, all of which 2-4-6 obeys; a test of three numbers strikes out every rule that
          disagrees with the answer. overlap() lists all triples from 1 to top and counts what a test can reveal about a guess.
   - ch2  the four-card task: a card can break "if P then Q" only if some hidden side makes P true and Q false. Found by listing hidden sides.
   - ch3  two readers, one pile of studies. Each study multiplies the odds by LR (or divides them). A study against the reader's
          starting side counts with weight w (its log is multiplied by w); w = 1 is Bayes' rule.
   - ch5  truth ratings against repetitions: published means (Hassan and Barber 2021), least-squares line in log10(n + 1).
   - ch8  self-estimates: guess = 50 + lift + follow·(score − 50) + scatter·noise, in percentile ranks, score uniform on 0–100.
          Nobody has a special blind spot unless `wild` > 0, which only widens the scatter of low scorers.
   - ch10 equal-variance signal detection: caught = Φ(eye/2 + doubt), wrongly doubted = Φ(−eye/2 + doubt).
   PUB holds published figures; BRIEF.md lists where each was read. Everything else is this page's own choice.
   UMD: window.BeliefModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.BeliefModels = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* ───────── helpers ───────── */
  function fmt(x, d) {
    if (!isFinite(x)) return '—';
    d = d == null ? 0 : d;
    let s = Math.abs(x).toFixed(d);
    if (Number(s) === 0) s = (0).toFixed(d);
    const [i, f] = s.split('.');
    const ii = i.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (x < 0 && Number(s) !== 0 ? '−' : '') + ii + (f ? '.' + f : '');
  }
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const pdf = z => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI);
  // standard normal distribution function: W. J. Cody-style series for small |z|, continued fraction for the tail
  function Phi(z) {
    if (z < 0) return 1 - Phi(-z);
    if (z > 38) return 1;
    if (z < 3) { let s = z, t = z; for (let k = 1; k < 120; k++) { t *= z * z / (2 * k + 1); s += t; if (t < 1e-17) break; } return 0.5 + pdf(z) * s; }
    let f = 0; for (let k = 60; k > 0; k--) f = k / (z + f); return 1 - pdf(z) / (z + f);
  }
  // chance that a random member of the higher group beats a random member of the other, two equal bell curves d standard deviations apart
  const beats = d => Phi(d / Math.SQRT2);

  /* ───────── published figures ───────── */
  const PUB = {
    wason: { n: 29, first: 6 },
    kroger: { p: 75, q: 60, np: 30, nq: 40, correct: 5, permission: 47, n: 40 },
    lrl: { orig: { pro: 3.1, con: -1.8, n: 48 }, again: { pro: 3.24, con: -2.81, n: 118 } },
    cream: { usedBetter: 223, usedWorse: 75, noBetter: 107, noWorse: 21 },
    repeat: { one: [[0, 3.76], [1, 4.27], [3, 4.51], [5, 4.49], [7, 4.49], [9, 4.69]], two: [[0, 3.64], [1, 4.26], [9, 4.78], [18, 4.72], [27, 4.87]] },
    kd1: { mean: 66, t: 7.02, n: 65, r: 0.39, bottom: [12, 58] },
    kdTest: [{ id: 's2', bottom: [12, 62], top: [86, 68] }, { id: 's3', bottom: [10, 61], top: [89, 70] }, { id: 's4', bottom: [13, 53], top: [90, 79] }],
    iq: { n: 929, selfMean: 123.76, selfSd: 14.19, mean: 101.70, sd: 11.63, r: 0.28, group: [86.77, 99.75, 106.03, 115.68], gap: [32.63, 22.05, 20.15, 12.68] },
    fact: { down: 0.59, up: 0.07 },
  };

  /* ───────── ch1: 2-4-6 ───────── */
  const RULES = {
    up: ([a, b, c]) => a < b && b < c,
    up2: ([a, b, c]) => b === a + 2 && c === b + 2,
    evenup: ([a, b, c]) => a % 2 === 0 && b % 2 === 0 && c % 2 === 0 && a < b && b < c,
    ap: ([a, b, c]) => b > a && c - b === b - a,
    mult: ([a, b, c]) => a !== 0 && b === 2 * a && c === 3 * a,
    even: t => t.every(x => x % 2 === 0),
    sum: ([a, b, c]) => a + b === c,
    last: ([a, b, c]) => c > a && c > b,
    diff: ([a, b, c]) => a !== b && b !== c && a !== c,
    any: () => true,
  };
  const RULE_IDS = Object.keys(RULES), HIDDEN = ['up', 'last', 'even', 'diff', 'sum', 'up2'];
  const standing = (hidden, tests) => RULE_IDS.filter(id => tests.every(t => RULES[id](t) === RULES[hidden](t)));
  // all ordered triples from 1..top: how many tests of each kind expose the guess
  function overlap(guess, hidden, top) {
    const G = RULES[guess], H = RULES[hidden], o = { all: 0, fit: 0, fitExposes: 0, not: 0, notExposes: 0, hidden: 0 };
    for (let a = 1; a <= top; a++) for (let b = 1; b <= top; b++) for (let c = 1; c <= top; c++) {
      const t = [a, b, c], g = G(t), h = H(t); o.all++; if (h) o.hidden++;
      if (g) { o.fit++; if (!h) o.fitExposes++; } else { o.not++; if (h) o.notExposes++; }
    }
    return o;
  }

  /* ───────── ch2: four cards ───────── */
  // a card shows one side; the hidden side belongs to the other family. role: p, np, q, nq
  const CARDS = ['p', 'np', 'q', 'nq'];
  function canBreak(role) {
    const hidden = role === 'p' || role === 'np' ? ['q', 'nq'] : ['p', 'np'];
    return hidden.some(h => { const P = role === 'p' || h === 'p', Q = role === 'q' || h === 'q'; return P && !Q; });
  }

  /* ───────── ch3: two readers ───────── */
  const BEL = { n: 20, LR: 1.5, hi: 0.8, lo: 0.2, share: 0.5, w: 1 };
  const odds = p => p / (1 - p), prob = o => o / (1 + o);
  function belief(P, order) {
    const p = Object.assign({}, BEL, P || {}), k = Math.round(p.share * p.n);
    const seq = order || Array.from({ length: p.n }, (_, i) => (Math.floor((i + 1) * k / p.n + 1e-9) > Math.floor(i * k / p.n + 1e-9) ? 1 : 0));
    let a = Math.log(odds(p.hi)), b = Math.log(odds(p.lo)); const L = Math.log(p.LR), A = [p.hi], B = [p.lo];
    for (const s of seq) { a += s ? L : -p.w * L; b += s ? p.w * L : -L; A.push(prob(Math.exp(a))); B.push(prob(Math.exp(b))); }
    return { seq, k, A, B, a: A[p.n], b: B[p.n], gap: A[p.n] - B[p.n], need: 1 / (1 + p.w) };
  }

  /* ───────── ch5: repetition ───────── */
  function fitLog(rows) {
    const X = rows.map(r => Math.log10(r[0] + 1)), Y = rows.map(r => r[1]), m = X.length, mx = X.reduce((a, b) => a + b) / m, my = Y.reduce((a, b) => a + b) / m;
    let sxy = 0, sxx = 0; X.forEach((x, i) => { sxy += (x - mx) * (Y[i] - my); sxx += (x - mx) ** 2; });
    const b = sxy / sxx, a = my - b * mx; return { a, b, at: n => a + b * Math.log10(n + 1) };
  }
  const repeat = fitLog(PUB.repeat.one);

  /* ───────── ch8: self-estimates ───────── */
  const DK = { lift: 16, follow: 0.25, scatter: 17, wild: 0 };
  function dk(P) {
    const p = Object.assign({}, DK, P || {}), N = 400;
    const line = x => 50 + p.lift + p.follow * (x - 50), sd = x => Math.max(1e-6, p.scatter * (1 + p.wild * (50 - x) / 50));
    const xs = Array.from({ length: N }, (_, i) => (i + 0.5) * 100 / N);
    const byScore = [0, 1, 2, 3].map(q => {
      const X = xs.slice(q * N / 4, (q + 1) * N / 4), mid = 12.5 + 25 * q, av = f => X.reduce((a, x) => a + f(x), 0) / X.length, m = line(mid);
      return { score: mid, guess: m, above: av(x => 1 - Phi((50 - line(x)) / sd(x))), spread: Math.sqrt(av(x => (line(x) - m) ** 2 + sd(x) ** 2)) };
    });
    // the same people sorted by their guess: cut the distribution of guesses into quarters
    const cdf = g => xs.reduce((a, x) => a + Phi((g - line(x)) / sd(x)), 0) / N;
    const cut = q => { let lo = -400, hi = 500; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (cdf(m) < q) lo = m; else hi = m; } return (lo + hi) / 2; };
    const edge = [-1e6, cut(0.25), cut(0.5), cut(0.75), 1e6];
    const byGuess = [0, 1, 2, 3].map(q => {
      let w = 0, sx = 0, sg = 0;
      for (const x of xs) { const m = line(x), s = sd(x), a = (edge[q] - m) / s, b = (edge[q + 1] - m) / s, d = Phi(b) - Phi(a); w += d; sx += x * d; sg += m * d - s * (pdf(b) - pdf(a)); }
      return { score: sx / w, guess: sg / w };
    });
    return { line, sd, byScore, byGuess, gap: byScore[0].guess - byScore[0].score };
  }
  // people for the picture: score, and a noise draw that stays with the person while the sliders move
  function people(n, seed) { const R = rng(seed), g = () => { let u; do { u = R(); } while (u === 0); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * R()); }; return Array.from({ length: n }, (_, i) => ({ x: (i + 0.5) * 100 / n, z: g() })); }
  // what "same guesswork for everyone" predicts for a published chart, from its averages, spreads and correlation only
  const slope = (r, sdGuess, sdScore) => r * sdGuess / sdScore;
  const S1 = (() => { const k = PUB.kd1, sd = (k.mean - 50) / k.t * Math.sqrt(k.n), sdRank = 100 / Math.sqrt(12), f = slope(k.r, sd, sdRank); return { sd, follow: f, scatter: sd * Math.sqrt(1 - k.r * k.r), bottom: k.mean + f * (k.bottom[0] - 50) }; })();
  const IQ = (() => { const q = PUB.iq, f = slope(q.r, q.selfSd, q.sd), self = q.group.map(g => q.selfMean + f * (g - q.mean)); return { follow: f, self, gap: self.map((s, i) => s - q.group[i]), pubSelf: q.group.map((g, i) => g + q.gap[i]) }; })();

  /* ───────── ch10: a better eye or more doubt ───────── */
  const EYE = { eye: 1, doubt: 0 };
  function spot(P) { const p = Object.assign({}, EYE, P || {}), caught = Phi(p.eye / 2 + p.doubt), wrong = Phi(-p.eye / 2 + p.doubt); return { caught, wrong, right: (caught + 1 - wrong) / 2 }; }

  return { fmt, clamp, rng, Phi, pdf, beats, PUB, RULES, RULE_IDS, HIDDEN, standing, overlap, CARDS, canBreak, BEL, belief, fitLog, repeat, DK, dk, people, S1, IQ, EYE, spot };
});
