/* The trolley problem. The page's five models. Runs in the browser and in Node (tests). No text here. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.TrolleyModels = make(); })(typeof self !== 'undefined' ? self : this, () => {
'use strict';
const fmt = (x, d = 0) => { const s = Number(x).toFixed(d); return /^-0(\.0+)?$/.test(s) ? s.slice(1) : s; };
const group = x => String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g, ',');

/* ───────── ch2: a hospital town that allows an exception. Every number is invented. ───────── */
function town({ uses = 1, away = 0.1, risk = 0.01, leak = 1, patients = 10000 }) {
  const saved = 4 * uses, lost = leak * away * patients * risk, slope = leak * patients * risk;
  return { saved, lost, net: saved - lost, even: slope > 0 ? saved / slope : Infinity };     // even: the share staying away at which the two are equal
}

/* ───────── ch4: six cases, six rules in their simplest form ─────────
   A case is four features. A rule reads only the features named beside it. */
const CASES = {
  driver: { agent: 'driver', threat: 'same', body: false, touch: false },
  switch: { agent: 'bystander', threat: 'same', body: false, touch: false },
  loop: { agent: 'bystander', threat: 'same', body: true, touch: false },
  fumes: { agent: 'bystander', threat: 'new', body: false, touch: false },
  drop: { agent: 'bystander', threat: 'person', body: true, touch: false },
  push: { agent: 'bystander', threat: 'person', body: true, touch: true }
};
const FEATURES = ['agent', 'threat', 'body', 'touch'], RULES = ['count', 'foot', 'dde', 'means', 't85', 't08'], NUMBERS = [1, 2, 5, 1000, 1000000];
/* must: do it. may: allowed, not required. ok: this rule raises no objection. big: not ruled out if the good is large enough. split: its defenders disagree. either: nothing to choose. no: do not. open: the author says that the question is left open. */
const LAW = {
  count: (c, n) => (n > 1 ? 'must' : 'either'),                                                            // number only
  foot: (c, n) => (c.agent === 'driver' ? (n > 1 ? 'must' : 'either') : n >= 1000 ? 'open' : 'no'),                            // who would be killing whom: injury against injury, or injury against aid
  dde: (c, n) => (c.body ? (c.threat === 'same' ? (n > 1 ? 'split' : 'no') : 'no') : n > 1 ? 'big' : c.agent === 'driver' ? 'either' : 'no'),   // is the death a means; is there a good large enough
  means: c => (c.body ? 'no' : 'ok'),                                                                       // is the person's body what does the saving
  t85: (c, n) => (c.threat !== 'same' ? 'no' : n > 1 ? 'may' : c.agent === 'driver' ? 'either' : 'no'),   // is an existing threat passed on to fewer, by a means that breaks no strong right
  t08: (c, n) => (c.agent === 'driver' ? (n > 1 ? 'must' : 'either') : 'no')
};
/* cases that the author of the rule discusses in print; the others follow from the rule */
const OWN = { foot: ['driver', 'fumes'], t85: ['driver', 'switch', 'loop', 'fumes', 'push'], t08: ['driver', 'switch', 'push'] };
const verdict = (rule, id, n) => LAW[rule](CASES[id], n);
const own = (rule, id) => !OWN[rule] || OWN[rule].includes(id);
/* which sentence explains the verdict: "small" when the only trouble is that no more are saved than killed */
const reason = (rule, id, n) => { const v = verdict(rule, id, n); if (rule === 't85' && CASES[id].threat === 'new') return 'new'; return v === 'no' && n === 1 && (rule === 'dde' || rule === 't85') && verdict(rule, id, 5) !== 'no' ? 'small' : v; };
const table = (id, n) => RULES.map(r => verdict(r, id, n));
const changed = (a, b) => ({ features: FEATURES.filter(f => CASES[a.id][f] !== CASES[b.id][f]).concat(a.n !== b.n ? ['number'] : []), rules: RULES.filter(r => verdict(r, a.id, a.n) !== verdict(r, b.id, b.n)) });

