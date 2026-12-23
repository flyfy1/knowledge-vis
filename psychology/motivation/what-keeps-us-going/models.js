/* What keeps us going: the page's models. Pure functions, no DOM. Used by app.js, bindings.cjs, tools/diagrams.cjs and tests/models.cjs. */
(function (root) {
'use strict';
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
function fmt(x, d) {
  const s = Math.abs(x).toFixed(d == null ? 0 : d), p = s.split('.');
  p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return (x < 0 && Number(s) !== 0 ? '\u2212' : '') + p.join('.');
}
/* standard normal distribution function (Abramowitz and Stegun 7.1.26) */
function Phi(z) {
  const x = Math.abs(z) / Math.SQRT2, t = 1 / (1 + 0.3275911 * x);
  const e = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
  return z >= 0 ? (1 + e) / 2 : (1 - e) / 2;
}

/* Published figures drawn or quoted on the page. Sources: BRIEF.md. */
const PUB = {
  work: { amot: -0.28, ext: 0.04, intro: 0.28, ident: 0.43, intr: 0.36 },            // Van den Broeck et al. 2021, corrected correlation with performance
  boss: { self: 0.35, other: 0.15 },                                                  // Slemp et al. 2018, autonomy support and performance, by who rates it
  deci: { praise: [0.33, 0.18, 0.43], unexpected: [0.01, -0.20, 0.22], performance: [-0.28, -0.38, -0.18], completion: [-0.36, -0.50, -0.22], engagement: [-0.40, -0.48, -0.32], tangible: [-0.36, -0.42, -0.30] },
  delay: { now: [-0.40, -0.51, -0.29], week: [-0.49, -0.68, -0.31], later: [-0.53, -0.71, -0.35] },   // Deci et al. 1999, Table 7, children only, expected tangible rewards
  depletion: [{ d: 0.62, n: null }, { d: 0.04, n: 2141 }, { d: 0.10, n: 1775 }, { d: 0.06, n: 3531 }],
  cards: { plain: 15.6, bonus: 12.7, accel: 0.20, t: 2.0, n: 108 }                                    // Kivetz et al. 2006
};

/* ch2: how fast to work. Hurrying costs hurry/t; every minute spent costs rate (what the time could earn elsewhere). */
const VIG = { worth: 12, hurry: 10, rate: 0.25, dull: 1 / 3 };
function vigour(o) {
  const p = Object.assign({}, VIG, o), t = Math.sqrt(p.hurry / p.rate);
  const gain = (w, x) => w - p.hurry / x - p.rate * x;
  const dullWorth = p.worth * p.dull;
  return { t, gain, net: gain(p.worth, t), dullWorth, dullNet: gain(dullWorth, t), tip: p.worth * p.worth / (4 * p.hurry), dullTip: dullWorth * dullWorth / (4 * p.hurry) };
}

/* ch3: motivation = expectancy x value / (1 + impulsiveness x delay), set against a constant pull from everything else.
   Each day the task gets the share m^4/(m^4 + pull^4). Somewhere in the month one stretch of `gap` days is lost altogether;
   every possible starting day is tried and the runs are averaged. Parts: the job is cut into equal parts with evenly spaced
   deadlines; `real` is how much an interim deadline is felt, compared with the final one; `strict`: missing one ends the job. */
const DL = { E: 0.8, V: 10, G: 0.3, pull: 2, days: 30, work: 9, gap: 6, parts: 1, real: 1, strict: false };
const urge = (p, delay) => p.E * p.V / (1 + p.G * delay);
const share = (p, m) => { const q = Math.pow(m, 4); return q / (q + Math.pow(p.pull, 4)); };
function month(p, from) {
  const per = p.work / p.parts, day = []; let w = 0, out = false;
  for (let t = 0; t < p.days; t++) {
    let y = 0;
    if (w < p.work - 1e-9 && !out) {
      const part = Math.min(p.parts, Math.floor(w / per + 1e-9) + 1), due = part * p.days / p.parts;
      if (p.strict && t >= due - 1e-9) out = true;
      else if (!(t >= from && t < from + p.gap)) {
        const m = p.real * urge(p, Math.max(0, due - t - 1)) + (1 - p.real) * urge(p, p.days - t - 1);
        y = Math.min(p.work - w, share(p, m));
      }
    }
    w += y; day.push(y);
  }
  return { day, w, fin: w >= p.work - 1e-9 };
}
function deadline(o) {
  const p = Object.assign({}, DL, o), runs = [], n = p.days - p.gap + 1, daily = new Array(p.days).fill(0);
  for (let s = 0; s < n; s++) { const r = month(p, s); runs.push(r); r.day.forEach((v, i) => { daily[i] += v / n; }); }
  const tot = daily.reduce((a, b) => a + b, 0);
  return { p, daily, done: tot, fin: runs.filter(r => r.fin).length / n, n,
    last: daily.slice(-Math.round(p.days / 3)).reduce((a, b) => a + b, 0) / tot,
    half: (urge(p, 0) / p.pull - 1) / p.G };             // days left at which the task and its rivals pull equally
}

/* ch4: the middle. Pull on each step = base + the larger of 1/(steps since the last marker) and 1/(steps to the next one). */
const MID = { n: 48, base: 0.2, pause: 4, parts: 1 };
function middle(o) {
  const p = Object.assign({}, MID, o), m = p.n / p.parts, pull = [];
  for (let i = 0; i < p.n; i++) { const a = i % m + 1, b = m - i % m; pull.push(p.base + Math.max(1 / a, 1 / b)); }
  const work = pull.reduce((s, v) => s + 1 / v, 0), time = work + p.pause * (p.parts - 1);
  return { p, pull, work, time, low: Math.min(...pull) };
}
const SPLITS = [1, 2, 3, 4, 6, 8, 12, 16];
function bestSplit(o) { let b = null; for (const k of SPLITS) { const r = middle(Object.assign({}, o, { parts: k })); if (!b || r.time < b.time - 1e-9) b = { k, time: r.time }; } return b; }
/* The stamp cards: if waiting time is a + b x (share of the card still empty), how much faster can the 12-stamp card with two free stamps be? */
function cards() {
  const seq = (len, given) => { const s = []; for (let i = 1; i <= 9; i++) s.push((len - given - i) / len); return s; };
  const plain = seq(10, 0), bonus = seq(12, 2), sum = a => a.reduce((x, y) => x + y, 0);
  const b = PUB.cards.accel / ((1 - PUB.cards.accel) * plain[0] - plain[8]);   // slope that makes the last wait 20% shorter than the first
  const T = (s, k) => s.length + k * sum(s), diff = PUB.cards.plain - PUB.cards.bonus, se = diff / PUB.cards.t;   // standard error implied by the reported t; 1.98 = critical value for about 106 df
  return { slope: b, fitted: 1 - T(bonus, b) / T(plain, b), seen: 1 - PUB.cards.bonus / PUB.cards.plain, lowDays: diff - 1.98 * se, highDays: diff + 1.98 * se };
}

/* ch6: after the reward stops. The gap in free time (SD, against children never rewarded) starts at -drop and halves every `half` days.
   It is compared with three published averages; the paper gives time bands, not days, so day 4 and `late` are chosen. One quantity only:
   what is gained while the reward lasts is measured in other units and is not modelled. */
const BACK = { drop: 0.4, half: 3, late: 11, soon: 4 };
function recover(o) {
  const p = Object.assign({}, BACK, o), at = d => -p.drop * Math.pow(0.5, d / p.half);
  const pts = [['now', 0], ['week', p.soon], ['later', p.late]].map(([k, day]) => { const [d, lo, hi] = PUB.delay[k], m = at(day); return { k, day, d, lo, hi, m, ok: m >= lo - 1e-9 && m <= hi + 1e-9 }; });
  // shortest half-life that keeps the curve inside all three intervals; NaN when the drop itself is outside the first or below a later one
  let least = pts[0].ok ? 0 : NaN;
  for (const q of pts.slice(1)) { const r = p.drop / -q.hi; least = r < 1 - 1e-9 ? NaN : Math.max(least, r <= 1 + 1e-9 ? Infinity : q.day * Math.LN2 / Math.log(r)); }
  return { p, at, pts, fit: pts.filter(q => q.ok).length, least };
}

/* ch7: a goal as a reference point. Own output y0 = 10 x ability (lognormal). Below the goal each unit is worth (1+lam) times as much,
   so people stretch to y0(1+lam) at most and stop at the goal. If even that leaves them more than tol short, they drop the goal. */
const GOAL = { goal: 11, sd: 0.3, lam: 0.25, tol: 0.15 };
function goalFor(y0, p) {
  const y1 = y0 * (1 + p.lam);
  if (p.goal <= y0) return { y: y0, k: 'easy' };
  if (p.goal <= y1) return { y: p.goal, k: 'hit' };
  if (y1 >= p.goal * (1 - p.tol)) return { y: y1, k: 'near' };
  return { y: y0, k: 'drop' };
}
function goals(o) {
  const p = Object.assign({}, GOAL, o), N = 4000, k = { easy: 0, hit: 0, near: 0, drop: 0 };
  let W = 0, a = 0, b = 0, b2 = 0;
  for (let i = 0; i < N; i++) {
    const z = -5 + 10 * (i + 0.5) / N, w = Math.exp(-z * z / 2), y0 = 10 * Math.exp(p.sd * z), g = goalFor(y0, p);
    W += w; a += w * y0; b += w * g.y; b2 += w * y0 * y0; k[g.k] += w;
  }
  a /= W; b /= W; const sd = Math.sqrt(b2 / W - a * a);
  for (const q in k) k[q] /= W;
  return { p, base: a, mean: b, lift: b / a - 1, d: (b - a) / sd, reach: k.easy + k.hit, easy: k.easy, hit: k.hit, near: k.near, drop: k.drop, own: p.lam, ownD: p.lam * a / sd };
}
function bestGoal(o) { let m = null; for (let g = 6; g <= 24.001; g += 0.1) { const r = goals(Object.assign({}, o, { goal: g })); if (!m || r.lift > m.lift) m = { goal: g, lift: r.lift, d: r.d }; } return m; }

const API = { clamp, fmt, Phi, PUB, VIG, vigour, DL, urge, share, month, deadline, MID, middle, SPLITS, bestSplit, cards, BACK, recover, GOAL, goalFor, goals, bestGoal };
if (typeof module !== 'undefined' && module.exports) module.exports = API;
root.MotivationModels = API;
})(typeof window !== 'undefined' ? window : globalThis);
