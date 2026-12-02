/* How a Crisis Spreads: the page's models as pure functions (UMD: window.CrisisModels in the page, module.exports in node).
   Every number the prose states is recomputed from here by bindings.cjs and pinned by tests/models.cjs.
   Nothing here is random. */
(function (root, factory) {
  const M = factory();
  if (typeof module === 'object' && module.exports) module.exports = M;
  else root.CrisisModels = M;
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';

function fmt(x, d, lang) {
  if (x == null || !isFinite(x)) return '—';
  const s = Math.abs(x).toFixed(d == null ? 0 : d);
  const [i, f] = s.split('.');
  const ii = i.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  const neg = x < 0 && Number(s) !== 0;
  return (neg ? '−' : '') + ii + (f ? '.' + f : '');
}
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

/* ───────── real-world figures (dated, sourced in BRIEF.md and the footer) ───────── */
const FACTS = {
  gmHaircutPeak: 50,        // Gorton & Metrick: repo haircut index (ex-Treasuries) "nearly 50 percent" late 2008, from ~0 early 2007
  gmRepoTn: 12,             // Gorton & Metrick: repo market "may be about $12 trillion" (with double counting)
  gmBankTn: 10,             // vs total US banking assets ~$10 trillion
  boe: { gilt30Rise: 130, days: 3, multiple: 3, buy: 19.3, conv: 12.1, il: 7.2, bidAskBefore: 0.5, bidAskPeak: 2.5, resil: 250, resilDecLo: 300, resilDecHi: 400, cutBp: 100 },
  hk2020: { tsyRise: 60, tsyRet: -4.9, stocks: -19.3, foreignSales: 311, fedLong: 419, billsBought: 266 },
  nyfed2020: { tsy: 1.77, mbs: 892, minDirective: 500 },  // US$ tn / bn, 13 Mar–31 Jul 2020
  fsb2025: { nbfi: 256.8, share: 51, nbfiGrowth: 9.4, bankGrowth: 4.7, ofi: 169.4, ofiGrowth: 11, narrow: 76.3, narrowGrowth: 12, narrowShare: 15.4 },
  ofr2026: { hfCash: 2.0, share: 7, marketable: 28.9, shortFut: 1.4, basisLo: 350, basisHi: 1.5 },
  fedMay2026: { bankCommit: 2.6 },
  imf2026: { hfAssets: 13, multiple: 3 },
  bis2025: { futShort: 1060, swapQ124: 281, swapQ225: 631 }   // BIS QR box, 8 Dec 2025: US$ bn
};

/* ───────── normal distribution ───────── */
function erf(x) { // Abramowitz–Stegun 7.1.26 is too coarse for tests; use a series/continued fraction via erfc
  const t = 1 / (1 + 0.5 * Math.abs(x));
  const y = 1 - t * Math.exp(-x * x - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 +
    t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277)))))))));
  return x >= 0 ? y : -y;
}
const Phi = x => 0.5 * (1 + erf(x / Math.SQRT2));
function PhiInv(p) { // Acklam, then one Newton step
  if (p <= 0) return -Infinity; if (p >= 1) return Infinity;
  const a = [-3.969683028665376e+01, 2.209460984245205e+02, -2.759285104469687e+02, 1.383577518672690e+02, -3.066479806614716e+01, 2.506628277459239e+00];
  const b = [-5.447609879822406e+01, 1.615858368580409e+02, -1.556989798598866e+02, 6.680131188771972e+01, -1.328068155288572e+01];
  const c = [-7.784894002430293e-03, -3.223964580411365e-01, -2.400758277161838e+00, -2.549732539343734e+00, 4.374664141464968e+00, 2.938163982698783e+00];
  const d = [7.784695709041462e-03, 3.224671290700398e-01, 2.445134137142996e+00, 3.754408661907416e+00];
  const pl = 0.02425; let q, r, x;
  if (p < pl) { q = Math.sqrt(-2 * Math.log(p)); x = (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
  else if (p <= 1 - pl) { q = p - 0.5; r = q * q; x = (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1); }
  else { q = Math.sqrt(-2 * Math.log(1 - p)); x = -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
  const e = Phi(x) - p, u = e * Math.sqrt(2 * Math.PI) * Math.exp(x * x / 2);
  return x - u / (1 + x * u / 2);
}

/* ═════ ch2 repo: haircut h → max leverage 1/h ═════ */
function repo(price, hPct) {
  const cash = price * (1 - hPct / 100);
  return { cash, own: price - cash, maxLev: 100 / hPct };
}

/* ═════ ch3 haircut spiral ═════
   Dealer: q0 = 100 units at P0 = 1, repo debt D0 = 98 (at the 2% haircut limit), equity 2.
   The haircut rises to h. Selling S units moves the price to P(S) = e^(−κS), κ = b/10⁴ (b = bp per unit = per 1% of holdings).
   Proceeds ∫₀^S P = (1 − e^(−κS))/κ repay debt. Constraint: debt ≤ (1 − h)·(remaining holdings at market).
   Rounds: S_{n+1} = q0 − E(S_n)/(h·P(S_n)) from S_0 = 0 (monotone). Fails when equity reaches 0 or holdings run out. */
const SPIRAL_DEFAULT = { h: 4, b: 2, mu: 0 };   // mu: margin spiral, haircut points added per 1% price fall
function spiralState(S, kappa, q0, D0) {
  const P = Math.exp(-kappa * S);
  const proceeds = kappa > 0 ? (1 - P) / kappa : S;
  const debt = D0 - proceeds, hold = (q0 - S) * P;
  return { S, P, proceeds, debt, hold, E: hold - debt };
}
function spiral(o) {
  const P0 = Object.assign({}, SPIRAL_DEFAULT, o), kappa = P0.b / 1e4, q0 = 100, D0 = 98;
  const hOf = P => Math.min(1, (P0.h + P0.mu * (1 - P) * 100) / 100);
  const rounds = [spiralState(0, kappa, q0, D0)];
  let S = 0, failed = false;
  for (let n = 0; n < 400; n++) {
    const st = rounds[rounds.length - 1];
    if (st.E <= 1e-9) { failed = true; break; }
    const next = q0 - st.E / (hOf(st.P) * st.P);
    if (next >= q0) { failed = true; rounds.push(spiralState(q0, kappa, q0, D0)); break; }
    if (next - S < 1e-9) break;
    S = next; rounds.push(spiralState(S, kappa, q0, D0));
  }
  const last = rounds[rounds.length - 1];
  if (last.E <= 1e-9) failed = true;
  const naive = q0 - 2 / (P0.h / 100);   // with κ = 0: A − E/h
  return { h: P0.h, b: P0.b, mu: P0.mu, rounds, S: last.S, P: last.P, E: Math.max(0, last.E), failed, naive, mult: last.S / naive, hEnd: hOf(last.P) * 100,
    priceDrop: (1 - last.P) * 100, eqLost: (2 - Math.max(0, last.E)) / 2 * 100, nRounds: rounds.length - 1 };
}
// smallest b (bp per unit, 0.01 steps) at which the dealer fails, for a given haircut
function spiralCritical(hPct, mu) {
  let lo = 0, hi = 50;
  if (!spiral({ h: hPct, b: hi, mu: mu || 0 }).failed) return Infinity;
  for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (spiral({ h: hPct, b: m, mu: mu || 0 }).failed) hi = m; else lo = m; }
  return hi;
}

/* ═════ ch4 leverage targeting (Adrian–Shin) ═════
   One asset, outside demand: log P = log V + λ(q − 1). Three holders, each starting with q = 1 unit at P = V = 1:
   - passive: holds q = 1;
   - leverage targeter: keeps assets/equity = L, so q = L·(q_prev·P − D_prev)/P, debt changes by the trade;
   - rebalancer: keeps half its wealth in the asset (no debt), so it sells after rises and buys after falls.
   Each period the price clears the fixed point in P (bisection). V rises 1%/period for 5 periods, then falls 1%/period for 5. */
const LEV_DEFAULT = { L: 5, lam: 5 };   // λ in % per unit
function vPath() { const v = [1]; for (let t = 1; t <= 5; t++) v.push(v[t - 1] * 1.01); for (let t = 6; t <= 10; t++) v.push(v[t - 1] * 0.99); return v; }
function levRun(type, o) {
  const P0 = Object.assign({}, LEV_DEFAULT, o), L = P0.L, lam = P0.lam / 100, V = vPath();
  let q = 1, D = type === 'target' ? 1 - 1 / L : 0, cash = 1;   // rebalancer: wealth 2, half in asset
  const P = [1], Q = [1];
  let dead = false;
  for (let t = 1; t < V.length; t++) {
    const qOf = p => {
      if (dead || type === 'passive') return q;
      if (type === 'target') { const E = q * p - D; return E <= 0 ? 0 : L * E / p; }
      return 0.5 * (q * p + cash) / p;
    };
    const f = p => Math.log(p) - Math.log(V[t]) - lam * (qOf(p) - 1);
    let lo = 1e-3, hi = 100;
    for (let i = 0; i < 100; i++) { const m = Math.sqrt(lo * hi); if (f(m) > 0) hi = m; else lo = m; }
    const p = Math.sqrt(lo * hi), qn = qOf(p);
    if (type === 'target') { D += (qn - q) * p; if (qn * p - D <= 1e-12) dead = true; }
    if (type === 'rebal') cash -= (qn - q) * p;
    q = qn; P.push(p); Q.push(q);
  }
  return { type, V, P, Q, dead };
}
function levCompare(o) {
  const out = {};
  for (const ty of ['passive', 'target', 'rebal']) {
    const r = levRun(ty, o), peak = Math.max(...r.P), end = r.P[r.P.length - 1];
    out[ty] = Object.assign(r, { peak, end, upPct: (peak - 1) * 100, fallPct: (1 - end / peak) * 100 });
  }
  const V = vPath(), vPeak = Math.max(...V);
  out.V = V; out.vUp = (vPeak - 1) * 100; out.vFall = (1 - V[V.length - 1] / vPeak) * 100;
  const P0 = Object.assign({}, LEV_DEFAULT, o);
  out.gain = P0.lam / 100 * (P0.L - 1); out.amp = out.gain < 1 ? 1 / (1 - out.gain) : Infinity;
  return out;
}

/* ═════ ch5 common holdings (Greenwood–Landier–Thesmar 2015 style) ═════
   5 funds × 5 assets. Fund i: assets 100, leverage A/E = L (equity 100/L). Weights m_i = (1−ω)·e_i + ω·(1/5).
   Shock: asset 0 falls by f%. Each round, every fund sells (L − 1) × its loss (back to its leverage target),
   pro rata to its weights; a fund whose equity reaches 0 sells everything once. Asset k's price falls by
   ℓ × (units sold of k)/depth, depth = 1000 per asset. Rounds until sales stop (or 60 rounds). */
const CH_DEFAULT = { omega: 50, f: 5, L: 10, ell: 10 };   // ω %, shock %, leverage, ℓ in % price fall per 100 units sold
function commonHoldings(o) {
  const P0 = Object.assign({}, CH_DEFAULT, o), N = 5, w = P0.omega / 100, L = P0.L, ell = P0.ell / 100 / 100;
  const m = [...Array(N)].map((_, i) => [...Array(N)].map((_, k) => (1 - w) * (i === k ? 1 : 0) + w / N));
  const hold = m.map(r => r.map(x => 100 * x));     // value held, at current prices
  const E = Array(N).fill(100 / L), dead = Array(N).fill(false);
  const price = Array(N).fill(1);
  let ret = Array(N).fill(0); ret[0] = -P0.f / 100;
  const firstLoss = Array(N).fill(0), totalLoss = Array(N).fill(0);
  let totalSales = 0, rounds = 0;
  for (let r = 0; r < 60; r++) {
    const sales = Array(N).fill(0);   // value sold per asset this round
    let any = false;
    for (let i = 0; i < N; i++) {
      if (dead[i]) { for (let k = 0; k < N; k++) hold[i][k] *= (1 + ret[k]); continue; }
      let loss = 0;
      for (let k = 0; k < N; k++) { const dl = -hold[i][k] * ret[k]; loss += dl; hold[i][k] *= (1 + ret[k]); }
      if (r === 0) firstLoss[i] = loss;
      totalLoss[i] += loss; E[i] -= loss;
      const A = hold[i].reduce((s, x) => s + x, 0);
      let sell;
      if (E[i] <= 1e-9) { dead[i] = true; sell = A; }
      else sell = clamp(A - L * E[i], 0, A);
      if (sell > 1e-9) { any = true; for (let k = 0; k < N; k++) { const s = A > 0 ? sell * hold[i][k] / A : 0; sales[k] += s; hold[i][k] -= s; } }
    }
    totalSales += sales.reduce((s, x) => s + x, 0);
    ret = sales.map(s => -ell * s);
    ret.forEach((x, k) => { price[k] *= (1 + x); });
    rounds = r + 1;
    if (!any || sales.every(s => s < 1e-6)) break;
  }
  const bystanderLoss = totalLoss.slice(1).reduce((s, x) => s + x, 0);
  return { P: P0, dead, nDead: dead.filter(Boolean).length, deadOthers: dead.slice(1).filter(Boolean).length, price, totalSales, totalLoss, bystanderLoss, firstLoss, rounds,
    E, minPricePct: (1 - Math.min(...price)) * 100 };
}

/* ═════ ch6 LDI collateral spiral (stylised, not calibrated) ═════
   Funds hold gilt exposure X = L·NAV with duration Dur. A yield rise dy (bp) costs X·Dur·dy/10⁴.
   To get back to leverage L, funds sell (L(1 − ρ) − 1)·loss of gilts (ρ = share of the loss the pension
   schemes top up in time). Sales raise yields by κ bp per unit sold. A buyer of last resort absorbs up to
   `cap` units of sales per round. Rounds until the extra move is < 0.01 bp (or the funds' NAV is gone). */
const LDI_DEFAULT = { shock: 50, L: 3, rho: 20, kappa: 1, cap: 10, cb: false };
function ldi(o) {
  const P0 = Object.assign({}, LDI_DEFAULT, o), L = P0.L, rho = P0.rho / 100, Dur = 20, cap = P0.cb ? P0.cap : 0;
  let NAV = 100, X = L * NAV, dy = P0.shock, total = 0, sold = 0, cbBought = 0, failed = false;
  const path = [0];
  let r = 0;
  for (; r < 200; r++) {
    total += dy; path.push(total);
    const loss = X * Dur * dy / 1e4;
    NAV -= loss; X -= loss;
    if (NAV <= 0) { failed = true; break; }
    NAV += rho * loss;     // top-up (cash, posted as collateral)
    const sale = Math.max(0, X - L * NAV);
    X -= sale; sold += sale;
    const absorbed = Math.min(cap, sale); cbBought += absorbed;
    dy = P0.kappa * (sale - absorbed);
    if (dy < 0.01) break;
  }
  const g = P0.kappa * Math.max(0, L * (1 - rho) - 1) * L * 100 * Dur / 1e4;   // first-round gain, bp per bp: sale = (L(1−ρ) − 1)·loss
  return { P: P0, total, path, sold, cbBought, failed, NAV, rounds: r + 1, gain: g, amp: total / P0.shock };
}

/* ═════ ch7 Eisenberg–Noe clearing on 10 banks ═════
   Bank i: outside assets a = v + e, senior outside debt v, interbank debt y owed in shares Π_ij.
   Clearing vector p_i = min(y, max(0, a_i + Σ_j Π_ji p_j − v)) by fixed-point iteration from p = y
   (the greatest clearing vector). Shock: bank 0's outside assets fall by s.
   Networks: ring (i owes i+1), complete (y/9 to each other bank), clusters (two complete groups of five,
   each bank owes a share δ of its interbank debt to the other group). */
const EN_DEFAULT = { s: 6, net: 'complete', e: 1, y: 10, v: 10, delta: 2 };   // δ in %
function enMatrix(net, N, delta) {
  const Pi = [...Array(N)].map(() => Array(N).fill(0));
  for (let i = 0; i < N; i++) {
    if (net === 'ring') Pi[i][(i + 1) % N] = 1;
    else if (net === 'complete') for (let j = 0; j < N; j++) { if (j !== i) Pi[i][j] = 1 / (N - 1); }
    else { // clusters 0–4, 5–9
      const g = i < N / 2 ? 0 : 1, half = N / 2;
      for (let j = 0; j < N; j++) {
        if (j === i) continue;
        const gj = j < half ? 0 : 1;
        Pi[i][j] = gj === g ? (1 - delta) / (half - 1) : delta / half;
      }
    }
  }
  return Pi;
}
function eisenbergNoe(o) {
  const P0 = Object.assign({}, EN_DEFAULT, o), N = 10, y = P0.y, v = P0.v, delta = P0.delta / 100;
  const Pi = enMatrix(P0.net, N, delta);
  const a = Array(N).fill(v + P0.e); a[0] -= P0.s;
  let p = Array(N).fill(y), it = 0;
  for (; it < 2000; it++) {
    const np = p.map((_, i) => { let inflow = 0; for (let j = 0; j < N; j++) inflow += Pi[j][i] * p[j]; return clamp(a[i] + inflow - v, 0, y); });
    const diff = Math.max(...np.map((x, i) => Math.abs(x - p[i])));
    p = np; if (diff < 1e-12) break;
  }
  const def = p.map(x => x < y - 1e-9);
  const shortfall = p.map(x => y - x);
  const seniorLoss = p.map((_, i) => { let inflow = 0; for (let j = 0; j < N; j++) inflow += Pi[j][i] * p[j]; return Math.max(0, v - Math.max(0, a[i] + inflow)); });
  return { P: P0, Pi, p, def, nDef: def.filter(Boolean).length, shortfall, totalShort: shortfall.reduce((s, x) => s + x, 0), seniorLoss, iters: it };
}
function enSweep(net, o) { const out = []; for (let s = 0; s <= 30; s += 0.5) out.push([s, eisenbergNoe(Object.assign({}, o, { net, s })).nDef]); return out; }

/* ═════ ch8 Minsky classifier ═════
   Debt / annual cash flow m is lognormal across borrowers: median m0·(1 + γ)^n after n calm years, log-sd σ.
   Hedge: interest + principal (a = 1/T) covered, m ≤ 1/(r + a). Speculative: interest covered, m ≤ 1/r. Ponzi: m > 1/r. */
const MINSKY_DEFAULT = { n: 10, r: 3, m0: 3, gamma: 8, sigma: 0.7, T: 10 };
function minsky(o) {
  const P0 = Object.assign({}, MINSKY_DEFAULT, o), r = P0.r / 100, a = 1 / P0.T;
  const med = P0.m0 * Math.pow(1 + P0.gamma / 100, P0.n), mu = Math.log(med), sg = P0.sigma;
  const cdf = x => Phi((Math.log(x) - mu) / sg);
  const hedgeCut = 1 / (r + a), specCut = 1 / r;
  const hedge = cdf(hedgeCut), spec = cdf(specCut) - hedge, ponzi = 1 - cdf(specCut);
  return { P: P0, med, hedgeCut, specCut, hedge: hedge * 100, spec: spec * 100, ponzi: ponzi * 100, mu, sg };
}
// VaR-style haircut: h = z·σ·√(10/250), z = 2.33 (99%), 10-day horizon
function varHaircut(volPct) { const h = 2.33 * volPct * Math.sqrt(10 / 250); return { h, maxLev: 100 / h }; }

/* ═════ ch9 tranches on a large pool (Vasicek) ═════
   Default fraction given the common factor Z: X(Z) = Φ((Φ⁻¹(p) − √ρ·Z)/√(1−ρ)); pool loss = LGD·X.
   Tranches by pool loss: equity 0–5%, mezzanine 5–15%, senior 15–100%. */
const TR_DEFAULT = { p: 2, rho: 10, lgd: 60 };
const TRANCHES = [[0, 5], [5, 15], [15, 100]];
function tranches(o) {
  const P0 = Object.assign({}, TR_DEFAULT, o), p = P0.p / 100, rho = Math.max(1e-6, P0.rho / 100), lgd = P0.lgd / 100;
  const k = PhiInv(p), sr = Math.sqrt(rho), s1 = Math.sqrt(1 - rho);
  const X = z => Phi((k - sr * z) / s1);
  // P(pool loss > x)
  const exceed = x => (x >= lgd ? 0 : Phi((k - s1 * PhiInv(x / lgd)) / sr));
  // expected tranche loss by Gauss quadrature (midpoint on z in [−8, 8], 4000 steps)
  const n = 4000, z0 = -8, dz = 16 / n, el = TRANCHES.map(() => 0);
  let mean = 0;
  for (let i = 0; i < n; i++) {
    const z = z0 + (i + 0.5) * dz, wgt = Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI) * dz, Lz = lgd * X(z);
    mean += wgt * Lz;
    TRANCHES.forEach(([lo, hi], j) => { const a = lo / 100, b = hi / 100; el[j] += wgt * clamp(Lz - a, 0, b - a) / (b - a); });
  }
  return { P: P0, mean: mean * 100, el: el.map(x => x * 100), pHit: TRANCHES.map(([lo]) => (lo === 0 ? (p > 0 ? 100 : 0) : exceed(lo / 100) * 100)), exceed, X, lgd };
}

return { fmt, clamp, FACTS, Phi, PhiInv, repo, SPIRAL_DEFAULT, spiral, spiralCritical, LEV_DEFAULT, vPath, levRun, levCompare,
  CH_DEFAULT, commonHoldings, LDI_DEFAULT, ldi, EN_DEFAULT, enMatrix, eisenbergNoe, enSweep, MINSKY_DEFAULT, minsky, varHaircut,
  TR_DEFAULT, TRANCHES, tranches };
});
