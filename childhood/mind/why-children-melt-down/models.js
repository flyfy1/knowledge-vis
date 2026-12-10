/* Why small children melt down: the page's models.
   - ch2  how long a tantrum lasts. A log-normal duration (minutes) fitted to the two shape facts Potegal, Kosorok and
          Davidson 2003 state in their abstract (335 children, 18–60 months, parent narratives): the modal duration lies
          in 0.5–1 min, and the 75th percentile is 5 min. With mode m and P75 = 5: μ − σ² = ln m and μ + z·σ = ln 5
          (z = Φ⁻¹(0.75)), so σ solves σ² + zσ − ln(5/m) = 0. The reader moves m inside the published range. A third
          published fact is a check, not an input: the longest of 296 narrated tantrums in the same data set was
          39.5 min (Qiu, Yang and Potegal 2009).
   - ch4  the still-face effect as a within-infant change. Mesman, van IJzendoorn and Bakermans-Kranenburg 2009 report
          standardised mean differences d between episodes (Tables 3–5), computed for paired data, which needs the
          correlation ρ between an infant's two episodes (most studies did not report it). If the change is normal, the
          share of infants who move in the published direction is Φ(d / √(2(1 − ρ))); with ρ = 0 this is the
          two-independent-groups reading Φ(d/√2).
   - ch5  mismatch and repair as a two-state continuous-time Markov chain: matched → mismatched at rate b, mismatched →
          matched (a repair) at rate a. Stationary share matched π = a/(a + b); repairs per second π'·a with π' = 1 − π;
          a mismatch lasts 1/a seconds on average. Fitted to Tronick and Cohn 1989: more than 70% of the time in
          mismatched states (so π = 0.30 at most) and a repair rate of about once every 3 to 5 seconds (0.20–0.32 per
          second; the midpoint 0.26 is the default).
   - ch6  twins. Falconer's decomposition of a trait's variance from the intraclass correlations of identical (MZ) and
          fraternal (DZ) twins: a² = 2(r_MZ − r_DZ), c² = 2r_DZ − r_MZ, e² = 1 − r_MZ. Presets are the published
          correlations of Gagne and Goldsmith 2011 (Table 3).
   - ch7  who drives whom. Three standardised variables: a child trait T (how strongly the child reacts), parents'
          unsupportive reactions H and later outbursts O. T raises both H and O; H may also raise O by β. The raw
          correlation r(H, O) and the partial correlation with T held fixed are exact; a seeded cohort is drawn for the
          picture. The correlations are illustrative presets in the range the cited studies report, not one study's fit.
   Every parameter is chosen for the model (TUNED) unless a comment names a source; BRIEF.md lists the sources.
   UMD: window.MeltdownModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.MeltdownModels = factory();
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
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  function Phi(x) { // erfc by the Numerical Recipes Chebyshev fit (fractional error < 1.2e-7)
    const z = Math.abs(x) / Math.SQRT2, t = 1 / (1 + 0.5 * z);
    const r = t * Math.exp(-z * z - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277)))))))));
    return x >= 0 ? 1 - r / 2 : r / 2;
  }
  function PhiInv(p) { // bisection on Phi; |error| < 1e-9 for p in (1e-9, 1 − 1e-9)
    let lo = -9, hi = 9;
    for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (Phi(m) < p) lo = m; else hi = m; }
    return (lo + hi) / 2;
  }

  /* ───────── ch2: how long a tantrum lasts ───────── */
  // Potegal, Kosorok & Davidson 2003 (abstract): modal duration 0.5–1 min; 75% of tantrums lasted 5 min or less.
  const POT = { n: 335, ageLo: 18, ageHi: 60, modeLo: 0.5, modeHi: 1, p75: 5 };
  // Qiu, Yang & Potegal 2009 (Annals of Applied Statistics 3(3)): 296 narrated tantrums, shortest 0.5 min, longest 39.5 min.
  const QIU = { n: 296, max: 39.5 };
  // Belden, Thomson & Luby 2008: the authors' preliminary marker "lasting 25 minutes on average"; healthy 3–5-year-olds'
  // mean reported duration 11:48 (SD 12:16), comorbid group 20:30 (Table III).
  const BEL = { cut: 25, healthyMean: 11 + 48 / 60, comorbidMean: 20 + 30 / 60 };
  // Wakschlag et al. 2012 (n = 1,490, ages 3–5, parent report, past month): any tantrum 83.7%, daily 8.6%; Table 1:
  // a tantrum longer than 5 min 41.2% (100 − 58.8 "never"), hit/bit/kicked during a tantrum 23.5%.
  const WAK = { n: 1490, any: 83.7, daily: 8.6, over5: 41.2, hit: 23.5 };
  // Berger et al. 2012 (10 children, 30–36 months, nap vs no nap, within-child): positive emotion −34% (solvable puzzle),
  // negative emotion +31% (unsolvable puzzle).
  const NAP = { n: 10, pos: -34, neg: 31 };
  const Z75 = PhiInv(0.75);
  const CH2 = { mode: 0.75, x: 10 }; // the midpoint of the published modal range (TUNED within it); x is the reader's cut
  function durFit(mode) {
    const m = mode == null ? CH2.mode : mode, L = Math.log(POT.p75 / m);
    const sigma = (-Z75 + Math.sqrt(Z75 * Z75 + 4 * L)) / 2, mu = Math.log(m) + sigma * sigma;
    return { mu, sigma, mode: m, median: Math.exp(mu), mean: Math.exp(mu + sigma * sigma / 2), p75: Math.exp(mu + Z75 * sigma) };
  }
  const durCdf = (x, F) => (x <= 0 ? 0 : Phi((Math.log(x) - F.mu) / F.sigma));
  const durSurv = (x, F) => 1 - durCdf(x, F || durFit());
  const durPdf = (x, F) => (x <= 0 ? 0 : Math.exp(-Math.pow(Math.log(x) - F.mu, 2) / (2 * F.sigma * F.sigma)) / (x * F.sigma * Math.sqrt(2 * Math.PI)));
  // the chance that the longest of n tantrums is at most x, and the expected number longer than x
  const maxBelow = (x, n, F) => Math.pow(durCdf(x, F), n);
  const countAbove = (x, n, F) => n * durSurv(x, F);
  // shares in 30-second bins (the narratives were coded in consecutive 30-second periods)
  function durBins(F, maxMin) {
    const out = [];
    for (let t = 0; t < maxMin; t += 0.5) out.push({ lo: t, hi: t + 0.5, p: durCdf(t + 0.5, F) - durCdf(t, F) });
    return out;
  }

  /* ───────── ch4: the still face, as a change within each infant ───────── */
  // Mesman, van IJzendoorn & Bakermans-Kranenburg 2009, Developmental Review 29(2), Tables 3–5 (normative samples,
  // standard procedure). d > 0 is the direction named in `dir`.
  const SF = {
    sf: { // baseline → still face (Table 3)
      pos: { d: 0.93, lo: 0.78, hi: 1.08, k: 35, n: 1259, dir: 'down' },
      gaze: { d: 0.72, lo: 0.55, hi: 0.89, k: 33, n: 1070, dir: 'down' },
      neg: { d: 0.52, lo: 0.39, hi: 0.65, k: 19, n: 1019, dir: 'up' },
    },
    re: { // still face → reunion (Table 4)
      pos: { d: 0.75, lo: 0.62, hi: 0.87, k: 33, n: 1196, dir: 'up' },
      gaze: { d: 0.71, lo: 0.51, hi: 0.91, k: 31, n: 1007, dir: 'up' },
      neg: { d: 0.04, lo: -0.07, hi: 0.16, k: 17, n: 956, dir: 'down' },
    },
    co: { // baseline → reunion, the carry-over (Table 5)
      pos: { d: 0.20, lo: 0.11, hi: 0.29, k: 33, n: 1245, dir: 'down' },
      gaze: { d: 0.02, lo: -0.10, hi: 0.14, k: 31, n: 1007, dir: 'down' },
      neg: { d: 0.49, lo: 0.42, hi: 0.56, k: 17, n: 1005, dir: 'up' },
    },
  };
  const CH4 = { rho: 0.5, ep: 'sf', m: 'pos' }; // ρ is unknown for most studies (Mesman 2009, Method); 0.5 is TUNED
  // share of infants whose own score moves in the published direction, if changes are normal
  const shareMoved = (d, rho) => Phi(d / Math.sqrt(2 * (1 - rho)));
  // the same d read as two independent groups: chance a random still-face infant is below a random baseline infant
  const supIndep = d => Phi(d / Math.SQRT2);
  function stillFace(P) {
    P = Object.assign({}, CH4, P);
    const e = SF[P.ep][P.m];
    return { d: e.d, lo: e.lo, hi: e.hi, k: e.k, n: e.n, dir: e.dir, moved: shareMoved(e.d, P.rho), movedLo: shareMoved(e.lo, P.rho), movedHi: shareMoved(e.hi, P.rho), indep: supIndep(e.d), rho: P.rho };
  }

  /* ───────── ch5: mismatch and repair ───────── */
  // Tronick & Cohn 1989, Child Development 60(1): >70% of interaction time mismatched; repairs about once every 3 to 5 s
  // (rate of change 0.20–0.32 per second, Table 4); 54 mother–infant pairs at 3, 6 and 9 months, coded to 0.25 s.
  const TC = { matched: 0.30, rateLo: 0.20, rateHi: 0.32, rate: 0.26, pairs: 54 };
  const fitChain = (pi, rate) => ({ a: rate / (1 - pi), b: rate / pi });
  const CH5 = Object.assign({ secs: 120 }, fitChain(TC.matched, TC.rate)); // a, b per second
  function chain(P) {
    P = Object.assign({}, CH5, P);
    const pi = P.a / (P.a + P.b);
    return { a: P.a, b: P.b, pi, repairsPerMin: 60 * (1 - pi) * P.a, mismatchMean: 1 / P.a, matchMean: 1 / P.b,
      within2: 1 - Math.exp(-2 * P.a), longMis: Math.exp(-10 * P.a) };
  }
  // the share of time matched, starting mismatched, over the first t seconds (exact transient)
  function chainTransient(P, t) {
    const C = chain(P), k = C.a + C.b;
    return C.pi * (1 - Math.exp(-k * t));
  }
  // one seeded run: alternating spells with exponential lengths
  function chainRun(P, seed) {
    P = Object.assign({}, CH5, P);
    const r = rng(seed || 3), spells = [];
    let t = 0, s = 0; // start mismatched
    while (t < P.secs) {
      const rate = s ? P.b : P.a, len = rate > 0 ? -Math.log(1 - r()) / rate : Infinity;
      spells.push({ s, t0: t, t1: Math.min(P.secs, t + len) }); t += len; s = 1 - s;
    }
    let on = 0, rep = 0;
    for (const sp of spells) { if (sp.s) on += sp.t1 - sp.t0; }
    for (let i = 1; i < spells.length; i++) if (spells[i].s === 1) rep++;
    return { spells, share: on / P.secs, repairs: rep };
  }

  /* ───────── ch6: twins ───────── */
  // Gagne & Goldsmith 2011, Developmental Science 14(1), Table 3 (intraclass correlations) and Tables 5 and 7
  // (model estimates). Madison, Wisconsin twin sample; laboratory (Lab-TAB) and parent ratings.
  const TWIN = {
    lab36: { mz: 0.56, dz: 0.41, fit: { a: 0.32, c: 0.23, e: 0.45 } },
    lab12: { mz: 0.38, dz: 0.17, fit: { a: 0.38, c: 0, e: 0.62 } },
    par36: { mz: 0.35, dz: 0.28, fit: { a: 0.45, c: 0, e: 0.56 } },
    par12: { mz: 0.62, dz: 0.43, fit: { a: 0.72, c: 0, e: 0.28 } },
    ic36: { mz: 0.67, dz: 0.21, fit: { a: 0.63, c: 0, e: 0.37 } },
  };
  const falconer = (mz, dz) => ({ a: 2 * (mz - dz), c: 2 * dz - mz, e: 1 - mz, ok: dz >= mz / 2 && dz <= mz });

  /* ───────── ch7: who drives whom ───────── */
  // Illustrative standardised correlations (TUNED in the range of the cited longitudinal studies, BRIEF.md): the child's
  // reactivity T with parents' unsupportive reactions H (tTH) and with later outbursts O (tTO), plus a direct path β from
  // H to O. With H = tTH·T + e_H and O = tTO·T + β·H + e_O (unit variances), r(H, O) = β + tTH·tTO and r(T, O) = tTO + β·tTH.
  // Default raw r(H, O) = 0.05 + 0.3 × 0.4 = 0.17, near the pooled r = .18 of nonsupportive emotion socialisation with
  // internalising problems (Brumariu et al. 2025, k = 47).
  const CH7 = { tTH: 0.3, tTO: 0.4, beta: 0.05, n: 400 };
  const META = { nonsupInt: 0.18, supInt: -0.06, esbConcurrent: -0.08, esbProspective: -0.11, irrInt: 0.21, irrExt: 0.24 };
  function corrs(P) {
    P = Object.assign({}, CH7, P);
    const rTH = P.tTH, rHO = P.beta + P.tTH * P.tTO, rTO = P.tTO + P.beta * P.tTH;
    const partial = (rHO - rTH * rTO) / Math.sqrt((1 - rTH * rTH) * (1 - rTO * rTO));
    const varO = P.tTO * P.tTO + P.beta * P.beta + 2 * P.tTO * P.beta * P.tTH; // explained part; must stay below 1
    return { rTH, rHO, rTO, partial, valid: varO < 1 && Math.abs(rTH) < 1, share: rHO !== 0 ? (rHO - P.beta) / rHO : 0 };
  }
  // a seeded cohort drawn from the same equations (for the scatter), and its sample statistics
  function cohort(P, seed) {
    P = Object.assign({}, CH7, P);
    const r = rng(seed || 11), pts = [];
    const sdH = Math.sqrt(Math.max(1e-9, 1 - P.tTH * P.tTH));
    const varO = P.tTO * P.tTO + P.beta * P.beta + 2 * P.tTO * P.beta * P.tTH, sdO = Math.sqrt(Math.max(1e-9, 1 - varO));
    for (let i = 0; i < P.n; i++) {
      const T = gauss(r), H = P.tTH * T + sdH * gauss(r), O = P.tTO * T + P.beta * H + sdO * gauss(r);
      pts.push({ T, H, O });
    }
    return pts;
  }
  function sampleCorr(xs, ys) {
    const n = xs.length; let mx = 0, my = 0; for (let i = 0; i < n; i++) { mx += xs[i]; my += ys[i]; } mx /= n; my /= n;
    let sxy = 0, sxx = 0, syy = 0; for (let i = 0; i < n; i++) { const dx = xs[i] - mx, dy = ys[i] - my; sxy += dx * dy; sxx += dx * dx; syy += dy * dy; }
    return sxy / Math.sqrt(sxx * syy);
  }

  return {
    rng, gauss, fmt, clamp, Phi, PhiInv,
    POT, QIU, BEL, WAK, NAP, META, Z75, CH2, durFit, durCdf, durSurv, durPdf, maxBelow, countAbove, durBins,
    SF, CH4, shareMoved, supIndep, stillFace,
    TC, fitChain, CH5, chain, chainTransient, chainRun,
    TWIN, falconer,
    CH7, corrs, cohort, sampleCorr,
  };
});
