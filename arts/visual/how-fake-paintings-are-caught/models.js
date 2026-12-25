/* How fake paintings are caught: the page's models. Used by app.js, bindings.cjs, tools/diagrams.cjs and tests/models.cjs. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.FakeModels = make(); })(typeof self !== 'undefined' ? self : this, function () {
'use strict';
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const fmt = (x, d = 0) => { const s = Math.abs(x).toFixed(d), z = Number(s) === 0; const [i, f] = s.split('.'); return (x < 0 && !z ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : ''); };
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const gauss = R => Math.sqrt(-2 * Math.log(1 - R())) * Math.cos(2 * Math.PI * R());

/* ───────── ch3: the lead clock ─────────
   Smelting takes the radium out, so lead-210 loses its supply and falls to the level of the radium left behind.
   Radium decays as well (12% in 300 years), so the ratio in old lead settles at FLOOR = 1.014, not at 1. This is the exact solution of the pair:
   ratio(t) = FLOOR + (R0 - FLOOR) * 2^(-t / HALF). R0 = 1 / (share of radium left), if the ore was in balance.
   Polonium-210 is taken as caught up with lead-210 (about two years). */
const PB = 22.23, RA = 1600, PO = 138.3763;                        // half-lives, LNHB/DDEP tables: years, years, days
const REACH = 12 * PB;                                            // after twelve half-lives (267 years) no upper limit is given
const START = { usual: [10, 20], wide: [2, 100] };                 // radium removed: 90–95% (Keisch 1970); 50–99% (this page's wide guess)
const HALF = 1 / (1 / PB - 1 / RA), FLOOR = HALF / PB;             // half-life of the excess (22.54 years); where the ratio settles
const ratio = (t, R0) => FLOOR + (R0 - FLOOR) * Math.pow(0.5, t / HALF);
const since = (R, R0) => HALF * Math.log2((R0 - FLOOR) / (R - FLOOR)); // years for R0 to fall to R (R > FLOOR)
/* measured ratio R, error e (a share of R, one standard deviation); the band is ± 2e. Years since the lead was smelted: [min, max]. */
function lead({ R = 10, e = 0.05, start = 'usual' } = {}) {
  const [a, b] = START[start], lo = R * (1 - 2 * e), hi = R * (1 + 2 * e);
  const max = lo <= FLOOR ? Infinity : Math.max(0, since(lo, b)), min = hi <= FLOOR ? Infinity : hi >= a ? 0 : since(hi, a);
  return { lo, hi, min, max: max > REACH ? Infinity : max, none: lo > b || hi < 1 };
}
/* the three-state strip: could lead of this age have been smelted n years ago? */
const claim = (r, n) => (r.none ? 'odd' : n > r.max || n < r.min ? 'no' : 'yes');

/* ───────── ch4: bomb carbon ─────────
   Yearly means for the northern hemisphere, carbon-14 in the air against the standard, per mil: Graven and others 2017 (doi 10.5194/gmd-10-4405-2017), Table S1, CC BY 4.0.
   Rows 1950.5 to 2015.5 unchanged; joined by straight lines here. */
const AIR0 = 1950.5;
const AIR = [-24.8, -24.8, -24.9, -23.9, -21.1, -8.2, 26.5, 73, 140.2, 228, 212.3, 221.7, 358.5, 718.3, 835.7, 756.3, 691.9, 623.6, 564.5, 545.4, 529.1, 499.4, 465.6, 418.6, 400.8, 369.8, 352.5, 333.9, 325.8, 295.8, 264.5, 256.7, 238.3, 224.2, 209.3, 201.1, 191.1, 183.6, 174.7, 163.7, 152.2, 142.4, 136.3, 128.7, 122.1, 115.8, 109.8, 103.1, 99.2, 94.1, 88.3, 82.2, 76.2, 70.6, 65.4, 60.7, 56.6, 52.9, 49.4, 45.8, 41.6, 37.3, 30.4, 24.3, 19.6, 13.8];
const AIR1 = AIR0 + AIR.length - 1;
const air = y => { const k = clamp(y - AIR0, 0, AIR.length - 1), i = Math.min(AIR.length - 2, Math.floor(k)); return AIR[i] + (AIR[i + 1] - AIR[i]) * (k - i); };
/* excess d ± s (per mil). Which harvest years between mid-1950 and mid-2015 lie within two standard deviations? 
   The reading is against the 1950 standard. Seeds of 1650 to 1949 read -31 to -12 today (IntCal20), so 'early' (also fits before 1950) means the band reaches that range. */
