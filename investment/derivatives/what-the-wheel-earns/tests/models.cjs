'use strict';
// Pins every number the prose states. Backtest numbers are checked against the statistics the original research engine
// itself reported (data.js EXPECT, copied verbatim from the snapshot), not only against models.js; option numbers are
// re-derived with an independent Black–Scholes written here. The built prose (copy.zh.js) must say each binding, the
// hand-typed dates/strikes must match the ledger, slider defaults must match the prose, live-sentence branches must be
// reachable, models.js/app.js carry no Chinese, the honesty notes and disclaimer are present, and required links exist.
// Run: node investment/derivatives/what-the-wheel-earns/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const dir = path.join(__dirname, '..');
const M = require(path.join(dir, 'models.js')), D = require(path.join(dir, 'data.js')), L = M.load(D), E = D.EXPECT;
const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(dir, 'copy.zh.js'), 'utf8'), ctx);
const Z = ctx.window.ESSAY_COPY.zh;
const { unprefill } = require(path.join(dir, '../../../scripts/lib/prefill.cjs'));
const html = unprefill(fs.readFileSync(path.join(dir, 'index.html'), 'utf8'), Z);
const B = require(path.join(dir, 'bindings.cjs'))(M);
const refs = JSON.parse(fs.readFileSync(path.join(dir, 'refs.json'), 'utf8'));

let n = 0, fails = 0;
function check(name, got, want) { n++; if (got !== want) { fails++; console.error(`FAIL ${name}: got ${got}, expected ${want}`); } }
function ok(name, cond) { n++; if (!cond) { fails++; console.error('FAIL ' + name); } }
function says(key, phrase) { n++; if (!Z[key] || !Z[key].includes(phrase)) { fails++; console.error(`FAIL prose ${key} should contain "${phrase}"`); } }
function never(phrase) { n++; const k = Object.keys(Z).find(k => Z[k].includes(phrase)); if (k) { fails++; console.error(`FAIL prose ${k} must not contain "${phrase}"`); } }
const f = (x, d) => M.fmt(x, d), P = (x, d) => f(x * 100, d == null ? 1 : d) + '%', PA = (x, d) => P(Math.abs(x), d);
const slider = id => { const m = html.match(new RegExp(`id="${id}" min="([^"]+)" max="([^"]+)" step="([^"]+)" value="([^"]+)"`)); if (!m) throw new Error('no slider ' + id); return { min: +m[1], max: +m[2], step: +m[3], value: +m[4] }; };
const near = (a, b, tol) => Math.abs(a - b) <= (tol || 1e-9);
const bound = (name, want) => { check(name, B[name], want); n++; if (!Object.values(Z).some(s => s.includes(want))) { fails++; console.error(`FAIL binding ${name}=${want} not found in prose`); } };

/* ── independent Black–Scholes (Abramowitz–Stegun erf, own strike search) ── */
function erf(x) { const s = Math.sign(x); x = Math.abs(x); const t = 1 / (1 + 0.3275911 * x); return s * (1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x)); }
const N = x => 0.5 * (1 + erf(x / Math.SQRT2));
function bs(S, K, T, r, q, s, right) {
  const d1 = (Math.log(S / K) + (r - q + s * s / 2) * T) / (s * Math.sqrt(T)), d2 = d1 - s * Math.sqrt(T);
  return right === 'C' ? { price: S * Math.exp(-q * T) * N(d1) - K * Math.exp(-r * T) * N(d2), delta: Math.exp(-q * T) * N(d1), pItm: N(d2) }
    : { price: K * Math.exp(-r * T) * N(-d2) - S * Math.exp(-q * T) * N(-d1), delta: -Math.exp(-q * T) * N(-d1), pItm: N(-d2) };
}
function pick(sigma, right, T, target) {
  let best = null; T = T || 30 / 365; target = target || 0.3;
  for (let K = 300; K <= 700; K++) { if (right === 'C' ? K <= 500 : K >= 500) continue; const o = bs(500, K, T, 0.03, 0, sigma, right || 'P'), d = Math.abs(Math.abs(o.delta) - target); if (!best || d < best.d - 1e-12) best = { K, d, ...o }; }
  return best;
}
const BS = M.DEFAULTS.bs;
check('defaults S/T/r/q', [BS.S, BS.T * 365, BS.r, BS.q].join(), '500,30,0.03,0');

