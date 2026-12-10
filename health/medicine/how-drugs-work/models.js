/* How drugs work: the page's models. Every model is an exact calculation unless it says "sample".
   - ch1  how many molecules are in a tablet: n = mass / molar mass × Avogadro; spread evenly in a volume of body water.
   - ch2  receptor occupancy (law of mass action, one site): occupancy = a / (1 + a + b), a = [A]/Kd for the agonist and
          b = [B]/KB for a competitive antagonist. The antagonist multiplies the agonist's apparent Kd by the dose ratio
          DR = 1 + [B]/KB (Gaddum, Schild); log(DR − 1) = log[B] − log KB is the Schild line of slope 1.
   - ch3  the operational model of agonism (Black and Leff 1983) with slope 1: response / Em = τa / (1 + (1 + τ)a),
          a = [A]/KA. EC50 = KA / (1 + τ), maximum = τ / (1 + τ); occupancy at the EC50 = 1 / (2 + τ). Two agonists on
          the same receptor: (τA·a + τB·b) / (1 + a + b + τA·a + τB·b).
   - ch4  selectivity as two quantal dose–response curves: each person's threshold dose for the wanted effect is
          log-normal around ED50 (spread σ in natural-log units) and the threshold for the unwanted effect around
          TD50 = S·ED50 with the same spread. Share responding = Φ(ln(D/ED50)/σ). The window where at least 80% benefit
          and at most 5% are harmed runs from ED50·e^(z80·σ) to TD50·e^(−z95·σ).
   - ch5  a one-compartment model with first-order absorption (the Bateman function), summed over repeated doses:
          C(t) = Σ F·Di·ka / (V(ka − k)) · (e^(−k(t−ti)) − e^(−ka(t−ti))); F = fa·(1 − EH). Steady state in closed form.
   - ch6  enzyme interactions, the "mechanistic static model" used in regulatory guidance: the victim drug is cleared
          a share fm by one enzyme; that enzyme's activity in the liver is multiplied by aH and in the gut wall by aG.
          Gut availability FG' = 1 / (1 + aG(1/FG − 1)); AUC ratio = (FG'/FG) / (fm·aH + 1 − fm). For a prodrug made
          active by the enzyme, the active product changes by [fm·aH / (fm·aH + 1 − fm)] / fm.
   - ch8  regression to the mean in a trial: symptom scores at two visits are bivariate normal (mean μ, SD σ,
          correlation ρ); only people scoring at least c at baseline are enrolled. Expected fall with no treatment
          = (1 − ρ)·σ·λ(z), λ = φ(z)/(1 − Φ(z)), z = (c − μ)/σ, plus natural recovery; each arm adds its own effect.
   - ch10 attrition: the chance a candidate entering phase 1 is approved is the product of the phase transition rates.
   Parameters are illustrative unless a comment names a source; BRIEF.md lists the sources.
   UMD: window.DrugModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.DrugModels = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* ───────── helpers ───────── */
  function rng(seed) { // mulberry32
    let a = seed >>> 0;
    return function () { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function gauss(r) { let u = 0; while (u === 0) u = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r()); }
  function fmt(x, d) {
    if (!isFinite(x)) return '—';
    d = d == null ? 0 : d;
    let s = Math.abs(x).toFixed(d);
    if (Number(s) === 0) s = (0).toFixed(d);
    const [i, f] = s.split('.');
    const ii = i.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (x < 0 && Number(s) !== 0 ? '−' : '') + ii + (f ? '.' + f : '');
  }
  // significant figures, for numbers spanning decades (nM, mg)
  function sig(x, n) {
    if (!isFinite(x)) return '—';
    if (x === 0) return '0';
    const d = Math.max(0, (n || 2) - 1 - Math.floor(Math.log10(Math.abs(x))));
    return fmt(x, d);
  }
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const phi = x => Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI);
  function Phi(x) { // erfc by the Numerical Recipes Chebyshev fit (fractional error < 1.2e-7)
    const z = Math.abs(x) / Math.SQRT2, t = 1 / (1 + 0.5 * z);
    const r = t * Math.exp(-z * z - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277)))))))));
    return x >= 0 ? 1 - r / 2 : r / 2;
  }
  function PhiInv(p) { // bisection on Phi, good to 1e-10
    let lo = -10, hi = 10;
    for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (Phi(m) < p) lo = m; else hi = m; }
    return (lo + hi) / 2;
  }
  const NA = 6.02214076e23;

  /* ───────── ch1: molecules in a tablet ───────── */
  const CH1 = { mg: 10, mw: 300, water: 42, cells: 3e13 };
  function tablet(o) {
    const P = Object.assign({}, CH1, o || {});
    const mol = P.mg / 1000 / P.mw, n = mol * NA;
    return { mol, n, perCell: n / P.cells, uM: mol / P.water * 1e6 };
  }

  /* ───────── ch2: occupancy and a competitive antagonist ───────── */
  // concentrations in nM; agonist Kd 10 nM, antagonist KB 1 nM
  const CH2 = { C: 30, Kd: 10, B: 0, KB: 1 };
  const occ = (C, Kd, B, KB) => (C / Kd) / (1 + C / Kd + (B || 0) / (KB || 1));
  function occupancy(o) {
    const P = Object.assign({}, CH2, o || {});
    const dr = 1 + P.B / P.KB;
    return {
      occ: occ(P.C, P.Kd, P.B, P.KB), occFree: occ(P.C, P.Kd, 0, P.KB), dr, ec50: P.Kd * dr,
      schild: P.B > 0 ? Math.log10(dr - 1) : -Infinity,
      // agonist concentration giving occupancy p: C = Kd·DR·p/(1 − p)
      cFor: p => P.Kd * dr * p / (1 - p),
    };
  }

  /* ───────── ch3: operational model ───────── */
  // reference full agonist A: KA 1000 nM, τ 30; the reader's drug B: KB 10 nM, τ 1 (a partial agonist)
  const CH3 = { KA: 1000, tA: 30, KB: 10, tB: 1, mixB: 100, mixA: 0.9 };
  const resp1 = (x, K, tau) => { const a = x / K; return tau * a / (1 + (1 + tau) * a); };
  const resp2 = (a, tA, b, tB) => (tA * a + tB * b) / (1 + a + b + tA * a + tB * b);
  function agonist(o) {
    const P = Object.assign({}, CH3, o || {});
    const ec50 = tau => tau > 0 ? 1 / (1 + tau) : NaN;
    // A at the concentration that alone gives mixA of the system maximum (needs τA/(1+τA) > mixA)
    const aMix = P.mixA / (P.tA - P.mixA * (1 + P.tA));
    return {
      A: { ec50: P.KA * ec50(P.tA), max: P.tA / (1 + P.tA), occAtEc50: 1 / (2 + P.tA) },
      B: { ec50: P.KB * ec50(P.tB), max: P.tB / (1 + P.tB), occAtEc50: P.tB > 0 ? 1 / (2 + P.tB) : NaN },
      aMixConc: aMix * P.KA,
      aloneMix: resp2(aMix, P.tA, 0, P.tB),
      withB: resp2(aMix, P.tA, P.mixB, P.tB),
      respA: x => resp1(x, P.KA, P.tA), respB: x => resp1(x, P.KB, P.tB),
      occB: x => x / P.KB / (1 + x / P.KB),
    };
  }

  /* ───────── ch4: selectivity and two quantal curves ───────── */
  const CH4 = { ED50: 10, S: 20, sd: 0.6, D: 20, ben: 0.8, harm: 0.05 };
  function selectivity(o) {
    const P = Object.assign({}, CH4, o || {});
    const TD50 = P.ED50 * P.S, zb = PhiInv(P.ben), zh = PhiInv(1 - P.harm);
    const lo = P.ED50 * Math.exp(zb * P.sd), hi = TD50 * Math.exp(-zh * P.sd);
    return {
      TD50, TI: TD50 / P.ED50,
      pBen: Phi(Math.log(P.D / P.ED50) / P.sd), pHarm: Phi(Math.log(P.D / TD50) / P.sd),
      lo, hi, open: hi > lo, width: hi / lo,
      sdClose: Math.log(P.S) / (zb + zh),         // spread at which the window closes
      sClose: Math.exp((zb + zh) * P.sd),         // selectivity at which it closes
      curve: (D, which) => Phi(Math.log(D / (which ? TD50 : P.ED50)) / P.sd),
    };
  }

  /* ───────── ch5: oral one-compartment model with repeated doses ───────── */
  // D mg, V L, t½ h, ka 1/h (Infinity = intravenous bolus), dosing every tau h, n doses; miss = index of a skipped
  // dose (−1 none); double = the dose after the missed one is doubled.
  const CH5 = { D: 100, V: 50, th: 8, ka: 1, fa: 0.9, EH: 0.5, tau: 8, n: 12, miss: -1, double: false, T: 96 };
  function oralSetup(o) {
    const P = Object.assign({}, CH5, o || {});
    const k = Math.LN2 / P.th, CL = k * P.V, F = P.F != null ? P.F : P.fa * (1 - P.EH);
    const doses = [];
    for (let i = 0; i < P.n; i++) {
      let d = P.D;
      if (i === P.miss) d = 0;
      if (P.double && P.miss >= 0 && i === P.miss + 1) d = 2 * P.D;
      doses.push([i * P.tau, d]);
    }
    return { P, k, CL, F, doses };
  }
  function unit(t, F, D, V, k, ka) { // concentration t hours after one dose
    if (t < 0 || D === 0) return 0;
    if (!isFinite(ka)) return F * D / V * Math.exp(-k * t);
    if (Math.abs(ka - k) < 1e-9) return F * D / V * k * t * Math.exp(-k * t);
    return F * D * ka / (V * (ka - k)) * (Math.exp(-k * t) - Math.exp(-ka * t));
  }
  function oral(o) {
    const S = oralSetup(o), { P, k, CL, F, doses } = S;
    const conc = t => doses.reduce((s, [ti, d]) => s + unit(t - ti, F, d, P.V, k, P.ka), 0);
    const single = t => unit(t, F, P.D, P.V, k, P.ka);
    const tmax = !isFinite(P.ka) ? 0 : Math.abs(P.ka - k) < 1e-9 ? 1 / k : Math.log(P.ka / k) / (P.ka - k);
    const eT = Math.exp(-k * P.tau), eA = isFinite(P.ka) ? Math.exp(-P.ka * P.tau) : 0;
    // steady-state trough (just before a dose) in closed form
    const cminSS = !isFinite(P.ka) ? F * P.D / P.V * eT / (1 - eT)
      : F * P.D * P.ka / (P.V * (P.ka - k)) * (eT / (1 - eT) - eA / (1 - eA));
    // steady-state peak: search within one interval of the steady-state profile
    const ssAt = t => !isFinite(P.ka) ? F * P.D / P.V * Math.exp(-k * t) / (1 - eT)
      : F * P.D * P.ka / (P.V * (P.ka - k)) * (Math.exp(-k * t) / (1 - eT) - Math.exp(-P.ka * t) / (1 - eA));
    let cmaxSS = 0, tmaxSS = 0;
    for (let i = 0; i <= 2000; i++) { const t = P.tau * i / 2000, c = ssAt(t); if (c > cmaxSS) { cmaxSS = c; tmaxSS = t; } }
    return {
      k, CL, F, doses, conc, single, tmax, cmax: single(tmax),
      auc1: F * P.D / CL, cavgSS: F * P.D / (CL * P.tau), accum: 1 / (1 - eT),
      t90: Math.log(10) / k, cminSS, cmaxSS, tmaxSS, ssAt,
    };
  }

  /* ───────── ch6: enzyme interactions (mechanistic static model) ───────── */
  const CH6 = { fm: 0.9, FG: 0.3, aH: 1, aG: 0.2, prodrug: false };
  function interaction(o) {
    const P = Object.assign({}, CH6, o || {});
    const FG2 = 1 / (1 + P.aG * (1 / P.FG - 1));
    const clRatio = P.fm * P.aH + 1 - P.fm;
    const gut = FG2 / P.FG, auc = gut / clRatio;
    const active = P.fm > 0 ? (P.fm * P.aH / clRatio) / P.fm : NaN;
    return { FG2, gut, clRatio, auc, active, thRatio: 1 / clRatio };
  }
  // the victim drug's oral profile before and after, reusing the ch5 model: F scales with FG'/FG, CL with clRatio
  function interactionCurves(o, base) {
    const P = Object.assign({}, CH6, o || {}), I = interaction(P);
    const B = Object.assign({ D: 100, V: 50, th: 8, ka: 1, tau: 8, n: 12, F: 0.9 * P.FG }, base || {});
    const before = oral(B);
    const after = oral(Object.assign({}, B, { F: Math.min(1, B.F * I.gut), th: B.th / I.clRatio }));
    return { I, before, after };
  }

  /* ───────── ch8: regression to the mean in the placebo arm ───────── */
  const CH8 = { mu: 50, sd: 12, rho: 0.5, c: 60, nat: 3, pl: 2, dr: 6 };
  function rtm(o) {
    const P = Object.assign({}, CH8, o || {});
    const z = (P.c - P.mu) / P.sd, lam = phi(z) / (1 - Phi(z));
    const base = P.mu + P.sd * lam, drop = (1 - P.rho) * P.sd * lam;
    const none = drop + P.nat, placebo = none + P.pl, drug = placebo + P.dr;
    return { z, lam, base, drop, none, placebo, drug, enrolled: 1 - Phi(z), truePlShare: placebo > 0 ? P.pl / placebo : 0 };
  }
  function rtmSample(o, n, seed) { // sample: n people at two visits
    const P = Object.assign({}, CH8, o || {}), r = rng(seed || 7), out = [];
    for (let i = 0; i < n; i++) {
      const z0 = gauss(r), z1 = P.rho * z0 + Math.sqrt(1 - P.rho * P.rho) * gauss(r);
      out.push({ x0: P.mu + P.sd * z0, x1: P.mu + P.sd * z1 });
    }
    return out;
  }

  /* ───────── ch10: attrition ───────── */
  // phase transition rates, BIO / Biomedtracker / Informa "Clinical Development Success Rates 2006–2015" (2016)
  const CH10 = { p1: 0.632, p2: 0.307, p3: 0.581, pa: 0.853 };
  function attrition(o) {
    const P = Object.assign({}, CH10, o || {});
    const loa = P.p1 * P.p2 * P.p3 * P.pa;
    const per = 1 / loa; // candidates entering phase 1 per approval
    return { loa, per, enter2: per * P.p1, enter3: per * P.p1 * P.p2, file: per * P.p1 * P.p2 * P.p3 };
  }

  return {
    rng, gauss, fmt, sig, clamp, Phi, phi, PhiInv, NA,
    CH1, tablet,
    CH2, occ, occupancy,
    CH3, resp1, resp2, agonist,
    CH4, selectivity,
    CH5, unit, oral,
    CH6, interaction, interactionCurves,
    CH8, rtm, rtmSample,
    CH10, attrition,
  };
});
