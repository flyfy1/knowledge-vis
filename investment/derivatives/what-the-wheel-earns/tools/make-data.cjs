#!/usr/bin/env node
'use strict';
/* Writes ../data.js from the exported research snapshot of the former integ.life/investment page (as of 2026-09-08,
   evidence "MODEL-ONLY": real SPY closes and dividends, option prices from the original engine's Black–Scholes model on
   a VIX input). The engine itself is not available; its exported series are the data.
     node tools/make-data.cjs <dir>       <dir> holds data/baseline.json … and data/demos/*.json
   (integ-life-landing commit 8070167, docs/investment/; the files are not shipped here.)
   Kept: trading dates, SPY closes to the cent, the per-share dividends (backed out of the 100-share benchmark's cash),
   and for each strategy run its option fills, expiries and assignments plus the daily option liability (to the cent).
   Everything else (cash, shares, equity, benchmarks, SPY purchases, deposits, returns, drawdowns, cycles) is recomputed
   by models.js. The script then checks that models.js reproduces the source's own summary statistics, daily columns
   and monthly tables, and stores the summary statistics as EXPECT so tests/models.cjs can pin them without the
   source. Left out on purpose: file fingerprints, scenario/milestone texts (the page has its own words), signals.
   This is not a page.json generator (it needs the snapshot), so build-pages --check does not rerun it. */
const fs = require('fs'), path = require('path');
const SRC = process.argv[2];
if (!SRC) { console.error('usage: node tools/make-data.cjs <dir with data/ and data/demos/>'); process.exit(1); }
const J = p => JSON.parse(fs.readFileSync(path.join(SRC, 'data', p), 'utf8'));
const EPOCH = Date.UTC(2018, 0, 1), off = s => Math.round((Date.parse(s + 'T00:00:00Z') - EPOCH) / 86400e3);
const delta = a => { let p = 0; return a.map(v => { const d = v - p; p = v; return d; }).join(','); };
const r6 = x => x == null ? null : +(+x).toPrecision(8);

/* ── main runs ── */
const MAIN = { base: 'baseline', floor: 'call_cost_floor', iv080: 'iv_080', iv120: 'iv_120' };
const man = J('manifest.json');
const src = {}; for (const [k, f] of Object.entries(MAIN)) src[k] = J(f + '.json');
const b = src.base, C = b.columns, ix = n => C.indexOf(n);
const dates = b.daily.map(r => r[0]);
const index = new Map(dates.map((d, i) => [d, i]));
const spotC = b.daily.map(r => Math.round(r[ix('spot')] * 100));
for (const k of Object.keys(MAIN)) {
  const d = src[k].daily; if (d.length !== dates.length) throw new Error(k + ' length');
  d.forEach((r, i) => { if (r[0] !== dates[i] || Math.round(r[ix('spot')] * 100) !== spotC[i]) throw new Error(k + ' dates/spot differ at ' + i); });
}
/* dividends per share from the 100-share benchmark: its cash moves only on dividend days */
const div = []; { let prev = null; b.daily.forEach((r, i) => { const c = r[ix('buy_hold_100')] - 100 * r[ix('spot')]; if (prev != null && Math.abs(c - prev) > 0.01) div.push([i, +((c - prev) / 100).toFixed(3)]); prev = c; }); }

const CODE = { SELL_PUT: 'P', SELL_CALL: 'C', PUT_ASSIGNED: 'p', CALL_ASSIGNED: 'c', EXPIRED: 'x' };
function evs(list) {
  const o = [];
  for (const e of list) {
    const c = CODE[e.action]; if (!c) continue;
    const i = index.get(e.date); if (i == null) throw new Error('event off calendar ' + e.date);
    if (c === 'P' || c === 'C') o.push([i, c, e.strike, off(e.expiry), Math.round(e.cash_flow * 1e4)]);
    else o.push([i, c]);
  }
  return o;
}
const runs = {};
for (const k of Object.keys(MAIN)) runs[k] = { i0: 0, i1: dates.length - 1, liab: delta(src[k].daily.map(r => Math.round(r[ix('option_liability')] * 100))), ev: evs(src[k].events) };

/* ── teaching windows ── */
const dm = J('demos/manifest.json');
const windows = [], demo = {};
for (const cs of dm.cases) {
  const R = J(`demos/${cs.id}-reserve.json`), Mo = J(`demos/${cs.id}-monthly.json`); demo[cs.id] = { reserve: R, monthly: Mo };
  const I = R.columns.indexOf.bind(R.columns), i0 = index.get(R.daily[0][0]), i1 = index.get(R.daily.at(-1)[0]);
  R.daily.forEach((r, k) => { if (r[0] !== dates[i0 + k] || Math.round(r[I('spot')] * 100) !== spotC[i0 + k]) throw new Error(cs.id + ' calendar'); });
  let wheel = 'base', floor = 'floor';
  if (i0 !== 0) {
    wheel = cs.id + '.wheel'; floor = cs.id + '.floor';
    for (const [rid, side] of [[wheel, 'wheel'], [floor, 'floor']]) runs[rid] = { i0, i1, liab: delta(R.daily.map(r => Math.round(r[I(side + '_option_liability')] * 100))), ev: evs(R.events[side]) };
  }
  windows.push({ id: cs.id, i0, i1, wheel, floor });
}