/* ── the backtest against the engine's own reported numbers ── */
const eb = E.main.base, ef = E.main.floor;
bound('bt.tot', P(eb.equity.total_return)); bound('bt.cagr', P(eb.equity.cagr, 2)); bound('bt.mdd', PA(eb.equity.max_drawdown));
bound('bt.prem', f(eb.credits, 0)); bound('bt.pnl', f(eb.equity.final_equity - D.initial, 0));
bound('bt.sales', String(eb.counts.SIGNAL)); bound('bt.puts', String(eb.counts.SELL_PUT)); bound('bt.calls', String(eb.counts.SELL_CALL)); bound('bt.assign', String(eb.counts.PUT_ASSIGNED));
check('call assignments = put assignments', eb.counts.CALL_ASSIGNED, eb.counts.PUT_ASSIGNED);
bound('bt.days', f(L.dates.length, 0)); check('first/last day', L.dates[0] + ' ' + L.dates.at(-1), '2018-01-02 2025-12-31');
// liability at the end = ending cash − final equity (one open put, no shares)
bound('bt.liab', f(eb.endingCash - eb.equity.final_equity, 0));
// the four parts add up to the P&L
{ const g = M.ledger(D, 'base'); ok('prem+real+div−liab = pnl', near(g.prem.at(-1) + g.real.at(-1) + g.divs.at(-1) - g.liab.at(-1), eb.equity.final_equity - D.initial, 0.02)); bound('bt.real', f(g.real.at(-1), 0)); bound('bt.div', f(g.divs.at(-1), 0)); check('dividend events', g.trades.filter(t => t.code === 'd').length, eb.counts.DIVIDEND); }
bound('h.tot', P(E.buyHold100.total_return)); bound('h.cagr', P(E.buyHold100.cagr, 2)); bound('h.mdd', PA(E.buyHold100.max_drawdown));
bound('f.tot', P(E.buyHold.total_return)); bound('f.cagr', P(E.buyHold.cagr, 2)); bound('f.mdd', PA(E.buyHold.max_drawdown));
{ const R = M.mainRun(D, 'base'), Bm = M.benchmarks(D); bound('expo.w', P(R.s.exposure)); bound('expo.h', P(Bm.s100.exposure)); bound('expo.f', P(Bm.sFull.exposure));
  ok('wheel exposure < 100-share exposure < full', R.s.exposure < Bm.s100.exposure && Bm.s100.exposure < Bm.sFull.exposure);
  check('model total = engine total', P(R.s.totalReturn), P(eb.equity.total_return)); check('model vol = engine vol', P(R.s.vol, 2), P(eb.equity.annualized_volatility, 2)); }

