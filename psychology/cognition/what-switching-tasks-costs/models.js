/* What switching tasks costs: the page's models. Every setting marked OURS is this page's own illustration, not a measurement.
   - ch1  the reader's own reaction-time test. trials(): a seeded random order with exactly as many "same rule" as "other rule"
          trials. score(): medians of correct answers, leaving out practice, the first trial of a round, answers after an error,
          trials during which the page was hidden, and times under 200 ms or over 4,000 ms; the interval is a bootstrap (1,000
          resamples, middle 95%). madeUp(): an invented reader with a known cost, used to check score(). OURS: everything in madeUp.
   - ch3  a central bottleneck: each task is look (A), decide (B), act (C); only one B at a time.
          RT2 = max(gap + A, A + B1) + B2 + C - gap. OURS: all stage lengths.
   - ch4  keeping one's place in a list of steps. The right place has a lead over its neighbours; during an interruption the lead
          fades at a steady rate, so the odds of a wrong place grow as exp(rate * time). OURS: the shape. The 2% starting rate is close to the published 2.0% and 1.8%.
          The rate is set from ONE published figure (2.8 s doubles sequence errors); the other (4.4 s triples them) is a check.
   - ch5  a lopsided (log-normal) shape through the published mean and standard deviation. OURS: the shape.
   - ch7  k jobs in turn or in slices, exact schedule, with a set number of minutes lost at each change of job. OURS: all settings.
   - ch8  for two people drawn at random from a population with correlation r, the chance that the one who is higher on the first
          measure is lower on the second: 1/2 + asin(r)/pi (normal variables).
   DATA: figures copied from the papers named in BRIEF.md. */
