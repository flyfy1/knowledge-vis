/* How to read a medical study: the page's models. Every model is an exact calculation unless it says "sample".
   - ch2  healthy users and reverse causation. Three strata: health-conscious (share ph), others, and people already ill
          at the start (share s, taken out of the other two in proportion). Taking a supplement depends on the stratum
          (q1, q0, qs); death over follow-up is m_stratum × (rr if taking). The researcher sees only a proxy Z of the
          health-conscious trait, right with probability acc, and nothing of the illness. Crude risk ratio, the
          Mantel–Haenszel risk ratio within the two Z strata ("adjusted"), and the randomised risk ratio (= rr) are all
          computed from expected counts.
   - ch3  number needed to treat. Baseline risk b over the trial period, relative risk reduction r: ARR = b·r,
          NNT = 1/ARR. A fixed absolute serious harm h gives NNH = 1/h and a crossover baseline b* = h/r.
   - ch4  surrogate endpoints. A drug moves the marker by Δ units; observational data say each unit lowers the risk of
          the outcome by a fraction f, so the surrogate predicts RR = (1 − f)^Δ. Only a share c of that link is causal,
          and the drug has an off-target effect h on the outcome: actual RR = (1 − f)^(cΔ) · h.
   - ch5  lead time and overdiagnosis. Without screening a cancer is found at symptoms and the patient lives
          S ~ Exponential(mean μ) years after diagnosis. Screening finds it L ~ Uniform(0, a) years earlier and, unless
          a share k is cured by the earlier treatment, death comes on the same day. Screening also finds o indolent
          tumours per progressive one, which never kill. Five-year survival from diagnosis: e^(−5/μ) without screening;
          ((1 − k)·P(S + L > 5) + k + o)/(1 + o) with it, P(S + L > 5) in closed form.
   - ch6  subgroups. A two-arm trial (N per arm, control risk p0, true RR the same in every subgroup) is cut into K
          equal subgroups. The log risk ratio of each has SE = SE_all·√K; the share whose 95% interval includes 1,
          and the share whose point estimate points the wrong way, are normal probabilities. With no effect at all the
          chance that at least one subgroup is "significant" is 1 − 0.95^K. The forest of K subgroups is a sample.
   - ch7  meta-analysis and the file drawer. Trials of a true log RR θ (between-trial SD τ) with n per arm from a
          fixed list; control risk p0. Inverse-variance fixed-effect pooling (and Cochran's Q, I²) on a seeded set of
          trials; trials that show significant benefit are always published, the rest with probability q. The long-run
          pooled estimate of the published trials is exact (truncated-normal moments per trial size).
   Parameters are illustrative unless a comment names a source; BRIEF.md lists the sources.
   UMD: window.EvidenceModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.EvidenceModels = factory();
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
  const phi = x => Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI);
  function Phi(x) { // erfc by the Numerical Recipes Chebyshev fit (fractional error < 1.2e-7)
    const z = Math.abs(x) / Math.SQRT2, t = 1 / (1 + 0.5 * z);
    const r = t * Math.exp(-z * z - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277)))))))));
    return x >= 0 ? 1 - r / 2 : r / 2;
  }
  const Z95 = 1.959964;
  // SE of a log risk ratio for two arms of n with risks p1 and p0 (expected counts)
  const seLogRR = (n, p1, p0) => Math.sqrt((1 - p1) / (n * p1) + (1 - p0) / (n * p0));
  const pTwo = z => 2 * (1 - Phi(Math.abs(z)));

  /* ───────── ch2: healthy users, residual confounding, reverse causation ───────── */
  const CH2 = { ph: 0.4, q1: 0.6, q0: 0.2, m1: 0.06, m0: 0.12, rr: 1, acc: 0.8, s: 0, qs: 0.05, ms: 0.4 };
  function healthyUser(P) {
    P = Object.assign({}, CH2, P);
    const strata = [ // weight, P(take), death risk, P(Z = 1)
      { w: (1 - P.s) * P.ph, q: P.q1, m: P.m1, z1: P.acc },
      { w: (1 - P.s) * (1 - P.ph), q: P.q0, m: P.m0, z1: 1 - P.acc },
      { w: P.s, q: P.qs, m: P.ms, z1: 1 - P.acc },
    ];
    // expected counts per Z stratum: takers n1, their deaths a; non-takers n0, deaths c
    const Zs = [0, 1].map(() => ({ n1: 0, a: 0, n0: 0, c: 0 }));
    for (const S of strata) {
      for (const z of [0, 1]) {
        const wz = S.w * (z ? S.z1 : 1 - S.z1), C = Zs[z];
        C.n1 += wz * S.q; C.a += wz * S.q * S.m * P.rr;
        C.n0 += wz * (1 - S.q); C.c += wz * (1 - S.q) * S.m;
      }
    }
    const n1 = Zs[0].n1 + Zs[1].n1, a = Zs[0].a + Zs[1].a, n0 = Zs[0].n0 + Zs[1].n0, c = Zs[0].c + Zs[1].c;
    const crude = (a / n1) / (c / n0);
    let num = 0, den = 0;
    for (const C of Zs) { const N = C.n1 + C.n0; if (N <= 0) continue; num += C.a * C.n0 / N; den += C.c * C.n1 / N; }
    const adjusted = num / den;
    return { takers: n1, riskT: a / n1, riskU: c / n0, crude, adjusted, randomised: P.rr };
  }
  // a seeded crowd of 400 people for the picture: stratum, taking, dying (sample; the readouts use healthyUser)
  function crowd(P, N, seed) {
    P = Object.assign({}, CH2, P);
    const r = rng(seed || 11), out = [];
    for (let i = 0; i < N; i++) {
      const u = r();
      const st = u < P.s ? 2 : (u - P.s) / (1 - P.s || 1) < P.ph ? 1 : 0;
      const q = st === 2 ? P.qs : st === 1 ? P.q1 : P.q0, m = st === 2 ? P.ms : st === 1 ? P.m1 : P.m0;
      const take = r() < q, die = r() < m * (take ? P.rr : 1);
      out.push({ st, take, die });
    }
    return out;
  }

  /* ───────── ch3: number needed to treat ───────── */
  const CH3 = { b: 0.05, r: 0.3, h: 0.005 };
  function nnt(P) {
    P = Object.assign({}, CH3, P);
    const arr = P.b * P.r;
    return { arr, treated: P.b * (1 - P.r), nnt: arr > 0 ? 1 / arr : Infinity, nnh: P.h > 0 ? 1 / P.h : Infinity, cross: P.r > 0 ? P.h / P.r : Infinity, net: arr - P.h };
  }

  /* ───────── ch4: surrogate endpoints ───────── */
  // f: about a fifth fewer major vascular events per 1 mmol/L lower LDL (CTT Collaboration 2010, rounded)
  const CH4 = { b: 0.1, f: 0.2, d: 1, c: 1, h: 1 };
  function surrogate(P) {
    P = Object.assign({}, CH4, P);
    const pred = Math.pow(1 - P.f, P.d), act = Math.pow(1 - P.f, P.c * P.d) * P.h;
    return { pred, act, evPred: P.b * pred, evAct: P.b * act, evBase: P.b };
  }

  /* ───────── ch5: lead time and overdiagnosis ───────── */
  const CH5 = { mu: 4, a: 4, o: 0.3, k: 0, T: 5 };
  // P(S + L > T), S ~ Exp(mean mu), L ~ U(0, a)
  function pLead(mu, a, T) {
    if (a <= 0) return Math.exp(-T / mu);
    if (a <= T) return (mu / a) * (Math.exp(-(T - a) / mu) - Math.exp(-T / mu));
    return (mu / a) * (1 - Math.exp(-T / mu)) + (a - T) / a;
  }
  function leadTime(P) {
    P = Object.assign({}, CH5, P);
    const s0 = Math.exp(-P.T / P.mu), pl = pLead(P.mu, P.a, P.T);
    const s1 = ((1 - P.k) * pl + P.k + P.o) / (1 + P.o);
    return { s0, s1, pl, dx0: 100, dx1: 100 * (1 + P.o), deaths0: 100, deaths1: 100 * (1 - P.k), lead: P.a / 2 };
  }
  // seeded patient timelines for the picture (sample)
  function patients(P, N, seed) {
    P = Object.assign({}, CH5, P);
    const r = rng(seed || 21), out = [];
    for (let i = 0; i < N; i++) {
      const sym = 1 + r() * 3, S = -P.mu * Math.log(1 - r()), L = r() * P.a;
      out.push({ sym, death: sym + S, screen: Math.max(0, sym - L) });
    }
    return out;
  }

  /* ───────── ch6: subgroups ───────── */
  const CH6 = { n: 4000, p0: 0.1, rr: 0.75, K: 12 };
  function subgroups(P) {
    P = Object.assign({}, CH6, P);
    const p1 = P.p0 * P.rr, th = Math.log(P.rr);
    const se = seLogRR(P.n, p1, P.p0), seK = se * Math.sqrt(P.K);
    const zAll = th / se, zK = th / seK;
    // share of subgroups whose 95% interval excludes 1 on the benefit side (and on either side)
    const sigBen = Phi(-Z95 - zK), sigHarm = 1 - Phi(Z95 - zK);
    return {
      se, seK, zAll, pAll: pTwo(zAll), loAll: Math.exp(th - Z95 * se), hiAll: Math.exp(th + Z95 * se),
      sig: sigBen + sigHarm, nonsig: 1 - sigBen - sigHarm, wrongWay: P.rr < 1 ? Phi(zK) : P.rr > 1 ? 1 - Phi(zK) : 0.5,
      expNonsig: P.K * (1 - sigBen - sigHarm), expWrong: P.K * (P.rr < 1 ? Phi(zK) : 0.5),
      anyFalse: 1 - Math.pow(0.95, P.K),
    };
  }
  function subgroupSample(P, seed) {
    P = Object.assign({}, CH6, P);
    const S = subgroups(P), r = rng(seed || 31), th = Math.log(P.rr), out = [];
    for (let i = 0; i < P.K; i++) { const e = th + S.seK * gauss(r); out.push({ est: Math.exp(e), lo: Math.exp(e - Z95 * S.seK), hi: Math.exp(e + Z95 * S.seK), sig: Math.abs(e / S.seK) > Z95 }); }
    return out;
  }

  /* ───────── ch7: meta-analysis, forest plot, file drawer ───────── */
  const CH7 = { rr: 0.9, tau: 0, q: 0.1, p0: 0.2, ns: [30, 50, 75, 100, 150, 200, 300, 400], K: 16, seed: 68 };
  const seAt = (n, rr, p0) => seLogRR(n, p0 * rr, p0);
  function trials(P) {
    P = Object.assign({}, CH7, P);
    const r = rng(P.seed), th = Math.log(P.rr), out = [];
    for (let i = 0; i < P.K; i++) {
      const n = P.ns[Math.floor(r() * P.ns.length)], se = seAt(n, P.rr, P.p0), true_ = th + P.tau * gauss(r), d = true_ + se * gauss(r);
      const sig = d / se < -Z95, u = r();
      out.push({ n, se, d, sig, pub: sig || u < P.q });
    }
    return out;
  }
  function pool(list) {
    let W = 0, Wd = 0;
    for (const t of list) { const w = 1 / (t.se * t.se); W += w; Wd += w * t.d; }
    if (!W) return { k: 0, est: NaN, lo: NaN, hi: NaN, i2: NaN, p: NaN };
    const m = Wd / W, se = Math.sqrt(1 / W);
    let Q = 0; for (const t of list) Q += (t.d - m) * (t.d - m) / (t.se * t.se);
    const df = list.length - 1, i2 = df > 0 ? Math.max(0, (Q - df) / Q) : 0;
    return { k: list.length, logEst: m, est: Math.exp(m), lo: Math.exp(m - Z95 * se), hi: Math.exp(m + Z95 * se), i2, p: pTwo(m / se) };
  }
  // the long-run pooled estimate of the published trials: E[Σ w d 1pub] / E[Σ w 1pub] over the size list (exact)
  function drawerLongRun(P) {
    P = Object.assign({}, CH7, P);
    const th = Math.log(P.rr);
    let num = 0, den = 0, numAll = 0, denAll = 0, pubShare = 0;
    for (const n of P.ns) {
      const se = seAt(n, P.rr, P.p0), s = Math.sqrt(se * se + P.tau * P.tau), w = 1 / (se * se);
      const cut = -Z95 * se, a = (cut - th) / s, pSig = Phi(a);
      const eSig = th * pSig - s * phi(a), eAll = th; // E[d·1{d<cut}], E[d]
      const pPub = pSig + P.q * (1 - pSig), ePub = eSig + P.q * (eAll - eSig);
      num += w * ePub; den += w * pPub; numAll += w * eAll; denAll += w; pubShare += pPub / P.ns.length;
    }
    return { pub: Math.exp(num / den), all: Math.exp(numAll / denAll), share: pubShare };
  }

  return {
    rng, gauss, fmt, clamp, Phi, phi, Z95, seLogRR, pTwo,
    CH2, healthyUser, crowd,
    CH3, nnt,
    CH4, surrogate,
    CH5, pLead, leadTime, patients,
    CH6, subgroups, subgroupSample,
    CH7, seAt, trials, pool, drawerLongRun,
  };
});