/* ── ch1–ch3: illustrative option numbers, independent BS ── */
{ const s = slider('w1Sig'), st = slider('w1St'); check('ch1 slider sigma', s.value, 20); check('ch1 slider ST', st.value, 480);
  const p = pick(0.2); ok('ch1 model strike = independent', M.pickStrike({ ...BS, sigma: 0.2, right: 'P' }).K === p.K && near(M.pickStrike({ ...BS, sigma: 0.2, right: 'P' }).price, p.price, 1e-4));
  bound('ch1.K', String(p.K)); bound('ch1.dist', P(1 - p.K / 500)); bound('ch1.prem', f(p.price, 2)); bound('ch1.premC', f(p.price * 100, 0)); bound('ch1.coll', f(p.K * 100, 0));
  bound('ch1.yield', P(p.price / p.K, 2)); bound('ch1.ann', P(p.price / p.K * 365 / 30)); bound('ch1.be', f(p.K - p.price, 2)); bound('ch1.pitm', P(p.pItm, 0));
  bound('ch1.pl480', f((p.K - 480 - p.price) * 100, 0)); bound('ch1.st480', f((500 - 480) * 100, 0));
  for (const [ST, br] of [[480, 'itm'], [520, 'otm']]) ok(`ch1 branch ${br} reachable at ${ST}`, (ST >= p.K ? 'otm' : 'itm') === br && Z['ch1.say.' + br]); }
{ check('ch2 slider K', slider('w2K').value, 510); const c = bs(500, 510, 30 / 365, 0.03, 0, 0.2, 'C').price, p = bs(500, 510, 30 / 365, 0.03, 0, 0.2, 'P').price;
  bound('ch2.C', f(c, 2)); bound('ch2.P', f(p, 2)); bound('ch2.cp', f(p - c, 2)); bound('ch2.pv', f(510 * Math.exp(-0.03 * 30 / 365) - 500, 2));
  ok('parity P − C = PV(K) − S', near(p - c, 510 * Math.exp(-0.03 * 30 / 365) - 500, 1e-6)); }
{ check('ch3 slider defaults', [slider('w3Sig').value, slider('w3Dte').value, slider('w3Tgt').value].join(), '20,30,30');
  const p10 = pick(0.1), p38 = pick(0.38); bound('ch3.K10', String(p10.K)); bound('ch3.p10', f(p10.price, 2)); bound('ch3.a10', P(p10.price / p10.K * 365 / 30));
  bound('ch3.K38', String(p38.K)); bound('ch3.p38', f(p38.price, 2)); bound('ch3.a38', P(p38.price / p38.K * 365 / 30));
  ok('ch3 call branch picks a strike above spot', pick(0.2, 'C').K > 500); ok('ch3 call side in model', M.pickStrike({ ...BS, right: 'C' }).K === pick(0.2, 'C').K);
  // the first two trades: inverted volatility from the engine's own mid price
  const g = M.ledger(D, 'base'), s = g.trades.filter(t => t.code === 'P' || t.code === 'C');
  check('first trade', `${L.dates[s[0].i]} ${s[0].code}${s[0].K} ${M.iso(s[0].exp)}`, '2018-01-03 P265 2018-02-02');
  check('second trade', `${L.dates[s[1].i]} ${s[1].code}${s[1].K}`, '2018-02-06 P258');
  says('ch3.p4', '2018 年 1 月 3 日'); says('ch3.p4', '行权价 265 美元'); says('ch3.p4', '2 月 6 日'); says('ch3.p4', '258 美元'); says('ch3.p4', '2 月 2 日到期');
  const inv = (t, q) => { const S = L.spot[t.i], T = (t.exp - L.off[t.i]) / 365, mid = M.fillOf(D, t).mid; let lo = 0.01, hi = 3; for (let k = 0; k < 100; k++) { const m = (lo + hi) / 2; if (bs(S, t.K, T, D.config.rate, q, m, 'P').price > mid) hi = m; else lo = m; } return { S, mid, iv: (lo + hi) / 2, dist: 1 - t.K / S }; };
  const a = inv(s[0], 0), b = inv(s[1], 0), aq = inv(s[0], 0.018), bq = inv(s[1], 0.018);
  bound('ch3.t1S', f(a.S, 2)); bound('ch3.t1mid', f(a.mid, 2)); bound('ch3.t1iv', P(a.iv, 0)); bound('ch3.t2S', f(b.S, 2)); bound('ch3.t2mid', f(b.mid, 2)); bound('ch3.t2iv', P(b.iv, 0));
  ok('"将近四倍": iv ratio in [3.5,4)', b.iv / a.iv >= 3.5 && b.iv / a.iv < 4); says('ch3.p4', '将近四倍');
  ok('"远了一倍": distance ratio in [1.8,2.3]', b.dist / a.dist >= 1.8 && b.dist / a.dist <= 2.3); says('ch3.p4', '远了一倍');
  ok('"好几倍": premium ratio ≥ 4', b.mid / a.mid >= 4); says('ch3.p4', '好几倍');
  ok('"低约半个百分点" with 1.8% dividend', [a.iv - aq.iv, b.iv - bq.iv].every(d => d > 0.003 && d < 0.008)); says('ch3.p4', '半个百分点'); }