/* ── EXPECT: the source's own summary numbers ── */
const pick = (m, keys) => Object.fromEntries(keys.map(k => [k, typeof m[k] === 'number' ? r6(m[k]) : m[k]]));
const MK = ['total_return', 'cagr', 'max_drawdown', 'annualized_volatility', 'final_equity'];
const SK = [...MK, 'contributed', 'net_pnl', 'worst_pnl', 'worst_pnl_date', 'max_drawdown_date', 'recovery_date', 'average_stock_exposure', 'ending_shares'];
const EXPECT = { main: {}, windows: {} };
for (const [k, f] of Object.entries(MAIN)) {
  const s = man.scenarios.find(x => x.id === f);
  EXPECT.main[k] = { equity: pick(s.metrics.equity, MK), counts: s.event_counts, credits: r6(s.total_net_opening_credits), endingCash: r6(s.ending_cash),
    ending: s.ending_option, cycles: src[k].cycles.map(c => [c.start, c.end, r6(c.cash_pnl)]), annual: src[k].annual.map(a => [a.year, r6(+a.equity)]) };
  if (k === 'base') { EXPECT.buyHold = pick(s.metrics.buy_hold, MK); EXPECT.buyHold100 = pick(s.metrics.buy_hold_100, MK); EXPECT.annualBench = src[k].annual.map(a => [a.year, r6(+a.buy_hold_100), r6(+a.buy_hold)]); }
}
for (const r of dm.runs) EXPECT.windows[r.id] = Object.fromEntries(Object.entries(r.stats).map(([side, s]) => [side, pick(s, SK)]));

const D = { asOf: man.as_of, evidence: 'MODEL-ONLY', symbol: 'SPY', initial: 100000, contract: 100, monthlyDeposit: 1000, stockSlippage: 0.01,
  config: { targetDte: 30, minDte: 25, maxDte: 40, targetDelta: 0.3, commission: 0.65, slippage: 0.01, rate: 0.03, cashRate: 0, halfSpread: 0.05, strikeStep: 1, minBid: 0.05 },
  dates: delta(dates.map(off)), spot: delta(spotC), div, runs, windows, EXPECT };

const body = `/* GENERATED by tools/make-data.cjs from the 2026-09-08 research snapshot of the former integ.life/investment page
   (MODEL-ONLY: real SPY closes and dividends; option prices from that engine's Black–Scholes model on a VIX input, not
   market quotes). Do not edit; see BRIEF.md "Data". Series are comma-separated deltas: dates in days from 2018-01-01,
   SPY closes and option liabilities in cents;
   option credits in units of $0.0001 so that eight years of them still add up to the cent. UMD: window.WheelData in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.WheelData = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  return ${JSON.stringify(D)};
});
`;
const OUT = path.join(__dirname, '..', 'data.js');
fs.writeFileSync(OUT, body);
console.log(`wrote data.js: ${body.length} bytes, ${dates.length} trading days, ${div.length} dividends, ${Object.keys(runs).length} runs, ${windows.length} windows`);

