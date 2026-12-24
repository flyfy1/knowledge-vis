/* Leverage and margin: every number on the page comes from here. No DOM. Works in Node and in the browser.
   Money is in the units the caller uses; rates and shares are fractions; simulations are seeded. */
(function (root, make) { const m = make(); if (typeof module === 'object' && module.exports) module.exports = m; else root.LeverageModels = m; })(typeof self !== 'undefined' ? self : this, function () {
'use strict';
const fmt = (x, d) => {
  const s = Math.abs(x).toFixed(d == null ? 0 : d), neg = x < 0 && Number(s) !== 0, p = s.split('.');
  p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return (neg ? '−' : '') + p.join('.');
};
const pct = (x, d) => fmt(x * 100, d == null ? 0 : d) + '%';
const spct = (x, d) => (x > 0 && Number((x * 100).toFixed(d == null ? 0 : d)) !== 0 ? '+' : '') + pct(x, d);
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function normals(R) { let kept = null; return () => { if (kept !== null) { const v = kept; kept = null; return v; } const r = Math.sqrt(-2 * Math.log(1 - R())), a = 2 * Math.PI * R(); kept = r * Math.sin(a); return r * Math.cos(a); }; }
/* normal distribution function: Taylor series in the middle, continued fraction in the tails (about 1e-12) */
function ncdf(x) {
  if (x < -38) return 0; if (x > 38) return 1;
  const p = Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI), a = Math.abs(x);
  if (a < 4) { let s = x, term = x; for (let k = 3; k < 200; k += 2) { term *= x * x / k; s += term; if (Math.abs(term) < 1e-17) break; } return 0.5 + p * s; }
  let f = 0; for (let k = 60; k > 0; k--) f = k / (a + f);
  const tail = p / (a + f); return x < 0 ? tail : 1 - tail;
}

const DEFAULTS = {
  house: { price: 100, down: 0.2, chg: 0.1, rate: 0.05 },
  call: { own: 0.5, m: 0.25, price: 70 },
  touch: { own: 0.5, m: 0.25, sig: 0.4, months: 12, paths: 1000, seed: 11 },
  crowd: { shock: 0.1, share: 0.5, impact: 0.1 },
  reset: { L: 2, route: 'zig', a: 0.05, days: 20, seed: 5 },
  grow: { mu: 0.07, sig: 0.18, r: 0.03, spread: 0.01, J: 0.25, every: 10 }
};

/* ch1–2: one year, one loan, interest paid at the end */
function house({ price, down, chg, rate }) {
  const own = price * down, loan = price - own, value = price * (1 + chg), interest = loan * rate, left = value - loan - interest;
  return { own, loan, value, interest, left, lev: price / own, ret: (left - own) / own, retNoInt: (value - loan - own) / own, breakEven: interest / price };
}

/* ch3: a stock position. own = own money / purchase value; m = maintenance requirement (own / market value) */
const callPrice = (P0, own, m) => P0 * (1 - own) / (1 - m);
/* a short sale at P0 with extra margin i·P0: the account holds P0(1 + i), owes one share at P, and needs m·P left over */
const shortCallPrice = (P0, i, m) => P0 * (1 + i) / (1 + m);
function account({ own, m, price }) {
  const loan = 100 * (1 - own), equity = price - loan, ratio = equity / price, need = m * price, call = Math.max(0, need - equity);
  return { loan, equity, ratio, need, call, at: callPrice(100, own, m), sell: equity <= 0 ? price : Math.min(price, call / m), owe: Math.max(0, -equity), cn: loan > 0 ? price / loan : Infinity };
}

/* ch4: price without drift in its average, S = exp(−σ²t/2 + σW). Chance of touching K before T, and of ending below it */
function touchProb(K, sig, T) {
  if (K >= 1) return { touch: 1, below: ncdf((Math.log(K) + sig * sig * T / 2) / (sig * Math.sqrt(T))) };
  if (K <= 0) return { touch: 0, below: 0 };
  const b = Math.log(K), nu = -sig * sig / 2, s = sig * Math.sqrt(T), below = ncdf((b - nu * T) / s);
  return { touch: below + Math.exp(2 * nu * b / (sig * sig)) * ncdf((b + nu * T) / s), below };
}
function touchPaths({ own, m, sig, months, paths, seed }) {
  const K = callPrice(1, own, m), n = Math.round(months * 21), dt = 1 / 252, z = normals(rng(seed)), P = [];
  let hit = 0, below = 0, back = 0;
  for (let k = 0; k < paths; k++) {
    const p = [1]; let x = 0, at = -1;
    for (let i = 1; i <= n; i++) { x += -sig * sig * dt / 2 + sig * Math.sqrt(dt) * z(); p.push(Math.exp(x)); if (at < 0 && p[i] <= K) at = i; }
    if (at >= 0) hit++; if (p[n] <= K) below++; if (at >= 0 && p[n] >= 1) back++;
    P.push({ p, at });
  }
  return { K, n, hit: hit / paths, below: below / paths, back: back / paths, count: hit, backCount: back, P };
}

/* ch5: a crowd. A share w of all holdings is held with loans; loan ÷ value is spread evenly from LO to HI at price 1.
   An account is sold out completely once loan > (1 − M)·price. Selling a share q of all holdings multiplies the price by exp(−λq). */
const CROWD = { LO: 0.2, HI: 0.7, M: 0.25 };
const lambda = impact => -Math.log(1 - impact) / 0.1;           // impact = fall in price when 10% of all holdings are sold
const soldAt = (p, w) => w * Math.min(1, Math.max(0, (CROWD.HI - (1 - CROWD.M) * p) / (CROWD.HI - CROWD.LO)));
function crowd({ shock, share, impact }) {
  const l = lambda(impact), rounds = []; let q = 0, p = 1 - shock;
  for (let k = 0; k < 400; k++) { const q2 = Math.max(q, soldAt(p, share)); if (q2 - q < 1e-6) break; rounds.push({ sold: q2 - q, total: q2, before: p }); q = q2; p = (1 - shock) * Math.exp(-l * q); rounds[rounds.length - 1].price = p; }
  return { rounds, sold: q, price: p, fall: 1 - p, extra: (1 - shock) - p, wiped: q >= share - 1e-6 && share > 0, first: CROWD.HI / (1 - CROWD.M) };
}

/* ch6: a fund that resets to L times its own money every day. No fees, no financing cost */
function route({ route: kind, a, days, seed }) {
  const r = [], dn = -a / (1 + a);                                // dn undoes a rise of a exactly
  if (kind === 'up') for (let i = 0; i < days; i++) r.push(a / 5);
  else if (kind === 'zig') for (let i = 0; i < days; i++) r.push(i % 2 ? dn : a);
  else if (kind === 'vee') { const h = days / 2; for (let i = 0; i < days; i++) r.push(i < h ? dn : a); }
  else { const z = normals(rng(seed)); for (let i = 0; i < days; i++) r.push(Math.max(-0.3, Math.min(0.3, a * z()))); }
  return r;
}
function reset(rets, L) {
  const idx = [1], fund = [1]; let v = 0;
  for (const x of rets) { idx.push(idx[idx.length - 1] * (1 + x)); fund.push(Math.max(0, fund[fund.length - 1] * (1 + L * x))); v += x * x; }
  const I = idx[idx.length - 1], F = fund[fund.length - 1];
  return { idx, fund, index: I - 1, fundRet: F - 1, times: L * (I - 1), gap: F - 1 - L * (I - 1), v, approx: Math.pow(I, L) * Math.exp(-(L * L - L) / 2 * v) - 1 };
}

/* ch7: yearly growth of the logarithm of wealth at constant leverage L, reset continuously.
   Total average return μ; ordinary volatility σ; borrowed money costs r + spread; a sudden fall J arrives on average once in `every` years. */
function growth(L, { mu, sig, r, spread, J, every }) {
  const lam = J > 0 ? 1 / every : 0;
  if (J > 0 && L * J >= 1) return -Infinity;
  return r + L * (mu - r) - spread * Math.max(0, L - 1) - L * L * sig * sig / 2 + (lam ? lam * (Math.log(1 - L * J) + L * J) : 0);
}
function growthPeak(o) { let best = 0, g = -Infinity; for (let i = 0; i <= 6000; i++) { const L = i / 1000, v = growth(L, o); if (v > g) { g = v; best = L; } } return { L: best, g }; }

/* ch8: a three-month option at the money (Black–Scholes, no dividend) */
function call(S, K, sig, r, T) { const d1 = (Math.log(S / K) + (r + sig * sig / 2) * T) / (sig * Math.sqrt(T)), d2 = d1 - sig * Math.sqrt(T), price = S * ncdf(d1) - K * Math.exp(-r * T) * ncdf(d2); return { price, delta: ncdf(d1), elastic: ncdf(d1) * S / price }; }
const OPTION = { S: 100, K: 100, sig: 0.2, r: 0.03, T: 0.25 };

/* ch9: figures from the reports; the ratios are worked out here */
const HIST = {
  y1929: { own: 0.1 },                                             // Federal Reserve History: "typically 10 percent"
  ltcm: { lev97: 28, assets: 125, cap0: 4.8, capJul: 4.1, capAug: 2.3 }, // President's Working Group 1999, US$ billion
  banks: { lev: 40 },                                              // FCIC, five investment banks, 2007
  arch: { startV: 1.5, startX: 10, peakV: 36, peakX: 160, callX: 120, callLo: 9, callHi: 10 } // SEC 2022 (alleged); Credit Suisse report 2021
};
return { fmt, pct, spct, rng, normals, ncdf, DEFAULTS, house, callPrice, shortCallPrice, account, touchProb, touchPaths, CROWD, lambda, soldAt, crowd, route, reset, growth, growthPeak, call, OPTION, HIST };
});
