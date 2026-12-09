/* What the Wheel earns: pure models (UMD: page and node). Two kinds of thing live here.
   1. Small closed-form models: Black–Scholes prices and deltas for European puts and calls with a continuous dividend
      yield (Black and Scholes 1973, Merton 1973), the strike a "nearest |delta| to 0.30" rule picks on a $1 grid,
      payoffs at expiry of a cash-secured put and a covered call, and put–call parity.
   2. Ledgers rebuilt from the exported backtest (data.js, window.WheelData): the engine's own option fills, expiries
      and assignments, its daily option liability and real SPY closes and dividends. From those this file recomputes
      cash, shares, equity = cash + shares × spot − option liability, the profit split (premiums, realised and
      unrealised stock gains, dividends, minus the open liability), the SPY benchmarks (100 shares + cash, all-in, and
      monthly purchases by the stated rule), deposits, time-weighted return, drawdown after deposits, recovery date,
      CAGR, the yearly table, the completed put → stock → call cycles and an idle-cash interest overlay.
   Every number the essay states is produced here and pinned by tests/models.cjs against the source run's own
   summary statistics (data.js EXPECT). No option price is invented here: the backtest's option prices are model
   prices from the original engine (Black–Scholes on a VIX input), not market quotes. */
(function (root, factory) {
  const M = factory();
  if (typeof module === 'object' && module.exports) module.exports = M; else root.WheelModels = M;
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const sqrt = Math.sqrt, ln = Math.log, exp = Math.exp, pow = Math.pow, abs = Math.abs;

  /* ───── helpers ───── */
  function fmt(x, d) {
    if (!isFinite(x)) return x > 0 ? '∞' : x < 0 ? '−∞' : '—';
    d = d == null ? 0 : d; let s = abs(x).toFixed(d);
    if (+s === 0) return s;
    const [i, f] = s.split('.'); s = i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : '');
    return (x < 0 ? '−' : '') + s;
  }
  const sum = a => a.reduce((s, v) => s + v, 0);
  const mean = a => sum(a) / a.length;
  const sd = a => { const m = mean(a); return sqrt(sum(a.map(x => (x - m) * (x - m))) / (a.length - 1)); };
  /* standard normal CDF (Hart / West double-precision algorithm, |error| < 1e-14) */
  function ncdf(x) {
    const z = abs(x); let c;
    if (z > 37) c = 0;
    else {
      const e = exp(-z * z / 2);
      if (z < 7.07106781186547) {
        let n = 3.52624965998911e-02 * z + 0.700383064443688; n = n * z + 6.37396220353165; n = n * z + 33.912866078383; n = n * z + 112.079291497871; n = n * z + 221.213596169931; n = n * z + 220.206867912376;
        let d = 8.83883476483184e-02 * z + 1.75566716318264; d = d * z + 16.064177579207; d = d * z + 86.7807322029461; d = d * z + 296.564248779674; d = d * z + 637.333633378831; d = d * z + 793.826512519948; d = d * z + 440.413735824752;
        c = e * n / d;
      } else { let b = z + 0.65; b = z + 4 / b; b = z + 3 / b; b = z + 2 / b; b = z + 1 / b; c = e / b / 2.506628274631; }
    }
    return x > 0 ? 1 - c : c;
  }

  /* ───── Black–Scholes (European, continuous dividend yield q) ───── */
  function bs(o) {
    const { S, K, T, r = 0.03, q = 0, sigma, right = 'P' } = o;
    const v = sigma * sqrt(T), d1 = (ln(S / K) + (r - q + sigma * sigma / 2) * T) / v, d2 = d1 - v;
    const dq = exp(-q * T), dr = exp(-r * T);
    if (right === 'C') return { price: S * dq * ncdf(d1) - K * dr * ncdf(d2), delta: dq * ncdf(d1), pItm: ncdf(d2), d1, d2 };
    return { price: K * dr * ncdf(-d2) - S * dq * ncdf(-d1), delta: -dq * ncdf(-d1), pItm: ncdf(-d2), d1, d2 };
  }
  /* the selection rule of the backtest: out-of-the-money strikes on a $step grid, |delta| nearest the target */
  function pickStrike(o) {
    const { S, right = 'P', target = 0.3, step = 1 } = o; let best = null;
    const lo = Math.floor(S * 0.5 / step) * step, hi = Math.ceil(S * 1.5 / step) * step;
    for (let K = lo; K <= hi + 1e-9; K += step) {
      if (right === 'P' ? K >= S : K <= S) continue;
      const b = bs({ ...o, K }), dist = abs(abs(b.delta) - target);
      if (!best || dist < best.dist - 1e-12) best = { K, dist, ...b };
    }
    return best;
  }
  function impliedVol(o, price) {
    let lo = 1e-4, hi = 5;
    for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (bs({ ...o, sigma: m }).price > price) hi = m; else lo = m; }
    return (lo + hi) / 2;
  }
  /* payoffs per share at expiry */
  const shortPut = (ST, K, prem) => prem - Math.max(K - ST, 0);
  const coveredCall = (ST, S0, K, prem) => (ST - S0) + prem - Math.max(ST - K, 0);
  const longStock = (ST, S0) => ST - S0;

  /* ───── decoding data.js ───── */
  const DAY = 86400e3, EPOCH = Date.UTC(2018, 0, 1);
  const iso = off => new Date(EPOCH + off * DAY).toISOString().slice(0, 10);
  const offOf = s => Math.round((Date.parse(s + 'T00:00:00Z') - EPOCH) / DAY);
  function undelta(s) { const o = []; let v = 0; for (const t of s.split(',')) { v += +t; o.push(v); } return o; }
  let CACHE = null;
  function load(D) {
    if (CACHE && CACHE.D === D) return CACHE;
    const off = undelta(D.dates), dates = off.map(iso), spot = undelta(D.spot).map(c => c / 100);
    const index = new Map(dates.map((d, i) => [d, i]));
    const div = new Float64Array(dates.length); for (const [i, a] of D.div) div[i] = a;
    CACHE = { D, off, dates, spot, div, index, runs: {} };
    return CACHE;
  }
  const at = (L, date) => { const i = L.index.get(date); if (i == null) throw new Error('no trading day ' + date); return i; };
  function nearestIdx(L, date) { let lo = 0, hi = L.dates.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (L.dates[m] <= date) lo = m; else hi = m - 1; } return lo; }

  /* ───── one strategy run → daily ledger ─────
     run = { i0, i1, liab: delta string of cents from i0, ev: [[day, code, strike?, expiryOffset?, credit in $0.0001?], …] }
     codes: P sell put, C sell call (cash = net credit after the $0.01 slippage and $0.65 commission),
            p put assigned (buy 100 at strike), c call assigned (sell 100 at strike), x expired worthless. */
  function ledger(D, id) {
    const L = load(D); if (L.runs[id]) return L.runs[id];
    const R = D.runs[id], n = R.i1 - R.i0 + 1, liab = undelta(R.liab).map(c => c / 100);
    const byDay = new Map(); for (const e of R.ev) { if (!byDay.has(e[0])) byDay.set(e[0], []); byDay.get(e[0]).push(e); }
    const o = { id, i0: R.i0, i1: R.i1, n, cash: [], shares: [], liab, equity: [], prem: [], real: [], unreal: [], divs: [], state: [], basis: [], trades: [] };
    let cash = D.initial, sh = 0, basis = 0, prem = 0, real = 0, dv = 0, open = null;
    for (let k = 0; k < n; k++) {
      const i = R.i0 + k;
      if (sh && L.div[i]) { const a = sh * L.div[i]; cash += a; dv += a; o.trades.push({ i, code: 'd', cash: a }); }
      for (const e of byDay.get(i) || []) {
        const code = e[1];
        if (code === 'P' || code === 'C') {
          const c = e[4] / 1e4; cash += c; prem += c;
          open = { i, right: code, K: e[2], exp: e[3], cash: c };
          o.trades.push({ i, code, K: e[2], exp: e[3], cash: c });
        } else if (code === 'p') { cash -= open.K * 100; sh += 100; basis = open.K; o.trades.push({ i, code, K: open.K, cash: -open.K * 100 }); open = null; }
        else if (code === 'c') { cash += open.K * 100; real += (open.K - basis) * 100; sh -= 100; o.trades.push({ i, code, K: open.K, cash: open.K * 100, basis }); basis = 0; open = null; }
        else if (code === 'x') { o.trades.push({ i, code, K: open.K, right: open.right, cash: 0 }); open = null; }
      }
      const S = L.spot[i];
      o.cash.push(cash); o.shares.push(sh); o.basis.push(basis);
      o.equity.push(cash + sh * S - liab[k]);
      o.prem.push(prem); o.real.push(real); o.unreal.push(sh * (S - basis)); o.divs.push(dv);
      o.state.push(open ? (open.right === 'P' ? 'put' : 'call') : (sh ? 'stock' : 'cash'));
    }
    o.open = open;
    L.runs[id] = o;
    return o;
  }

  /* SPY benchmarks over days i0..i1, starting from `initial` cash */
  function holdShares(D, i0, i1, nShares) {
    const L = load(D), eq = [], cash0 = D.initial - nShares * L.spot[i0]; let cash = cash0;
    for (let i = i0; i <= i1; i++) { if (i > i0) cash += nShares * L.div[i]; eq.push(cash + nShares * L.spot[i]); }
    return eq;
  }
  const allIn = (D, i0, i1) => holdShares(D, i0, i1, Math.floor(D.initial / load(D).spot[i0]));

  /* deposit schedule: 'reserve' = no deposits; 'monthly' = +deposit on the first trading day of every later month */
  function deposits(D, i0, i1, funding) {
    const L = load(D), dep = []; let last = L.dates[i0].slice(0, 7);
    for (let i = i0; i <= i1; i++) { const m = L.dates[i].slice(0, 7); dep.push(funding === 'monthly' && m !== last ? D.monthlyDeposit : 0); last = m; }
    return dep;
  }
  /* SPY regular purchases (the source page's dollar-cost-averaging rule): 'reserve' spends initial/12 on the first trading day of each of
     the first 12 months, 'monthly' spends the whole initial amount on day one and each later deposit on its day; whole
     shares at close + $0.01, unspent budget carried forward, dividends kept as cash, no commission, cash earns 0. */
  function dca(D, i0, i1, funding) {
    const L = load(D), dep = deposits(D, i0, i1, funding), months = funding === 'monthly' ? 1 : 12;
    let cash = D.initial, sh = 0, budget = 0, mi = -1, last = null; const eq = [], shares = [], cashA = [];
    for (let k = 0, i = i0; i <= i1; k++, i++) {
      cash += dep[k]; cash += sh * L.div[i];
      const m = L.dates[i].slice(0, 7);
      if (m !== last) {
        mi++; last = m; budget += (mi < months ? D.initial / months : 0) + dep[k];
        const px = L.spot[i] + D.stockSlippage, nb = Math.floor(budget / px + 1e-9);
        sh += nb; cash -= nb * px; budget -= nb * px;
      }
      eq.push(cash + sh * L.spot[i]); shares.push(sh); cashA.push(cash);
    }
    return { equity: eq, shares, cash: cashA, dep };
  }

  /* ───── metrics ───── */
  /* time-weighted: a day's return is (equity − that day's deposit) / previous equity − 1 (deposits land at the close) */
  function stats(D, i0, eq, dep, stockValue) {
    const L = load(D), n = eq.length; dep = dep || new Array(n).fill(0);
    let unit = 1, peak = 1, prev = D.initial, contributed = D.initial, worst = Infinity, worstI = 0, mdd = 0, mddI = 0, peakAtMdd = 1, rec = null;
    const rets = [], twr = [], dd = [], pnl = [], contrib = [];
    for (let k = 0; k < n; k++) {
      contributed += dep[k];
      const r = (eq[k] - dep[k]) / prev - 1; rets.push(r);
      unit *= 1 + r; peak = Math.max(peak, unit); prev = eq[k];
      const d = unit / peak - 1; twr.push(unit - 1); dd.push(d); pnl.push(eq[k] - contributed); contrib.push(contributed);
      if (d < mdd - 1e-15) { mdd = d; mddI = k; peakAtMdd = peak; rec = null; }
      if (eq[k] - contributed < worst) { worst = eq[k] - contributed; worstI = k; }
    }
    for (let k = mddI + 1; k < n; k++) if (1 + twr[k] >= peakAtMdd - 1e-12) { rec = k; break; }
    const days = L.off[i0 + n - 1] - L.off[i0], years = days / 365.25;
    const expo = stockValue ? mean(stockValue.map((v, k) => v / eq[k])) : null;
    return {
      totalReturn: unit - 1, cagr: pow(unit, 1 / years) - 1, years, maxDD: mdd, mddDate: L.dates[i0 + mddI],
      recovery: rec == null ? null : L.dates[i0 + rec], vol: sd(rets) * sqrt(252), final: eq[n - 1], contributed,
      netPnl: eq[n - 1] - contributed, worstPnl: worst, worstDate: L.dates[i0 + worstI], exposure: expo, twr, dd, pnl, contrib
    };
  }
  /* plain drawdown of an equity curve against its running peak (no deposits); the peak starts at initial capital */
  function drawdowns(eq, initial) { let p = initial; return eq.map(v => { p = Math.max(p, v); return v / p - 1; }); }
  /* year-end to year-end returns */
  function annual(D, i0, eq) {
    const L = load(D), out = []; let prevEq = D.initial, y = L.dates[i0].slice(0, 4);
    for (let k = 0; k < eq.length; k++) {
      const yy = L.dates[i0 + k].slice(0, 4), lastOfYear = k === eq.length - 1 || L.dates[i0 + k + 1].slice(0, 4) !== yy;
      if (lastOfYear) { out.push({ year: yy, ret: eq[k] / prevEq - 1 }); prevEq = eq[k]; y = yy; }
    }
    return out;
  }
  /* month-end profit: month-end equity − previous month-end equity − deposits in the month */
  function monthly(D, i0, eq, dep) {
    const L = load(D), out = []; let prevEq = D.initial, flow = 0, contributed = D.initial;
    for (let k = 0; k < eq.length; k++) {
      flow += dep[k]; contributed += dep[k];
      const m = L.dates[i0 + k].slice(0, 7), last = k === eq.length - 1 || L.dates[i0 + k + 1].slice(0, 7) !== m;
      if (last) { out.push({ month: m, k, profit: eq[k] - prevEq - flow, cum: eq[k] - contributed, deposit: flow }); prevEq = eq[k]; flow = 0; }
    }
    return out;
  }
  /* completed cycles: from the put sale that ended in assignment to the call assignment that ended the stock leg.
     Cash P&L counts every cash flow in between (option credits, the purchase and sale of the shares, dividends). */
  function cycles(D, id) {
    const g = ledger(D, id), L = load(D), out = []; let cur = null, lastPut = null;
    for (const t of g.trades) {
      if (t.code === 'P') lastPut = t;
      if (t.code === 'p') { cur = { start: lastPut.i, items: [lastPut, t] }; continue; }
      if (cur) { cur.items.push(t); if (t.code === 'c') { cur.end = t.i; cur.cash = sum(cur.items.map(x => x.cash)); cur.startDate = L.dates[cur.start]; cur.endDate = L.dates[t.i]; out.push(cur); cur = null; } }
    }
    return out;
  }
  /* idle-cash overlay: every dollar of cash (collateral included) earns `rate` a year, compounding daily on calendar days.
     With at most one contract and collateral never short, the interest never changes a trading decision, so this is the
     same strategy with a different cash assumption, not a new backtest. Returns the new equity curve. */
  function withInterest(D, i0, eq, cash, rate) {
    const L = load(D); let I = 0; const out = [];
    for (let k = 0; k < eq.length; k++) {
      if (k) I += (cash[k - 1] + I) * (pow(1 + rate, (L.off[i0 + k] - L.off[i0 + k - 1]) / 365) - 1);
      out.push(eq[k] + I);
    }
    return out;
  }

  /* ───── trading-cost overlay (standard Wheel only) ─────
     The engine sold at bid − slippage with bid = mid × (1 − h) and marked open options at ask = mid × (1 + h), h = 5%,
     slippage $0.01 a share, $0.65 a contract. Each fill's mid is recovered from its net credit, so other cost
     assumptions can be replayed exactly: the contracts chosen depend only on delta, never on cash, and every chosen
     contract's bid stays far above the engine's $0.05 minimum and its spread under the 50% cap for h ≤ 25% (checked in
     tests), so no trade appears or disappears. Returns the new equity curve. */
  function withCosts(D, id, o) {
    const g = ledger(D, id), c = D.config, h = o.h, slip = o.slip, comm = o.comm, k1 = (1 + h) / (1 + c.halfSpread);
    const byDay = new Map(); let n = 0;
    for (const t of g.trades) if (t.code === 'P' || t.code === 'C') {
      const mid = ((t.cash + c.commission) / D.contract + c.slippage) / (1 - c.halfSpread);
      const credit = (mid * (1 - h) - slip) * D.contract - comm;
      byDay.set(t.i, (byDay.get(t.i) || 0) + credit - t.cash); n++;
    }
    let shift = 0; const eq = [];
    for (let k = 0; k < g.n; k++) { shift += byDay.get(g.i0 + k) || 0; eq.push(g.equity[k] + shift - g.liab[k] * (k1 - 1)); }
    return { equity: eq, trades: n };
  }
  /* the fill's mid, bid and ask as the engine set them, recovered from a sale's net credit */
  function fillOf(D, t) { const c = D.config, fill = (t.cash + c.commission) / D.contract, bid = fill + c.slippage, mid = bid / (1 - c.halfSpread); return { fill, bid, mid, ask: mid * (1 + c.halfSpread) }; }

  /* ───── early exercise of a short call just before an ex-dividend date (American option) ─────
     Exercising the evening before keeps the dividend: worth S − K. Waiting leaves a call on the ex-dividend stock,
     valued here with Black–Scholes on S − div for the remaining time (a European approximation of the continuation
     value). The holder exercises when S − K exceeds it, i.e. when the dividend is larger than the call's time value. */
  function earlyCall(o) {
    const { S, K, tau, sigma, r = 0.03, div } = o, keep = S - K, cont = bs({ S: S - div, K, T: tau, r, q: 0, sigma, right: 'C' }).price;
    return { keep, cont, exercise: keep > cont, timeValue: cont - Math.max(S - div - K, 0) };
  }
  /* dividend days on which a run held stock with a short call open, and how many of those calls were in the money at
     the previous close (the candidates for early exercise that the backtest, which holds every option to expiry, ignores) */
  function exDivCalls(D, id) {
    const g = ledger(D, id), L = load(D), out = [];
    for (let k = 1; k < g.n; k++) {
      const i = g.i0 + k; if (!L.div[i] || !g.shares[k - 1] || g.state[k - 1] !== 'call') continue;
      const open = g.trades.filter(t => t.i < i && t.code === 'C').pop();
      out.push({ date: L.dates[i], K: open.K, S: L.spot[i - 1], div: L.div[i], itm: L.spot[i - 1] > open.K });
    }
    return out;
  }

  /* lab defaults: the prose numbers are read at these settings */
  const DEFAULTS = {
    bs: { S: 500, T: 30 / 365, r: 0.03, q: 0, sigma: 0.2, target: 0.3, step: 1 },
    ch1: { ST: 480 },
    early: { S: 505, K: 500, tau: 14 / 365, sigma: 0.15, r: 0.03, div: 1.8 },
    costs: { h: 0.05, slip: 0.01, comm: 0.65 }
  };

  /* ───── the essay's scenarios in one place ───── */
  const RUNS = { base: 'base', floor: 'floor', iv080: 'iv080', iv120: 'iv120' };
  function mainRun(D, id) {
    const g = ledger(D, id), L = load(D), i0 = g.i0, i1 = g.i1;
    const stock = g.shares.map((s, k) => s * L.spot[i0 + k]);
    return { g, s: stats(D, i0, g.equity, null, stock), annual: annual(D, i0, g.equity) };
  }
  function benchmarks(D) {
    const L = load(D), i0 = 0, i1 = L.dates.length - 1, h100 = holdShares(D, i0, i1, D.contract), full = allIn(D, i0, i1);
    const cash100 = h100.map((v, k) => v - D.contract * L.spot[k]);
    return {
      h100, full, cash100,
      s100: stats(D, i0, h100, null, h100.map((v, k) => D.contract * L.spot[k])),
      sFull: stats(D, i0, full, null, full.map((v, k) => Math.floor(D.initial / L.spot[0]) * L.spot[k])),
      a100: annual(D, i0, h100), aFull: annual(D, i0, full)
    };
  }
  /* a teaching window × funding plan: wheel, floor and SPY purchases with the same deposits */
  function windowCase(D, wid, funding) {
    const W = D.windows.find(w => w.id === wid), L = load(D), i0 = W.i0, i1 = W.i1, n = i1 - i0 + 1;
    const dep = deposits(D, i0, i1, funding), extra = []; let c = 0; for (const d of dep) { c += d; extra.push(c); }
    const side = rid => {
      const g = ledger(D, rid), off = i0 - g.i0, eq = [], stock = [];
      for (let k = 0; k < n; k++) { eq.push(g.equity[off + k] + extra[k]); stock.push(g.shares[off + k] * L.spot[i0 + k]); }
      return { g, off, eq, s: stats(D, i0, eq, dep, stock), m: monthly(D, i0, eq, dep) };
    };
    const dc = dca(D, i0, i1, funding);
    const dcaSide = { eq: dc.equity, s: stats(D, i0, dc.equity, dep, dc.shares.map((s, k) => s * L.spot[i0 + k])), m: monthly(D, i0, dc.equity, dep), shares: dc.shares };
    return { W, i0, i1, n, dep, wheel: side(W.wheel), floor: side(W.floor), dca: dcaSide };
  }

  return { fmt, sum, mean, sd, ncdf, bs, pickStrike, impliedVol, shortPut, coveredCall, longStock,
    iso, offOf, undelta, load, at, nearestIdx, ledger, holdShares, allIn, deposits, dca, stats, drawdowns, annual, monthly,
    cycles, withInterest, withCosts, fillOf, earlyCall, exDivCalls, DEFAULTS, RUNS, mainRun, benchmarks, windowCase };
}));