/* ── ch4: cycles ── */
{ const cy = M.cycles(D, 'base'); check('cycle count = engine', cy.length, eb.cycles.length);
  cy.forEach((c, i) => ok(`cycle ${i + 1} = engine`, c.startDate === eb.cycles[i][0] && c.endDate === eb.cycles[i][1] && near(c.cash, eb.cycles[i][2], 0.01)));
  const c1 = cy[0], part = (c, code) => M.sum(c.items.filter(t => t.code === code).map(t => t.cash)), worst = cy.reduce((a, c) => (c.cash < a.cash ? c : a));
  bound('ch4.c1put', f(part(c1, 'P'), 2)); bound('ch4.c1calls', f(part(c1, 'C'), 2)); bound('ch4.c1div', f(part(c1, 'd'), 2)); bound('ch4.c1stock', f(part(c1, 'p') + part(c1, 'c'), 0)); bound('ch4.c1cash', f(eb.cycles[0][2], 2));
  bound('ch4.pos', String(eb.cycles.filter(c => c[2] > 0).length)); bound('ch4.neg', String(eb.cycles.filter(c => c[2] < 0).length));
  bound('ch4.wCall', f(part(worst, 'C'), 2)); bound('ch4.wStock', f(-(part(worst, 'p') + part(worst, 'c')), 0)); bound('ch4.wCash', f(Math.min(...eb.cycles.map(c => c[2])), 0));
  const seq = c => c.items.map(x => L.dates[x.i].slice(5) + x.code + (x.K || '')).join(' ');
  check('first cycle sequence', seq(c1), '03-13P273 04-13p273 04-17C275 05-18x275 05-22C280 06-15d 06-22x280 06-26C277 07-27c277');
  check('worst cycle sequence', seq(worst), '02-11P327 03-13p327 03-17C266 03-20d 04-17c266');
  for (const p of ['2018 年 3 月 13 日', '273 美元', '4 月 13 日', '27,300 美元', '275', '280', '277', '6 月 15 日']) says('ch4.p2', p);
  for (const p of ['2 月 11 日', '327 美元', '3 月 13 日', '266 美元', '269.32 美元']) says('ch4.p3', p);
  check('SPY close 2020-03-13', f(L.spot[M.at(L, '2020-03-13')], 2), '269.32'); ok('"低了五十多美元"', 327 - L.spot[M.at(L, '2020-03-13')] >= 50 && 327 - L.spot[M.at(L, '2020-03-13')] < 60);
  check('ch4 has 11 cycles in cyc string', Z['ch4.cyc'].includes('{n}'), true);
  for (const k of ['P', 'p', 'C', 'c', 'x', 'd']) ok('event code ' + k + ' has text', !!Z['ch4.ev.' + k]); }

/* ── ch5: the ledger ── */
{ const g = M.ledger(D, 'base'), k = M.at(L, '2020-03-23'); check('ch5 slider on 2020-03-23', slider('w5Day').value, k); check('ch5 slider max', slider('w5Day').max, L.dates.length - 1);
  bound('ch5.gap', f(eb.credits - (eb.equity.final_equity - D.initial), 0)); bound('ch5.premC', f(g.prem[k], 0)); bound('ch5.spotC', f(L.spot[k], 2)); bound('ch5.unrealC', f(-g.unreal[k], 0));
  bound('ch5.pnlC', f(g.equity[k] - D.initial, 0)); bound('ch5.overC', f(g.prem[k] - (g.equity[k] - D.initial), 0));
  ok('2020-03-23 is the worst wheel day', E.windows['long_run-reserve'].wheel.worst_pnl_date === '2020-03-23'); says('ch5.p3', '2020 年 3 月 23 日'); says('ch5.p3', '327 美元');
  ok('shares held on 2020-03-23', g.shares[k] === 100); }

