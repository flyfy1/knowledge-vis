/* How online ads pay a page: every model on the page. No visible text here. Money is in dollars per 1,000 impressions
   (CPM) unless said otherwise. All default settings are the page's own; published figures are in SHARES and PRICES. */
(function (root, make) {
  const M = make();
  if (typeof module === 'object' && module.exports) module.exports = M; else root.AdModels = M;
})(typeof self !== 'undefined' ? self : this, () => {
'use strict';
function fmt(x, d) {
  d = d == null ? 0 : d;
  const s = Math.abs(x).toFixed(d), neg = x < 0 && Number(s) !== 0, p = s.split('.');
  p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return (neg ? '\u2212' : '') + p.join('.');
}
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/* ch3: a price per click turned into a price per thousand showings */
const ecpm = (cpc, ctr) => cpc * ctr * 1000;
function perClick(o) {
  const p = Object.assign({ cpc: 0.8, ctr: 0.005, cpm: 3, views: 1000 }, o), e = ecpm(p.cpc, p.ctr);
  return { p, e, winner: Math.abs(e - p.cpm) < 1e-9 ? 'tie' : e > p.cpm ? 'click' : 'show', even: p.cpm / (p.cpc * 1000), clicks: p.views * p.ctr, none: Math.pow(1 - p.ctr, p.views) };
}

/* ch4: n bidders, values independent and uniform on 0..TOP, new for every impression. Up to day SWITCH the winner pays the
   second bid and everyone bids their value; from then on the winner pays its own bid. Each evening every bidder looks back
   over the day, works out which single fraction of its value would have earned it most given the rivals' actual bids, and
   moves part of the way there. No formula for the equilibrium is used anywhere. */
const TOP = 10, DAYS = 40, SWITCH = 10, GRID = 200;
const second = n => TOP * (n - 1) / (n + 1), truthFirst = n => TOP * n / (n + 1), shade = n => (n - 1) / n;
function market(o) {
  const p = Object.assign({ n: 3, speed: 0.15, perDay: 1500, seed: 11 }, o), r = rng(p.seed * 1009 + p.n), f = Array(p.n).fill(1), days = [];
  for (let d = 0; d < DAYS; d++) {
    const first = d >= SWITCH, bins = f.map(() => new Float64Array(GRID + 2)); let paid = 0;
    const v = new Float64Array(p.n);
    for (let k = 0; k < p.perDay; k++) {
      let a = -1, b = -1, ai = 0;
      for (let i = 0; i < p.n; i++) { v[i] = r() * TOP; const x = v[i] * f[i]; if (x > a) { b = a; a = x; ai = i; } else if (x > b) b = x; }
      paid += first ? a : b;
      if (first) for (let i = 0; i < p.n; i++) { const g = Math.ceil((i === ai ? b : a) / v[i] * GRID); if (g <= GRID) bins[i][g] += v[i]; }
    }
    days.push({ day: d + 1, first, price: paid / p.perDay, frac: f.reduce((x, y) => x + y, 0) / p.n });
    if (first) for (let i = 0; i < p.n; i++) {
      let won = 0, best = 0, at = 0;
      for (let g = 0; g <= GRID; g++) { won += bins[i][g]; const s = won * (1 - g / GRID); if (s > best) { best = s; at = g / GRID; } }
      f[i] += p.speed * (at - f[i]);
    }
  }
  const mean = (a, b) => days.slice(a, b).reduce((x, y) => x + y.price, 0) / (b - a);
  return { p, days, before: mean(0, SWITCH), jump: days[SWITCH].price, after: mean(DAYS - 10, DAYS), frac: days[DAYS - 1].frac, theory: second(p.n), shade: shade(p.n) };
}

/* ch5: several slots. clicks[k] per hour in slot k; bids sorted; ties go to the rival. */
const ES = { clicks: [200, 100], rivals: [4, 2] };
function slots(me, clicks, rivals, rule) {
  const all = rivals.map(b => ({ b, me: 0 })).concat({ b: me, me: 1 }).sort((x, y) => y.b - x.b || x.me - y.me);
  const pos = all.findIndex(x => x.me), K = clicks.length;
  if (pos >= K) return { pos: -1, clicks: 0, pay: 0, ppc: 0 };
  let pay = 0;
  if (rule === 'vcg') for (let k = pos; k < K; k++) pay += (clicks[k] - (clicks[k + 1] || 0)) * (all[k + 1] ? all[k + 1].b : 0);
  else pay = clicks[pos] * (all[pos + 1] ? all[pos + 1].b : 0);
  return { pos, clicks: clicks[pos], pay, ppc: pay / clicks[pos] };
}
function position(o) {
  const p = Object.assign({ bid: 10, value: 10, c2: 199, rule: 'gsp' }, o), clicks = [200, p.c2];
  const at = b => { const s = slots(b, clicks, ES.rivals, p.rule); return Object.assign(s, { bid: b, profit: p.value * s.clicks - s.pay }); };
  const curve = []; for (let i = 0; i <= 48; i++) curve.push(at(i / 4));
  const best = curve.reduce((a, b) => (b.profit > a.profit + 1e-9 ? b : a)), truth = at(p.value);
  return { p, now: at(p.bid), truth, best, curve, turn: (p.value * 200 - 4 * 200) / (p.value - 2) };
}

/* ch6: exact average income per 1,000 requests, second price with a floor r, n values uniform on 0..H */
function floor(o) {
  const p = Object.assign({ n: 2, r: 0, H: 10 }, o), q = Math.min(1, p.r / p.H), n = p.n;
  const at = x => p.H * (n * Math.pow(x, n) * (1 - x) + n * (n - 1) * ((1 - Math.pow(x, n)) / n - (1 - Math.pow(x, n + 1)) / (n + 1)));
  const rev = at(q), none = at(0), best = at(0.5);
  return { p, rev, none, best, bestR: p.H / 2, sold: 1 - Math.pow(q, n), gain: rev / none - 1, at: r => at(Math.min(1, r / p.H)) };
}

/* normal distribution */
function Phi(z) { const t = 1 / (1 + 0.2316419 * Math.abs(z)), d = 0.3989422804014327 * Math.exp(-z * z / 2), p = d * t * (0.319381530 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429)))); return z > 0 ? 1 - p : p; }
function inv(p) { let a = -8, b = 8; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (Phi(m) < p) a = m; else b = m; } return (a + b) / 2; }

