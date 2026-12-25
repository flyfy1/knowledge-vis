/* How babies learn to walk: the page's models. Sources are listed in BRIEF.md; settings of our own are marked OWN.
   - ch1  an hour of free play drawn from published averages (Adolph et al. 2012).
   - ch3  crawling against walking: the speeds follow from the same study, getting up and effort are OWN.
   - ch4  a made-up learner that overrates which slopes it can manage, first crawling, then walking (all OWN).
   - ch5  the swing of a hanging leg, a uniform rod about its end (school physics; leg lengths are the reader's).
   Nothing here balances or falls: that model is the lesson inverted-pendulum. None of these measures a baby.
   UMD: window.WalkModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.WalkModels = factory();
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

  /* ───────── ch1: an hour of free play ───────── */
  // Adolph et al. 2012, averages over the walking infants: steps, metres and falls per hour, share of time in motion, share of
  // bouts with one step (0.23) and with one to three (0.46). OWN: how the rest of the 0.46 splits, the average of 8 steps a bout
  // (a later study from the same laboratory found 7.2 and 8.3 in two age groups), and pauses of random length.
  const HOUR = { steps: 2367.6, metres: 701.2, falls: 17.4, moving: 0.323, one: 0.23, two: 0.12, three: 0.11, mean: 8, seed: 5 };
  const stepLength = HOUR.metres / HOUR.steps, stepTime = HOUR.moving * 3600 / HOUR.steps;
  const LONG = (() => { const p = 1 - HOUR.one - HOUR.two - HOUR.three, extra = (HOUR.mean - HOUR.one - 2 * HOUR.two - 3 * HOUR.three) / p - 4; return { p, extra, go: extra / (1 + extra) }; })();
  function boutLength(r) { // after the fourth step the chance of one more step never changes
    const u = r(); if (u < HOUR.one) return 1; if (u < HOUR.one + HOUR.two) return 2; if (u < HOUR.one + HOUR.two + HOUR.three) return 3;
    let k = 4; while (r() < LONG.go) k++; return k;
  }
  function play(minutes, perHour, fallsPerHour, seed) {
    const r = rng(seed), goal = Math.round(perHour * minutes / 60), pf = fallsPerHour / perHour, bouts = [], rest = [];
    let n = 0; while (n < goal) { const k = Math.min(boutLength(r), goal - n); bouts.push(k); n += k; rest.push(0.15 - Math.log(1 - r())); }
    const total = rest.reduce((a, b) => a + b, 0), free = minutes * 60 - goal * stepTime; let t = 0; const out = [], falls = [];
    bouts.forEach((k, i) => { t += rest[i] / total * free; for (let j = 0; j < k; j++) if (r() < pf) falls.push(t + (j + 0.5) * stepTime); out.push({ t, k, d: k * stepTime }); t += k * stepTime; });
    return { bouts: out, falls, steps: goal, metres: goal * stepLength, short: bouts.filter(k => k <= 3).length / bouts.length };
  }
  const perFall = (steps, falls) => (falls > 0 ? steps / falls : Infinity);

  /* ───────── ch3: crawling against walking ───────── */
  // Adolph et al. 2012: 20 twelve-month-old expert crawlers and 20 twelve-month-old new walkers. Speed while moving is worked out
  // here from the averages, distance per hour over time in motion.
  const CRAWL = { moving: 0.203, steps: 635.9, metres: 100.4, falls: 17.4, stepsPerFall: 54.7, metresPerFall: 8.6 };
  const WALK = { moving: 0.331, steps: 1456.1, metres: 296.9, falls: 31.5, stepsPerFall: 69.2, metresPerFall: 12.5 };
  const speed = o => o.metres / (o.moving * 3600), vc = speed(CRAWL), vw = speed(WALK);
  // cost of going d metres starting on the floor. By time: seconds. By effort: the effort of one second of crawling is 1; getting up
  // costs as much a second as crawling does, and a metre walked costs `ratio` times a metre crawled (both OWN).
  const crawlCost = d => d / vc;
  const walkCost = (d, by, up, ratio) => up + (by === 'time' ? d / vw : ratio * d / vc);
  function crossover(by, up, ratio) { const save = by === 'time' ? 1 / vc - 1 / vw : (1 - ratio) / vc; return save <= 1e-9 ? Infinity : up / save; }

  /* ───────── ch4: a new slope (all OWN) ───────── */
  const SLOPE = { top: 36, crawl: 20, walk: 14, weeks: 10, tries: 6, small: 2 };
  // what the learner believes it can manage in week w (0 to 9) of a posture, given its first overestimate
  const belief = (limit, gap, learn, w) => limit + gap * Math.pow(1 - learn, w);
  const firstGap = { crawl: SLOPE.top - SLOPE.crawl, walk: carry => (SLOPE.top - SLOPE.walk) * (1 - carry) };
  function slopes(learn, carry, seed) {
    const r = rng(seed), out = [];
    ['crawl', 'walk'].forEach((p, side) => { const limit = SLOPE[p], gap = side ? firstGap.walk(carry) : firstGap.crawl;
      for (let w = 0; w < SLOPE.weeks; w++) { const b = belief(limit, gap, learn, w); for (let i = 0; i < SLOPE.tries; i++) { const s = r() * SLOPE.top; out.push({ x: side * SLOPE.weeks + w + (i + 0.5) / SLOPE.tries, side, s, b, limit, res: s > b ? 'no' : s > limit ? 'fell' : 'ok' }); } } });
    return out;
  }
  const expectedFalls = (limit, gap, learn) => { let s = 0; for (let w = 0; w < SLOPE.weeks; w++) s += SLOPE.tries * (belief(limit, gap, learn, w) - limit) / SLOPE.top; return s; };
  const fallsCrawling = learn => expectedFalls(SLOPE.crawl, firstGap.crawl, learn);
  const fallsWalking = (learn, carry) => expectedFalls(SLOPE.walk, firstGap.walk(carry), learn);

  /* ───────── ch5: a longer leg swings more slowly ───────── */
  const G = 9.81;
  const swing = cm => 2 * Math.PI * Math.sqrt(2 * (cm / 100) / (3 * G)); // seconds there and back, uniform rod hung from one end
  const stretch = growth => Math.sqrt(1 + growth);
  // swings of the old beat until the longer leg is half a swing behind it
  const outOfStep = growth => (growth <= 0 ? Infinity : stretch(growth) / (2 * (stretch(growth) - 1)));

  /* published numbers drawn on the diagrams */
  const FALLS = { n: 563, plain: 0.9076 };                                                    // Han and Adolph 2021
  const STEPS = { bare: 14.17, loaded: 9.58, air: 10.41, water: 20.27 };                      // Thelen et al. 1984, steps in a minute
  // Figure 8, OWN: an invented baby's longest run of steps on twelve days, against two published rules for "walking"
  const RULES = { runs: [2, 0, 5, 1, 4, 0, 8, 3, 11, 6, 16, 9], steps: 5, metres: 3 };
  const LOAD = { feather: 20, lead: 16 };                                                     // Adolph 2008, an example in degrees

  return { fmt, rng, HOUR, LONG, stepLength, stepTime, boutLength, play, perFall, CRAWL, WALK, vc, vw, crawlCost, walkCost, crossover, SLOPE, belief, firstGap, slopes, fallsCrawling, fallsWalking, swing, stretch, outOfStep, FALLS, STEPS, RULES, LOAD };
});
