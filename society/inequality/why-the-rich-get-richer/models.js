/* Wealth inequality and the Gini coefficient: the page's models. Parameters marked TUNED are this page's own illustration.
   - ch1, ch2  Gini coefficient of a list, two routes: mean absolute difference over twice the mean, and 1 - 2 x area under the
          Lorenz curve. For n people one of whom has everything the value is (n - 1)/n.
   - ch3  decile shares and published Ginis from the World Bank's Poverty and Inequality Platform (PIP API v1, read 2026-12-23).
          w: 'inc' = income per head, 'con' = consumption per head. A Gini computed from ten group shares treats everybody inside a
          group as equal, so it falls a little short of the published one. US: nine published Ginis for one country.
   - ch5  yard-sale model (Chakraborti 2002; analysed by Boghosian and colleagues): random pairs stake a fraction of the poorer one's
          wealth on a fair coin. A flat levy chi per round, shared out equally, is the redistribution. N, stake and levy TUNED.
   - ch6  wealth relative to the average, dw = kappa (1 - w) dt + sigma w dW: returns r with luck sigma, a share c of wealth spent or
          taxed each year, average wealth growing at g, and the rest of the growth paid for by saving out of wages, the same for
          everyone; kappa = g + c - r. Steady state (kappa > 0) is an inverse gamma law with tail exponent mu = 1 + 2 kappa/sigma^2
          (Bouchaud and Mezard 2000 write it 1 + J/sigma^2 with noise of variance 2 sigma^2). All parameters TUNED.
   - ch7  couples: ten equally large earnings groups on each side (log-normal with spread sd, TUNED). A share |s| of couples is matched
          rank with rank (s > 0) or top with bottom (s < 0); the others at random. Exact weighted Gini of income per partner.
   - ch8  mobility: national quintile transition matrix, Chetty, Hendren, Kline and Saez 2014, Table II (columns: parents). Columns are
          rescaled to add to exactly 1. The stickiness slider blends it with a lottery (0) or with "same as the parents" (2): TUNED.
   - ch9  flat tax t handed back as an equal grant: Gini becomes (1 - t) G. OECD before/after figures. */