const PRE = [-31, -11];
function harvest({ d = 195, s = 18 } = {}) {
  const lo = d - 2 * s, hi = d + 2 * s, list = []; let run = null;
  for (let i = 0; i <= (AIR1 - AIR0) * 10; i++) { const y = AIR0 + i / 10, v = air(y), on = v >= lo && v <= hi; if (on) { if (run) run[1] = y; else run = [y, y]; } else if (run) { list.push(run); run = null; } }
  if (run) list.push(run);
  return { lo, hi, list, early: lo <= PRE[1] && hi >= PRE[0], late: lo < 13.8 && hi > -40, none: !list.length && lo > 0 };
}
/* a painting of year y: 'yes' if the seeds can be from that year or the five before it; 'no' if every harvest that fits is later; 'odd' if the seeds are older than that, or no year fits */
function oil(h, y) { if (h.none) return 'odd'; if ((h.early && y < 1960) || h.list.some(r => y + 1 >= r[0] && y - 5 <= r[1]) || (h.late && y >= 2015)) return 'yes'; return !h.early && (!h.list.length || h.list[0][0] > y) ? 'no' : 'odd'; }

/* ───────── ch6: pigments ─────────
   first: nothing older can hold it (made, published or patented). shop: painters could buy it, or the first year a source gives for use.
   Sources are in BRIEF.md; they differ by a few years, and the page uses the earlier one for 'first'. */
const PIG = [
  { id: 'leadwhite', first: -400, shop: -400, col: '#e8e4d8' }, { id: 'prussian', first: 1704, shop: 1710, col: '#2c5f8f' }, { id: 'zinc', first: 1782, shop: 1834, col: '#f3f4f6' },
  { id: 'chrome', first: 1797, shop: 1814, col: '#f2b632' }, { id: 'cobalt', first: 1802, shop: 1807, col: '#3f74d1' }, { id: 'cadmium', first: 1817, shop: 1840, col: '#f5d33b' },
  { id: 'ultra', first: 1826, shop: 1828, col: '#4a55d6' }, { id: 'viridian', first: 1838, shop: 1859, col: '#2f9c7a' }, { id: 'titanium', first: 1910, shop: 1921, col: '#ffffff' }, { id: 'phthalo', first: 1927, shop: 1935, col: '#2456c4' },
];
/* found: ids; where: 'layer' (the original paint) or 'patch' (only in a repair); year: the date claimed */
function earliest({ found = [], where = 'layer', year = 1665 } = {}) {
  const top = k => found.map(id => PIG.find(p => p.id === id)).reduce((m, p) => (!m || p[k] > m[k] ? p : m), null);
  const a = top('first'), b = top('shop'), state = !found.length ? 'none' : a.first < 0 ? 'silent' : where === 'patch' ? 'patch' : year < a.first ? 'no' : year < b.shop ? 'odd' : 'yes';
  return { first: a ? a.first : null, shop: b ? b.shop : null, by: a ? a.id : null, late: b ? b.id : null, state };
}

/* ───────── ch7: what "passed" is worth ─────────
   Works offered as originals: share g is original. Of the rest, share q was made from old materials (a pupil, an early copy): no material test can object.
   Each test catches one of the others with chance d, independently (this page's assumption). Originals always pass. */
function passed({ g = 0.5, q = 0.3, d = 0.7, n = 0 } = {}) { const bad = (1 - g) * (q + (1 - q) * Math.pow(1 - d, n)); return { left: g + bad, good: g / (g + bad), roof: g / (g + (1 - g) * q) }; }
function crowd({ g, q, d, n, seed = 1, N = 200 }) { const R = rng(seed * 7919 + 3), out = []; const ng = Math.round(N * g), nq = Math.round((N - ng) * q); for (let i = 0; i < N; i++) { const kind = i < ng ? 'orig' : i < ng + nq ? 'old' : 'late'; let gone = 0; for (let k = 1; k <= 8; k++) { const hit = R() < d; if (kind === 'late' && hit && !gone && k <= n) gone = k; } out.push({ kind, gone }); } return out; }

/* ───────── ch8: six histories, five tests ─────────
   What each test would say for each history (idealised: no errors). T.x[site] when the answer depends on where the grain was taken. */
