/* Why people are taller than before: models. Language-neutral; used by app.js, bindings.cjs and tests/models.cjs. */
(function (root, factory) { const M = factory(); if (typeof module !== 'undefined' && module.exports) module.exports = M; else root.TallerModels = M; })(typeof self !== 'undefined' ? self : this, () => {
'use strict';
function fmt(x, d = 0) {
  if (!isFinite(x)) return '–';
  const s = Math.abs(x).toFixed(d), neg = x < 0 && Number(s) !== 0, [i, f] = s.split('.');
  return (neg ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : '');
}
/* the bell curve: density, and the share below z (series for the middle, continued fraction for the tail) */
const phi = z => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI);
function Phi(z) {
  if (z < 0) return 1 - Phi(-z);
  if (z > 8) return 1;
  if (z < 3) { let s = z, t = z; for (let k = 1; k < 80; k++) { t *= z * z / (2 * k + 1); s += t; } return 0.5 + phi(z) * s; }
  let f = z; for (let k = 40; k > 0; k--) f = z + k / f; return 1 - phi(z) / f;
}

/* ───── ch1: a century of countries. Mean height at age 18 by birth year, 1896 to 1996 in steps of ten, as [mean, lower, upper] with 95%
   intervals. Read off the curves drawn in figures 6, 7 and 8 of NCD Risk Factor Collaboration, eLife 2016;5:e13410 (CC BY 4.0), which are
   vector drawings, so a reading is good to about 0.1 cm. Nothing here comes from the group's website. ───── */
const FIRST = 1896, STEP = 10;
const DATA = {
  fin: {
    m: [[167.74,165.6,169.9],[169.05,167.8,170.4],[170.51,169.7,171.3],[172.12,171.5,172.7],[174.14,173.6,174.7],[175.89,175.4,176.4],[177.58,177.2,178],[178.98,178.6,179.4],[179.7,179.2,180.1],[179.74,178.8,180.6],[179.59,177.7,181.4]],
    w: [[153.93,151.4,156.5],[155.63,154,157.2],[157.45,156.5,158.4],[159.4,158.8,160],[161.38,160.8,161.9],[163.07,162.6,163.6],[164.42,164,164.8],[165.8,165.4,166.2],[166.23,165.8,166.7],[166.08,165.2,166.9],[165.9,164.2,167.5]] },
  gbr: {
    m: [[166.87,165.1,168.7],[168.13,167.2,169],[169.63,169.1,170.2],[171.6,171.1,172.1],[173.51,173.1,173.9],[174.86,174.5,175.2],[175.87,175.5,176.2],[176.74,176.4,177.1],[177.45,177.1,177.8],[177.66,177.3,178],[177.49,176.8,178.2]],
    w: [[153.38,151.8,155],[154.95,154.1,155.8],[156.72,156.1,157.3],[158.83,158.3,159.3],[160.84,160.4,161.3],[162.08,161.7,162.5],[162.81,162.5,163.2],[163.52,163.2,163.8],[163.76,163.5,164.1],[164,163.7,164.3],[164.4,163.8,165]] },
  kor: {
    m: [[159.75,156.9,162.5],[161.11,159.4,162.8],[162.49,161.6,163.4],[164.07,163.4,164.7],[165.79,165.2,166.3],[167.51,167,168],[169.44,168.9,169.9],[171.5,171,172],[173.3,172.8,173.8],[174.4,173.9,174.9],[174.92,174,175.8]],
    w: [[142.18,139.7,144.7],[144.74,143.2,146.4],[147.23,146.4,148.2],[149.93,149.3,150.6],[152.8,152.2,153.4],[155.37,154.9,155.9],[157.35,156.9,157.8],[159.1,158.7,159.6],[160.49,160,160.9],[161.49,161,162],[162.34,161.5,163.1]] },
  chn: {
    m: [[160.97,159.2,162.7],[162.49,161.6,163.4],[163.87,163.2,164.5],[165.03,164.5,165.5],[166.04,165.6,166.5],[166.95,166.6,167.4],[168.02,167.7,168.4],[168.59,168.2,168.9],[169.29,168.9,169.7],[170.64,170.2,171],[171.83,171,172.7]],
    w: [[150.16,148.7,151.7],[151.25,150.4,152.1],[152.25,151.6,152.9],[153.56,153,154.1],[155.14,154.7,155.6],[156.33,155.9,156.7],[157.29,156.9,157.7],[157.82,157.5,158.2],[158.29,157.9,158.7],[158.99,158.6,159.4],[159.71,158.9,160.5]] },
  jpn: {
    m: [[156.17,155.3,157],[158.16,157.6,158.7],[159.98,159.5,160.5],[161.88,161.5,162.3],[164.16,163.8,164.5],[166.92,166.6,167.2],[169.35,169.1,169.6],[170.87,170.6,171.1],[171.43,171.1,171.7],[171.3,170.9,171.7],[170.82,170,171.6]],
    w: [[142.3,141.4,143.1],[144.93,144.3,145.5],[147.36,146.8,147.9],[149.85,149.4,150.3],[152.35,152,152.7],[154.63,154.3,155],[156.55,156.3,156.8],[157.99,157.7,158.3],[158.52,158.2,158.8],[158.45,158.1,158.8],[158.31,157.6,159]] },
  irn: {
    m: [[157.06,153.9,160.2],[159.36,157.6,161.1],[161.79,160.8,162.8],[164.4,163.7,165.1],[166.42,165.8,167],[167.96,167.4,168.5],[169.39,168.9,169.9],[170.92,170.5,171.4],[172.55,172.1,173],[173.35,172.9,173.8],[173.57,172.7,174.4]],
    w: [[148.54,145.5,151.6],[149.88,148.1,151.7],[151.19,150.1,152.2],[152.56,151.8,153.3],[153.86,153.3,154.5],[155.12,154.6,155.7],[156.34,155.8,156.8],[157.43,157,157.9],[158.35,157.9,158.8],[159.11,158.7,159.5],[159.67,158.9,160.4]] },
  ind: {
    m: [[161.96,160.3,163.6],[161.94,160.9,162.9],[162.05,161.3,162.8],[162.34,161.7,163],[162.82,162.2,163.4],[163.3,162.7,163.8],[163.86,163.4,164.3],[164.51,164,165],[165,164.5,165.5],[165.12,164.6,165.6],[164.94,164.1,165.7]],
    w: [[147.97,146.4,149.6],[148.52,147.5,149.6],[149.07,148.3,149.8],[149.67,149,150.3],[150.44,149.9,151],[151.3,150.8,151.8],[152.05,151.6,152.5],[152.49,152,153],[152.42,152,152.9],[152.41,151.9,152.9],[152.59,151.8,153.3]] },
  uga: {
    m: [[162.18,156.7,167.8],[163.47,159.4,167.5],[164.81,161.8,167.9],[166.18,163.8,168.5],[167.61,165.8,169.4],[168.77,167.4,170.1],[169.45,168.4,170.5],[169.46,168.5,170.4],[168.85,167.9,169.8],[167.64,166.7,168.6],[165.63,164.3,166.9]],
    w: [[153.6,148.5,158.8],[154.79,150.9,158.7],[155.91,153,158.7],[157.04,154.9,159.1],[158.12,156.6,159.6],[159.09,158,160.2],[159.73,158.9,160.6],[159.63,158.9,160.4],[158.73,158,159.4],[157.67,156.9,158.4],[156.72,155.6,157.8]] },
};
const at = (c, s, year) => DATA[c][s][Math.round((year - FIRST) / STEP)];
function century(c, s, year) {
  const [m, lo, hi] = at(c, s, year), m0 = at(c, s, FIRST)[0], back = year === FIRST ? 0 : Math.min(10, year - FIRST);
  const pace = back ? (m - at(c, s, year - back)[0]) * 10 / back : NaN;          // cm per ten birth years, up to this one
  return { m, lo, hi, gain: m - m0, pace, kind: !back ? 'start' : pace >= 0.95 ? 'fast' : pace > 0.25 ? 'slow' : pace >= -0.25 ? 'flat' : pace > -0.95 ? 'dip' : 'down' };
}

/* ───── ch2: one gap, any split. Two birth cohorts of one people; what can be seen from inside each is fixed.
   Within a cohort: total spread 7 cm, 80% of the variance genetic. The gap between the averages is 10 cm. All chosen by the page. ───── */
const SPLIT = { mean: 165, sd: 7, h2: 0.8, gap: 10, shrink: 0.5 };
function split(g, worst) {                                     // g: cm of the gap that genes account for; worst: the worst-off gained more
  const Vg = SPLIT.h2 * SPLIT.sd ** 2, Ve = (1 - SPLIT.h2) * SPLIT.sd ** 2, Ve2 = worst ? Ve * SPLIT.shrink ** 2 : Ve;
  return { Vg, Ve, Ve2, env: SPLIT.gap - g, g, h1: Vg / (Vg + Ve), h2: Vg / (Vg + Ve2), sd1: Math.sqrt(Vg + Ve), sd2: Math.sqrt(Vg + Ve2),
    m1: SPLIT.mean, m2: SPLIT.mean + SPLIT.gap, kind: g === 0 ? 'env' : g === SPLIT.gap ? 'genes' : g < 0 ? 'against' : g > SPLIT.gap ? 'over' : 'mix' };
}

/* ───── ch3: move the average, watch the tail. An invented population: average 171 cm, spread 7 cm; two fixed marks ───── */
const CROWD = { mean: 171, high: 185, low: 160 };
function crowd(up, sd) {
  const m = CROWD.mean + up, above = (mu, s) => 1 - Phi((CROWD.high - mu) / s), below = (mu, s) => Phi((CROWD.low - mu) / s);
  const r = { m, hi0: above(CROWD.mean, sd), hi: above(m, sd), lo0: below(CROWD.mean, sd), lo: below(m, sd) };
  return { ...r, times: r.hi / r.hi0, kind: up === 0 ? 'same' : 'up' };
}
const meanError = (sd, n) => sd / Math.sqrt(n);               // how far the average of n random people strays, typically

/* ───── ch5: how hard would selection have to work? Breeder's equation: change per generation = h² × (parents' average − everyone's average).
   The rule tried here is the plainest one: the shortest part of every generation has no children. ───── */
const SEL = { sd: 7 };
function selection(gain, gens, h2) {
  const S = gain / gens / h2, i = S / SEL.sd;                  // i: the parents' lead, in spreads
  let a = -8, b = 8; for (let k = 0; k < 70; k++) { const c = (a + b) / 2; if (phi(c) / (1 - Phi(c)) < i) a = c; else b = c; }
  const cut = (a + b) / 2, none = Phi(cut);
  return { S, i, cut, none, kind: none < 0.1 ? 'mild' : none < 0.4 ? 'large' : 'huge' };
}
/* How far do fathers stand above the average man if the number of children rises along a straight line with height? Lead = slope × spread² / average
   number of children. Children: 2.15 at 5 ft 6 in and 2.39 at 6 ft 1 in, Dutch men born in the early 1950s, as reported by the New York Times
   (April 2015) on Stulp and others 2015. The straight line is this page's simplification; it runs in favour of selection. */
const DUTCH = { lowCm: 66 * 2.54, highCm: 73 * 2.54, low: 2.15, high: 2.39 };
const fathersLead = () => (DUTCH.high - DUTCH.low) / (DUTCH.highCm - DUTCH.lowCm) * SEL.sd ** 2 / ((DUTCH.high + DUTCH.low) / 2);

/* ───── ch7: height from a thigh bone. Shao 1989 (J Anthrop Soc Nippon 97:313), right femur, greatest length, cm:
   a: Chinese men of 21 to 30, table 6; b: a group of American men of 21 and over, Trotter's formula as printed in Shao's table 18;
   one: the single formula for men used for every region by Baten and others 2026 (Ruff and others 2012) ───── */
const BONE = { a: { k: 2.31, c: 64.48, se: 3.49 }, b: { k: 2.30, c: 66.64, se: 4.02 }, one: { k: 2.72, c: 43.56 } };
const COUNTS = [1, 4, 10, 25, 50, 100, 200, 400];
function bone(F, n) {
  const one = q => { const m = q.k * F + q.c, w = 1.96 * q.se / Math.sqrt(n); return { m, w, lo: m - w, hi: m + w, s: q.se / Math.sqrt(n) }; };
  const a = one(BONE.a), b = one(BONE.b), apart = b.m - a.m;
  return { a, b, apart, kind: n === 1 ? 'one' : a.hi >= b.lo ? 'some' : 'many' };
}

/* ───── ch8: who gets measured? An invented population of men (average 167 cm, spread 6.8 cm). Volunteers: the chance of joining falls
   with height, as exp(−pull × z), which moves a bell curve down by pull × spread; the army then turns away everyone under a line. ───── */
const ARMY = { mean: 167, sd: 6.8 };
function army(line, pull) {                                    // line 0: no minimum height; pull 0 … 1
  const m = ARMY.mean - pull * ARMY.sd; let mean = m, away = 0;
  if (line) { const z = (line - m) / ARMY.sd; away = Phi(z); mean = m + ARMY.sd * phi(z) / (1 - Phi(z)); }
  const err = mean - ARMY.mean;
  return { m, mean, away, err, kind: !line && !pull ? 'all' : Math.abs(err) < 0.25 ? 'luck' : err > 0 ? 'over' : 'under' };
}

/* ───── ch7: eight chi, with the foot lengths given in the two articles named in the footer, cm ───── */
const CHI = [['zhan', 22.7], ['han', 23.1], ['liu', 25], ['tang', 30], ['ming', 32], ['now', 100 / 3]];
return { fmt, phi, Phi, FIRST, STEP, DATA, at, century, SPLIT, split, CROWD, crowd, meanError, SEL, selection, DUTCH, fathersLead, BONE, COUNTS, bone, ARMY, army, CHI };
});