(function (root) {
  'use strict';
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  function fmt(x, d) {
    let s = Number(x).toFixed(d || 0); if (Number(s) === 0) s = s.replace('-', '');
    const p = s.split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ','); return p.join('.');
  }
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function shuffle(a, R) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

  const DATA = {
    rubin: { mean: [975, 653, 614, 1096], alt: [2094, 1830, 3080], rep: [(1719 + 1424) / 2, (1354 + 1191) / 2, (1788 + 1715) / 2], cost: [545, 582, 1386] }, // ms, Rubinstein et al. 2001, table 2
    allport: { short: 180, long: 135 },                                       // ms after 20 and 1,100 ms, as reported by Rubinstein et al.
    altmann: { t1: 2.8, x1: 2, t2: 4.4, x2: 3, raw: { t1: 2.76, b1: 0.020, p1: 0.043, t2: 4.36, b2: 0.018, p2: 0.058 } },   // two experiments, 100 and 200 people
    mark05: { mean: 25 + 26 / 60, sd: 54 + 48 / 60, between: 2.26, sameDay: 77.2, people: 24 },
    mark08: { base: 22.77, same: 20.31, diff: 20.60 },
    leroy: { done: 55.30, open: 44.71 },
    vasilev: { lyric: 0.35, speech: 0.34, music: 0.19, noise: 0.17 },
    parry: { all: 0.138, test: 0.091 },
    nhtsa: { killed: 3208, phone: 437 }
  };

  /* ch1 */
  const DIGITS = [1, 2, 3, 4, 6, 7, 8, 9], RULES = ['par', 'mag'], LEAD = 800, REST = 1000;
  const sideOf = (rule, d) => (rule === 'par' ? (d % 2 ? 'L' : 'R') : (d < 5 ? 'L' : 'R'));
  function block(kinds, R, practice) {
    let rule = RULES[R() < 0.5 ? 0 : 1], last = 0; const o = [];
    for (const kind of ['first', ...kinds]) {
      if (kind === 'switch') rule = rule === 'par' ? 'mag' : 'par';
      let d; do { d = DIGITS[Math.floor(R() * 8)]; } while (d === last); last = d;
      o.push({ kind, rule, digit: d, side: sideOf(rule, d), practice });
    }
    return o;
  }
  const half = n => [...Array(n).fill('switch'), ...Array(n).fill('repeat')];
  // practice trials first, then a fresh start and n of each kind in random order
  function trials(seed, n, practice) { const R = rng(seed); return [...block(shuffle(half(practice / 2), R).slice(1), R, true), ...block(shuffle(half(n), R), R, false)]; }

  const median = a => { const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
  const MIN = 8, FAST = 200, SLOW = 4000;
  function score(rows, seed) {
    const T = { repeat: [], switch: [] }, err = { repeat: 0, switch: 0 }, tot = { repeat: 0, switch: 0 }, out = { afterError: 0, time: 0, hidden: 0 }; let prev = null;
    for (const r of rows) {
      const p = prev; prev = r; if (r.practice || r.kind === 'first') continue;
      if (r.hidden) { out.hidden++; continue; }
      tot[r.kind]++; if (!r.ok) { err[r.kind]++; continue; }
      if (p && !p.ok) { out.afterError++; continue; }
      if (r.rt < FAST || r.rt > SLOW) { out.time++; continue; }
      T[r.kind].push(r.rt);
    }
    const a = T.repeat, b = T.switch, res = { T, err, tot, out, nR: a.length, nS: b.length, enough: a.length >= MIN && b.length >= MIN };
    if (!res.enough) return res;
    res.medR = median(a); res.medS = median(b); res.cost = res.medS - res.medR;
    const R = rng(seed || 1), draw = v => { const o = new Array(v.length); for (let i = 0; i < v.length; i++) o[i] = v[Math.floor(R() * v.length)]; return median(o); }, d = [];
    for (let i = 0; i < 1000; i++) d.push(draw(b) - draw(a));
    d.sort((x, y) => x - y); res.lo = d[24]; res.hi = d[975]; return res;
  }
  const MADE = { mu: 600, sigma: 80, tau: 170, eR: 0.04, eS: 0.07 };
  function madeUp(seed, n, cost, o) {
    const P = Object.assign({}, MADE, o), R = rng(seed), g = () => Math.sqrt(-2 * Math.log(1 - R())) * Math.cos(2 * Math.PI * R());
    return trials(seed + 7, n, 12).map(t => ({ ...t, rt: P.mu + P.sigma * g() - P.tau * Math.log(1 - R()) + (t.kind === 'switch' ? cost : 0), ok: R() >= (t.kind === 'switch' ? P.eS : P.eR) }));
  }

  /* ch3 */
  const PRP = { gap: 100, b1: 350, b2: 350, a: 150, c: 150 };
  function prp(o) {
    const P = Object.assign({}, PRP, o), b1s = P.a, b1e = b1s + P.b1, a2e = P.gap + P.a, b2s = Math.max(a2e, b1e), end = b2s + P.b2 + P.c;
    return { P, rt1: b1e + P.c, rt2: end - P.gap, wait: b2s - a2e, alone: P.a + P.b2 + P.c, b1s, b1e, a2e, b2s, b2e: b2s + P.b2, end };
  }

  /* ch4 */
  const SEQ = { p0: 0.02, t: 4.4, fade: 1, note: 0 };
  const odds = p => p / (1 - p), rate = p0 => Math.log(odds(DATA.altmann.x1 * p0) / odds(p0)) / DATA.altmann.t1;
  function place(o) {
    const P = Object.assign({}, SEQ, o), k = rate(P.p0) * P.fade * (1 - P.note), od = odds(P.p0) * Math.exp(k * P.t), p = od / (1 + od);
    return { P, p, times: p / P.p0, k, lead: -Math.log(od), lead0: -Math.log(odds(P.p0)) };
  }
  function placeRuns(o, n, seed) { const p = place(o).p, R = rng(seed); let hit = 0; for (let i = 0; i < n; i++) if (R() < p) hit++; return hit; }

  /* ch5 */
  function lopsided(mean, sd) { const v = Math.log(1 + (sd / mean) * (sd / mean)), s = Math.sqrt(v), med = mean * Math.exp(-v / 2); return { s, median: med, mean, pdf: x => (x <= 0 ? 0 : Math.exp(-Math.pow(Math.log(x / med) / s, 2) / 2) / (x * s * Math.sqrt(2 * Math.PI))) }; }

  /* ch7 */
  const DAY = 480, JOBS = { k: 3, w: 1, slice: 0.05, lose: 0, short: false }; // w and slice in days of eight hours, lose in minutes
  function schedule(sizes, slice, lose) {
    const left = sizes.slice(), done = sizes.map(() => 0), ev = []; let t = 0, cur = -1, open = sizes.length;
    while (open) for (let i = 0; i < left.length; i++) {
      if (left[i] <= 0) continue;
      if (cur !== -1 && cur !== i) { if (lose > 0) ev.push([-1, t, t + lose]); t += lose; }
      const q = Math.min(slice, left[i]); ev.push([i, t, t + q]); t += q; left[i] -= q; cur = i;
      if (left[i] < 1e-9) { left[i] = 0; done[i] = t; open--; }
    }
    const lost = ev.reduce((s, e) => s + (e[0] < 0 ? e[2] - e[1] : 0), 0);
    return { ev, done, avg: done.reduce((a, b) => a + b, 0) / done.length, last: t, lost };
  }
  function juggle(o) {
    const P = Object.assign({}, JOBS, o), sizes = Array(P.k).fill(P.w * DAY); if (P.short) sizes[P.k - 1] = P.w * DAY / 4;
    const f = s => ({ ev: s.ev, done: s.done.map(v => v / DAY), avg: s.avg / DAY, last: s.last / DAY, lost: s.lost });
    return { P, sizes, turn: f(schedule(sizes, Infinity, P.lose)), mix: f(schedule(sizes, P.slice * DAY, P.lose)) };
  }

  /* ch8 */
  const pairs = r => 0.5 + Math.asin(r) / Math.PI;

  const API = { clamp, fmt, rng, DATA, DIGITS, LEAD, REST, sideOf, trials, median, score, MADE, madeUp, PRP, prp, SEQ, place, placeRuns, rate, lopsided, DAY, JOBS, schedule, juggle, pairs };
  if (typeof module !== 'undefined' && module.exports) module.exports = API; else root.SwitchModels = API;
})(typeof window !== 'undefined' ? window : globalThis);
