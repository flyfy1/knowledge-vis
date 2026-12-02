/* What a tonne of carbon should cost: the page's models as pure functions (UMD: page + node tests).
   No visible text here; every label lives in content.<lang>.md. All models are toys with round inputs;
   the climate constants are shared with earth/climate/why-the-planet-warms/models.js (AR6 values), and the
   sources for every constant are listed in BRIEF.md.
   Units: money in US dollars; emissions in tonnes of CO2 (t), million tonnes (Mt) or billion tonnes (Gt);
   time in years; temperatures in °C above pre-industrial. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CarbonModels = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* number formatting shared by page and bindings: thousands separators, fixed decimals, U+2212 minus */
  function fmt(x, d) {
    d = d == null ? 0 : d;
    if (!isFinite(x)) return String(x);
    const s = Math.abs(x).toFixed(d), parts = s.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (x < 0 && Number(s) !== 0 ? '−' : '') + parts.join('.');
  }

  /* standard normal cdf and quantile (Abramowitz–Stegun 7.1.26; Acklam + one Newton step), as in why-the-planet-warms */
  function erf(x) {
    const s = Math.sign(x); x = Math.abs(x);
    const t = 1 / (1 + 0.3275911 * x), y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
    return s * y;
  }
  const Phi = z => 0.5 * (1 + erf(z / Math.SQRT2));
  const phi = z => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI);
  function PhiInv(p) {
    const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716, 2.506628277459239];
    const b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572];
    const c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783];
    const d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416];
    const pl = 0.02425; let q, r, x;
    if (p < pl) { q = Math.sqrt(-2 * Math.log(p)); x = (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
    else if (p <= 1 - pl) { q = p - 0.5; r = q * q; x = (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1); }
    else { q = Math.sqrt(-2 * Math.log(1 - p)); x = -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
    const e = Phi(x) - p, u = e * Math.sqrt(2 * Math.PI) * Math.exp(x * x / 2);
    return x - u / (1 + x * u / 2);
  }

  /* ───────── ch1: a Pigouvian tax on a good whose every tonne emits one tonne of CO2 ─────────
   * Demand P = a − b·Q, private marginal cost MC = c + s·Q (Q in Mt, prices in $/t). Each tonne of output emits
   * one tonne of CO2 that does d dollars of damage to others. A tax t per tonne shifts supply up by t.
   * Market (t = 0): Q_m = (a − c)/(b + s). Social optimum: Q* = (a − c − d)/(b + s). With tax t: Q_t = (a − c − t)/(b + s).
   * Welfare loss against the optimum = ½·|d − t|·|Q_t − Q*| = (d − t)²/(2(b + s)). Buyers carry b/(b + s) of the tax (the steeper side carries more). */
  const PIGOU = { a: 120, b: 1, c: 30, s: 0.5, d: 30 };
  function pigou(o) {
    const P = Object.assign({}, PIGOU, o || {});
    const k = P.b + P.s, t = P.t || 0;
    const Qm = (P.a - P.c) / k, Qs = Math.max(0, (P.a - P.c - P.d) / k), Qt = Math.max(0, (P.a - P.c - t) / k);
    const pBuy = P.a - P.b * Qt, pSell = pBuy - t, p0 = P.a - P.b * Qm;
    const loss = (P.d - t) * (P.d - t) / (2 * k);
    return {
      Qm, Qs, Qt, p0, pBuy, pSell, cut: 1 - Qt / Qm,
      consumerShare: P.b / k, buyRise: pBuy - p0, sellFall: p0 - pSell,
      revenue: t * Qt, loss, loss0: P.d * P.d / (2 * k), damage: P.d * Qt
    };
  }

  /* ───────── ch2: prices against quantities under uncertain abatement cost (Weitzman 1974) ─────────
   * q = abatement. Marginal benefit (damage avoided) MB = b0 − B·q; marginal abatement cost MC = C·q + θ, θ ~ N(0, σ²),
   * θ unknown to the regulator when the policy is set, known to firms when they act.
   * Normalised so the expected optimum is q̄ = 50 at a price of 50 for every slope: C = 1, b0 = 50 + 50·B.
   * Tax t = 50: firms abate q_t = (t − θ)/C. Cap: q = q̄. Ex-post optimum q* = q̄ − θ/(B + C).
   * Loss against q*: ½(B + C)(q − q*)². Closed forms: L_tax = θ²B²/(2C²(B+C)), L_cap = θ²/(2(B+C)),
   * E[L_cap − L_tax] = σ²(C − B)/(2C²) (Weitzman's Δ). A hybrid (cap with a price floor and ceiling) lets the
   * permit price move only inside [t − w, t + w]. */
  const PQ = { C: 1, qbar: 50, t: 50, sigma: 15, collar: 10 };
  function pq(B, theta, o) {
    const P = Object.assign({}, PQ, o || {}), C = P.C, qb = P.qbar;
    const b0 = P.t + B * qb;
    const qOpt = qb - theta / (B + C);
    const qTax = Math.max(0, (P.t - theta) / C);
    const qCap = qb, pCap = C * qb + theta;
    // hybrid: the permit price stays in [t − w, t + w]; outside it the cap gives way
    const lo = P.t - P.collar, hi = P.t + P.collar;
    let qHyb = qb, pHyb = pCap;
    if (pCap > hi) { pHyb = hi; qHyb = Math.max(0, (hi - theta) / C); }
    else if (pCap < lo) { pHyb = lo; qHyb = Math.max(0, (lo - theta) / C); }
    const L = q => 0.5 * (B + C) * (q - qOpt) * (q - qOpt);
    return { b0, qOpt, pOpt: b0 - B * qOpt, qTax, pTax: P.t, qCap, pCap, qHyb, pHyb, lTax: L(qTax), lCap: L(qCap), lHyb: L(qHyb) };
  }
  /* expected losses over θ ~ N(0, σ²): closed forms for tax and cap, Gauss–Hermite-free numeric integral for the hybrid */
  function pqExpected(B, o) {
    const P = Object.assign({}, PQ, o || {}), C = P.C, s2 = P.sigma * P.sigma;
    const eTax = s2 * B * B / (2 * C * C * (B + C)), eCap = s2 / (2 * (B + C));
    let eHyb = 0; const N = 2000, zMax = 8;
    for (let i = 0; i < N; i++) { const z = -zMax + (i + 0.5) * 2 * zMax / N; eHyb += pq(B, z * P.sigma, P).lHyb * phi(z) * 2 * zMax / N; }
    return { eTax, eCap, eHyb, delta: s2 * (C - B) / (2 * C * C) };
  }

  /* ───────── ch3: a marginal abatement cost curve (toy, illustrative numbers) ─────────
   * Each measure: potential (Gt CO2 a year) and cost per tonne = gross·(1 − lr)^n − saving, where n = doublings of
   * cumulative deployment and lr the learning rate per doubling (Wright's law applied to the clean part only).
   * A carbon price p adopts every measure whose cost ≤ p. Cost of a target A: cheapest-first (the price route) against
   * every measure cutting the same share A/total of its potential (a uniform split by sector). */
  const MEASURES = [
    { id: 'eff', pot: 3, gross: 20, saving: 40, lr: 0 },
    { id: 'meth', pot: 2, gross: 15, saving: 5, lr: 0 },
    { id: 'solar', pot: 8, gross: 60, saving: 45, lr: 0.2 },
    { id: 'forest', pot: 4, gross: 30, saving: 0, lr: 0 },
    { id: 'ev', pot: 3, gross: 160, saving: 90, lr: 0.18 },
    { id: 'ind', pot: 4, gross: 140, saving: 30, lr: 0 },
    { id: 'ccs', pot: 3, gross: 130, saving: 0, lr: 0 },
    { id: 'dac', pot: 3, gross: 450, saving: 0, lr: 0.12 }
  ];
  function macCost(m, n) { return m.gross * Math.pow(1 - m.lr, n || 0) - m.saving; }
  function mac(n) { return MEASURES.map(m => ({ id: m.id, pot: m.pot, cost: macCost(m, n), lr: m.lr })).sort((x, y) => x.cost - y.cost); }
  const macTotal = () => MEASURES.reduce((s, m) => s + m.pot, 0);
  // abatement adopted at price p, its total cost ($bn a year = Gt × $/t) and the marginal measure
  function macAtPrice(p, n) {
    const L = mac(n); let A = 0, cost = 0, last = null;
    for (const m of L) if (m.cost <= p) { A += m.pot; cost += m.pot * m.cost; last = m; }
    return { A, cost, last, list: L };
  }
  // cheapest-first cost of abating A (the marginal measure partly used)
  function macCheapest(A, n) {
    let left = A, cost = 0;
    for (const m of mac(n)) { const u = Math.min(left, m.pot); cost += u * m.cost; left -= u; if (left <= 1e-12) break; }
    return cost;
  }
  // every measure cuts the same share A/total of its potential
  function macUniform(A, n) { const s = A / macTotal(); return mac(n).reduce((c, m) => c + s * m.pot * m.cost, 0); }

  /* ───────── ch4: the social cost of carbon of one extra tonne emitted now ─────────
   * A chain of five boxes, each a published simple form:
   *   1. carbon cycle: the airborne share of a CO2 pulse, Joos et al. (2013) multi-model impulse response;
   *   2. concentration: 1 ppm of CO2 = 2.124 GtC = 7.782 Gt CO2;
   *   3. forcing: ΔF = (F2x/ln 2)·ΔC/C, linearised at today's concentration (AR6 F2x = 3.93 W m⁻²);
   *   4. temperature: two-box response (fast 4.1 y, slow 239 y; shares 0.554/0.446 as in FaIR 1.0), scaled so the
   *      equilibrium warming for F2x equals the climate sensitivity S;
   *   5. damage: D(T) = a·T² of world output; the extra tonne's damage in year k is 2·a·T_base(k)·ΔT(k)·Y(k).
   * Baseline: warming 1.3 °C now rising toward 1.3 + 1.7·S/3 °C (e-folding 50 y); world output Y0 = $110 trillion growing g.
   * SCC = Σ_k damage(k)/(1 + r)^k over 300 years. */
  const SCC = {
    joos: { a0: 0.2173, a: [0.2240, 0.2824, 0.2763], tau: [394.4, 36.54, 4.304] },
    ppmGt: 7.782, Cnow: 425.62, F2x: 3.93,
    box: { d: [4.1, 239], w: [0.41 / 0.74, 0.33 / 0.74] },   // Millar et al. 2017: q = 0.41 (4.1 y), 0.33 (239 y)
    Tnow: 1.3, Trise: 1.7, Tfold: 50, Y0: 110e12, g: 0.015, H: 300,
    a3: 0.03            // default: 3% of world output lost at 3 °C (a = 0.03/9)
  };
  const airborne = t => { const J = SCC.joos; let s = J.a0; for (let i = 0; i < 3; i++) s += J.a[i] * Math.exp(-t / J.tau[i]); return s; };
  // warming from one tonne of CO2 emitted at year 0, annual steps, exact two-box update with forcing held over the year
  function pulseWarming(S, H) {
    H = H || SCC.H;
    const perPpm = SCC.F2x / Math.LN2 / SCC.Cnow, ppmPerT = 1 / (SCC.ppmGt * 1e9);
    const q = SCC.box.w.map(w => w * S / SCC.F2x), dk = SCC.box.d;
    const T = [0, 0], out = new Float64Array(H + 1);
    for (let k = 0; k < H; k++) {
      const F = perPpm * ppmPerT * airborne(k + 0.5);
      for (let j = 0; j < 2; j++) { const e = Math.exp(-1 / dk[j]); T[j] = T[j] * e + q[j] * F * (1 - e); }
      out[k + 1] = T[0] + T[1];
    }
    return out;
  }
  const baseT = (k, S) => SCC.Tnow + SCC.Trise * (S / 3) * (1 - Math.exp(-k / SCC.Tfold));
  function scc(o) {
    const P = Object.assign({ S: 3, r: 0.02, a3: SCC.a3, g: SCC.g, H: SCC.H }, o || {});
    const a = P.a3 / 9, dT = pulseWarming(P.S, P.H);
    let pv = 0, pvLate = 0, nominal = 0; const flow = new Float64Array(P.H + 1), disc = new Float64Array(P.H + 1);
    for (let k = 1; k <= P.H; k++) {
      const Y = SCC.Y0 * Math.pow(1 + P.g, k);
      const md = 2 * a * baseT(k, P.S) * dT[k] * Y;
      const df = Math.pow(1 + P.r, -k);
      flow[k] = md; disc[k] = md * df; pv += md * df; nominal += md;
      if (k > 2100 - 2025) pvLate += md * df;
    }
    return { scc: pv, lateShare: pvLate / pv, flow, disc, dT, nominal };
  }
  /* Ramsey rule r = ρ + η·g and what $100 a century away is worth today */
  const ramsey = (rho, eta, g) => rho + eta * g;
  const pv100 = (r, years) => 100 * Math.pow(1 + r, -(years == null ? 100 : years));

  /* ───────── ch5: a fat right tail in climate sensitivity and what it does to expected damage ─────────
   * Feedback factor f ~ N(μ, σ²) from AR6 (net feedback −1.16, very likely −1.81 to −0.51 W m⁻² K⁻¹, Planck 3.22):
   * S = ΔT0/(1 − f), ΔT0 = F2x/λP = 1.22 °C (Roe & Baker 2007). S above a cap (and f ≥ 1) is set to the cap.
   * Damage at equilibrium for doubled CO2, as a share of output: quadratic (a = 0.03/9, written D = aS²/(1 + aS²))
   * or Weitzman's (2012) steep form D = 1 − 1/(1 + (S/20.46)² + (S/6.081)^6.754).
   * Certainty-equivalent loss with CRRA utility η: 1 − (E[(1 − D)^(1−η)])^(1/(1−η)). */
  const TAIL = { lambdaP: 3.22, F2x: 3.93, net: -1.16, netLo: -1.81, netHi: -0.51, eta: 2 };
  const dT0 = () => TAIL.F2x / TAIL.lambdaP;
  function fAR6() {
    const lp = TAIL.lambdaP, mu = 1 + TAIL.net / lp, lo = 1 + TAIL.netLo / lp, hi = 1 + TAIL.netHi / lp;
    return { mu, sd: (hi - lo) / 2 / PhiInv(0.95) };
  }
  const DAMAGE = {
    quad: S => { const x = SCC.a3 / 9 * S * S; return x / (1 + x); },
    steep: S => 1 - 1 / (1 + Math.pow(S / 20.46, 2) + Math.pow(S / 6.081, 6.754))
  };
  function tail(o) {
    const F = fAR6(), P = Object.assign({ widen: 1, cap: 10, dmg: 'steep', eta: TAIL.eta }, o || {});
    const mu = F.mu, sd = F.sd * P.widen, D = DAMAGE[P.dmg], d0 = dT0();
    const Sof = f => (f >= 1 ? Infinity : d0 / (1 - f));
    const fCap = 1 - d0 / P.cap;                       // f at which S reaches the cap
    // integrate over f below fCap; the mass above (S ≥ cap, including runaway) sits at the cap
    const N = 4000, zLo = -8, zHi = (fCap - mu) / sd;
    let eD = 0, eDtail = 0, eU = 0, eS = 0;
    const util = c => (P.eta === 1 ? Math.log(c) : Math.pow(c, 1 - P.eta));
    if (zHi > zLo) {
      const h = (zHi - zLo) / N;
      for (let i = 0; i < N; i++) {
        const z = zLo + (i + 0.5) * h, w = phi(z) * h, S = Sof(mu + sd * z), dm = D(S);
        eD += w * dm; eS += w * S; eU += w * util(1 - dm); if (S > 4.5) eDtail += w * dm;
      }
    }
    const pCap = 1 - Phi(zHi), dCap = D(P.cap);
    eD += pCap * dCap; eS += pCap * P.cap; eU += pCap * util(1 - dCap); if (P.cap > 4.5) eDtail += pCap * dCap;
    const ce = P.eta === 1 ? 1 - Math.exp(eU) : 1 - Math.pow(eU, 1 / (1 - P.eta));
    const pAbove = T => 1 - Phi((1 - d0 / T - mu) / sd);
    const median = Sof(mu);
    return {
      mu, sd, median, mean: eS, p45: pAbove(4.5), p6: pAbove(6), pCap,
      q05: Sof(mu + sd * PhiInv(0.05)), q95: Math.min(P.cap, Sof(mu + sd * PhiInv(0.95))),
      eD, dMedian: D(median), tailShare: eD > 0 ? eDtail / eD : 0, ce
    };
  }
  // the density of S (for drawing): f ~ N(μ, σ²) mapped through S = ΔT0/(1 − f)
  function sPdf(S, widen) {
    const F = fAR6(), sd = F.sd * (widen || 1), d0 = dT0();
    if (S <= 0) return 0; const f = 1 - d0 / S, z = (f - F.mu) / sd;
    return phi(z) / sd * d0 / (S * S);
  }

  /* ───────── ch6: carbon leakage between two regions, with and without a border adjustment ─────────
   * One homogeneous good (think steel; prices $/t of product, quantities Mt). Home prices carbon at τ per t CO2;
   * Foreign does not. Linear demand and supply, free trade, no transport cost.
   *   Home: D_H = 170 − 0.15·P_H, S_H = max(0, 0.1·(P_H − τ·e_H) − 10)   → at τ = 0: 80 bought, 50 made, 30 imported
   *   Foreign: D_F = 230 − 0.15·P_F, S_F = max(0, 170 + bF·(P_F − 600)) → at τ = 0: 140 bought, 170 made
   * A border adjustment (CBAM) charges imports τ·e_F, so P_H = P_F + τ·e_F while Home imports; exports get no rebate,
   * so while Home exports P_H = P_F; in between Home trades nothing. Solved by bisection on P_F.
   * Leakage rate = rise in Foreign emissions / fall in Home emissions. */
  const LEAK = { eH: 1.4, eF: 1.8, bF: 0.1, dH: [170, 0.15], dF: [230, 0.15], sH: [0.1, -10], sF0: 170, p0: 600 };
  function leak(o) {
    const P = Object.assign({ tau: 0, cbam: false }, LEAK, o || {});
    const DH = p => Math.max(0, P.dH[0] - P.dH[1] * p), DF = p => Math.max(0, P.dF[0] - P.dF[1] * p);
    const SH = p => Math.max(0, P.sH[0] * (p - P.tau * P.eH) + P.sH[1]);
    const SF = p => Math.max(0, P.sF0 + P.bF * (p - P.p0));
    const EDH = p => DH(p) - SH(p);
    const border = P.cbam ? P.tau * P.eF : 0;
    function home(pF) {
      const pImp = pF + border;
      if (EDH(pImp) >= 0) return { pH: pImp, M: EDH(pImp) };
      if (EDH(pF) <= 0) return { pH: pF, M: EDH(pF) };       // Home exports (M < 0), no rebate
      let lo = pF, hi = pImp;                                // autarky price between the two
      for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (EDH(m) > 0) lo = m; else hi = m; }
      return { pH: (lo + hi) / 2, M: 0 };
    }
    let lo = 0, hi = 3000;
    for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (SF(m) - DF(m) - home(m).M < 0) lo = m; else hi = m; }
    const pF = (lo + hi) / 2, h = home(pF);
    const r = { pF, pH: h.pH, M: h.M, yH: SH(h.pH), yF: SF(pF), cH: DH(h.pH), cF: DF(pF) };
    r.eHome = r.yH * P.eH; r.eFor = r.yF * P.eF; r.eWorld = r.eHome + r.eFor;
    r.border = border * Math.max(0, h.M);                    // border revenue, $m
    return r;
  }
  function leakage(o) {
    const base = leak(Object.assign({}, o, { tau: 0 })), now = leak(o);
    const dHome = now.eHome - base.eHome, dFor = now.eFor - base.eFor;
    return { base, now, dHome, dFor, dWorld: dHome + dFor, rate: dHome < 0 ? dFor / -dHome : 0 };
  }
  // the closed form for the free-trade case while both supplies are positive: (e_F/e_H)·bF/(bF + 0.3)
  const leakRateFormula = o => { const P = Object.assign({}, LEAK, o || {}); return (P.eF / P.eH) * P.bF / (P.bF + P.dH[1] + P.dF[1]); };

  return {
    fmt, Phi, PhiInv, phi,
    PIGOU, pigou,
    PQ, pq, pqExpected,
    MEASURES, macCost, mac, macTotal, macAtPrice, macCheapest, macUniform,
    SCC, airborne, pulseWarming, baseT, scc, ramsey, pv100,
    TAIL, dT0, fAR6, DAMAGE, tail, sPdf,
    LEAK, leak, leakage, leakRateFormula
  };
});
