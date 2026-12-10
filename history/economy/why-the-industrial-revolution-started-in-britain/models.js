/* Why the Industrial Revolution Began in Britain: models (UMD: page + node).
   Every model is a pure function and a toy: it shows a mechanism, it does not reconstruct history.
   Rates are in percent per year unless a comment says otherwise.
   Historical figures (FACTS, ENGINES) are rounded values written from the literature from memory and listed in
   BRIEF.md as unverified; the essay states them as approximate. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.IRModels = factory();
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function fmt(x, d) {
    if (x == null || !isFinite(x)) return '—';
    d = d == null ? 0 : d;
    const neg = x < 0;
    const s = Math.abs(x).toFixed(d);
    if (Number(s) === 0) return (0).toFixed(d);
    const parts = s.split('.');
    const ii = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (neg ? '−' : '') + ii + (parts[1] ? '.' + parts[1] : '');
  }

  /* ════════ ch1: the Malthusian model ════════
     Income per head y = A·(X/L)^β with land X fixed at 1, so ln y = ln A − β ln L.
     Population grows at n = η·ln(y / y_sub), clipped to [nMin, nMax]: richer people marry earlier, more children
     survive; poorer ones fewer. Technology A grows at gA per year and can take a one-off jump at year `at`.
     Subsistence y_sub = 1. The run starts on the balanced path for gA, so it is flat until the jump. */
  const MALTHUS = { beta: 0.4, eta: 0.05, nMax: 1.5, nMin: -3, years: 300, at: 20 };
  function balancedN(gA, beta) { return 100 * (Math.pow(1 + gA / 100, 1 / beta) - 1); }      // % per year
  function escapeThreshold(o) { o = Object.assign({}, MALTHUS, o); return 100 * (Math.pow(1 + o.nMax / 100, o.beta) - 1); }
  function malthusPath(opt) {
    const o = Object.assign({}, MALTHUS, opt);
    const nStar = Math.min(balancedN(o.gA, o.beta), o.nMax);
    let lnA = 0, lnL = 0;
    // start on the balanced path: ln y0 = n*/η (or at the cap when gA is above the threshold)
    const lnY0 = (nStar / 100) / o.eta;
    lnA = lnY0;                                     // ln y = lnA − β·lnL with lnL = 0
    const out = [];
    for (let t = 0; t <= o.years; t++) {
      if (t === o.at) lnA += Math.log(1 + o.jump / 100);
      const lnY = lnA - o.beta * lnL;
      let n = 100 * o.eta * lnY;
      n = Math.max(o.nMin, Math.min(o.nMax, n));
      out.push({ t, y: Math.exp(lnY), L: Math.exp(lnL), n });
      lnA += Math.log(1 + o.gA / 100);
      lnL += Math.log(1 + n / 100);
    }
    return out;
  }
  function malthusSummary(opt) {
    const o = Object.assign({}, MALTHUS, opt);
    const p = malthusPath(o), base = p[o.at - 1].y, peak = p[o.at].y;
    const gain0 = Math.log(peak / base);
    let half = null;
    for (let t = o.at; t <= o.years; t++) if (Math.log(p[t].y / base) <= gain0 / 2) { half = t - o.at; break; }
    const thr = escapeThreshold(o), escape = o.gA > thr + 1e-12;
    const last = p[o.years];
    // long-run growth of income per head once the population cap binds
    const gY = escape ? 100 * ((1 + o.gA / 100) / Math.pow(1 + o.nMax / 100, o.beta) - 1) : 0;
    return { path: p, base, peak, peakPct: 100 * (peak / base - 1), half, thr, escape, gY,
      endPct: 100 * (last.y - 1), popX: last.L, baseSubPct: 100 * (base - 1) };
  }
  // the end state of a pure jump with gA = 0: income back at subsistence, population up by (1+jump)^(1/β)
  function popAfterJump(jump, beta) { return Math.pow(1 + jump / 100, 1 / (beta || MALTHUS.beta)); }

  /* ════════ ch3: when does a machine pay? (Allen's relative-price argument as a toy) ════════
     A machine costs K units of capital goods at price pK, saves S worker-days a year at wage w and burns E units of
     fuel a year at price pE. Its yearly return on cost is (w·S − pE·E)/(pK·K) − δ; it is worth building when that is at
     least the interest rate r. Only the ratios w/pK and pE/pK matter. The machines and price points are illustrative. */
  const MACHINES = {
    jenny: { K: 100, S: 40, E: 0, delta: 10 },
    engine: { K: 150, S: 60, E: 25, delta: 10 }
  };
  const RATE = 5;
  const PRESETS = {                                  // illustrative positions that follow Allen's ranking, not data
    en: { w: 1.0, pK: 1.0, pE: 1.0 },
    fr: { w: 0.45, pK: 1.25, pE: 2.5 },
    cn: { w: 0.25, pK: 1.2, pE: 3.5 }
  };
  function machineReturn(m, w, pK, pE) { const M = MACHINES[m]; return 100 * (w * M.S - pE * M.E) / (pK * M.K) - M.delta; }
  // wage at which the machine just earns the interest rate
  function breakEvenWage(m, pK, pE, r) { const M = MACHINES[m]; r = r == null ? RATE : r; return (pK * M.K * (r + M.delta) / 100 + pE * M.E) / M.S; }
  // boundary in the (w/pK, pE/pK) plane
  function boundaryX(m, yRatio, r) { return breakEvenWage(m, 1, yRatio, r); }

  /* ════════ ch7: steam engines, duty, efficiency and coal ════════
     Duty = foot-pounds of work per bushel of coal (84 lb here). Efficiency = work / heat in the coal.
     Coal heat taken as 30 MJ/kg (good steam coal 28–32). Carnot ceiling from steam and condenser temperatures. */
  const FTLB = 1.3558179;              // J per foot-pound
  const LB = 0.45359237;               // kg per pound
  const BUSHEL_LB = 84, COAL_MJKG = 30, HPH_FTLB = 1.98e6, TON_LB = 2240, COND_C = 40;
  const ENGINES = [                    // duty in millions of ft-lb per bushel, rounded; steam temperature in °C
    { id: 'newcomen', year: 1769, duty: 5.6, steam: 100 },
    { id: 'smeaton', year: 1772, duty: 9.5, steam: 100 },
    { id: 'watt', year: 1790, duty: 21, steam: 100 },
    { id: 'corn1814', year: 1814, duty: 20, steam: 120 },
    { id: 'corn1844', year: 1844, duty: 60, steam: 140 },
    { id: 'best', year: 1842, duty: 100, steam: 145 }
  ];
  function engine(id) { return ENGINES.find(e => e.id === id); }
  function efficiency(duty) { return 100 * duty * 1e6 * FTLB / (BUSHEL_LB * LB * COAL_MJKG * 1e6); }
  function coalPerHph(duty) { return BUSHEL_LB * HPH_FTLB / (duty * 1e6); }               // lb per horsepower-hour
  function carnot(steamC, condC) { condC = condC == null ? COND_C : condC; return 100 * (1 - (condC + 273.15) / (steamC + 273.15)); }
  function tonsPerYear(duty, hp, hours) { return coalPerHph(duty) * hp * hours / TON_LB; }
  function engineReport(id, price, hp, hours) {
    const e = engine(id), n = engine('newcomen');
    hp = hp || 10; hours = hours || 8760;
    const tons = tonsPerYear(e.duty, hp, hours), tonsN = tonsPerYear(n.duty, hp, hours);
    const saved = (tonsN - tons) * price;
    return { e, eff: efficiency(e.duty), lb: coalPerHph(e.duty), carnot: carnot(e.steam), tons, bill: tons * price,
      saved, royalty: saved / 3, share: efficiency(e.duty) / carnot(e.steam) };
  }
  function annualImprovement(id0, id1) { const a = engine(id0), b = engine(id1); return 100 * (Math.pow(b.duty / a.duty, 1 / (b.year - a.year)) - 1); }

  /* ════════ ch8: a small fast sector inside a large slow economy ════════
     Two sectors grow at their own rates; aggregate growth is the share-weighted average, so it rises only as the
     fast sector's share rises. Income per head subtracts population growth n. Years counted from 1760. */
  function twoSector(o, years) {
    years = years || 100;
    const s0 = o.s / 100, out = [];
    for (let t = 0; t <= years; t++) {
      const M = s0 * Math.pow(1 + o.gM / 100, t), T = (1 - s0) * Math.pow(1 + o.gT / 100, t), sh = M / (M + T);
      const g = sh * o.gM + (1 - sh) * o.gT;
      out.push({ t, share: 100 * sh, g, gpc: 100 * ((1 + g / 100) / (1 + o.n / 100) - 1), Y: M + T });
    }
    return out;
  }
  function twoSectorSummary(o) {
    const p = twoSector(o, 100);
    let cross = null;
    for (const r of p) if (r.gpc >= 1) { cross = r.t; break; }
    const pc = t => p[t].Y / Math.pow(1 + o.n / 100, t);
    return { p, g0: p[0].gpc, g40: p[40].gpc, g70: p[70].gpc, share70: p[70].share, cross, level70: pc(70), level40: pc(40) };
  }

  /* ════════ ch9: Engels' pause as accounting ════════
     Real wage per worker = labour share × output per worker (deflated alike). Given the growth of each, the labour
     share must have changed by the ratio. */
  function impliedShareRatio(dy, dw) { return (1 + dw / 100) / (1 + dy / 100); }

  /* ════════ facts (rounded, from memory; see BRIEF.md) ════════ */
  const FACTS = {
    allenY: 46, allenW: 12, allenY0: 1780, allenY1: 1840,          // Allen (2009), Engels' pause
    madUK1820: 1706, madCN1820: 600,                                // Maddison, 1990 Geary–Khamis dollars
    newcomenYear: 1712, wattPatent: 1769, bwYear: 1775, wattShare: 3
  };

  return {
    fmt, MALTHUS, balancedN, escapeThreshold, malthusPath, malthusSummary, popAfterJump,
    MACHINES, RATE, PRESETS, machineReturn, breakEvenWage, boundaryX,
    ENGINES, engine, efficiency, coalPerHph, carnot, tonsPerYear, engineReport, annualImprovement, COND_C, COAL_MJKG, BUSHEL_LB,
    twoSector, twoSectorSummary, impliedShareRatio, FACTS
  };
}));
