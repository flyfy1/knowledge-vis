/* Why Markets Go Mad: the page's models as pure functions (UMD: window.MadModels in the page, module.exports in node).
   Every number the prose states is recomputed from here by bindings.cjs and pinned by tests/models.cjs.
   Closed forms and exact recursions only; the one random part (sample paths and cascade runs drawn in the labs)
   uses a seeded generator, so the same seed always gives the same picture. */
(function (root, factory) {
  const M = factory();
  if (typeof module === 'object' && module.exports) module.exports = M;
  else root.MadModels = M;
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

/* seeded generator (mulberry32) for drawn paths only */
function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function gauss(R) { let u = 0, v = 0; while (u === 0) u = R(); v = R(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }

/* ───────── real-world figures (dated, sourced in BRIEF.md and the footer) ───────── */
const FACTS = {
  tk1992: { alpha: 0.88, lambda: 2.25, gamma: 0.61, delta: 0.69 },              // Tversky & Kahneman 1992, medians
  odean1998: { pgr: 0.148, plr: 0.098, accounts: 10000 },                        // J Finance 53(5), Table I
  bo2000: { active: 11.4, market: 17.9, avg: 16.4, turnover: 75, households: 66465 }, // J Finance 55(2) abstract, 1991–96
  gme: { siFloat: 122.97, closeHigh: 347.51, intraday: 483, riseFromJan11: 1600 }, // SEC staff report, 14 Oct 2021
  vw: { stake: 42.6, options: 31.5, total: 74.1 },                               // Porsche, 26 Oct 2008
  ltcm: { recap: 3.625, firms: 14, own: 90 },                                    // Federal Reserve History, 23 Sep 1998
  palm: { ratio: 1.525, palm: 95.06, com3: 81.81, com3Prev: 104.13, stubPerShare: -63, stub: -22 }, // Lamont & Thaler, NBER w8302 p. 5: closes 2 Mar 2000 (US$), stub US$ bn
  gsy: { r50: 20, r100: 53, r150: 80, n150: 15, drawdown: 40 },                  // Greenwood, Shleifer & You 2019, US industries
  loss: { meta: 1.955, lo: 1.820, hi: 2.102, est: 607, art: 150, walasek: 1.31, yz: 1.07 },
  nikkei: { peak: 38915.87, peakDate: '1989-12-29', back: 39098.68, backDate: '2024-02-22' }
};

/* ═════ ch1: the rational bubble, as what-a-stock-is-worth #ch10 sets it up ═════
   P = F + b, E[b'] = (1 + r) b; with burst probability p per period a surviving bubble must grow by (1 + r)/(1 − p).
   That essay uses the survival probability π = 1 − p; r = 8 %, π = 0.9 there. */
function rationalBubble(o) {
  const r = (o && o.r != null ? o.r : 8) / 100, p = (o && o.p != null ? o.p : 10) / 100;
  const grow = (1 + r) / (1 - p) - 1;
  return { grow: grow * 100, life: 1 / p, surv10: Math.pow(1 - p, 10) * 100, size10: Math.pow(1 + grow, 10) };
}

/* ═════ ch2: Harrison–Kreps resale option ═════
   Two groups disagree about a two-state Markov chain for the dividend (0 in the bad state, 1 in the good state).
   Short sales are not allowed. Each group's own buy-and-hold value: p_i = β Q_i (d + p_i).
   Market price with resale: p(s) = β max_i Σ_s' Q_i(s, s') (d(s') + p(s')). Defaults are the textbook example
   (QuantEcon "Heterogeneous beliefs and bubbles"): β = 0.75, Q_a = [[1/2, 1/2], [2/3, 1/3]], Q_b = [[2/3, 1/3], [1/4, 3/4]].
   The disagreement slider δ moves each group's matrix between the two groups' average (δ = 0) and its own (δ = 1). */
const HK_DEFAULT = { beta: 0.75, delta: 1 };
const QA = [[1 / 2, 1 / 2], [2 / 3, 1 / 3]], QB = [[2 / 3, 1 / 3], [1 / 4, 3 / 4]], DIV = [0, 1];
function mix(A, B, w) { return A.map((row, i) => row.map((x, j) => w * x + (1 - w) * B[i][j])); }
function solve2(Q, beta) {           // p = β Q (d + p)  ⇒  (I − βQ) p = β Q d
  const a = 1 - beta * Q[0][0], b = -beta * Q[0][1], c = -beta * Q[1][0], e = 1 - beta * Q[1][1];
  const r0 = beta * (Q[0][0] * DIV[0] + Q[0][1] * DIV[1]), r1 = beta * (Q[1][0] * DIV[0] + Q[1][1] * DIV[1]);
  const det = a * e - b * c;
  return [(r0 * e - b * r1) / det, (a * r1 - c * r0) / det];
}
function harrisonKreps(o) {
  o = Object.assign({}, HK_DEFAULT, o || {});
  const avg = mix(QA, QB, 0.5), qa = mix(QA, avg, o.delta), qb = mix(QB, avg, o.delta);
  const pa = solve2(qa, o.beta), pb = solve2(qb, o.beta), pAvg = solve2(avg, o.beta);
  let p = [0, 0], it = 0;
  for (; it < 5000; it++) {
    const ev = (Q, s) => Q[s][0] * (DIV[0] + p[0]) + Q[s][1] * (DIV[1] + p[1]);
    const nx = [0, 1].map(s => o.beta * Math.max(ev(qa, s), ev(qb, s)));
    const d = Math.abs(nx[0] - p[0]) + Math.abs(nx[1] - p[1]); p = nx;
    if (d < 1e-13) break;
  }
  const own = [Math.max(pa[0], pb[0]), Math.max(pa[1], pb[1])];
  const holder = [0, 1].map(s => {
    const ev = Q => Q[s][0] * (DIV[0] + p[0]) + Q[s][1] * (DIV[1] + p[1]);
    return ev(qa) >= ev(qb) ? 'a' : 'b';
  });
  return { pa, pb, pAvg, p, own, premium: [p[0] - own[0], p[1] - own[1]], premiumPct: [100 * (p[0] / own[0] - 1), 100 * (p[1] / own[1] - 1)], holder, qa, qb };
}

/* ═════ ch3: limits to arbitrage (Shleifer–Vishny, stylised) ═════
   A fund shorts an asset that is m0 points above its value, with gross position L × equity. The mispricing moves as a
   Brownian motion with volatility σ points per √year and no drift; it closes (the fund wins) when it reaches 0, or at
   any moment with hazard λ per year (a merger completes, the index adds the stock). Investors withdraw a × every loss,
   so a widening of x points costs the fund (1 + a)·L·x % of its equity: it is forced out at a widening of
   d* = 100 / (L (1 + a)) points. P(forced out) = P(hit m0 + d* before 0, before the convergence event)
   = sinh(k m0) / sinh(k (m0 + d*)), k = √(2λ)/σ; with λ = 0 it is the gambler's-ruin ratio m0 / (m0 + d*). */
const ARB_DEFAULT = { m0: 10, L: 5, a: 1, lam: 0, sigma: 10 };
function arbRuin(o) {
  o = Object.assign({}, ARB_DEFAULT, o || {});
  const dstar = 100 / (o.L * (1 + o.a)), b = o.m0 + dstar;
  let pOut;
  if (o.lam <= 0) pOut = o.m0 / b;
  else { const k = Math.sqrt(2 * o.lam) / o.sigma; pOut = Math.sinh(k * o.m0) / Math.sinh(k * b); }
  const tMean0 = o.m0 * dstar / (o.sigma * o.sigma);          // expected time to either barrier when λ = 0 (years)
  return { dstar, barrier: b, pOut: pOut * 100, pWin: (1 - pOut) * 100, tMean0, gainIfWin: o.L * o.m0 };
}
function arbCurve(o, Ls) { return Ls.map(L => [L, arbRuin(Object.assign({}, o, { L })).pOut]); }
function arbPaths(o, n, seed) {     // drawn paths only (monthly steps, up to 5 years); not used for any stated number
  o = Object.assign({}, ARB_DEFAULT, o || {});
  const R = rng(seed || 1), dt = 1 / 52, b = arbRuin(o).barrier, out = [];
  for (let i = 0; i < n; i++) {
    let m = o.m0; const pts = [m]; let end = 'open';
    for (let t = 1; t <= 52 * 5; t++) {
      if (R() < o.lam * dt) { end = 'conv'; pts.push(0); break; }
      m += o.sigma * Math.sqrt(dt) * gauss(R);
      if (m <= 0) { end = 'conv'; pts.push(0); break; }
      if (m >= b) { end = 'out'; pts.push(b); break; }
      pts.push(m);
    }
    out.push({ pts, end });
  }
  return out;
}

/* ═════ ch4: a short squeeze as a feedback loop ═════
   Short interest S (% of the free float). After a price rise of R %, a share min(1, R/X) of the shorts have hit their
   pain point (stops and margin calls spread evenly between 0 and X %) and buy back. Buying back 1 % of the float
   lifts the price by κ %. A shock s starts it: R = s + κ S min(1, R/X). Loop gain g = κ S / X.
   Fixed point: R = s/(1 − g) if g < 1 and that is ≤ X; otherwise every short covers and R = s + κ S. */
const SQ_DEFAULT = { s: 10, S: 30, kappa: 1, X: 50 };
function squeeze(o) {
  o = Object.assign({}, SQ_DEFAULT, o || {});
  const g = o.kappa * o.S / o.X;
  let R = (g < 1 && o.s / (1 - g) <= o.X) ? o.s / (1 - g) : o.s + o.kappa * o.S;
  const rounds = [0]; let r = 0;
  for (let i = 0; i < 60; i++) { r = o.s + o.kappa * o.S * Math.min(1, r / o.X); rounds.push(r); if (Math.abs(r - R) < 1e-6) break; }
  return { g, R, covered: Math.min(1, R / o.X) * 100, all: R >= o.X - 1e-9, amp: R / o.s, rounds, shortLoss: R, longMaxLoss: 100 };
}

/* ═════ ch5: information cascade (Bikhchandani–Hirshleifer–Welch) ═════
   Two equally likely states. Each agent gets a private signal that is right with probability q, sees every earlier
   action, and acts on the posterior. Tie rule (stated in the prose): an agent whose posterior is exactly 1/2 follows
   its own signal. Then actions reveal signals until the count of revealed A minus B reaches ±2; from there everyone
   copies. Walk on d ∈ {−2,…,2}: P(wrong cascade) = (1 − q)² / (q² + (1 − q)²). */
function cascadeExact(q, n) {
  q = q / 100;
  const wrong = (1 - q) * (1 - q) / (q * q + (1 - q) * (1 - q));
  // exact distribution after n agents by dynamic programming on d (true state A)
  let P = { 0: 1 }, wrongBy = 0, rightBy = 0;
  for (let i = 0; i < (n || 0); i++) {
    const nx = {};
    for (const k in P) {
      const d = +k, pr = P[k];
      if (d >= 2 || d <= -2) { nx[d] = (nx[d] || 0) + pr; continue; }
      nx[d + 1] = (nx[d + 1] || 0) + pr * q; nx[d - 1] = (nx[d - 1] || 0) + pr * (1 - q);
    }
    P = nx;
  }
  for (const k in P) { if (+k <= -2) wrongBy += P[k]; if (+k >= 2) rightBy += P[k]; }
  // majority of all n private signals (what pooling the information would give), ties split
  let maj = 0;
  if (n) { for (let k = 0; k <= n; k++) { const pk = binom(n, k) * Math.pow(q, k) * Math.pow(1 - q, n - k); if (2 * k > n) maj += pk; else if (2 * k === n) maj += pk / 2; } }
  return { wrong: wrong * 100, right: (1 - wrong) * 100, wrongBy: wrongBy * 100, rightBy: rightBy * 100, none: (1 - wrongBy - rightBy) * 100, majority: maj * 100 };
}
function binom(n, k) { let c = 1; for (let i = 1; i <= k; i++) c = c * (n - k + i) / i; return c; }
function cascadeRun(q, n, R) {       // one sequence; true state is A. Returns actions (1 = A) and the cascade start
  q = q / 100; let d = 0; const acts = [], sig = []; let start = -1, kind = 0;
  for (let i = 0; i < n; i++) {
    const s = R() < q ? 1 : 0; sig.push(s);
    let a;
    if (d >= 2) a = 1; else if (d <= -2) a = 0; else { a = s; d += s ? 1 : -1; if (Math.abs(d) >= 2 && start < 0) { start = i + 1; kind = d > 0 ? 1 : -1; } }
    acts.push(a);
  }
  return { acts, sig, start, kind };
}
function cascadeMany(q, n, runs, seed) {
  const R = rng(seed || 7), out = []; let wrong = 0, right = 0;
  for (let i = 0; i < runs; i++) { const r = cascadeRun(q, n, R); out.push(r); if (r.kind < 0) wrong++; else if (r.kind > 0) right++; }
  return { runs: out, wrong, right, none: runs - wrong - right };
}

/* ═════ ch6: prospect theory (Tversky–Kahneman 1992) ═════
   v(x) = x^α (x ≥ 0), −λ(−x)^β (x < 0); w(p) = p^γ / (p^γ + (1 − p)^γ)^{1/γ}, γ for gains, δ for losses.
   Two-outcome mixed gamble (gain G with probability p, loss −Lo otherwise): V = w⁺(p) v(G) + w⁻(1 − p) v(−Lo). */
const PT_DEFAULT = { alpha: 0.88, beta: 0.88, lambda: 2.25, gamma: 0.61, delta: 0.69 };
function ptv(x, P) { P = P || PT_DEFAULT; return x >= 0 ? Math.pow(x, P.alpha) : -P.lambda * Math.pow(-x, P.beta); }
function ptw(p, g) { if (p <= 0) return 0; if (p >= 1) return 1; const a = Math.pow(p, g), b = Math.pow(1 - p, g); return a / Math.pow(a + b, 1 / g); }
function ptMixed(o) {
  const P = Object.assign({}, PT_DEFAULT, o || {});
  const G = o && o.G != null ? o.G : 150, Lo = o && o.Lo != null ? o.Lo : 100, p = (o && o.p != null ? o.p : 50) / 100;
  const wg = ptw(p, P.gamma), wl = ptw(1 - p, P.delta);
  const V = wg * ptv(G, P) + wl * ptv(-Lo, P);
  const EV = p * G - (1 - p) * Lo;
  // smallest gain that makes the bet acceptable (V = 0): w⁺ G^α = w⁻ λ Lo^β
  const Gstar = Math.pow(wl * P.lambda * Math.pow(Lo, P.beta) / wg, 1 / P.alpha);
  return { V, EV, accept: V >= 0, Gstar, ratio: Gstar / Lo, wg, wl };
}
function ptCE(x, p, P) {             // certainty equivalent of "x with probability p, else 0"
  P = Object.assign({}, PT_DEFAULT, P || {});
  if (x >= 0) return Math.pow(ptw(p, P.gamma), 1 / P.alpha) * x;
  return -Math.pow(ptw(p, P.delta), 1 / P.beta) * -x;
}

/* ═════ ch7: disposition effect from prospect theory, and the cost of trading ═════
   An investor bought at 100 (the reference point). The price is now P. Next period it moves to P(1 + μ ± u) with
   equal chances. She keeps the share if the prospect-theory value of holding beats selling now:
   hold = ½ v(P(1 + μ + u) − 100) + ½ v(P(1 + μ − u) − 100), sell = v(P − 100), with equal ½ weights (no probability
   weighting, so only the shape of v drives it). */
const DISP_DEFAULT = { u: 20, mu: 0 };
function disposition(P, o) {
  o = Object.assign({}, DISP_DEFAULT, o || {});
  const up = P * (1 + (o.mu + o.u) / 100) - 100, dn = P * (1 + (o.mu - o.u) / 100) - 100;
  const PP = Object.assign({}, PT_DEFAULT, o.lambda != null ? { lambda: o.lambda } : {});
  const hold = 0.5 * ptv(up, PP) + 0.5 * ptv(dn, PP), sell = ptv(P - 100, PP);
  return { hold, sell, keep: hold > sell, diff: hold - sell };
}
function dispositionScan(o) {
  const pts = []; for (let P = 50; P <= 150; P += 1) { const r = disposition(P, o); pts.push([P, r.diff, r.keep]); }
  // band of current prices where she keeps the share
  const keepPrices = pts.filter(x => x[2]).map(x => x[0]);
  // first price (scanning up from 50) at which she switches from keeping to selling, to 0.01
  let cut = null;
  for (let P = 50; P <= 150; P += 0.01) { if (!disposition(P, o).keep) { cut = P; break; } }
  const sellAbove = cut != null && pts.filter(x => x[0] >= cut + 1).every(x => !x[2]);
  return { pts, keepLo: keepPrices.length ? Math.min(...keepPrices) : null, keepHi: keepPrices.length ? Math.max(...keepPrices) : null, cut, sellAbove };
}
function tradingDrag(turnover, cost) { return turnover / 100 * cost; }   // % per year: turnover × round-trip cost

/* ═════ ch8: a Smith–Suchanek–Williams laboratory market ═════
   15 periods; each period the share pays a dividend with mean 0.24, so the fundamental value before period t is
   FV_t = 0.24 (16 − t): 3.60 at the start, 0.24 before the last period. Two kinds of traders: fundamental traders
   expect the gap to FV to close by a share a each period; momentum traders expect the last change to repeat (b) plus
   a little optimism c. The price is the weighted forecast, with momentum share m:
   P_{t+1} = (1 − m) [FV_{t+1} + (1 − a)(P_t − FV_t)] + m [P_t + b (P_t − P_{t−1}) + c].
   (a = 0.5, b = 1.1, c = 0.1; the first price 1.6 is below FV, as in many first sessions.)
   Experience: each repeat session halves the momentum share. A stylised adaptive model, not SSW's own. */
const SSW_DEFAULT = { m: 0.7, a: 0.5, b: 1.1, c: 0.1, p0: 1.6, T: 15, d: 0.24, learn: 0.5 };
function sswFV(t, o) { o = o || SSW_DEFAULT; return o.d * (o.T + 1 - t); }
function ssw(o) {
  o = Object.assign({}, SSW_DEFAULT, o || {});
  const P = [o.p0, o.p0], FV = [sswFV(1, o), sswFV(1, o)];
  for (let t = 1; t < o.T; t++) {
    const fvNext = sswFV(t + 1, o);
    const nx = (1 - o.m) * (fvNext + (1 - o.a) * (P[t] - FV[t])) + o.m * (P[t] + o.b * (P[t] - P[t - 1]) + o.c);
    P.push(Math.max(0, nx)); FV.push(fvNext);
  }
  const prices = P.slice(1), fvs = FV.slice(1);             // periods 1..T
  let peak = -Infinity, peakT = 0; prices.forEach((p, i) => { const r = p - fvs[i]; if (r > peak) { peak = r; peakT = i + 1; } });
  const meanFV = fvs.reduce((s, x) => s + x, 0) / fvs.length;
  const rad = prices.reduce((s, p, i) => s + Math.abs(p - fvs[i]), 0) / prices.length / meanFV * 100;   // relative absolute deviation
  const maxP = Math.max(...prices), maxT = prices.indexOf(maxP) + 1;
  return { prices, fvs, peakOver: peak, peakT, rad, maxP, maxT, lastP: prices[prices.length - 1] };
}
function sswSessions(o, n) { o = Object.assign({}, SSW_DEFAULT, o || {}); const out = []; let m = o.m; for (let k = 0; k < (n || 3); k++) { out.push(Object.assign({ m }, ssw(Object.assign({}, o, { m })))); m *= o.learn; } return out; }

/* ═════ ch9: reflexivity through share issuance ═════
   A firm worth F per share (N = 1 share) trades at P. It sells k new shares per old share at the market price.
   New value per share F' = (F + k P) / (1 + k). Overpriced shares raise value per share; forced sales at a low
   price cut it. The same arithmetic runs through a loop: the higher value supports a higher price next round. */
const REF_DEFAULT = { F: 100, ratio: 2, k: 0.5 };
function issuance(o) {
  o = Object.assign({}, REF_DEFAULT, o || {});
  const P = o.F * o.ratio, F2 = (o.F + o.k * P) / (1 + o.k);
  return { P, F2, change: (F2 / o.F - 1) * 100, gapBefore: (P / o.F - 1) * 100, gapAfter: (P / F2 - 1) * 100 };
}

return { fmt, clamp, rng, FACTS, rationalBubble, HK_DEFAULT, harrisonKreps, ARB_DEFAULT, arbRuin, arbCurve, arbPaths,
  SQ_DEFAULT, squeeze, cascadeExact, cascadeRun, cascadeMany, binom, PT_DEFAULT, ptv, ptw, ptMixed, ptCE,
  DISP_DEFAULT, disposition, dispositionScan, tradingDrag, SSW_DEFAULT, sswFV, ssw, sswSessions, REF_DEFAULT, issuance };
});