/* ── ch6 ── */
{ check('ch6 slider defaults', [slider('w6Day').value, slider('w6Rate').value].join(), `${L.dates.length - 1},0`);
  const y = (a, yr) => a.find(r => r[0] === yr); bound('ch6.y22w', P(y(eb.annual, '2022')[1], 2)); bound('ch6.y22h', P(y(E.annualBench, '2022')[1], 2)); bound('ch6.y22f', P(y(E.annualBench, '2022')[2], 2));
  // cash interest at 2%: independent loop over the ledger cash
  const g = M.ledger(D, 'base'), Bm = M.benchmarks(D);
  const withI = (eq, cash) => { let acc = 0; for (let i = 1; i < eq.length; i++) { const gr = Math.pow(1.02, (L.off[i] - L.off[i - 1]) / 365); acc = acc * gr + cash[i - 1] * (gr - 1); } return eq.at(-1) + acc; };
  const w2 = M.withInterest(D, 0, g.equity, g.cash, 0.02).at(-1), h2 = M.withInterest(D, 0, Bm.h100, Bm.cash100, 0.02).at(-1);
  ok(`interest overlay = compounding loop (${f(w2, 0)} vs ${f(withI(g.equity, g.cash), 0)})`, near(w2, withI(g.equity, g.cash), 1) && near(h2, withI(Bm.h100, Bm.cash100), 1));
  bound('ch6.w2', P(w2 / D.initial - 1)); bound('ch6.h2', P(h2 / D.initial - 1)); ok('even with 2% interest the wheel trails 100 shares', w2 < h2); }

/* ── ch7: windows against the engine ── */
{ const ew = (id, fu) => E.windows[id + '-' + fu];
  for (const id of ['long_run', 'choppy_2018', 'crash_2020', 'bear_2022', 'rally_2023', 'swing_2025']) for (const fu of ['reserve', 'monthly']) {
    const W = M.windowCase(D, id, fu), e = ew(id, fu);
    for (const side of ['wheel', 'floor', 'dca']) { const s = W[side].s, x = e[side]; ok(`${id}/${fu}/${side} = engine`, near(s.netPnl, x.net_pnl, 0.02) && near(s.totalReturn, x.total_return, 1e-6) && near(s.maxDD, x.max_drawdown, 1e-6) && (s.recovery || null) === (x.recovery_date || null) && near(s.exposure, x.average_stock_exposure, 1e-6)); } }
  bound('ch7.lrRes', P(ew('long_run', 'reserve').wheel.total_return)); bound('ch7.lrMon', P(ew('long_run', 'monthly').wheel.total_return)); bound('ch7.lrDcaExpo', P(ew('long_run', 'monthly').dca.average_stock_exposure, 0));
  bound('ch7.crWorst', f(ew('crash_2020', 'reserve').wheel.worst_pnl, 0)); bound('ch7.crW', f(ew('crash_2020', 'reserve').wheel.net_pnl, 0)); bound('ch7.crF', f(ew('crash_2020', 'reserve').floor.net_pnl, 0)); bound('ch7.crD', f(ew('crash_2020', 'reserve').dca.net_pnl, 0));
  bound('ch7.beW', f(ew('bear_2022', 'reserve').wheel.net_pnl, 0)); bound('ch7.beWdd', PA(ew('bear_2022', 'reserve').wheel.max_drawdown)); bound('ch7.beF', f(ew('bear_2022', 'reserve').floor.net_pnl, 0)); bound('ch7.beFdd', PA(ew('bear_2022', 'reserve').floor.max_drawdown));
  bound('ch7.beFexpo', P(ew('bear_2022', 'reserve').floor.average_stock_exposure, 0)); bound('ch7.beWexpo', P(ew('bear_2022', 'reserve').wheel.average_stock_exposure, 0));
  bound('ch7.raW', f(ew('rally_2023', 'reserve').wheel.net_pnl, 0)); bound('ch7.raD', f(ew('rally_2023', 'reserve').dca.net_pnl, 0));
  check('rally wheel drawdown date', ew('rally_2023', 'reserve').wheel.max_drawdown_date, '2025-04-08'); ok('rally wheel never recovers', !ew('rally_2023', 'reserve').wheel.recovery_date); says('ch7.l3', '2025 年 4 月 8 日');
  ok('wheel P&L does not depend on funding', near(M.windowCase(D, 'long_run', 'reserve').wheel.s.netPnl, M.windowCase(D, 'long_run', 'monthly').wheel.s.netPnl, 0.01));
  for (const id of ['long_run', 'choppy_2018', 'crash_2020', 'bear_2022', 'rally_2023', 'swing_2025']) ok('window name ' + id, !!Z['ch7.win.' + id]); }

