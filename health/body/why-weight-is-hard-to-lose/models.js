/* Why weight is hard to lose: the page's models.
   - core   a two-compartment body-weight model in the style of Hall et al. (Lancet 2011). Fat mass F and fat-free mass L
            change with the energy balance:
              G   = EI − (K + γF·F + γL·L + δ·BW + βTEF·EI + AT)          (kcal/day, before the cost of laying down tissue)
              dL  = p·G / (ρL + ηL),  dF = (1 − p)·G / (ρF + ηF),  p = C / (C + F),  C = 10.4 kg · ρL/ρF  (Forbes)
              AT' = (βAT·(EI − EI0) − AT) / τAT                         (adaptive thermogenesis follows the intake change)
            Constants are the ones Hall's papers use as the author remembers them (ρF 9,440 and ρL 1,816 kcal/kg,
            γF 3.2 and γL 22 kcal/kg/day, ηF 180 and ηL 230 kcal/kg, βTEF 0.1, βAT 0.14); τAT = 7 days is chosen for the
            model. The baseline person: resting expenditure from Mifflin–St Jeor, body fat from Deurenberg's BMI formula,
            total expenditure = PAL × resting; K and δ are set so that the baseline is a steady state.
            Integrated with Euler steps of one day (every time constant is a week or more).
   - ch2    an intake step against the "7,700 kcal per kg" straight line; the eventual change is found by running 40 years.
   - ch3    a diet of fixed depth and length, then either the old intake or the new maintenance intake (closed form:
            the intake at which G = 0 at the end-of-diet body). The drop in expenditure is split into tissue, movement,
            digestion and the adaptive term.
   - ch4/5  appetite feedback: intake = EI0 + effort + A, where A follows k·(BW0 − BW) with a lag of τA days; mode 'sym'
            pushes both ways, 'asym' pushes back below the start weight and only weakly (×0.15) above it, 'none' is off.
            The default k = 100 kcal/day per kg is Polidori et al. (Obesity 2016).
   - ch6    a two-arm diet trial: each person's 12-month change is normal around the arm's mean; people who lose less
            drop out more. Three estimates: the truth, completers only, and dropouts counted as unchanged.
            Seeded generator (mulberry32) so the default run is fixed.
   - ch8    a GLP-1 trial: the drug lowers intake by D × dose fraction (titration schedule), and after the last dose the
            effect fades with the drug's half-life. D and the appetite gain k are fitted by least squares to three published
            averages from the withdrawal trials (STEP 4, SURMOUNT-4). Approximate: averages read from the papers as the
            author remembers them (BRIEF.md).
   Every parameter is chosen for the model unless a comment names a source.
   UMD: window.WeightModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.WeightModels = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* ───────── helpers ───────── */
  function fmt(x, d) {
    if (!isFinite(x)) return '—';
    d = d == null ? 0 : d;
    let s = Math.abs(x).toFixed(d);
    if (Number(s) === 0) s = (0).toFixed(d);
    const [i, f] = s.split('.');
    const ii = i.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (x < 0 && Number(s) !== 0 ? '−' : '') + ii + (f ? '.' + f : '');
  }
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

  /* ───────── published numbers the prose quotes (from memory; BRIEF.md) ───────── */
  const PUB = {
    ruleKcalPerKg: 7700,          // "3,500 kcal per pound" = 7,716 kcal/kg, usually rounded to 7,700
    hallRule: 22,                 // Hall: 10 kcal/day per lb eventually, i.e. about 22 kcal/day per kg
    bl: { n: 14, bw0: 148.9, lost30: 58.3, net6y: 11.9, rmr0: 2607, drop30: 610, drop6y: 704, ma30: 275, ma6y: 499 }, // Fothergill 2016
    polidori: 100,                // kcal/day more appetite per kg lost (Polidori 2016)
    dietfits: { n: 609, lf: 5.3, lc: 6.0 },              // Gardner 2018, 12 months, kg lost
    upf: { n: 20, extra: 508, gain: 0.9, loss: 0.9 },    // Hall 2019, 14 days each diet
    careau: 28,                   // % of activity energy compensated, on average (Careau et al. 2021)
    step1: { sema: 14.9, pbo: 2.4, weeks: 68 },          // Wilding 2021
    step1ext: { lost: 17.3, regained: 11.6 },            // Wilding 2022, one year off drug
    step4: { run: 10.6, wk: 20, cont: 7.9, stop: 6.9, end: 68 },   // Rubino 2021, % change from week 20
    surm1: { t15: 20.9, t10: 19.5, t5: 15.0, pbo: 3.1, weeks: 72 }, // Jastreboff 2022
    surm4: { run: 20.9, wk: 36, cont: 5.5, stop: 14.0, end: 88 },  // Aronne 2024, % change from week 36
  };

  /* ───────── core: the Hall-style model ───────── */
  const HALL = { rhoF: 9440, rhoL: 1816, gF: 3.2, gL: 22, etaF: 180, etaL: 230, bTEF: 0.1, bAT: 0.14, tauAT: 7, forbes: 10.4 };
  const MAN = { sex: 1, age: 40, h: 1.75, bw: 90, pal: 1.6 };
  function person(P) {
    const p = Object.assign({}, MAN, P || {});
    const bmi = p.bw / (p.h * p.h);
    const fatPct = clamp(1.2 * bmi + 0.23 * p.age - 10.8 * p.sex - 5.4, 8, 60);   // Deurenberg 1991
    const F0 = p.bw * fatPct / 100, L0 = p.bw - F0;
    const rmr0 = 10 * p.bw + 625 * p.h - 5 * p.age + (p.sex ? 5 : -161);           // Mifflin–St Jeor 1990
    const ei0 = p.pal * rmr0;
    const H = HALL;
    const delta = (ei0 - rmr0 - H.bTEF * ei0) / p.bw;
    const K = rmr0 - H.gF * F0 - H.gL * L0;
    return Object.assign(p, { bmi, fatPct, F0, L0, rmr0, ei0, delta, K });
  }
  // run(person, days, intake(day, st) -> EI, opts) -> per-day arrays
  function run(Pp, days, intake, o) {
    const H = Object.assign({}, HALL, o || {});
    const C = H.forbes * H.rhoL / H.rhoF;
    let F = Pp.F0, L = Pp.L0, AT = 0;
    const st = { F, L, bw: Pp.bw, day: 0 };
    const bw = new Float64Array(days + 1), fat = new Float64Array(days + 1), lean = new Float64Array(days + 1);
    const ei = new Float64Array(days + 1), at = new Float64Array(days + 1), rmr = new Float64Array(days + 1);
    for (let d = 0; d <= days; d++) {
      st.F = F; st.L = L; st.bw = F + L; st.day = d;
      const EI = intake(d, st);
      bw[d] = F + L; fat[d] = F; lean[d] = L; ei[d] = EI; at[d] = AT; rmr[d] = Pp.K + H.gF * F + H.gL * L;
      if (d === days) break;
      const G = EI - (Pp.K + H.gF * F + H.gL * L + Pp.delta * (F + L) + H.bTEF * EI + AT);
      const p = C / (C + F);
      L += p * G / (H.rhoL + H.etaL);
      F += (1 - p) * G / (H.rhoF + H.etaF);
      if (F < 0.5) F = 0.5;
      AT += (H.bAT * (EI - Pp.ei0) - AT) / H.tauAT;
    }
    return { bw, fat, lean, ei, at, rmr, days };
  }
  // the intake that holds a body still (G = 0 with AT settled at βAT·(EI − EI0))
  function maintenance(Pp, F, L, o) {
    const H = Object.assign({}, HALL, o || {});
    return (Pp.K + H.gF * F + H.gL * L + Pp.delta * (F + L) - H.bAT * Pp.ei0) / (1 - H.bTEF - H.bAT);
  }

  /* ───────── ch2: an intake step against the straight line ───────── */
  const CH2 = { dEI: -500, bw: 90 };
  function step(P) {
    const p = Object.assign({}, CH2, P || {});
    const Pp = person({ bw: p.bw });
    const days = 40 * 365;
    const R = run(Pp, days, () => Pp.ei0 + p.dEI);
    const dw = d => R.bw[Math.min(days, Math.round(d))] - Pp.bw;
    const eq = dw(days);
    let half = null;
    for (let d = 0; d <= days; d++) if (Math.abs(R.bw[d] - Pp.bw) >= Math.abs(eq) / 2) { half = d; break; }
    const line = d => p.dEI * d / PUB.ruleKcalPerKg;
    const fatShare = p.dEI ? (R.fat[365] - Pp.F0) / (R.bw[365] - Pp.bw) : NaN;
    return { p, Pp, R, dw, eq, half, line, y1: dw(365), y3: dw(3 * 365), y1line: line(365), y3line: line(3 * 365),
      slope: p.dEI / eq, fatShare, wk4: dw(28), wk4line: line(28), at365: R.at[365] };
  }

  /* ───────── ch3: a diet, then old or new intake ───────── */
  const CH3 = { cut: -800, weeks: 26, bAT: 0.14, after: 'old' };
  function diet(P) {
    const p = Object.assign({}, CH3, P || {});
    const Pp = person(), o = { bAT: p.bAT };
    const end = p.weeks * 7, days = end + 2 * 365;
    // maintenance at the end of the diet is computed from the body on day `end`
    let maint = null;
    const R = run(Pp, days, (d, st) => {
      if (d < end) return Pp.ei0 + p.cut;
      if (maint == null) maint = maintenance(Pp, st.F, st.L, o);
      return p.after === 'old' ? Pp.ei0 : maint;
    }, o);
    const H = Object.assign({}, HALL, o);
    const Fe = R.fat[end], Le = R.lean[end], BWe = R.bw[end];
    const lost = Pp.bw - BWe;
    // where the expenditure went, at the end of the diet (positive = kcal/day less than at baseline)
    const tissue = H.gF * (Pp.F0 - Fe) + H.gL * (Pp.L0 - Le);
    const move = Pp.delta * lost;
    const tef = -H.bTEF * (R.ei[end - 1] - Pp.ei0);
    const adapt = -R.at[end];
    const leanShare = (Pp.L0 - Le) / lost;
    // keeping the lower weight: maintenance intake vs the old one, and its parts (settled AT)
    const mEnd = maintenance(Pp, Fe, Le, o);
    const keepGap = Pp.ei0 - mEnd;
    const regained1y = (R.bw[end + 365] - BWe) / lost;
    let back90 = null;
    for (let d = end; d <= days; d++) if (R.bw[d] - BWe >= 0.9 * lost) { back90 = d - end; break; }
    return { p, Pp, R, end, days, lost, tissue, move, tef, adapt, total: tissue + move + tef + adapt, leanShare, mEnd, keepGap,
      regained1y, back90, rmrDrop: Pp.rmr0 - R.rmr[end] - R.at[end] };
  }

  /* ───────── ch4/5: appetite feedback ───────── */
  const CH4 = { effort: -800, k: 100, mode: 'sym', tauA: 14, years: 3, up: 0.15 };
  function appetite(P) {
    const p = Object.assign({}, CH4, P || {});
    const Pp = person();
    const days = Math.round(p.years * 365);
    let A = 0;
    const app = new Float64Array(days + 1);
    const R = run(Pp, days, (d, st) => {
      const gap = Pp.bw - st.bw;                       // > 0 when lighter than the start
      const gain = p.mode === 'none' ? 0 : (gap >= 0 ? p.k : (p.mode === 'sym' ? p.k : p.k * p.up));
      if (d > 0) A += (gain * gap - A) / p.tauA;
      app[d] = A;
      return Pp.ei0 + p.effort + A;
    });
    const dw = d => R.bw[Math.min(days, Math.round(d))] - Pp.bw;
    const end = dw(days);
    return { p, Pp, R, app, days, dw, m6: dw(182), y1: dw(365), y2: dw(730), end, appEnd: app[days],
      cancel: p.effort ? -app[days] / p.effort : 0 };
  }

  /* ───────── ch6: a two-arm diet trial ───────── */
  function mulberry32(a) {
    return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }
  function gauss(rnd) { let u = 0; while (u === 0) u = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rnd()); }
  const CH6 = { n: 300, diff: 0, mean: -5.6, sd: 6.5, drop: 0.2, bias: 0.6, seed: 2018 };
  // probability that a person with 12-month change d (kg, negative = loss) leaves before the end
  // (a logistic step centred on a 4 kg loss: bias 1 moves the chance by ±0.2 around the base rate)
  const pDrop = (d, base, bias) => clamp(base + bias * 0.4 * (1 / (1 + Math.exp(-(d + 4) / 2)) - 0.5), 0.01, 0.95);
  function stats(xs) {
    const n = xs.length; if (!n) return { n: 0, m: NaN, sd: NaN };
    const m = xs.reduce((a, b) => a + b, 0) / n;
    const v = n > 1 ? xs.reduce((a, b) => a + (b - m) * (b - m), 0) / (n - 1) : 0;
    return { n, m, sd: Math.sqrt(v) };
  }
  function trial(P) {
    const p = Object.assign({}, CH6, P || {});
    const rnd = mulberry32(p.seed);
    const arms = [p.mean + p.diff / 2, p.mean - p.diff / 2];   // arm 0 low-fat, arm 1 low-carb (more loss when diff > 0)
    const people = [];
    for (let a = 0; a < 2; a++) for (let i = 0; i < p.n; i++) {
      const d = arms[a] + p.sd * gauss(rnd);
      const out = rnd() < pDrop(d, p.drop, p.bias);
      people.push({ arm: a, d, out });
    }
    const est = a => {
      const all = people.filter(x => x.arm === a);
      return { truth: stats(all.map(x => x.d)), comp: stats(all.filter(x => !x.out).map(x => x.d)), bocf: stats(all.map(x => x.out ? 0 : x.d)),
        dropped: all.filter(x => x.out).length / all.length };
    };
    const E = [est(0), est(1)];
    const diffOf = k => { const a = E[0][k], b = E[1][k]; const d = a.m - b.m, se = Math.sqrt(a.sd * a.sd / a.n + b.sd * b.sd / b.n); return { d, lo: d - 1.96 * se, hi: d + 1.96 * se }; };
    return { p, people, E, dTruth: diffOf('truth'), dComp: diffOf('comp'), dBocf: diffOf('bocf'),
      compAll: (E[0].comp.m * E[0].comp.n + E[1].comp.m * E[1].comp.n) / (E[0].comp.n + E[1].comp.n),
      truthAll: (E[0].truth.m + E[1].truth.m) / 2, bocfAll: (E[0].bocf.m + E[1].bocf.m) / 2,
      dropped: (E[0].dropped + E[1].dropped) / 2 };
  }

  /* ───────── ch8: a GLP-1 withdrawal trial ───────── */
  const WOMAN = { sex: 0, age: 46, h: 1.66, bw: 105, pal: 1.5 };
  // dose fraction by week: [week from which this dose applies, dose / maintenance dose]; the effect follows a saturating
  // dose curve x/(x + EC50)·(1 + EC50) with EC50 = 0.3 of the maintenance dose (chosen for the model)
  const EC50 = 0.3, emax = x => x / (x + EC50) * (1 + EC50);
  const DRUGS = {
    sema: { steps: [[0, 0.25 / 2.4], [4, 0.5 / 2.4], [8, 1.0 / 2.4], [12, 1.7 / 2.4], [16, 1]], half: 7, trial: 'step4' },
    tirz: { steps: [[0, 2.5 / 15], [4, 5 / 15], [8, 7.5 / 15], [12, 10 / 15], [16, 12.5 / 15], [20, 1]], half: 5, trial: 'surm4' },
  };
  function doseFrac(drug, day, stopDay) {
    const S = DRUGS[drug].steps;
    const at = dd => { let f = 0; for (const [w, v] of S) if (dd >= w * 7) f = emax(v); return f; };
    if (day < stopDay) return at(day);
    return at(stopDay - 1) * Math.pow(0.5, (day - stopDay) / DRUGS[drug].half);
  }
  // published targets as % change from baseline (the withdrawal trials report change from randomisation; converted)
  function targets(drug) {
    const T = PUB[DRUGS[drug].trial];
    const run = -T.run / 100, base = 1 + run;
    return { stopWk: T.wk, endWk: T.end, pts: [
      { wk: T.wk, v: run * 100, kind: 'run' },
      { wk: T.end, v: (base * (1 - T.cont / 100) - 1) * 100, kind: 'cont' },
      { wk: T.end, v: (base * (1 + T.stop / 100) - 1) * 100, kind: 'stop' },
    ] };
  }
  // keep: a lasting intake cut (kcal/day) from the stop day on, standing for habits that outlast the drug
  function glpRun(drug, D, k, stopWk, weeks, keep) {
    const Pp = person(WOMAN), days = weeks * 7, stopDay = stopWk * 7;
    let A = 0;
    const R = run(Pp, days, (d, st) => {
      const gap = Pp.bw - st.bw;
      if (d > 0) A += (k * gap - A) / CH4.tauA;
      return Pp.ei0 - D * doseFrac(drug, d, stopDay) - (d >= stopDay ? (keep || 0) : 0) + A;
    });
    const pct = wk => (R.bw[Math.min(days, Math.round(wk * 7))] / Pp.bw - 1) * 100;
    return { Pp, R, pct, days };
  }
  // D and k from the two on-drug averages (end of the open-label run-in, end of the continued arm); the stopped arm is
  // left out of the fit so that the model's regain is a prediction
  const fitCache = {};
  function glpFit(drug) {
    if (fitCache[drug]) return fitCache[drug];
    const T = targets(drug);
    const sse = (D, k) => { const a = glpRun(drug, D, k, 999, T.endWk); return (a.pct(T.stopWk) - T.pts[0].v) ** 2 + (a.pct(T.endWk) - T.pts[1].v) ** 2; };
    let best = { D: 0, k: 0, e: Infinity };
    for (let D = 400; D <= 4000; D += 100) for (let k = 0; k <= 200; k += 10) { const e = sse(D, k); if (e < best.e) best = { D, k, e }; }
    for (const [dD, dk] of [[20, 2], [4, 0.5], [1, 0.1]]) {
      const c = best;
      for (let D = c.D - 5 * dD; D <= c.D + 5 * dD; D += dD) for (let k = Math.max(0, c.k - 5 * dk); k <= c.k + 5 * dk + 1e-9; k += dk) { const e = sse(D, k); if (e < best.e) best = { D, k, e }; }
    }
    best.rmse = Math.sqrt(best.e / 2);
    fitCache[drug] = best;
    return best;
  }
  // the lasting cut that would put the stopped arm on its published average (bisection; weight falls as keep rises)
  function needKeep(drug) {
    const T = targets(drug), Fz = glpFit(drug), want = T.pts[2].v;
    let lo = 0, hi = 3000;
    for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (glpRun(drug, Fz.D, Fz.k, T.stopWk, T.endWk, m).pct(T.endWk) > want) lo = m; else hi = m; }
    return (lo + hi) / 2;
  }
  const CH8 = { drug: 'sema', stopWk: null, weeks: 120, keep: 0 };
  function glp(P) {
    const p = Object.assign({}, CH8, P || {});
    const T = targets(p.drug), Fz = glpFit(p.drug);
    const stopWk = p.stopWk == null ? T.stopWk : p.stopWk;
    const on = glpRun(p.drug, Fz.D, Fz.k, 999, p.weeks), off = glpRun(p.drug, Fz.D, Fz.k, stopWk, p.weeks, p.keep);
    const atStop = off.pct(stopWk), oneYear = stopWk + 52 <= p.weeks ? off.pct(stopWk + 52) : NaN;
    const regain = atStop < 0 ? (oneYear - atStop) / -atStop : NaN;
    const titEnd = DRUGS[p.drug].steps[DRUGS[p.drug].steps.length - 1][0] * 7;
    return { p, T, fit: Fz, stopWk, on, off, atStop, oneYear, regain, onEnd: on.pct(p.weeks), offEnd: off.pct(p.weeks),
      offAtTrialEnd: off.pct(T.endWk), stopPub: T.pts[2].v,
      intakeCut: on.Pp.ei0 - on.R.ei[titEnd], intakeCutEnd: on.Pp.ei0 - on.R.ei[Math.min(on.days, T.endWk * 7)] };
  }

  return {
    fmt, clamp, PUB,
    HALL, MAN, person, run, maintenance,
    CH2, step,
    CH3, diet,
    CH4, appetite,
    CH6, mulberry32, gauss, pDrop, stats, trial,
    WOMAN, DRUGS, EC50, emax, doseFrac, targets, glpRun, glpFit, needKeep, CH8, glp,
  };
});
