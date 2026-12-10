/* Why Index Funds Win: the page's models as pure functions (UMD: window.IndexModels in the page, module.exports in node).
   Every number the prose states is recomputed from here by bindings.cjs and pinned by tests/models.cjs.
   Closed forms where they exist; the random parts (stock draws, the thousand managers) use a seeded generator,
   so the same seed always gives the same picture and the same prose number. */
(function (root, factory) {
  const M = factory();
  if (typeof module === 'object' && module.exports) module.exports = M;
  else root.IndexModels = M;
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';

function fmt(x, d) {
  if (x == null || !isFinite(x)) return '—';
  const s = Math.abs(x).toFixed(d == null ? 0 : d);
  const [i, f] = s.split('.');
  const ii = i.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  const neg = x < 0 && Number(s) !== 0;
  return (neg ? '−' : '') + ii + (f ? '.' + f : '');
}
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

/* seeded generator (mulberry32) and a standard normal draw */
function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function gauss(R) { let u = 0; while (u === 0) u = R(); const v = R(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }

/* normal CDF (Abramowitz–Stegun 7.1.26 on erf, |error| < 1.5e-7) and its inverse (Acklam, refined by one Newton step) */
function Phi(x) {
  const z = Math.abs(x) / Math.SQRT2, t = 1 / (1 + 0.3275911 * z);
  const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-z * z);
  return x >= 0 ? 0.5 * (1 + y) : 0.5 * (1 - y);
}
function PhiInv(p) {
  const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.3577518672690, -30.66479806614716, 2.506628277459239];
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

/* ───────── real-world figures (dated, sourced in BRIEF.md and the footer) ─────────
   spiva, spivaRet20 and top10 are the same figures what-a-stock-is-worth quotes (its FRONTIER block; that essay's
   BRIEF records the source check); tests/models.cjs checks that the two pages agree. The rest are written from the
   writer's knowledge and are rounded or softened in the prose. */
const FACTS = {
  // SPIVA U.S. Scorecard Year-End 2025 (S&P DJI, data to 2025-12-31): share of active U.S. large-cap funds behind the
  // S&P 500 over 1, 3, 5, 10, 15, 20 years; 2024 one-year figure; 20-year survivorship of 760 funds.
  spiva: { h: [1, 3, 5, 10, 15, 20], large: [78.78, 66.84, 88.96, 85.59, 89.93, 92.89], prev1: 65, surv20: 34.61, n20: 760 },
  spivaRet20: { sp500: 11.00, largeEw: 8.86 },
  // RBC Wealth Management (2026-01-22): weight of the ten largest S&P 500 stocks at 2025-12-31; 2000 peak; 1990–2015 range.
  top10: { w25: 40.7, peak2000: 27, lo: 18, hi: 23 },
  // Bessembinder (2018), J. Financial Economics 129(3): four in seven CRSP common stocks since 1926 had lifetime
  // buy-and-hold returns below one-month Treasury bills; the best 4% account for the whole net wealth creation.
  bessembinder: { belowBills: 4 / 7 * 100, top: 4 },
  // Sharpe (1991), Financial Analysts Journal 47(1). Vanguard's first index fund opened 1976; SPDR (SPY) 1993.
  years: { sharpe: 1991, vanguard: 1976, spy: 1993, ff: 1993, carhart: 1997, jt: 1993, barras: 2010 }
};

/* ═════ ch2: Sharpe's arithmetic, with three holders and Pedersen's leak ═════
   Shares (percent of the market's value) held by passive funds p, professional active managers pro, and other active
   investors (individuals trading on their own) ret = 100 − p − pro. Before costs the value-weighted average excess
   return over the market is zero. Passive holders give up `recon` (percent a year) when they trade at index changes;
   that is a transfer to active holders, credited here to the professionals. Other active investors earn a gross
   alpha `retA` (negative = they lose to the professionals before costs). The professionals' gross alpha is whatever
   keeps the sum at zero. */
const SHARPE_DEFAULT = { p: 50, pro: 40, retA: -1.5, feeP: 0.05, feePro: 1, feeRet: 0.5, recon: 0.1 };
const SHARPE_ASHARE = { p: 30, pro: 25, retA: -2, feeP: 0.2, feePro: 1.5, feeRet: 1, recon: 0.1 };
function sharpe(o) {
  o = Object.assign({}, SHARPE_DEFAULT, o || {});
  const p = clamp(o.p, 0, 100), pro = clamp(o.pro, 0.0001, 100 - p), ret = Math.max(0, 100 - p - pro);
  const gP = -o.recon, gRet = o.retA;
  const gPro = -(p * gP + ret * gRet) / pro;
  const nP = gP - o.feeP, nPro = gPro - o.feePro, nRet = gRet - o.feeRet;
  const act = pro + ret;
  const gAct = act > 0 ? (pro * gPro + ret * gRet) / act : 0, nAct = act > 0 ? (pro * nPro + ret * nRet) / act : 0;
  const sum = p * gP + pro * gPro + ret * gRet;              // must be zero: the market is everyone
  return { p, pro, ret, gP, gPro, gRet, nP, nPro, nRet, gAct, nAct, sum, gap: nAct - nP, proBeats: nPro > nP };
}

/* ═════ ch3: fee drag ═════
   A sum grows at r a year before costs; the fund takes f a year of the assets. After T years the investor keeps
   ((1 + r − f)/(1 + r))^T of what she would have had; the fee's share of the gain is larger still. */
const FEE_DEFAULT = { r: 7, f: 1, T: 30 };
function feeDrag(o) {
  o = Object.assign({}, FEE_DEFAULT, o || {});
  const r = o.r / 100, f = o.f / 100, T = o.T;
  const w0 = [], w1 = [];
  for (let t = 0; t <= T; t++) { w0.push(Math.pow(1 + r, t)); w1.push(Math.pow(1 + r - f, t)); }
  const W0 = w0[T], W1 = w1[T];
  const lost = (1 - W1 / W0) * 100, gainLost = W0 > 1 ? (W0 - W1) / (W0 - 1) * 100 : 0;
  let quarter = null;                                       // first year in which the fee has taken a quarter of the end value
  for (let t = 1; t <= 80; t++) if (1 - Math.pow((1 + r - f) / (1 + r), t) >= 0.25) { quarter = t; break; }
  return { w0, w1, W0, W1, lost, gainLost, quarterYear: quarter, feeShareOfReturn: o.r > 0 ? o.f / o.r * 100 : 0 };
}

/* ═════ ch4: a few stocks carry the market ═════
   Each stock's T-year growth multiple is lognormal: log multiple ~ N(mT, s²T). The drift m is set so the average
   multiple (what a buy-and-hold index of all stocks earns) is (1 + idx)^T: m = ln(1 + idx) − s²/2. Closed forms
   give the median stock, the share of stocks behind Treasury bills and the share of net wealth (above bills)
   created by the best q of stocks; a seeded draw gives the spread of N-stock portfolios. */
const SKEW_DEFAULT = { s: 40, idx: 10, T: 20, rf: 3, N: 10 };
function skew(o) {
  o = Object.assign({}, SKEW_DEFAULT, o || {});
  const s = o.s / 100, T = o.T, m = Math.log(1 + o.idx / 100) - s * s / 2, sL = s * Math.sqrt(T);
  const mean = Math.exp(m * T + sL * sL / 2), median = Math.exp(m * T), bill = Math.pow(1 + o.rf / 100, T);
  const below = Phi((Math.log(bill) - m * T) / sL) * 100;
  const topShare = q => Phi(sL - PhiInv(1 - q));             // share of total end wealth held by the best fraction q
  const netTop = q => (topShare(q) * mean - q * bill) / (mean - bill) * 100;
  return { m, sL, mean, median, bill, below, top4: topShare(0.04) * 100, netTop4: netTop(0.04),
    idxAnn: (Math.pow(mean, 1 / T) - 1) * 100, medianAnn: (Math.pow(median, 1 / T) - 1) * 100 };
}
function skewPortfolios(o, trials, seed) {
  o = Object.assign({}, SKEW_DEFAULT, o || {});
  const k = skew(o), R = rng(seed == null ? 7 : seed), N = Math.max(1, Math.round(o.N)), T = o.T;
  const mu = k.m * T, sL = k.sL, anns = [];
  let under = 0;
  for (let i = 0; i < (trials || 4000); i++) {
    let w = 0;
    for (let j = 0; j < N; j++) w += Math.exp(mu + sL * gauss(R));
    w /= N;
    if (w < k.mean) under++;
    anns.push((Math.pow(w, 1 / T) - 1) * 100);
  }
  anns.sort((a, b) => a - b);
  const q = x => anns[Math.min(anns.length - 1, Math.floor(x * anns.length))];
  return { under: under / anns.length * 100, med: q(0.5), p10: q(0.1), p90: q(0.9), anns, idxAnn: k.idxAnn };
}

/* ═════ ch5: a thousand managers ═════
   n managers; a share `skilled` (percent) of them has a true gross alpha `alpha`, the rest none. Every manager pays
   `fee` a year. Each year a manager's excess return over the index is alpha_i − fee + te·z (z standard normal,
   independent across years and managers: no common shock). With `close` on, a fund whose average excess over the
   last three years is below −closeAt is shut at the end of that year. */
const MONKEY_DEFAULT = { n: 1000, years: 10, fee: 1, te: 5, skilled: 0, alpha: 3, close: false, closeAt: 3, seed: 2026 };
function monkeysExact(o) {                                  // no-skill closed forms
  o = Object.assign({}, MONKEY_DEFAULT, o || {});
  const pBeat = Phi(-o.fee / o.te);
  return { pBeat: pBeat * 100, streak5: o.n * Math.pow(pBeat, 5), topQ4: Math.pow(0.25, 4) * 100, topQ4n: o.n * 0.25 * Math.pow(0.25, 4) };
}
function monkeys(o) {
  o = Object.assign({}, MONKEY_DEFAULT, o || {});
  const R = rng(o.seed), n = o.n, Y = o.years;
  const nSk = Math.round(n * o.skilled / 100);
  const funds = [];
  for (let i = 0; i < n; i++) funds.push({ a: i < nSk ? o.alpha : 0, x: [], alive: true, closedAt: null });
  for (let y = 0; y < Y; y++) {
    for (const f of funds) f.x.push(f.a - o.fee + o.te * gauss(R));
    if (o.close && y >= 2) for (const f of funds) if (f.alive) {
      const m3 = (f.x[y] + f.x[y - 1] + f.x[y - 2]) / 3;
      if (m3 < -o.closeAt) { f.alive = false; f.closedAt = y; }
    }
  }
  // persistence: of the top quartile in year t, the share also in the top quartile in year t + 1 (all funds ranked)
  const quart = y => { const s = funds.map((f, i) => [f.x[y], i]).sort((a, b) => b[0] - a[0]); const top = new Set(); for (let k = 0; k < n / 4; k++) top.add(s[k][1]); return top; };
  let rep = 0, cnt = 0;
  for (let y = 0; y + 1 < Y; y++) { const A = quart(y), B = quart(y + 1); A.forEach(i => { cnt++; if (B.has(i)) rep++; }); }
  // the top quartile of year 1 that stays in the top quartile in each of years 2–5
  let stay = 0; { const Q = [0, 1, 2, 3, 4].map(quart); Q[0].forEach(i => { if (Q[1].has(i) && Q[2].has(i) && Q[3].has(i) && Q[4].has(i)) stay++; }); }
  const streak5 = funds.filter(f => f.x.slice(0, 5).every(v => v > 0)).length;
  const avg = f => f.x.slice(0, f.closedAt == null ? Y : f.closedAt + 1).reduce((s, v) => s + v, 0) / (f.closedAt == null ? Y : f.closedAt + 1);
  const alive = funds.filter(f => f.alive);
  const meanAll = funds.reduce((s, f) => s + avg(f), 0) / n, meanAlive = alive.length ? alive.reduce((s, f) => s + avg(f), 0) / alive.length : NaN;
  const trailAll = funds.filter(f => !f.alive || avg(f) < 0).length / n * 100;
  const trailAlive = alive.length ? alive.filter(f => avg(f) < 0).length / alive.length * 100 : NaN;
  const skilledInStreak = funds.filter((f, i) => i < nSk && f.x.slice(0, 5).every(v => v > 0)).length;
  // scatter of year-1 against year-2 excess
  const pts = funds.map((f, i) => [f.x[0], f.x[1], i < nSk]);
  return { rep: rep / cnt * 100, stay, streak5, skilledInStreak, alive: alive.length / n * 100, meanAll, meanAlive, trailAll, trailAlive, pts, nSk };
}

/* ═════ ch6: how many years to tell skill from luck ═════
   With true alpha a and tracking error te (both percent a year), the average excess over T years has standard
   error te/√T, so its t-statistic is about a√T/te. Years for the expected t to reach t*: (t*·te/a)². Power after T
   years (one-sided): Φ(a√T/te − t*). Among many funds of which a share pi has alpha a and the rest none, the share
   of funds that clear t* and are lucky: (1 − pi)·Φ(−t*) / ((1 − pi)·Φ(−t*) + pi·power). */
const TSTAT_DEFAULT = { a: 2, te: 6, T: 20, pi: 2, t: 2 };
function tstat(o) {
  o = Object.assign({}, TSTAT_DEFAULT, o || {});
  const need = Math.pow(o.t * o.te / o.a, 2), tNow = o.a * Math.sqrt(o.T) / o.te;
  const power = Phi(tNow - o.t), falsePos = Phi(-o.t), pi = o.pi / 100;
  const lucky = (1 - pi) * falsePos / ((1 - pi) * falsePos + pi * power);
  return { need, tNow, power: power * 100, falsePos: falsePos * 100, lucky: lucky * 100 };
}

/* ═════ ch7: ETF creation-redemption arbitrage band ═════
   An ETF has underlying basket NAV `nav` (default 100) and trades at a market price `nav * (1 + prem/10000)`.
   Authorized participants (APs) face a bid-ask spread `spread` (bps) and creation/redemption basket friction
   `cost` (bps). When |prem| > spread + cost, arbitrage is profitable and pushes the market price back inside
   the band [nav*(1 - band/10000), nav*(1 + band/10000)]. */
const ETF_DEFAULT = { nav: 100, prem: 25, spread: 5, cost: 10 };
function etfBand(o) {
  o = Object.assign({}, ETF_DEFAULT, o || {});
  const bandBps = o.spread + o.cost;
  const lo = o.nav * (1 - bandBps / 10000), hi = o.nav * (1 + bandBps / 10000);
  const mkt = o.nav * (1 + o.prem / 10000);
  const excess = Math.max(0, Math.abs(o.prem) - bandBps);
  const action = o.prem > bandBps ? 'create' : (o.prem < -bandBps ? 'redeem' : 'hold');
  return { nav: o.nav, prem: o.prem, spread: o.spread, cost: o.cost, bandBps, lo, hi, mkt, excess, action };
}

return { fmt, clamp, rng, gauss, Phi, PhiInv, FACTS, SHARPE_DEFAULT, SHARPE_ASHARE, sharpe, FEE_DEFAULT, feeDrag,
  SKEW_DEFAULT, skew, skewPortfolios, MONKEY_DEFAULT, monkeysExact, monkeys, TSTAT_DEFAULT, tstat,
  ETF_DEFAULT, etfBand };
});
