/* Models for "Why does food spoil?".
   Every parameter below comes from a published model; none of it is a storage time and none of it says a food is safe.
   - SPOIL: square-root (Belehradek/Ratkowsky) model for pseudomonads on fresh poultry, Tsaloumi et al. 2022 (Poultry Science 101:101985),
     unified model b = 0.022 (CI 0.021-0.023), Tmin = -6.18 C, spoilage level 10^7 cfu/cm2.
   - EFSA: the published table of days to 10^7 cfu/cm2 for pseudomonads on poultry stored aerobically at 1-7 C
     (EFSA BIOHAZ 2016, doi 10.2903/j.efsa.2016.4523, Table 42; ComBase model).
   Units: growth rate mu is per hour on the natural-log scale; 1 decimal log = ln(10)/mu hours. */
(function (root, factory) {
  const M = factory();
  if (typeof module === 'object' && module.exports) module.exports = M; else root.KeepModels = M;
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const LN10 = Math.LN10;

  function fmt(x, d) {
    if (!isFinite(x)) return '\u2014';
    const n = Number(x).toFixed(d == null ? 0 : d);
    const v = (Math.abs(Number(n)) < Math.pow(10, -(d || 0)) / 2) ? Math.abs(Number(n)).toFixed(d == null ? 0 : d) : n;
    const p = v.split('.');
    p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return p.join('.');
  }

  /* ---------- 1. spoilage organisms against temperature ---------- */
  // b is reported as 0.022 to three decimals; 0.02232 lies inside the published confidence interval and reproduces
  // all three shelf lives printed in the same paper (25.2, 9.3 and 4.8 d) to within 0.1 d. tests/models.cjs pins both.
  const SPOIL = { b: 0.02232, bPaper: 0.022, Tmin: -6.18, level: 7, N0: 2 };

  // maximum specific growth rate, per hour (natural log)
  function rate(T, o) {
    const p = Object.assign({}, SPOIL, o);
    if (T <= p.Tmin) return 0;
    const r = p.b * (T - p.Tmin);
    return r * r;
  }
  const doubleHours = (T, o) => { const r = rate(T, o); return r > 0 ? Math.LN2 / r : Infinity; };
  const logsPerDay = (T, o) => rate(T, o) * 24 / LN10;              // decimal logs gained per day
  // days for a population to climb from N0 (log10 cfu) to the spoilage level, no lag phase
  function shelf(T, N0, o) {
    const p = Object.assign({}, SPOIL, o), r = rate(T, p);
    if (r <= 0) return Infinity;
    return (p.level - (N0 == null ? p.N0 : N0)) * LN10 / r / 24;
  }

  /* EFSA 2016 Table 42: days to 10^7 cfu/cm2, poultry, aerobic, initial 1 log10 cfu/cm2, at 1..7 C.
     The published table is exactly proportional to (7 - N0), so one column reproduces all of it. */
  const EFSA = { T: [1, 2, 3, 4, 5, 6, 7], d1: [7.1, 6.3, 5.4, 4.8, 4.2, 3.7, 3.3], level: 7 };
  function efsaDays(T, N0) {
    const x = Math.min(7, Math.max(1, T)), i = Math.min(5, Math.floor(x - 1)), f = x - 1 - i;
    const d = EFSA.d1[i] + (EFSA.d1[i + 1] - EFSA.d1[i]) * f;       // linear between tabulated degrees
    return d * (EFSA.level - N0) / (EFSA.level - 1);
  }
  const efsaExact = (T, N0) => (T >= 1 && T <= 7 && Number.isInteger(T)) ? EFSA.d1[T - 1] * (7 - N0) / 6 : efsaDays(T, N0);
  const efsaLogsPerDay = T => (EFSA.level - 1) / efsaDays(T, 1);

  /* ---------- 2. a stepped temperature record ---------- */
  // steps: [{T, h}]; returns decimal logs gained, exactly (each step is a constant rate)
  function chain(steps, o) {
    let logs = 0, hours = 0;
    const per = steps.map(s => {
      const g = rate(s.T, o) * s.h / LN10;
      logs += g; hours += s.h;
      return { T: s.T, h: s.h, logs: g };
    });
    return { per, logs, hours, fridgeDays: logs / logsPerDay(4, o), ofShelf: logs / (SPOIL.level - SPOIL.N0) };
  }
  const STEPS = [                                   // this page's own shopping trip, not measured anywhere
    { key: 'shop', T: 4, h: 0.5 },
    { key: 'bag', T: 22, h: 1 },
    { key: 'car', T: 28, h: 0.5 },
    { key: 'door', T: 9, h: 2 },
    { key: 'fridge', T: 4, h: 44 }
  ];

  /* ---------- 4. one date for a whole batch ---------- */
  // Abramowitz and Stegun 26.2.17 for the normal distribution
  function cdf(z) {
    const t = 1 / (1 + 0.2316419 * Math.abs(z));
    const d = 0.3989422804014327 * Math.exp(-z * z / 2);
    const p = d * t * (0.319381530 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
    return z >= 0 ? 1 - p : p;
  }
  // packs differ in their initial count (normal in log10) and in the fridge they end up in (normal in degrees).
  // Returns the share of packs already past the spoilage level on day d. Temperature is integrated on a fine grid.
  function batch(d, o) {
    const p = Object.assign({ n0: 2, sdN0: 0.6, T: 5, sdT: 2, level: SPOIL.level, grid: 2001, span: 5 }, o);
    if (p.sdT <= 0) return 1 - cdf((p.level - (p.n0 + logsPerDay(p.T) * d)) / p.sdN0);
    let acc = 0, wsum = 0;
    const lo = p.T - p.span * p.sdT, hi = p.T + p.span * p.sdT, h = (hi - lo) / (p.grid - 1);
    for (let i = 0; i < p.grid; i++) {                // Simpson's rule over the temperature distribution
      const T = lo + i * h, z = (T - p.T) / p.sdT, w = Math.exp(-z * z / 2);
      const c = (i === 0 || i === p.grid - 1) ? 1 : (i % 2 ? 4 : 2);
      acc += c * w * (1 - cdf((p.level - (p.n0 + logsPerDay(T) * d)) / p.sdN0));
      wsum += c * w;
    }
    return acc / wsum;
  }
  // the day at which that share reaches `share`
  function dateFor(share, o) {
    let lo = 0, hi = 400;
    for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (batch(m, o) < share) lo = m; else hi = m; }
    return (lo + hi) / 2;
  }
  // a seeded draw of packs, for the picture and for an independent check of batch()
  function packs(d, seed, n, o) {
    const p = Object.assign({ n0: 2, sdN0: 0.6, T: 5, sdT: 2 }, o);
    let s = (seed >>> 0) || 1;
    const u = () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return (s + 0.5) / 4294967296; };
    const g = () => Math.sqrt(-2 * Math.log(u())) * Math.cos(2 * Math.PI * u());
    const out = [];
    for (let i = 0; i < (n || 200); i++) {
      const T = p.T + p.sdT * g(), n0 = p.n0 + p.sdN0 * g();
      out.push({ T: T, n0: n0, end: n0 + logsPerDay(T) * d });
    }
    return out;
  }

  /* ---------- 5. a fridge with the power off ---------- */
  // Newton cooling, closed form, plus the exact integral of the square-root growth model along that curve.
  function outage(hours, o) {
    const p = Object.assign({ T0: 4, Tout: 22, tau: 9, n0: 2 }, o);     // tau: this page's own time constant, hours
    const dT = p.T0 - p.Tout, A = p.Tout - SPOIL.Tmin, b = SPOIL.b;
    const T = t => p.Tout + dT * Math.exp(-t / p.tau);
    const logs = t => b * b * (A * A * t + 2 * A * dT * p.tau * (1 - Math.exp(-t / p.tau))
      + dT * dT * (p.tau / 2) * (1 - Math.exp(-2 * t / p.tau))) / LN10;
    return { T: T, logs: logs, Tend: T(hours), logsEnd: logs(hours), tau: p.tau,
      // how long a working fridge at its own temperature would take to grow as much
      fridgeDays: logs(hours) / logsPerDay(p.T0),
      hoursTo: lim => { let lo = 0, hi = 400; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (logs(m) < lim) lo = m; else hi = m; } return (lo + hi) / 2; } };
  }

  return { fmt: fmt, SPOIL: SPOIL, rate: rate, logsPerDay: logsPerDay, doubleHours: doubleHours, shelf: shelf,
    EFSA: EFSA, efsaDays: efsaDays, efsaExact: efsaExact, efsaLogsPerDay: efsaLogsPerDay,
    chain: chain, STEPS: STEPS, cdf: cdf, batch: batch, dateFor: dateFor, packs: packs, outage: outage };
}));
