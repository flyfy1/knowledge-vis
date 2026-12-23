/* How the imperial examinations selected officials: the page's models. Published figures are in DATA with their sources;
   parameters marked OWN are this page's illustration, not estimates.
   - ch2  one cohort of first-time candidates: each sitting passes a share p; of those who fail, a share r comes back (OWN), for at
          most A sittings. Per-sitting rate p, lifetime rate = sum p (r(1-p))^k, k = 0..A-1. With r = 1 this is 1 - (1-p)^A, the form in
          Bai and Jia's footnote. Default p and r reproduce Guo Peigui's Ming pair: over 91% failed each sitting, about 24% passed in the end.
   - ch5  true ability N(0,1); each exam score = ability + independent noise; reliability = var(ability) / var(score) (OWN).
          k rounds with equal pass shares whose product is s. Integrated on a grid, the ability distribution carried from round to round.
   - ch6  three regions with normal scores of equal spread; candidate shares OWN (reader sets the southern share, the rest split 3:1); the gaps are solved so that one pooled cut gives the
          published 1400-1424 shares. Quotas are then applied to the same scores.
   - ch9a Ho Ping-ti's counts (Table 9) regrouped, set against an OWN population share for the group: advantage per head = ratio of the two chances.
   - ch9b number of relatives checked: beta-binomial chance that none of k relatives held a higher degree or office, clustering OWN,
          mean solved so that k = 3 gives Ho's Ming share. */
