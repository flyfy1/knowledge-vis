/* What caused the Great Depression: data and models. Plain script in the browser (window.DepressionModels), module in Node. */
(function (root) {
  'use strict';
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  // fixed decimals, thousands separators, a true minus sign, no "-0"
  function fmt(x, d = 0) {
    if (!isFinite(x)) return '–';
    const s = Math.abs(x).toFixed(d), [i, f] = s.split('.');
    return (x < 0 && Number(s) !== 0 ? '−' : '') + i.replace(/\B(?=(\d{3})+$)/g, ',') + (f ? '.' + f : '');
  }
  const mean = a => a.reduce((x, y) => x + y, 0) / a.length;

  /* ───────── data, copied from the sources listed in BRIEF.md ───────── */
  // GDP per head, Maddison Project Database via Our World in Data, 2011 international $, 1929-1938; exit = month of leaving gold as coded by Ellison, Lee & O'Rourke
  const NATIONS = {
    safrica: { exit: '1932-12', gdp: [2386, 2252, 2128, 2047, 2268, 2514, 2785, 3048, 3249, 3118] },
    uk: { exit: '1931-09', gdp: [8772, 8673, 8190, 8206, 8411, 8939, 9244, 9620, 9911, 9988] },
    sweden: { exit: '1931-09', gdp: [6476, 6755, 6582, 6325, 6429, 6845, 7160, 7396, 7579, 7812] },
    denmark: { exit: '1931-09', gdp: [8089, 8513, 8542, 8239, 8434, 8611, 8735, 8886, 9035, 9185] },
    canada: { exit: '1931-09', gdp: [8074, 7669, 6382, 5852, 5372, 5883, 6298, 6574, 7130, 7246] },
    nz: { exit: '1931-09', gdp: [8388, 7906, 7133, 6897, 7294, 7600, 7905, 9309, 9726, 10300] },
    india: { exit: '1931-09', gdp: [1160, 1157, 1133, 1130, 1116, 1111, 1084, 1111, 1078, 1065] },
    finland: { exit: '1931-10', gdp: [4331, 4250, 4114, 4065, 4307, 4763, 4930, 5227, 5485, 5721] },
    japan: { exit: '1931-12', gdp: [3665, 3334, 3321, 3529, 3787, 3756, 3825, 3986, 4075, 4257] },
    peru: { exit: '1932-05', gdp: [3041, 2651, 2397, 2268, 2483, 2774, 2986, 3078, 3070, 3068] },
    us: { exit: '1933-04', gdp: [11954, 10695, 9931, 8381, 8048, 8667, 9681, 10568, 11295, 10526] },
    belgium: { exit: '1935-03', gdp: [8056, 7936, 7747, 7343, 7461, 7371, 7801, 7831, 7908, 7702] },
    france: { exit: '1936-09', gdp: [7508, 7224, 6751, 6311, 6757, 6682, 6513, 6765, 7152, 7119] },
    neth: { exit: '1936-09', gdp: [9068, 8931, 8265, 8026, 7900, 7659, 7857, 8273, 8660, 8368] },
    swiss: { exit: '1936-09', gdp: [9920, 9969, 10055, 9752, 10009, 9997, 9479, 9302, 10039, 9609] },
    indonesia: { exit: '1936-09', gdp: [1702, 1704, 1568, 1481, 1470, 1465, 1478, 1543, 1694, 1655] },
    poland: { exit: '1936-10', gdp: [3374, 3178, 2906, 2643, 2534, 2539, 2546, 2590, 3052, 3478] },
    germany: { exit: null, gdp: [6457, 6333, 5821, 5359, 5668, 6150, 6567, 7095, 7468, 7960] },
    norway: { exit: null, gdp: [5581, 5781, 5297, 5526, 5633, 5799, 6057, 6432, 6684, 6794] },
    china: { exit: null, gdp: [1003, 1012, 1015, 1039, 923, 937, 1007, 1065, 1034, 1003] },
  };
  const IP = [7.417, 7.39, 7.417, 7.55, 7.682, 7.736, 7.842, 7.762, 7.709, 7.576, 7.204, 6.885, 6.885, 6.858, 6.752, 6.699, 6.593, 6.407, 6.114, 5.981, 5.875, 5.715, 5.582, 5.449, 5.423, 5.449, 5.556, 5.582, 5.503, 5.37, 5.29, 5.104, 4.865, 4.679, 4.625, 4.599, 4.466, 4.36, 4.306, 4.014, 3.881, 3.748, 3.642, 3.748, 3.987, 4.12, 4.12, 4.041, 3.961, 3.987, 3.748, 4.014, 4.679, 5.396, 5.901, 5.662, 5.343, 5.077, 4.785, 4.811]; // FRED INDPRO, monthly from January 1929
  const DOW = [307.2, 309.0, 308.9, 309.2, 310.2, 316.4, 341.4, 359.1, 362.4, 291.5, 228.2, 247.2, 255.7, 267.4, 278.2, 285.5, 266.7, 243.2, 229.8, 228.8, 225.0, 198.8, 180.9, 172.2, 167.2, 181.6, 180.1, 158.0, 141.4, 139.3, 145.3, 139.8, 118.3, 98.1, 103.4, 82.8, 78.5, 78.9, 81.0, 64.0, 51.9, 46.9, 47.8, 64.4, 71.0, 65.3, 62.2, 58.9, 61.9, 55.1, 57.8, 66.7, 83.3, 93.8, 98.5, 98.8, 99.5, 91.7, 95.5, 99.0]; // FRED M1109BUSM293NNBR, monthly averages
  const GDP = [1191.124, 1089.785, 1019.977, 888.414, 877.431, 972.263, 1058.836, 1195.251, 1256.503, 1214.869, 1312.365, 1428.075, 1681.049, 1998.542]; // FRED GDPCA, real, bn chained 2017 $, 1929-1942
  const CPI = [17.158, 16.7, 15.208, 13.642, 12.933, 13.383, 13.725, 13.867, 14.383, 14.092, 13.908, 14.008, 14.725]; // FRED CPIAUCNS, year averages
  const WPI = [16.425, 14.867, 12.567, 11.192, 11.375, 12.942, 13.808, 13.917, 14.892, 13.55]; // FRED PPIACO (wholesale prices), year averages
  const REAL = { cons: [880.634, 833.46, 807.428, 735.141, 718.926], dur: [1.94, 1.606, 1.388, 1.055, 1.027], inv: [125.432, 85.428, 55.534, 20.483, 27.705], gov: [192.96, 212.529, 221.261, 214.177, 207.315] }; // FRED PCECCA, DDURRA3A086NBEA, GPDICA, GCECA
  // Unemployment, % of the labour force, 1929-1940: Lebergott and Darby, as printed in Margo (1993), Table 1
  const JOBLESS = { lebergott: [3.2, 8.7, 15.9, 23.6, 24.9, 21.7, 20.1, 16.9, 14.3, 19.0, 17.2, 14.6], darby: [3.2, 8.7, 15.3, 22.9, 20.6, 16.0, 14.2, 9.9, 9.1, 12.5, 11.3, 9.5] };
  // Fed, Banking and Monetary Statistics 1914-1941: Table 9 (deposits adjusted, currency outside banks) and Table 104 (money in circulation, member bank reserves), $ million, June
  const MONEY = { 1929: { D: 51532, C: 3639, circ: 4459, res: 2356 }, 1930: { D: 51020, C: 3369, circ: 4235, res: 2389 }, 1931: { D: 49232, C: 3651, circ: 4535, res: 2381 }, 1932: { D: 40799, C: 4616, circ: 5408, res: 1982 }, 1933: { D: 36919, C: 4761, circ: 5434, res: 2292 } };
  // Same volume, Table 66: commercial bank suspensions, and estimated losses to depositors in $ thousand
  const BANKS = { year: [1928, 1929, 1930, 1931, 1932, 1933, 1934, 1935], n: [498, 659, 1350, 2293, 1453, 4000, 57, 34], loss: { 1930: 237000, 1931: 391000, 1932: 168000, 1933: 540000 } };
  // Central-bank gold, $ million at $20.67 an ounce, end of year: Federal Reserve Bulletin, September 1940, pp. 1000-1007
  const GOLD = { 1926: { world: 9233.4, us: 4083.4, fr: 711.1, uk: 729.3, de: 436.2 }, 1928: { world: 10057.4, us: 3746.1, fr: 1253.5, uk: 748.4, de: 650.1 }, 1932: { world: 11933.0, us: 4044.5, fr: 3254.2, uk: 582.9, de: 192.0 } };
  // US duties as a % of dutiable imports: US International Trade Commission table
  const DUTY = { 1929: 40.1, 1930: 44.9, 1931: 53.2, 1932: 59.1, 1933: 53.6, 1934: 46.7, 1935: 42.9 };
  // China, 1929-1936. Shanghai wholesale prices, 1926 = 100: Brandt and Sargent (1989), Table 1. US cents per yuan: Fed 1914-1941 volume, Table 173
  const CHINA = { year: [1929, 1930, 1931, 1932, 1933, 1934, 1935, 1936], shanghai: [104.5, 114.8, 126.7, 112.4, 103.8, 97.1, 96.4, 108.5], cents: [41.9007, 29.9166, 22.4369, 21.7357, 28.5979, 34.0937, 36.5707, 29.7506],
    yeh: { 1931: 28.57, 1932: 29.47, 1933: 29.46, 1934: 26.90, 1935: 29.09, 1936: 30.95 } }; // GDP, bn 1933 yuan (K. C. Yeh), same paper, Table 5

  // The later slump, whole-year averages: FRED GDPCA 2008, 2009; CPIAUCNS 2008, 2009; UNRATE 2010 (the worst year). cpi12: largest fall in CPIAUCNS over twelve months, July 2009 and October 1932
  const LATER = { gdp: [16781.485, 16349.11], cpi: [215.303, 214.537], jobless: 9.61, cpi12: { new: 2.097, old: 10.738 } };

  // Yearly % change of a second Shanghai index, 1930-1936 (compiled 1958), as printed in Brandt and Sargent (1989), Table 4
  const SHANGHAI2 = [9.9, 10.3, -11.3, -10.5, -8.6, -0.8, 15.0];

  /* ───────── ch3: money = cash base × multiplier (an accounting identity, for reading the record) ───────── */
  // H: cash in circulation + member bank reserves; c: cash the public holds per $1 of deposits; r: the rest of H per $1 of deposits
  const ratios = y => { const m = MONEY[y], H = m.circ + m.res; return { H, c: m.C / m.D, r: (H - m.C) / m.D, M: m.C + m.D }; };
  const money = ({ H, c, r }) => { const D = H / (c + r); return { M: D * (1 + c), D, C: c * D, mult: (1 + c) / (c + r) }; };
  // cash base that would have kept the money stock at `target` given the ratios
  const baseFor = (target, c, r) => target * (c + r) / (1 + c);

  /* ───────── ch5: one stock of gold, two blocs (this page's illustration) ───────── */
  // A central bank's notes = its gold / cover ratio; its price level = notes / money needed at the starting price.
  // Fixed exchange rates: gold flows from the dearer bloc to the cheaper one until prices agree.
  const G5 = { cover: 0.4, ramp: 8, kappa: 0.5, quarters: 40, sub: 40 };
  function gold({ w = 0.125, cover1 = 0.8, extra = 0, exit = 0 } = {}) {
    const mh = 100 * w / G5.cover, mo = 100 * (1 - w) / G5.cover, h = 1 / G5.sub, pts = [];
    let Gh = 100 * w, Go = 100 - Gh, Po = 1, out = false;
    for (let i = 0; i <= G5.quarters * G5.sub; i++) {
      const q = i * h, lam = G5.cover + (cover1 - G5.cover) * clamp(q / G5.ramp, 0, 1);
      if (exit && q >= exit) out = true;
      const Ph = Gh / (lam * mh); if (!out) Po = Go / (G5.cover * mo);
      if (i % (G5.sub / 4) === 0) pts.push({ q, Ph, Po, Gh, Go, lam, out });
      const grow = q < 16 ? 100 * extra / 16 * h : 0, total = Gh + Go;
      const cap = (lam * mh * G5.cover * mo) / (lam * mh + G5.cover * mo), flow = out ? 0 : G5.kappa * cap * (Po - Ph) * h;
      const gh = grow * Gh / total; Gh += gh + flow; Go += grow - gh - flow;
      if (out) Po += G5.kappa * (1 - Po) * h; // notes no longer tied to gold: assumed to steer prices back to the start
    }
    const end = pts[pts.length - 1];
    return { pts, end, share0: w, share1: end.Gh / (end.Gh + end.Go), others: end.Go / (100 * (1 - w)) - 1, total: (end.Gh + end.Go) / 100 - 1, at: q => pts.reduce((b, p) => (Math.abs(p.q - q) < Math.abs(b.q - q) ? p : b)) };
  }

  /* ───────── ch7: who left gold when (real data, exact shuffle test) ───────── */
  const idx = (k, y) => 100 * NATIONS[k].gdp[y - 1929] / NATIONS[k].gdp[0];
  const DATED = Object.keys(NATIONS).filter(k => NATIONS[k].exit);
  function exits({ year = 1935, cut = 1931 } = {}) {
    const isE = k => Number(NATIONS[k].exit.slice(0, 4)) <= cut, v = DATED.map(k => ({ k, v: idx(k, year), early: isE(k) }));
    const E = v.filter(x => x.early).map(x => x.v), L = v.filter(x => !x.early).map(x => x.v), gap = mean(E) - mean(L);
    // of all ways to deal these countries into two groups of the same sizes, how many give a gap at least this big?
    const a = v.map(x => x.v), n = a.length, k = E.length, tot = a.reduce((x, y) => x + y, 0), need = (tot + gap * (n - k)) * k / n - 1e-9; let all = 0, hit = 0, both = 0;
    (function rec(i, left, s) { if (!left) { all++; if (s >= need) hit++; if (Math.abs(s / k - (tot - s) / (n - k)) >= Math.abs(gap) - 1e-9) both++; return; } if (n - i < left) return; rec(i + 1, left - 1, s + a[i]); rec(i + 1, left, s); })(0, k, 0);
    return { rows: v.sort((x, y) => y.v - x.v), early: mean(E), late: mean(L), nE: k, nL: n - k, gap, all, hit, p: hit / all, p2: both / all };
  }

  /* ───────── ch8: silver (a price rule tried on real data) ───────── */
  // If goods sell for the same everywhere, Chinese prices = US wholesale prices / US cents per yuan. share: part of the price level that follows the rule.
  function silver({ share = 1, peg = false } = {}) {
    const S = CHINA.shanghai, e = CHINA.cents, rows = CHINA.year.map((y, i) => { const us = WPI[i] / WPI[0], yuan = peg ? 1 : e[i] / e[0]; return { y, us, yuan, rule: S[0] * Math.pow(us / yuan, share), real: S[i] }; });
    const miss = mean(rows.slice(1).map(r => Math.abs(r.rule / r.real - 1)));
    const signs = rows.slice(1).filter((r, i) => Math.sign(r.rule - rows[i].rule) === Math.sign(r.real - rows[i].real)).length;
    return { rows, miss, signs, at: y => rows.find(r => r.y === y) };
  }

  /* ───────── ch9: a duty in cents on goods that get cheaper ───────── */
  // t0: average duty rate before; law: how much the act raised every duty; spec: share of duties set in cents, not in %; fall: drop in prices
  function tariff({ t0 = DUTY[1929], law = 0.07, spec = 2 / 3, fall = 1 - WPI[3] / WPI[0] } = {}) {
    const afterLaw = t0 * (1 + law), rate = afterLaw * (spec / (1 - fall) + 1 - spec);
    return { t0, afterLaw, rate, byLaw: afterLaw - t0, byPrices: rate - afterLaw };
  }

  /* ───────── ch10: climbing out of a hole towards a trend that keeps rising ───────── */
  const TREND = 0.0315; // normal growth a year, from Romer (1992)
  const usGap = 1 - (GDP[4] / GDP[0]) / Math.pow(1 + TREND, 4), usPace = Math.pow(GDP[8] / GDP[4], 1 / 4) - 1, dip38 = GDP[9] / GDP[8] - 1;
  function hole({ gap = usGap, pace = usPace, trend = TREND, setback = false, years = 25 } = {}) {
    const old = 1 / Math.pow(1 + trend, 4); // the 1929 level, as a share of the 1933 trend
    let y = 1 - gap, tr = 1, peak = null, back = null; const pts = [{ t: 0, y, tr }];
    for (let t = 1; t <= years; t++) {
      const g = setback && t === 5 ? dip38 : pace, y1 = y * (1 + g), tr1 = tr * (1 + trend);
      if (peak == null && y1 >= old) peak = t - 1 + Math.log(old / y) / Math.log(1 + g);
      if (back == null && y1 >= tr1) back = t - 1 + Math.log(tr / y) / Math.log((1 + g) / (1 + trend));
      y = y1; tr = tr1; pts.push({ t, y, tr });
    }
    if (1 - gap >= old) peak = 0;
    return { pts, old, peak, back, need: old / (1 - gap) - 1 };
  }

  const M = { clamp, fmt, mean, NATIONS, IP, DOW, GDP, CPI, WPI, REAL, JOBLESS, MONEY, BANKS, GOLD, DUTY, CHINA, LATER, SHANGHAI2, ratios, money, baseFor, G5, gold, idx, DATED, exits, silver, tariff, TREND, usGap, usPace, dip38, hole };
  if (typeof module !== 'undefined' && module.exports) module.exports = M; else root.DepressionModels = M;
})(typeof window !== 'undefined' ? window : globalThis);