(function (root) {
  'use strict';
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  function fmt(x, d) {
    if (!isFinite(x)) return '∞';
    const v = Math.abs(x) < 0.5 * Math.pow(10, -(d || 0)) ? 0 : x;
    return v.toLocaleString('en-US', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 });
  }
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const sum = a => a.reduce((x, y) => x + y, 0);

  /* ───────── ch1, ch2: Gini ───────── */
  const EX = [2, 4, 6, 8, 30]; // five daily incomes, own example
  function lorenz(list) { const a = [...list].sort((x, y) => x - y), T = sum(a), p = [[0, 0]]; let c = 0; a.forEach((v, i) => { c += v; p.push([(i + 1) / a.length, T ? c / T : (i + 1) / a.length]); }); return p; }
  function areaUnder(p) { let A = 0; for (let i = 1; i < p.length; i++) A += (p[i][0] - p[i - 1][0]) * (p[i][1] + p[i - 1][1]) / 2; return A; }
  function gini(list) { // from ranks: 2 sum(i x_i)/(n sum x) - (n + 1)/n
    const a = [...list].sort((x, y) => x - y), n = a.length, T = sum(a); if (!T) return 0;
    return 2 * sum(a.map((v, i) => (i + 1) * v)) / (n * T) - (n + 1) / n;
  }
  function byPairs(list) { const n = list.length, m = sum(list) / n; let s = 0; for (const x of list) for (const y of list) s += Math.abs(x - y); const gap = s / (n * n); return { sum: s, gap, mean: m, gini: m ? gap / (2 * m) : 0 }; }
  function wgini(items) { // [value, weight] pairs
    const a = items.filter(x => x[1] > 0).sort((x, y) => x[0] - y[0]), W = sum(a.map(x => x[1])), T = sum(a.map(x => x[0] * x[1])); let L = 0, A = 0;
    for (const [v, w] of a) { const n = L + v * w / T; A += (w / W) * (L + n) / 2; L = n; } return 1 - 2 * A;
  }
  const taxShare = (list, t) => { const m = sum(list) / list.length; return list.map(x => x * (1 - t) + t * m); };

  /* ───────── ch3: countries (World Bank PIP) and one country measured nine ways ───────── */
  // p: the World Bank's printed one-decimal value, given where the four-digit g sits exactly on a rounding edge
  const COUNTRIES = {
    NAM: { y: 2015, w: 'con', g: 0.5907, d: [0.0096, 0.0179, 0.025, 0.0331, 0.0427, 0.0556, 0.0743, 0.1043, 0.1649, 0.4724] },
    COL: { y: 2024, w: 'inc', g: 0.5438, d: [0.0103, 0.0216, 0.0307, 0.0401, 0.0508, 0.0646, 0.0828, 0.1104, 0.1613, 0.4275] },
    ZAF: { y: 2022, w: 'con', g: 0.5405, p: 54.1, d: [0.014, 0.0227, 0.0302, 0.0383, 0.0481, 0.0602, 0.0793, 0.1117, 0.1742, 0.4213] },
    BRA: { y: 2024, w: 'inc', g: 0.5026, d: [0.0135, 0.0256, 0.0356, 0.0454, 0.057, 0.0708, 0.0864, 0.1119, 0.1606, 0.3933] },
    TUR: { y: 2023, w: 'inc', g: 0.4368, d: [0.0212, 0.0339, 0.0435, 0.0535, 0.0646, 0.0771, 0.0935, 0.1157, 0.1527, 0.3443] },
    MEX: { y: 2024, w: 'inc', g: 0.4263, d: [0.0214, 0.0351, 0.0451, 0.055, 0.0654, 0.078, 0.0942, 0.1167, 0.1549, 0.3342] },
    USA: { y: 2024, w: 'inc', g: 0.4176, d: [0.0174, 0.0334, 0.0444, 0.0559, 0.0684, 0.083, 0.1011, 0.1254, 0.1635, 0.3075] },
    MYS: { y: 2021, w: 'inc', g: 0.4067, d: [0.0235, 0.0356, 0.0455, 0.056, 0.068, 0.0817, 0.0988, 0.1219, 0.1596, 0.3094] },
    PHL: { y: 2023, w: 'inc', g: 0.3934, d: [0.0287, 0.0405, 0.0491, 0.0577, 0.0673, 0.0788, 0.0936, 0.1152, 0.153, 0.3161] },
    VNM: { y: 2022, w: 'con', g: 0.3609, d: [0.0257, 0.0423, 0.0539, 0.0641, 0.0746, 0.0866, 0.1005, 0.1199, 0.1512, 0.2812] },
    CHN: { y: 2022, w: 'con', g: 0.3605, p: 36.0, d: [0.0309, 0.0419, 0.0519, 0.0618, 0.0724, 0.0845, 0.0994, 0.1198, 0.1538, 0.2836] },
    IDN: { y: 2025, w: 'con', g: 0.3443, d: [0.0351, 0.0474, 0.0559, 0.0635, 0.0723, 0.083, 0.0964, 0.1143, 0.1453, 0.2868] },
    ITA: { y: 2023, w: 'inc', g: 0.3434, d: [0.0231, 0.043, 0.0556, 0.0671, 0.0786, 0.0914, 0.106, 0.1246, 0.1527, 0.258] },
    NGA: { y: 2022, w: 'con', g: 0.3389, d: [0.03, 0.045, 0.0552, 0.0649, 0.0757, 0.088, 0.1029, 0.1226, 0.153, 0.2627] },
    AUS: { y: 2020, w: 'inc', g: 0.3383, d: [0.0257, 0.0464, 0.0571, 0.0664, 0.0764, 0.0889, 0.1032, 0.123, 0.1535, 0.2594] },
    DEU: { y: 2022, w: 'inc', g: 0.3366, d: [0.0231, 0.0461, 0.0586, 0.0694, 0.0796, 0.0907, 0.1037, 0.1198, 0.1468, 0.2621] },
    ESP: { y: 2023, w: 'inc', g: 0.3341, d: [0.0223, 0.0431, 0.0569, 0.0689, 0.0803, 0.0927, 0.1077, 0.1265, 0.1565, 0.245] },
    THA: { y: 2024, w: 'con', g: 0.3332, d: [0.0337, 0.0458, 0.0552, 0.0646, 0.0749, 0.0868, 0.1019, 0.1224, 0.1542, 0.2605] },
    RUS: { y: 2023, w: 'inc', g: 0.3301, d: [0.0313, 0.0454, 0.0554, 0.0658, 0.0764, 0.0883, 0.1032, 0.1243, 0.159, 0.251] },
    KOR: { y: 2021, w: 'inc', g: 0.3291, d: [0.0285, 0.045, 0.0566, 0.067, 0.0783, 0.0907, 0.1059, 0.1249, 0.1531, 0.25] },
    GBR: { y: 2021, w: 'inc', g: 0.3242, d: [0.0294, 0.0464, 0.0572, 0.0673, 0.0789, 0.0915, 0.1052, 0.1238, 0.1502, 0.2501] },
    JPN: { y: 2020, w: 'inc', g: 0.3234, d: [0.0228, 0.0455, 0.0588, 0.071, 0.0821, 0.0937, 0.1074, 0.1251, 0.1507, 0.2429] },
    FRA: { y: 2023, w: 'inc', g: 0.3181, d: [0.03, 0.0469, 0.0592, 0.0699, 0.0803, 0.0914, 0.1041, 0.1208, 0.1473, 0.25] },
    CAN: { y: 2022, w: 'inc', g: 0.315, d: [0.0294, 0.0481, 0.0598, 0.0699, 0.0803, 0.0914, 0.1045, 0.1218, 0.1494, 0.2455] },
    DNK: { y: 2023, w: 'inc', g: 0.2992, d: [0.0358, 0.0548, 0.064, 0.0713, 0.0793, 0.0888, 0.0997, 0.1146, 0.1371, 0.2546] },
    SWE: { y: 2023, w: 'inc', g: 0.2928, d: [0.0276, 0.0509, 0.0642, 0.0738, 0.0838, 0.0942, 0.1079, 0.1255, 0.1487, 0.2233] },
    NOR: { y: 2023, w: 'inc', g: 0.2653, d: [0.0358, 0.0557, 0.0671, 0.0765, 0.085, 0.0949, 0.106, 0.1213, 0.142, 0.2156] },
    NLD: { y: 2021, w: 'inc', g: 0.2574, d: [0.0363, 0.0574, 0.0685, 0.0774, 0.0867, 0.0963, 0.1057, 0.1194, 0.1388, 0.2136] },
    CZE: { y: 2023, w: 'inc', g: 0.2571, d: [0.0376, 0.0573, 0.0687, 0.0781, 0.0863, 0.0942, 0.1042, 0.1182, 0.1403, 0.2151] },
    SVN: { y: 2023, w: 'inc', g: 0.2468, d: [0.0412, 0.0592, 0.0688, 0.0768, 0.0851, 0.0949, 0.1056, 0.1204, 0.1417, 0.2063] },
    SVK: { y: 2023, w: 'inc', g: 0.2382, d: [0.0326, 0.0579, 0.071, 0.0819, 0.0911, 0.1015, 0.1119, 0.1237, 0.1404, 0.1879] },
    IND: { y: 2023, w: 'con', g: 0.23, d: [0.0487, 0.062, 0.0703, 0.0778, 0.0853, 0.0936, 0.1036, 0.1166, 0.1369, 0.2052] }
  };
  function country(id) { const c = COUNTRIES[id], p = [[0, 0]]; let s = 0; c.d.forEach((v, i) => { s += v; p.push([(i + 1) / 10, s]); }); return { ...c, id, g100: c.p || Math.round(c.g * 1000) / 10, pts: p, mine: 1 - 2 * areaUnder(p), top10: c.d[9], bottom50: sum(c.d.slice(0, 5)), ratio: c.d[9] / c.d[0] }; }
  // published Ginis for the United States; sources in BRIEF.md
  const US = { mrkt: 0.508, census: 0.490, censusEq: 0.468, post: 0.448, postEq: 0.420, wb: 0.4176, oecd: 0.398, scfInc: 0.61, scfWealth: 0.83 };
  // two shapes with the same Gini of 0.5: half the people have nothing; one person in a hundred takes 51%
  const SAME = { a: [[0, 0], [0.5, 0], [1, 1]], b: [[0, 0], [0.99, 0.49], [1, 1]] };
  const saverGini = n => gini(Array.from({ length: n }, (_, i) => i + 1));

  /* ───────── ch5: yard sale ───────── */
  const YARD = { n: 100, stake: 0.2, chi: 0, rounds: 300, seed: 7 };
  function yard(o) {
    const p = { ...YARD, ...o }, r = rng(p.seed * 7919 + 13), w = new Float64Array(p.n).fill(1), id = Array.from({ length: p.n }, (_, i) => i), path = [];
    const note = t => { const a = Array.from(w).sort((x, y) => x - y); path.push({ t, g: gini(a), top: a[p.n - 1] / p.n }); };
    note(0);
    for (let t = 1; t <= p.rounds; t++) {
      for (let i = p.n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); const x = id[i]; id[i] = id[j]; id[j] = x; }
      for (let i = 0; i + 1 < p.n; i += 2) { const a = id[i], b = id[i + 1], d = p.stake * Math.min(w[a], w[b]) * (r() < 0.5 ? 1 : -1); w[a] += d; w[b] -= d; }
      if (p.chi > 0) { let T = 0; for (const x of w) T += x; for (let i = 0; i < p.n; i++) w[i] = w[i] * (1 - p.chi) + p.chi * T / p.n; }
      note(t);
    }
    const a = Array.from(w).sort((x, y) => x - y), T = sum(a), k = Math.round(p.n / 10);
    return { p, a, path, total: T, gini: gini(a), top10: sum(a.slice(-k)) / T, bottom50: sum(a.slice(0, p.n / 2)) / T, below: a.filter(x => x < 1).length };
  }
  function yardMean(o, seeds) { const R = Array.from({ length: seeds }, (_, i) => yard({ ...o, seed: i + 1 })), m = k => sum(R.map(x => x[k])) / seeds; return { gini: m('gini'), top10: m('top10'), bottom50: m('bottom50'), min: Math.min(...R.map(x => x.gini)), max: Math.max(...R.map(x => x.gini)) }; }

  /* ───────── ch6: long-run wealth ───────── */
  function lgam(x) { const g = [676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7]; if (x < 0.5) return Math.log(Math.PI / Math.abs(Math.sin(Math.PI * x))) - lgam(1 - x); x -= 1; let s = 0.99999999999980993; g.forEach((c, i) => { s += c / (x + i + 1); }); const t = x + 7.5; return 0.5 * Math.log(2 * Math.PI) + (x + 0.5) * Math.log(t) - t + Math.log(s); }
  function gammaP(a, x) { // regularised lower incomplete gamma, series (used only for small to moderate x)
    if (x <= 0) return 0; if (x > a + 40 + 8 * Math.sqrt(a)) return 1; let term = 1 / a, s = term; for (let n = 1; n < 5000; n++) { term *= x / (a + n); s += term; if (term < s * 1e-14) break; } return Math.min(1, s * Math.exp(-x + a * Math.log(x) - lgam(a)));
  }
  const WEALTH = { r: 0.05, g: 0.02, c: 0.04, sigma: 0.2 };
  function wealth(o) {
    const p = { ...WEALTH, ...o }, kappa = p.g + p.c - p.r;
    if (kappa <= 1e-9) return { p, kappa, steady: false };
    const mu = 1 + 2 * kappa / (p.sigma * p.sigma), gi = Math.exp(lgam(mu - 0.5) - lgam(mu)) / Math.sqrt(Math.PI);
    let lo = 0, hi = mu + 40; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (gammaP(mu, m) < 0.01) lo = m; else hi = m; }
    return { p, kappa, steady: true, mu, gini: gi, top1: gammaP(mu - 1, (lo + hi) / 2), half: Math.LN2 / kappa };
  }

  /* ───────── ch7: couples ───────── */
  // quantile function of the normal law (Acklam's rational approximation)
  function qnorm(p) { const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716, 2.506628277459239], b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572], c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783], d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416];
    if (p > 0.5) return -qnorm(1 - p); if (p < 0.02425) { const q = Math.sqrt(-2 * Math.log(p)); return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
    const q = p - 0.5, r = q * q; return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1); }
  const COUPLES = { s: 0, sd: 0.7 };
  function couples(o) {
    const p = { ...COUPLES, ...o }, n = 10, v = Array.from({ length: n }, (_, i) => Math.exp(p.sd * qnorm((i + 0.5) / n))), m = sum(v) / n, x = v.map(q => q / m), items = [], grid = [], k = Math.abs(p.s);
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const w = (1 - k) / (n * n) + (j === (p.s >= 0 ? i : n - 1 - i) ? k / n : 0); grid.push(w); items.push([(x[i] + x[j]) / 2, w]); }
    const a = [...items].sort((q, r) => q[0] - r[0]); let left = 0.1, top = 0; for (let i = a.length - 1; i >= 0 && left > 1e-12; i--) { const w = Math.min(left, a[i][1]); top += w * a[i][0]; left -= w; }
    return { p, x, grid, own: gini(x), gini: wgini(items), top10: top, items };
  }

  /* ───────── ch8: mobility between fifths ───────── */
  const T2 = [[33.7, 24.2, 17.8, 13.4, 10.9], [28.0, 24.2, 19.8, 16.0, 11.9], [18.4, 21.7, 22.1, 20.9, 17.0], [12.3, 17.6, 22.0, 24.4, 23.6], [7.5, 12.3, 18.3, 25.4, 36.5]]; // rows: child, columns: parents
  const colsum = T2[0].map((_, j) => sum(T2.map(r => r[j])));
  const USA = T2.map(r => r.map((v, j) => v / colsum[j]));
  function matrix(k) { return USA.map((r, i) => r.map((v, j) => (k <= 1 ? k * v + (1 - k) * 0.2 : (2 - k) * v + (k - 1) * (i === j ? 1 : 0)))); }
  function mobility(o) {
    const p = { from: 0, gens: 1, k: 1, ...o }, Q = matrix(p.k), all = [[0, 1, 2, 3, 4].map(i => (i === p.from ? 1 : 0))];
    for (let g = 1; g <= 300; g++) { const v = all[g - 1]; all.push(Q.map(r => sum(r.map((q, j) => q * v[j])))); }
    let fade = all.findIndex(v => v.every(x => Math.abs(x - 0.2) <= 0.01)); return { p, Q, all, now: all[p.gens], fade };
  }

  /* ───────── ch9: before and after taxes and transfers (OECD IDD, working age 18-65 and everybody) ───────── */
  const OECD = { USA: { y: 2024, m: 0.467, d: 0.390, mAll: 0.508, dAll: 0.398 }, GBR: { y: 2024, m: 0.450, d: 0.340, mAll: 0.503, dAll: 0.339 }, FRA: { y: 2024, m: 0.440, d: 0.309, mAll: 0.525, dAll: 0.305 }, DEU: { y: 2024, m: 0.408, d: 0.314, mAll: 0.494, dAll: 0.308 }, JPN: { y: 2021, m: 0.397, d: 0.331, mAll: 0.513, dAll: 0.338 }, SWE: { y: 2024, m: 0.371, d: 0.284, mAll: 0.431, dAll: 0.289 }, KOR: { y: 2024, m: 0.354, d: 0.303, mAll: 0.399, dAll: 0.325 } };
  // ch10: US top 1% share of national income, 1960 and 2019, as set out by the Tax Policy Center primer
  const TOP1 = { preA: [13, 19], preB: [10, 14], postA: [9, 15], postB: [8, 9] };

  const M = { clamp, fmt, rng, sum, EX, lorenz, areaUnder, gini, byPairs, wgini, taxShare, COUNTRIES, country, US, SAME, saverGini, YARD, yard, yardMean, lgam, gammaP, WEALTH, wealth, qnorm, COUPLES, couples, T2, USA, matrix, mobility, OECD, TOP1 };
  root.InequalityModels = M;
  if (typeof module !== 'undefined' && module.exports) module.exports = M;
})(typeof window !== 'undefined' ? window : globalThis);