const HIST = ['master', 'pupil', 'mended', 'copy', 'over', 'recent'];
const TESTS = ['pigment', 'lead', 'carbon', 'support', 'inside'];
const SAYS = {
  master: { pigment: 'old', lead: 'old', carbon: 'before', support: 's1600', inside: 'one' },
  pupil: { pigment: 'old', lead: 'old', carbon: 'before', support: 's1600', inside: 'one' },
  mended: { pigment: ['old', 'p1920'], lead: ['old', 'young'], carbon: ['before', 'bomb'], support: 's1600', inside: 'one' },
  copy: { pigment: 'p1820', lead: 'old', carbon: 'before', support: 's1800', inside: 'one' },
  over: { pigment: 'p1820', lead: 'young', carbon: 'before', support: 's1600', inside: 'two' },
  recent: { pigment: 'p1920', lead: 'young', carbon: 'bomb', support: 's1900', inside: 'one' },
};
const WORKS = ['over', 'pupil', 'recent', 'mended', 'copy', 'master'];         // works A to F
const says = (h, t, site) => { const v = SAYS[h][t]; return Array.isArray(v) ? v[site === 'patch' ? 1 : 0] : v; };
const remain = ({ work = 0, tests = [], site = 'paint' }) => HIST.filter(h => tests.every(t => says(h, t, site) === says(WORKS[work], t, site)));

/* ───────── ch10: a classifier in two dimensions ─────────
   Two made-up features. Artist at (0, 0); other painters far away on several sides; imitators at distance r. Logistic regression with quadratic terms, fitted by gradient descent. */
const FAR = [[3.2, 0.6], [-2.6, 2.2], [0.4, -3.4], [-2.4, -2.2]];
const feats = p => [1, p[0], p[1], p[0] * p[0], p[1] * p[1], p[0] * p[1]];
function sampleArt({ n, kind, r = 1.2, R }) { const out = []; for (let i = 0; i < n; i++) { const m = kind === 'artist' ? [0, 0] : kind === 'others' ? FAR[i % 4] : [r * Math.SQRT1_2, r * Math.SQRT1_2], s = kind === 'others' ? 0.7 : 0.6; out.push([m[0] + s * gauss(R), m[1] + s * gauss(R)]); } return out; }
const score = (w, p) => { const f = feats(p); let z = 0; for (let i = 0; i < 6; i++) z += w[i] * f[i]; return 1 / (1 + Math.exp(-z)); };
function learn({ show = 'others', r = 1.4, seed = 1, n = 120 } = {}) {
  const R = rng(seed * 104729 + 11), pos = sampleArt({ n, kind: 'artist', R }), oth = sampleArt({ n, kind: 'others', R }), imi = sampleArt({ n, kind: 'imit', r, R });
  const neg = show === 'others' ? oth : show === 'imit' ? imi : oth.slice(0, n / 2).concat(imi.slice(0, n / 2)), X = pos.concat(neg).map(feats), Y = pos.map(() => 1).concat(neg.map(() => 0));
  const w = [0, 0, 0, 0, 0, 0];
  for (let it = 0; it < 1500; it++) { const g = [0, 0, 0, 0, 0, 0]; for (let i = 0; i < X.length; i++) { let z = 0; for (let j = 0; j < 6; j++) z += w[j] * X[i][j]; const e = 1 / (1 + Math.exp(-z)) - Y[i]; for (let j = 0; j < 6; j++) g[j] += e * X[i][j]; } for (let j = 0; j < 6; j++) w[j] -= 0.12 * (g[j] / X.length + 0.002 * w[j]); }
  const Q = rng(seed * 15485863 + 5), T = 400, test = { artist: sampleArt({ n: T, kind: 'artist', R: Q }), others: sampleArt({ n: T, kind: 'others', R: Q }), imit: sampleArt({ n: T, kind: 'imit', r, R: Q }) };
  const acc = { artist: test.artist.filter(p => score(w, p) >= 0.5).length / T, others: test.others.filter(p => score(w, p) < 0.5).length / T, imit: test.imit.filter(p => score(w, p) < 0.5).length / T };
  return { w, pos, neg, test, acc };
}
return { clamp, fmt, rng, gauss, PB, RA, PO, HALF, FLOOR, REACH, START, ratio, since, lead, claim, AIR0, AIR1, AIR, air, PRE, harvest, oil, PIG, earliest, passed, crowd, HIST, TESTS, SAYS, WORKS, says, remain, FAR, score, learn };
});
