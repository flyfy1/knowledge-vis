/* How courts decide: the page's models. Every setting marked OURS is this page's own illustration, not a measurement of any court.
   - ch3  threshold. Strength of evidence x is normal(0, 1) for innocent defendants and normal(d, 1) for guilty ones; a share g of those on trial is guilty.
          Convict when P(guilty | x) >= p. If a wrongful conviction counts k times a wrongful acquittal, the total loss is least at p = k / (k + 1).
          d, g, p OURS. No court computes this.
   - ch5  match. One true source is among N people; an unrelated person matches by chance with probability 1 / m; other evidence multiplies the odds by r.
          P(source | match) = 1 / (1 + (N - 1) / (m r)).
   - ch7  panel. n people, each right with probability q whether the defendant is guilty or not. With probability c the whole panel sees the case the same way
          and votes as one person; otherwise the votes are independent. Convict when at least k vote guilty. q, c OURS; n and k from the statutes in BRIEF.md.
   - ch9  settle. Stake D; each side guesses the plaintiff's chance (a for the plaintiff, b for the defendant) and pays its own cost C, or the loser pays both.
   - ch10 session. After Gloeckner (2016): decision times are Weibull with shape 1.5 and scales 8.2 (favourable) and 5.8 (unfavourable) minutes, 36% of cases are
          favourable, and a case that would run past the end of the session is put first in the next one. The look-ahead share f is OURS.
          Positions that fewer than one session in ten reaches are not shown. The long-run values are 44.4%, 31.3% and 13.1 points (30 million cases);
          the seed is one whose shorter run rounds to the same numbers, and tests/models.cjs checks it against 8 million cases with another seed.
   DATA: figures copied from the sources named in BRIEF.md. */
(function (root) {
  'use strict';
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  function fmt(x, d) {
    let s = Number(x).toFixed(d || 0); if (Number(s) === 0) s = s.replace('-', '');
    const p = s.split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ','); return p.join('.');
  }
  // normal distribution function: series near zero, continued fraction further out
  function Phi(z) {
    const x = Math.abs(z); let p;
    if (x > 38) p = 0;
    else if (x < 3) { let t = x, s = x; for (let k = 1; k < 80; k++) { t *= -x * x / (2 * k); s += t / (2 * k + 1); } p = 0.5 - s / Math.sqrt(2 * Math.PI); }
    else { let f = 0; for (let k = 60; k > 0; k--) f = k / (x + f); p = Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI) / (x + f); }
    return z > 0 ? 1 - p : p;
  }
  const pdf = z => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI), logit = p => Math.log(p / (1 - p));

  /* ch3 */
  const THR = { p: 0.9, d: 2, g: 0.7 };
  function threshold(o) {
    const P = Object.assign({}, THR, o), x = P.d / 2 + (logit(P.p) - logit(P.g)) / P.d;
    const wrong = 1000 * (1 - P.g) * (1 - Phi(x)), freed = 1000 * P.g * Phi(x - P.d), jailed = 1000 * P.g - freed;
    return { P, x, wrong, freed, ratio: P.p / (1 - P.p), among: wrong / (wrong + jailed), convicted: wrong + jailed };
  }

  /* ch5: all three inputs are powers of ten */
  const MAT = { m: 6, n: 7, r: 0 };
  function match(o) {
    const P = Object.assign({}, MAT, o), N = Math.pow(10, P.n), m = Math.pow(10, P.m), r = Math.pow(10, P.r), others = (N - 1) / m;
    return { P, others, prob: 1 / (1 + others / r) };
  }

  /* ch7 */
  const PAN = { n: 12, k: 12, q: 0.8, c: 0.1 };
  const RULES = { cn7: [7, 4], de5: [5, 4], en12: [12, 10], us12: [12, 12] };
  function binom(n, q) { const o = [Math.pow(1 - q, n)]; for (let i = 1; i <= n; i++) o.push(q === 1 ? (i === n ? 1 : 0) : o[i - 1] * (n - i + 1) / i * q / (1 - q)); return o; }
  function panel(o) {
    const P = Object.assign({}, PAN, o), mix = q => { const v = binom(P.n, q).map(x => x * (1 - P.c)); v[P.n] += P.c * q; v[0] += P.c * (1 - q); return v; };
    const guilty = mix(P.q), innocent = mix(1 - P.q), tail = v => v.slice(P.k).reduce((a, b) => a + b, 0);
    return { P, guilty, innocent, wrong: tail(innocent), missed: 1 - tail(guilty) };
  }

  /* ch9: thousands */
  const SET = { a: 0.7, b: 0.5, D: 100, C: 15, loser: false };
  function settle(o) {
    const P = Object.assign({}, SET, o), T = 2 * P.C;
    const min = P.loser ? P.a * P.D - (1 - P.a) * T : P.a * P.D - P.C, max = P.loser ? P.b * (P.D + T) : P.b * P.D + P.C;
    return { P, min, max, gap: max - min };
  }

  /* ch10 */
  const SES = { L: 60, f: 1, fav: 8.2, un: 5.8, share: 0.36, shape: 1.5, cases: 400000, seed: 5 };
  const gammaMean = 0.9027452929509336; // mean of a Weibull with shape 1.5 and scale 1, i.e. Gamma(5/3)
  function rand(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function session(o) {
    const P = Object.assign({}, SES, o), u = rand(P.seed), n = [], fav = []; let t = 0, j = 0, yes = 0;
    for (let i = 0; i < P.cases; i++) {
      const good = u() < P.share, len = (good ? P.fav : P.un) * Math.pow(-Math.log(1 - u()), 1 / P.shape), look = u() < P.f; if (good) yes++;
      if (t >= P.L || (j > 0 && look && t + len > P.L)) { t = 0; j = 0; }
      n[j] = (n[j] || 0) + 1; fav[j] = (fav[j] || 0) + (good ? 1 : 0); t += len; j++;
    }
    const rows = []; for (let i = 0; i < n.length && i < 14 && n[i] >= 0.1 * n[0]; i++) rows.push({ j: i + 1, n: n[i], v: fav[i] / n[i] });
    return { P, rows, all: yes / P.cases, first: rows[0].v, last: rows[rows.length - 1].v, lastJ: rows.length, drop: rows[0].v - rows[rows.length - 1].v };
  }

  const DATA = {
    survey: { cause: 49.7, civil: 54.4, clear: 73.4, doubt: 90.1 },
    lineup: { sim: 18, seq: 11, s: 25 },
    usCrim: { all: 82042, plea: 75151, dismissed: 5336, trial: 57 + 135 + 174 + 1189, acquitted: 57 + 135 },
    ew: { plea: 61, jury: 20, dropped: 18 },
    de: { order: 523882, charge: 342707, amt: 798529, judgment: 205625, settle: 115770 },
    usCivil: { all: 407379, trial: 1681 },
    ccrc: { won: 639, lost: 245, referred: 958, applied: 36444 },
    error: { death: [4.1, 2.8, 5.2], virginia: 11.6 },
    asylum: [5, 88], gap: [4.9, 3.9],
    kz: [14.2, 2.3, 17.9, 65.6]
  };

  const M = { clamp, fmt, Phi, pdf, logit, THR, threshold, MAT, match, PAN, RULES, binom, panel, SET, settle, SES, gammaMean, session, DATA };
  root.CourtModels = M;
  if (typeof module !== 'undefined' && module.exports) module.exports = M;
})(typeof window !== 'undefined' ? window : globalThis);
