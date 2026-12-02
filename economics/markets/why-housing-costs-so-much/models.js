/* Why housing costs so much: the page's models.
   - ch1  a monocentric city (Alonso 1964, Muth 1969, Mills 1967), simplified: identical households, one fixed home size,
          a fixed number of homes per km² of residential land; land rent at distance x is what the household saves by not
          commuting from the edge, rent(x) = t·(x̄ − x); land value = edge land value + rent / cap rate.
   - ch2  a demand shock against constant-elasticity supply with a kink: above the starting price new homes are built
          (elasticity es), below it the stock does not shrink (durable housing; Glaeser and Gyourko 2005).
   - ch3  the user cost of owning (Poterba 1984; Himmelberg, Mayer and Sinai 2005): u = r + tax + upkeep + risk − g;
          the equilibrium price-to-rent ratio is 1/u, and an observed ratio implies a required expected appreciation.
   - ch4  two borrowing limits on the price a household can pay, in years of income: savings plus the largest monthly
          annuity mortgage the payment-to-income cap allows, and the price whose minimum down payment its savings cover.
   - ch5  a stock-flow model of housing need in a made-up country: urban floor space = population × urban share × floor
          area per person; building = growth of that need + replacement of the existing stock.
   - ch6  a collateral loop: each year the price deviation is the fundamental shock plus m = θ·LTV times last year's
          deviation (higher prices → more borrowing capacity → more demand); the shock lasts H years.
   Every parameter is chosen for the model (TUNED) unless a comment names a source; BRIEF.md lists the sources.
   UMD: window.HousingModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.HousingModels = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function fmt(x, d) {
    if (x == null || !isFinite(x)) return '—';
    d = d == null ? 0 : d;
    let s = Math.abs(x).toFixed(d);
    if (Number(s) === 0) s = (0).toFixed(d);
    const [i, f] = s.split('.');
    const ii = i.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (x < 0 && Number(s) !== 0 ? '−' : '') + ii + (f ? '.' + f : '');
  }
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

  /* ───────── ch1: the monocentric city ─────────
     Money in units of 10,000 yuan (wan). N in households, t in yuan per km per household per year, D homes per km² of
     residential land, theta the residential share of the land inside the edge. */
  const CH1 = { N: 400e4, t: 2000, D: 10000, theta: 0.3, C: 50, A: 5, i: 0.04, y: 20 };
  function city(P) {
    P = Object.assign({}, CH1, P);
    const edge = Math.sqrt(P.N / (Math.PI * P.theta * P.D));             // km
    const land = x => P.A + P.t * Math.max(0, edge - x) / P.i / 1e4;     // 10,000 yuan per home
    const price = x => P.C + land(x);
    // households are spread evenly over the disc, so the mean of (edge − x) is edge / 3
    const landAvg = P.A + P.t * edge / 3 / P.i / 1e4;
    const pc = price(0), pa = P.C + landAvg;
    return { P, edge, land, price, pc, pa, landC: land(0), landAvg, ratioC: pc / P.y, ratioAvg: pa / P.y,
      shareC: land(0) / pc, shareAvg: landAvg / pa, rentC: P.t * edge };
  }

  /* ───────── ch2: one demand shock, two supply elasticities ─────────
     Constant-elasticity demand Q = A·(1+s)·P^(−ed) and supply Q = B·P^(es) for P ≥ P0, Q = Q0 below (no demolition).
     Both cities start at P0 = 100 (construction cost plus raw land) and Q0 = 100. */
  const CH2 = { ed: 0.7, esLoose: 4, esTight: 0.4, s: 0.3 };
  function shock(s, es, ed) {
    ed = ed == null ? CH2.ed : ed;
    const up = s >= 0;
    const p = up ? Math.pow(1 + s, 1 / (ed + es)) : Math.pow(1 + s, 1 / ed);
    const q = (1 + s) * Math.pow(p, -ed);
    return { p, q, dp: p - 1, dq: q - 1, gap: p - 1 /* share of price above the cost floor, as a share of P0 */ };
  }
  // the build rate per 100 units of new demand at the old price
  const builtPer100 = (s, es, ed) => { const r = shock(s, es, ed); return s > 0 ? 100 * (r.q - 1) / s : 0; };

  /* ───────── ch3: user cost and the price-to-rent ratio ───────── */
  const CH3 = { r: 0.04, tax: 0.005, keep: 0.02, risk: 0.015, g: 0.02, obs: 50 };
  function userCost(P) {
    P = Object.assign({}, CH3, P);
    const u = P.r + P.tax + P.keep + P.risk - P.g;
    const pr = u > 0 ? 1 / u : Infinity;
    const gNeed = P.r + P.tax + P.keep + P.risk - 1 / P.obs;    // the expected appreciation that justifies obs
    const less1 = u > 0.01 ? (u / (u - 0.01) - 1) : Infinity;   // P/R change if the rate falls one point
    return { P, u, pr, gNeed, yieldObs: 1 / P.obs, less1 };
  }

  /* ───────── ch4: two borrowing limits ─────────
     phi payment share of gross income, T years, ltv loan-to-value cap, S savings in years of income, monthly annuity. */
  const CH4 = { r: 0.04, T: 30, ltv: 0.7, phi: 0.3, S: 2, pti: 10 };
  function annuityMonths(r, T) { const i = r / 12, n = 12 * T; return i === 0 ? n : (1 - Math.pow(1 + i, -n)) / i; }
  function afford(P) {
    P = Object.assign({}, CH4, P);
    const a = annuityMonths(P.r, P.T);
    const loanMax = P.phi / 12 * a;                 // largest loan, in years of income
    const byPay = P.S + loanMax;                    // price the payment cap allows: all savings down plus the largest loan
    const byDown = P.S / (1 - P.ltv);               // price the down payment allows
    const max = Math.min(byPay, byDown);
    const bind = byPay <= byDown ? 'pay' : 'down';
    // at a given price-to-income ratio: the payment share needed with a full-LTV loan, and the savings needed
    const share = P.ltv * P.pti / a * 12;
    const downYears = (1 - P.ltv) * P.pti;
    return { P, a, loanMax, byPay, byDown, max, bind, share, downYears };
  }

  /* ───────── ch5: housing need in a made-up country ─────────
     pop in millions; urban share and floor area per person close their gaps to U and F at rate k per year;
     need = pop × urban × floor (million m²); building = max(0, Δneed) + delta × last year's stock. */
  const CH5 = { pop: 100, n: -0.002, u0: 0.55, U: 0.75, f0: 28, F: 40, k: 0.06, delta: 0.015, years: 40 };
  function need(P) {
    P = Object.assign({}, CH5, P);
    const rows = [];
    let stock = null;
    for (let t = 0; t <= P.years; t++) {
      const pop = P.pop * Math.pow(1 + P.n, t);
      const u = P.U - (P.U - P.u0) * Math.exp(-P.k * t);
      const f = P.F - (P.F - P.f0) * Math.exp(-P.k * t);
      const want = pop * u * f;
      let build = null, repl = null, grow = null;
      if (stock != null) { grow = Math.max(0, want - stock); repl = P.delta * stock; build = grow + repl; stock = stock + grow; }
      else stock = want;
      rows.push({ t, pop, u, f, want, stock, build, repl, grow });
    }
    const b1 = rows[1].build;
    const at = y => rows[y].build;
    return { P, rows, b1, at, ratio20: at(20) / b1, ratio40: at(40) / b1, replShare20: rows[20].repl / rows[20].build };
  }

  /* ───────── ch6: the collateral loop ───────── */
  const CH6 = { s: 0.10, H: 5, ltv: 0.7, theta: 0.8, years: 15 };
  function loop(P) {
    P = Object.assign({}, CH6, P);
    const m = P.theta * P.ltv;
    const path = [0];
    for (let t = 1; t <= P.years; t++) path.push((t <= P.H ? P.s : 0) + m * path[t - 1]);
    const peak = Math.max(...path), tPeak = path.indexOf(peak);
    const end = path[P.years];
    // a buyer at the peak who borrowed the full LTV; equity at the end as a share of the down payment
    const debt = P.ltv * (1 + peak), equity = (1 + end) - debt, down = (1 - P.ltv) * (1 + peak);
    return { P, m, mult: 1 / (1 - m), path, peak, tPeak, end, equity, down, keep: equity / down };
  }

  /* ───────── ch7: dated readings used in the frontier chapter (sources in BRIEF.md) ───────── */
  const READINGS = {
    csJan2020: 212.43,   // S&P Case-Shiller US National, Jan 2020, first print (secondary: search snippets of the release)
    csAug2026: 336.74,   // S&P Cotality Case-Shiller US National, Aug 2026, NSA, release of 2026-10-27
    land2021: 87051,     // state land-use-right transfer revenue 2021, 100 million yuan (MoF, via press reports)
    land2025: 41518,     // same, 2025 (MoF, via China News Service 2026-01-30)
    land2024: 48699,     // same, 2024 (MoF, via press reports)
    pmmsYearAgo: 0.0623, pmmsNow: 0.0721,  // Freddie Mac PMMS 30-yr fixed, 2025-11 and 2026-11-25
    // NBS, in 100 million yuan (investment, sales value) and 10,000 m² (sales area)
    inv2025: 82788, salesArea2025: 88101, salesVal2025: 83937,   // release of 2026-01-19
    inv2026JanOct: 57215, salesArea2026JanOct: 61358,            // release of 2026-11-16
    pbocHouseholds: 5000                                         // 10,000 households (Xinhua, 2024-09-24)
  };

  /* ───────── ch3 and ch6 worked examples (illustrative, in 10,000 yuan) ───────── */
  const EX = { rent: 5, price: 100 };
  function balance(price, ltv, fall) { const debt = price * ltv, eq0 = price - debt, eq1 = price * (1 - fall) - debt; return { debt, eq0, eq1, lost: 1 - eq1 / eq0 }; }

  return { READINGS, EX, balance, fmt, clamp, CH1, city, CH2, shock, builtPer100, CH3, userCost, CH4, annuityMonths, afford, CH5, need, CH6, loop };
});