/* ── ch8: variants ── */
{ bound('fl.tot', P(ef.equity.total_return)); bound('fl.prem', f(ef.credits, 0)); bound('fl.real', f(M.ledger(D, 'floor').real.at(-1), 0));
  bound('iv.lo', P(E.main.iv080.equity.total_return)); bound('iv.hi', P(E.main.iv120.equity.total_return));
  const F = M.ledger(D, 'floor').trades, a = F.find(t => t.code === 'p' && L.dates[t.i] === '2022-02-11'), c = F.find(t => t.code === 'c' && L.dates[t.i] === '2023-11-24');
  ok('floor: assigned 454 on 2022-02-11, called at 454 on 2023-11-24', a && a.K === 454 && c && c.K === 454); says('ch8.p2', '2022 年 2 月 11 日'); says('ch8.p2', '2023 年 11 月 24 日'); says('ch8.p2', '454 美元');
  ok('floor rule: no call strike below the basis', (() => { const g = M.ledger(D, 'floor'); return g.trades.filter(t => t.code === 'C').every(t => t.K >= g.basis[t.i] - 1e-9); })());
  for (const id of ['base', 'floor', 'iv080', 'iv120']) ok('run name ' + id, !!Z['ch8.run.' + id]); }

/* ── ch9: costs ── */
{ check('ch9 slider defaults', [slider('w9H').value, slider('w9Slip').value, slider('w9Comm').value].join(), '5,1,0.65');
  const d = M.DEFAULTS.costs, base = M.withCosts(D, 'base', d).equity; ok('cost overlay at defaults = engine', near(base.at(-1), eb.equity.final_equity, 0.05));
  bound('ch9.zero', P(M.stats(D, 0, M.withCosts(D, 'base', { h: 0, slip: 0, comm: 0 }).equity).totalReturn)); bound('ch9.h10', P(M.stats(D, 0, M.withCosts(D, 'base', { ...d, h: 0.1 }).equity).totalReturn));
  // the overlay is exact only while every sale stays a sale: bid ≥ 0.05, spread sane
  const g = M.ledger(D, 'base'), mids = g.trades.filter(t => t.code === 'P' || t.code === 'C').map(t => M.fillOf(D, t).mid);
  ok('every sale keeps bid ≥ 0.05 up to the slider max (h = 20%)', mids.every(m => m * 0.8 - 0.1 >= 0.05)); ok('min mid', Math.min(...mids) > 0.9); }