/* ───────── ch5: what three averages allow. Shares approving of switch, loop, footbridge: averages over countries printed in Awad and others 2020 (PNAS, CC BY). ───────── */
const MEANS = [0.81, 0.72, 0.51], KEYS = ['111', '110', '101', '100', '011', '010', '001', '000'];
/* Smallest and largest share of people who give all of these answers (1 yes, 0 no, null not answered), whatever the way answers go together. Null if nothing is answered. */
function limits(ans) { const q = ans.map((a, i) => (a == null ? null : a ? MEANS[i] : 1 - MEANS[i])).filter(x => x != null); return q.length ? { lo: Math.max(0, q.reduce((a, b) => a + b, 0) - (q.length - 1)), hi: Math.min(...q) } : null; }

/* ───────── ch6: two invented places with shares p and q approving. How often do two people agree? ───────── */
function agree(p, q) { const same = (p * p + (1 - p) ** 2 + q * q + (1 - q) ** 2) / 2, diff = p * q + (1 - p) * (1 - q); return { gap: Math.abs(p - q), same, diff, cost: same - diff }; }   // cost = (p − q)²

/* ───────── ch7: two groups, one difference, and what a smaller study would see ───────── */
const PAIRS = {
  lang: { a: [32, 158], b: [53, 159] },                         // Costa and others 2014, experiment 1, footbridge: own language, foreign language
  lang2: { a: [66, 368], b: [157, 357] },                       // the same, experiment 2, footbridge
  langS: { a: [298, 368], b: [286, 357] }                       // the same, experiment 2, switch
};
const Z95 = 1.959963984540054;
function wilson(x, n, z = Z95) { const p = x / n, d = 1 + z * z / n, m = (p + z * z / (2 * n)) / d, h = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / d; return [m - h, m + h]; }
function compare([x1, n1], [x2, n2]) {                          // difference b − a, interval by Newcombe's method
  const p1 = x1 / n1, p2 = x2 / n2, w1 = wilson(x1, n1), w2 = wilson(x2, n2), d = p2 - p1;
  return { p1, p2, w1, w2, d, lo: d - Math.hypot(p2 - w2[0], w1[1] - p1), hi: d + Math.hypot(w2[1] - p2, p1 - w1[0]) };
}
function phi(x) { const t = 1 / (1 + 0.2316419 * Math.abs(x)), d = 0.3989422804014327 * Math.exp(-x * x / 2), q = d * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429)))); return x > 0 ? 1 - q : q; }
/* chance that a study with n people in each group finds the difference p1, p2 at the usual 5% level */
function power(p1, p2, n) { const m = (p1 + p2) / 2, s0 = Math.sqrt(2 * m * (1 - m) / n), s1 = Math.sqrt((p1 * (1 - p1) + p2 * (1 - p2)) / n), d = Math.abs(p1 - p2); return phi((d - Z95 * s0) / s1) + phi((-d - Z95 * s0) / s1); }
const SIZES = [20, 40, 80, 160, 320, 640, 1280, 2560];

/* ───────── ch8: stop, swerve, or neither ───────── */
const ROAD = { g: 9.81, side: 2.5, turn: 0.5 };                 // metres to move sideways; sideways grip used, as a share of braking grip
function road({ kmh = 50, sight = 25, react = 1, mu = 0.7 }) {
  const f = k => { const v = k / 3.6, a = mu * ROAD.g; return { stop: v * react + v * v / (2 * a), swerve: v * react + v * Math.sqrt(2 * ROAD.side / (ROAD.turn * a)) }; };
  const r = f(kmh), a = mu * ROAD.g, v = kmh / 3.6, left = Math.max(0, sight - v * react);
  const kind = sight >= r.stop ? 'stop' : sight >= r.swerve ? 'choice' : 'neither';
  const hit = kind === 'stop' ? 0 : Math.sqrt(Math.max(0, v * v - 2 * a * left)) * 3.6;                      // speed at the obstacle when only braking
  const top = 3.6 * a * (-react + Math.sqrt(react * react + 2 * sight / a));                                   // fastest speed that can still stop in the distance seen
  return { ...r, kind, hit, top, cross: 3.6 * 2 * a * Math.sqrt(2 * ROAD.side / (ROAD.turn * a)), at: f };
}

return { fmt, group, town, CASES, FEATURES, RULES, NUMBERS, verdict, reason, own, table, changed, MEANS, KEYS, limits, agree, PAIRS, SIZES, wilson, compare, power, phi, ROAD, road };
});