/* ch8: income of one page view = ads seen x price per ad x share. Both ads seen and price are lognormal over page views, with
   log spreads TAU and sigma and correlation rho between the logs. */
const TAU = 0.6;
function views(o) {
  const p = Object.assign({ views: 50000, ads: 2, price: 2, sigma: 1.2, rho: 0, share: 0.6 }, o);
  const naive = p.views * p.ads * p.price / 1000 * p.share, exact = naive * Math.exp(p.rho * p.sigma * TAU);
  const s = Math.sqrt(p.sigma * p.sigma + TAU * TAU + 2 * p.rho * p.sigma * TAU), cum = q => (q <= 0 ? 0 : q >= 1 ? 1 : Phi(inv(q) - s));
  const tenths = Array.from({ length: 10 }, (_, i) => cum((i + 1) / 10) - cum(i / 10));
  return { p, naive, exact, rpm: exact / p.views * 1000, medianRpm: exact / p.views * 1000 * Math.exp(-s * s / 2), off: exact / naive - 1, tenths, top: tenths[9], s };
}

/* ch11: three unknowns, each lognormal with a middle value and a factor k: 8 chances in 10 that the truth lies between
   middle / k and middle x k. Independent, so the squares of the log spreads add. */
const Z80 = 1.2815515655446004;
function range(o) {
  const p = Object.assign({ views: 20000, ads: 2, kAds: 1.5, price: 2, kPrice: 3, share: 0.6, kShare: 1.2 }, o);
  const mid = p.views * p.ads * p.price / 1000 * p.share, L = Math.sqrt([p.kAds, p.kPrice, p.kShare].reduce((a, k) => a + Math.log(k) ** 2, 0)), k = Math.exp(L), all = p.kAds * p.kPrice * p.kShare;
  return { p, mid, k, lo: mid / k, hi: mid * k, worst: mid / all, best: mid * all, sd: L / Z80, rpm: [mid / k, mid, mid * k].map(x => x / p.views * 1000) };
}

/* ch7, ch8: published figures, copied (BRIEF.md) */
const SHARES = { isba20: [['agency', 7], ['dsp', 8], ['dtech', 10], ['unknown', 15], ['ssp', 8], ['stech', 1], ['pub', 51]] };
const GOOGLE = { sell: 0.80, buy: 0.15 };
const PRICES = { ya: [['us', 2.49], ['ch', 1.47], ['es', 1.00]], topic: [['news', 1.58], ['ent', 0.88], ['games', 0.82]], dev: [['desk', 1.26], ['mob', 1.08]] };
return { fmt, rng, ecpm, perClick, TOP, DAYS, SWITCH, second, truthFirst, shade, market, ES, slots, position, floor, Phi, inv, TAU, views, range, SHARES, GOOGLE, PRICES };
});
