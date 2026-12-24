/* The Columbian Exchange: the page's models. OWN marks settings that are this page's own illustration, not estimates.
   - ch3  one infection in two groups, one never exposed, one partly immune: the standard SIR model. Totals come from the exact
          final-size equation, the largest share ill at once from the exact peak formula, the curves from an integration.
          The infectious period (10 days) and the first cases (1 in 1,000) are OWN. It counts people infected, never deaths.
   - ch4  working backwards: people before = later count / (1 - decline). Plain arithmetic. The figure uses 6 million,
          the median of estimates for the Americas about 1600 in Koch et al. 2019.
   - ch7  people fed per hectare: energy per acre from Arthur Young 1771 as printed in Nunn and Qian (NBER w15157, Table 1),
          42 MJ a day for a family of five. Losses, fallow and the potato yield are the reader's settings.
   - ch9  one variety or several in a blight year: exact binomial sums, OWN.
   Data for the drawings: people embarked, SlaveVoyages estimates; Jemez population, Liebmann et al. 2016. */
(function (root) {
  'use strict';
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  function fmt(x, d) {
    if (!isFinite(x)) return '∞';
    const v = Math.abs(x) < 0.5 * Math.pow(10, -(d || 0)) ? 0 : x;
    return v.toLocaleString('en-US', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 });
  }

  /* ───────── ch3: one infection, two groups ───────── */
  const SEED = 0.001, DAYS_ILL = 10;
  function outbreak(R0, immune, days) {
    const open = 1 - immune, s0 = open * (1 - SEED), i0 = open * SEED, reff = R0 * open;
    // final size: s = s0 exp(-R0 (open - s)), solved by bisection on [0, s0]
    let a = 0, b = s0; for (let k = 0; k < 80; k++) { const m = (a + b) / 2; if (m - s0 * Math.exp(-R0 * (open - m)) < 0) a = m; else b = m; }
    const total = open - (a + b) / 2;
    const peak = R0 * s0 > 1 ? s0 + i0 - (1 + Math.log(R0 * s0)) / R0 : i0;
    const pts = [[0, i0]]; let s = s0, i = i0; const h = 0.25, g = 1 / DAYS_ILL, f = (S, I) => [-R0 * g * S * I, R0 * g * S * I - g * I];
    for (let d = 1; d <= (days || 200); d++) { for (let k = 0; k < 4; k++) {
      const p = f(s, i), q = f(s + h / 2 * p[0], i + h / 2 * p[1]), r = f(s + h / 2 * q[0], i + h / 2 * q[1]), t = f(s + h * r[0], i + h * r[1]);
      s += h / 6 * (p[0] + 2 * q[0] + 2 * r[0] + t[0]); i += h / 6 * (p[1] + 2 * q[1] + 2 * r[1] + t[1]); } pts.push([d, i]); }
    return { total, peak, reff, pts, spreads: R0 * s0 > 1 };
  }

  /* ───────── ch4: from a later count back to 1492 ───────── */
  const before = (n, loss) => n / (1 - loss);

  /* ───────── ch7: people fed per hectare ───────── */
  const YOUNG = { wheat: 8900, barley: 11400, oats: 9300, potato: 31900 }, ACRES = 2.47105, NEED = 42 / 5 * 365; // MJ per acre; MJ per person per year
  function feed(o) {
    const P = Object.assign({ yield: 1, potLoss: 0, grainLoss: 0, fallow: 0 }, o), out = {};
    for (const k in YOUNG) out[k] = YOUNG[k] * ACRES / NEED * (k === 'potato' ? P.yield * (1 - P.potLoss) : (1 - P.grainLoss) * (1 - P.fallow));
    const best = Math.max(out.wheat, out.barley, out.oats);
    return { p: P, by: out, best, ratio: out.potato / best };
  }

  /* ───────── ch9: one variety or several ───────── */
  function choose(n, k) { let c = 1; for (let i = 0; i < k; i++) c = c * (n - i) / (i + 1); return c; }
  function varieties(n, s, link) {
    const P = []; for (let k = 0; k <= n; k++) P.push((1 - link) * choose(n, k) * Math.pow(s, k) * Math.pow(1 - s, n - k));
    P[0] += link * (1 - s); P[n] += link * s;
    // heavy = three quarters of the harvest or more is lost
    let heavy = 0, mean = 0; P.forEach((p, k) => { if (k / n >= 0.75 - 1e-9) heavy += p; mean += p * k / n; });
    return { P, heavy, mean, all: P[n] };
  }

  /* ───────── data drawn to scale ───────── */
  // SlaveVoyages, Trans-Atlantic estimates: people embarked, read 2026-12-24
  const PERIODS = [['1501–1550', 64137], ['1551–1600', 213363], ['1601–1650', 667902], ['1651–1700', 1207745], ['1701–1750', 2560629], ['1751–1800', 3933989], ['1801–1850', 3647979], ['1851–1866', 225610]];
  const COASTS = { senegambia: 755509, sierra: 388776, windward: 336863, gold: 1209340, benin: 1999069, biafra: 1594543, central: 5694581, southeast: 542673 };
  const EMBARKED = 12521354, LANDED = 10.7e6;
  // Liebmann et al. 2016: archaeological range before 1620, mission records and architecture afterwards
  const JEMEZ = [[1620, 6500], [1630, 3000], [1644, 1860], [1681, 850]];

  const API = { clamp, fmt, SEED, DAYS_ILL, outbreak, before, YOUNG, ACRES, NEED, feed, choose, varieties, PERIODS, COASTS, EMBARKED, LANDED, JEMEZ };
  if (typeof module !== 'undefined' && module.exports) module.exports = API; else root.ExchangeModels = API;
})(typeof window !== 'undefined' ? window : globalThis);