(function (root) {
  'use strict';
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  function fmt(x, d) {
    if (!isFinite(x)) return '∞';
    const s = Math.abs(x).toFixed(d || 0), p = s.split('.');
    p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (x < 0 && Number(s) !== 0 ? '−' : '') + p.join('.');
  }
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const pdf = z => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI);
  function erfc(x) { // Numerical Recipes rational form, relative error below 1.2e-7
    const z = Math.abs(x), t = 1 / (1 + 0.5 * z);
    const r = t * Math.exp(-z * z - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277)))))))));
    return x >= 0 ? r : 2 - r;
  }
  const upper = z => 0.5 * erfc(z / Math.SQRT2);           // P(Z > z)
  function bisect(f, lo, hi, n) { let flo = f(lo); for (let i = 0; i < (n || 60); i++) { const m = (lo + hi) / 2, v = f(m); if ((v > 0) === (flo > 0)) { lo = m; flo = v; } else hi = m; } return (lo + hi) / 2; }
  const cutFor = p => bisect(z => upper(z) - p, -8, 8);    // z with P(Z > z) = p

  const DATA = {
    ho: { ming: { n: 4790, A: 2277, B: 121, C: 2383 }, qing: { n: 7436, A: 1419, B: 1350, C: 4667 } }, // Ho 1962, Table 9, as reprinted by Shen Dengmiao
    guoMing: { fail: 0.91, ever: 0.24 },                                                             // Guo Peigui 2017
    region: { total: 1939, south: 1622, north: 226, west: 91 },                                      // Guo Peigui 2017, 1400-1424
    quota: { south: 0.55, north: 0.35, west: 0.10 },                                                 // Ming History, ch. 70
    capital: { y1691: [154, 2500], y1850: [209, 6000] },                                             // Orlandi et al. 2023
    ladder: { tongsheng: 2000000, shengyuan: 30000, juren: 1500, jinshi: 300 },                      // Academia Sinica museum, after Elman
  };

  // ch2
  const RT = { p: 0.09, r: 0.69, A: 15 };
  function attempts(o) {
    const q = Object.assign({}, RT, o), rows = []; let sit = 1, ever = 0, tot = 0;
    for (let k = 1; k <= q.A; k++) { const pass = sit * q.p; ever += pass; tot += sit; rows.push({ k, sit, pass, ever }); sit = (sit - pass) * q.r; }
    return { q, rows, per: q.p, ever, sittings: tot, ratio: ever / q.p };
  }

  // ch5
  const LK = { rel: 0.7, s: 0.01, k: 3 }, H = 0.01, G0 = -5, GN = 1200;
  function select(o) {
    const q = Object.assign({}, LK, o), sd = Math.sqrt((1 - q.rel) / q.rel), share = Math.pow(q.s, 1 / q.k), zTop = cutFor(q.s);
    const th = [], base = [], P = []; for (let i = 0; i < GN; i++) { const x = G0 + (i + 0.5) * H; th.push(x); base.push(pdf(x) * H); P.push(1); }
    const cuts = [];
    for (let j = 0; j < q.k; j++) {
      let m = 0; for (let i = 0; i < GN; i++) m += base[i] * P[i];
      const c = bisect(c => { let a = 0; for (let i = 0; i < GN; i++) a += base[i] * P[i] * upper((c - th[i]) / sd); return a / m - share; }, -6, 14, 44);
      cuts.push(c); for (let i = 0; i < GN; i++) P[i] *= upper((c - th[i]) / sd);
    }
    let top = 0, topPass = 0, all = 0; for (let i = 0; i < GN; i++) { const w = clamp((th[i] + H / 2 - zTop) / H, 0, 1); top += base[i] * w; topPass += base[i] * P[i] * w; all += base[i] * P[i]; }
    const at = x => cuts.reduce((a, c) => a * upper((c - x) / sd), 1);
    return { q, sd, share, zTop, cuts, at, hit: topPass / top, all };
  }

  // ch6
  const RG = { gap: 1, policy: 'pooled', p: 0.09, south: 0.6 }, IDS = ['south', 'north', 'west'], candFor = s => ({ south: s, north: (1 - s) * 0.75, west: (1 - s) * 0.25 }), CAND = candFor(0.6);
  const pubShare = id => DATA.region[id] / DATA.region.total;
  const shiftFor = cand => { const z = id => cutFor(0.09 * pubShare(id) / cand[id]); return { south: 0, north: z('south') - z('north'), west: z('south') - z('west') }; };
  function regions(o) {
    const q = Object.assign({}, RG, o), CAND = candFor(q.south), SHIFT = shiftFor(CAND), mu = {}; IDS.forEach(i => { mu[i] = SHIFT[i] * q.gap; });
    const c = bisect(c => IDS.reduce((a, i) => a + CAND[i] * upper(c - mu[i]), 0) - q.p, -6, 8);
    const pooled = {}; IDS.forEach(i => { pooled[i] = CAND[i] * upper(c - mu[i]) / q.p; });
    const share = {}, rate = {}, cut = {};
    IDS.forEach(i => { share[i] = q.policy === 'pooled' ? pooled[i] : q.policy === 'fixed' ? DATA.quota[i] : CAND[i]; rate[i] = share[i] * q.p / CAND[i]; cut[i] = q.policy === 'pooled' ? c : mu[i] + cutFor(rate[i]); });
    const moved = IDS.reduce((a, i) => a + Math.max(0, pooled[i] - share[i]), 0);
    return { q, mu, c, pooled, share, rate, cut, moved };
  }

  // ch9a
  function families(o) {
    const q = Object.assign({ dyn: 'ming', def: 'AB', w: 0.02 }, o), d = DATA.ho[q.dyn], n = d.A + d.B + d.C;
    const elite = (q.def === 'A' ? d.B + d.C : d.C) / n, common = 1 - elite;
    return { q, elite, common, odds: (elite / q.w) / (common / (1 - q.w)) };
  }

  // ch9b
  const KN = { k: 3, rho: 0.4, base: 0.475 };
  function none(k, m, rho) { const s = (1 - rho) / rho, a = m * s, b = (1 - m) * s; let p = 1; for (let i = 0; i < k; i++) p *= (b + i) / (a + b + i); return p; }
  function kin(o) {
    const q = Object.assign({}, KN, o), m = bisect(m => none(3, m, q.rho) - q.base, 1e-6, 1 - 1e-6);
    return { q, m, at: k => none(k, m, q.rho), now: none(q.k, m, q.rho) };
  }

  const api = { clamp, fmt, rng, upper, cutFor, DATA, attempts, select, IDS, CAND, candFor, pubShare, regions, families, none, kin };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.KejuModels = api;
})(typeof window !== 'undefined' ? window : globalThis);