/* ── ch10: early exercise ── */
{ check('ch10 slider defaults', [slider('w10M').value, slider('w10Tau').value, slider('w10Sig').value].join(), '5,14,15');
  const e = M.DEFAULTS.early; check('early defaults', [e.S - e.K, e.tau * 365, e.sigma, e.div].join(), '5,14,0.15,1.8');
  // independent: exercise iff the European put with the same strike (time value of the call ≈ put + carry) is worth less than the dividend
  // (holding: the call on the ex-dividend price S − div; its time value over intrinsic is put + carry by parity)
  const keep = tau => { const T = tau / 365, p = bs(e.S - e.div, e.K, T, e.r, 0, e.sigma, 'P').price; return p + e.K * (1 - Math.exp(-e.r * T)); };
  bound('ch10.tv', f(M.earlyCall(e).timeValue, 2)); ok('time value ≈ put + carry', near(M.earlyCall(e).timeValue, keep(14), 0.05));
  ok('14 days: hold', !M.earlyCall(e).exercise); ok('3 days: exercise', M.earlyCall({ ...e, tau: 3 / 365 }).exercise); says('ch10.p2', '还剩 3 天时就会');
  ok('both branches reachable', Z['ch10.say.yes'] && Z['ch10.say.no']);
  bound('ch10.nB', String(eb.counts.DIVIDEND)); bound('ch10.nF', String(M.exDivCalls(D, 'floor').length));
  ok('no short call in the money on an ex-dividend day', [...M.exDivCalls(D, 'base'), ...M.exDivCalls(D, 'floor')].every(x => x.S < x.K)); }

/* ── page-wide ── */
for (const file of ['models.js', 'app.js', 'data.js', 'bindings.cjs']) ok(`${file} has no CJK`, !/[㐀-鿿]/.test(fs.readFileSync(path.join(dir, file), 'utf8')));
ok('data.js < 200KB', fs.statSync(path.join(dir, 'data.js')).size < 200 * 1024);
says('hero.note', '不构成'); says('hero.note', '模型'); says('footer', 'MODEL-ONLY'); says('ch7.law', '挑出来'); says('dg.windows.cap', '不能相加'); says('ch8.p2', '不保证');
// the "月入 1%" claim quoted in ch1, the lead and ch12 is what the ch1 arithmetic gives (premium ÷ collateral ≈ 1%), and
// "相差一倍多" in ch12.q2 is the iv080 → iv120 spread
{ const p = pick(0.2), y = p.price / p.K; ok('"月入 1%": ch1 monthly yield rounds to 1%', y >= 0.005 && y < 0.015);
  for (const k of ['ch1.p3', 'hero.lead', 'ch12.title']) says(k, '月入 1%'); never('月入一成');
  const r = E.main.iv120.equity.total_return / E.main.iv080.equity.total_return; ok('"相差一倍多": iv120/iv080 return ratio in (2,3)', r > 2 && r < 3); says('ch12.q2', '相差一倍多');
  says('ch11.c2', '约四分之一'); }
// English: a currency sign never sits in front of a percentage or a minus sign, and the quoted claim matches zh
{ const cx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(dir, 'copy.en.js'), 'utf8'), cx); const EN = cx.window.ESSAY_COPY.en;
  for (const [k, s] of Object.entries(EN)) { ok(`en ${k}: no "$…%"`, !/\$[\d.,]+%/.test(s)); ok(`en ${k}: no "$−"`, !/\$[−-]\d/.test(s)); }
  ok('en ch12 title quotes 1% a month', EN['ch12.title'].includes('1% a month')); }
for (const bad of ['ThetaData', 'sha256', 'input_hash', '下载记录', '我的账户', '实盘']) never(bad);
const linked = new Set(refs.refs.map(r => r.to + (r.anchor ? '#' + r.anchor : '')));
for (const l of ['a-fair-price-for-a-bet#ch2', 'a-fair-price-for-a-bet#ch6', 'a-fair-price-for-a-bet#ch8', 'how-much-risk-is-worth-taking#ch4', 'fees-compounding', 'numbers-lie#c3']) ok('links ' + l, linked.has(l));
ok('12 chapters', [...Array(12)].every((_, i) => Z[`ch${i + 1}.title`]));

console.log(`${n} checks, ${fails} failed`);
process.exit(fails ? 1 : 0);