/* ── verify: models.js reproduces the source ── */
delete require.cache[OUT];
const DD = require(OUT), M = require(path.join(__dirname, '..', 'models.js'));
let bad = 0; const worst = new Map();
const near = (a, b, t, what) => {
  const key = what.replace(/ \d{4}-\d\d(-\d\d)?$/, ''), err = Math.abs(a - b), w = worst.get(key) || { n: 0, err: 0, at: '' };
  if (err > w.err || !(err === err)) { w.err = err; w.at = `${what}: ${a} vs ${b}`; }
  if (!(err <= t)) { bad++; w.n++; }
  worst.set(key, w);
};
process.on('exit', () => { for (const [k, w] of worst) if (w.n) console.error(`MISMATCH ${k}: ${w.n} over tolerance, worst ${w.at}`); });
const L = M.load(DD);
for (const [k, f] of Object.entries(MAIN)) {
  const g = M.ledger(DD, k), d = src[k].daily;
  d.forEach((r, i) => {
    near(g.cash[i], r[ix('cash')], 0.02, `${k} cash ${r[0]}`); near(g.shares[i], r[ix('shares')], 0, `${k} shares ${r[0]}`);
    near(g.equity[i], r[ix('equity')], 0.55, `${k} equity ${r[0]}`);
  });
  const R = M.mainRun(DD, k), e = EXPECT.main[k].equity;
  near(R.s.totalReturn, e.total_return, 1e-5, k + ' total'); near(R.s.cagr, e.cagr, 1e-6, k + ' cagr'); near(R.s.maxDD, e.max_drawdown, 1e-5, k + ' mdd');
  near(R.s.vol, e.annualized_volatility, 1e-4, k + ' vol'); near(R.s.final, e.final_equity, 0.01, k + ' final');
  near(R.g.prem.at(-1), EXPECT.main[k].credits, 0.01, k + ' credits');
  const cy = M.cycles(DD, k); near(cy.length, EXPECT.main[k].cycles.length, 0, k + ' cycles');
  cy.forEach((c, j) => { const x = EXPECT.main[k].cycles[j]; if (c.startDate !== x[0] || c.endDate !== x[1]) { bad++; console.error('cycle dates', k, j); } near(c.cash, x[2], 0.02, `${k} cycle ${j}`); });
  R.annual.forEach((a, j) => near(a.ret, EXPECT.main[k].annual[j][1], 1e-5, `${k} annual ${a.year}`));
}
{
  const B = M.benchmarks(DD);
  b.daily.forEach((r, i) => { near(B.h100[i], r[ix('buy_hold_100')], 0.55, 'h100 ' + r[0]); near(B.full[i], r[ix('buy_hold')], 2, 'full ' + r[0]); });
  for (const [s, e] of [[B.s100, EXPECT.buyHold100], [B.sFull, EXPECT.buyHold]]) { near(s.totalReturn, e.total_return, 1e-5, 'bench total'); near(s.cagr, e.cagr, 1e-6, 'bench cagr'); near(s.maxDD, e.max_drawdown, 1e-4, 'bench mdd'); }
}
for (const w of DD.windows) for (const funding of ['reserve', 'monthly']) {
  const Wc = M.windowCase(DD, w.id, funding), S = demo[w.id][funding], I = S.columns.indexOf.bind(S.columns), ex = EXPECT.windows[`${w.id}-${funding}`];
  S.daily.forEach((r, k) => {
    near(Wc.dep[k], r[I('deposit')], 0, `${w.id} deposit ${r[0]}`);
    for (const side of ['wheel', 'floor', 'dca']) {
      near(Wc[side].eq[k], r[I(side + '_equity')], 2, `${w.id}-${funding} ${side} equity ${r[0]}`);
      near(Wc[side].s.twr[k], r[I(side + '_twr')], 2e-5, `${w.id}-${funding} ${side} twr ${r[0]}`);
      near(Wc[side].s.dd[k], r[I(side + '_drawdown')], 2e-5, `${w.id}-${funding} ${side} dd ${r[0]}`);
    }
    for (const side of ['wheel', 'floor']) {
      const g = Wc[side].g, o = Wc[side].off + k;
      near(g.prem[o] - g.prem[Wc[side].off - 1 >= 0 ? Wc[side].off - 1 : 0] * (Wc[side].off ? 1 : 0), r[I(side + '_premiums')], 0.02, `${w.id} ${side} premiums ${r[0]}`);
      near(g.divs[o], r[I(side + '_dividends')], 0.02, `${w.id} ${side} dividends ${r[0]}`);
      near(g.real[o], r[I(side + '_stock_realized')], 0.02, `${w.id} ${side} realised ${r[0]}`);
      near(g.unreal[o], r[I(side + '_stock_unrealized')], 0.6, `${w.id} ${side} unrealised ${r[0]}`);
    }
  });
  for (const side of ['wheel', 'floor', 'dca']) {
    const s = Wc[side].s, e = ex[side];
    near(s.totalReturn, e.total_return, 2e-5, `${w.id}-${funding} ${side} total`); near(s.cagr, e.cagr, 2e-5, `${w.id}-${funding} ${side} cagr`);
    near(s.maxDD, e.max_drawdown, 2e-5, `${w.id}-${funding} ${side} mdd`); near(s.netPnl, e.net_pnl, 2, `${w.id}-${funding} ${side} pnl`);
    near(s.worstPnl, e.worst_pnl, 2, `${w.id}-${funding} ${side} worst`); near(s.exposure, e.average_stock_exposure, 2e-5, `${w.id}-${funding} ${side} exposure`);
    near(s.vol, e.annualized_volatility, 2e-4, `${w.id}-${funding} ${side} vol`);
    for (const [a, bb] of [[s.mddDate, e.max_drawdown_date], [s.recovery, e.recovery_date], [s.worstDate, e.worst_pnl_date]]) if (a !== bb) { bad++; console.error(`MISMATCH ${w.id}-${funding} ${side} date ${a} vs ${bb}`); }
    S.monthly.forEach((m, j) => { near(Wc[side].m[j].profit, m[side + '_profit'], 2, `${w.id}-${funding} ${side} month ${m.month}`); near(Wc[side].m[j].cum, m[side + '_cumulative'], 2, `${w.id}-${funding} ${side} cum ${m.month}`); });
  }
}
console.log(bad ? `${bad} mismatches` : 'models.js reproduces every source series and statistic checked');
process.exit(bad ? 1 : 0);
