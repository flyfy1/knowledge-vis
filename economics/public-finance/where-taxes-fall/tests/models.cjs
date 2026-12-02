'use strict';
// Pins models.js against independent derivations, and every prose number ({=…} bindings) against a literal and,
// where it is not a source figure, an independent recomputation. Also: no Chinese in app.js or the partials.
// Run: node economics/public-finance/where-taxes-fall/tests/models.cjs
const path = require('path');
const M = require(path.join(__dirname, '..', 'models.js'));
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol = 1e-9) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want}`);

/* incidence: market clears, wedge = t, legal payer irrelevant */
for (const [ed, es, t] of [[0.5, 1.5, 10], [2, 0.3, 25], [0.8, 0.2, -10]]) {
  const a = M.incidence(ed, es, t, 'seller'), b = M.incidence(ed, es, t, 'buyer');
  near(`clears (${ed},${es},${t})`, M.qd(a.pb, ed), M.qs(a.ps, es));
  near('wedge = t', a.pb - a.ps, t);
  near('buyer share = es/(es+ed)', (a.pb - 100) / t, es / (es + ed));
  near('payer does not matter: pb', a.pb, b.pb); near('payer does not matter: ps', a.ps, b.ps);
  near('burdens add to revenue', a.buyerBurden + a.sellerBurden, a.rev);
}
{ const i = M.incidence(0.5, 1.5, 10); near('default pb 107.5', i.pb, 107.5); near('default q 96.25', i.q, 96.25); near('default dwl 18.75', i.dwl, 18.75); near('dwl ×4 at 2t', M.incidence(0.5, 1.5, 20).dwl / i.dwl, 4); }
{ const s = M.incidence(0.8, 0.2, -10); near('subsidy: sellers capture 80%', (s.ps - 100) / 10, 0.8); }
{ const l = M.incidence(0.5, 0, 10); near('fixed supply: sellers bear all', l.ps, 90); near('fixed supply: no loss', l.dwl, 0); }

/* revenue curve: peak at half the prohibitive tax, loss = revenue at two thirds (brute force) */
{
  const c = M.curve(0.5, 1.5, 0);
  let bt = 0, bR = -1; for (let t = 0; t <= c.tMax; t += 0.001) { const R = M.curve(0.5, 1.5, t).R; if (R > bR) { bR = R; bt = t; } }
  near('peak = tMax/2', bt, c.tPeak, 0.002); near('peak revenue', bR, c.Rpeak, 1e-3);
  const x = M.curve(0.5, 1.5, c.tCross); near('loss = revenue at 2/3 tMax', x.D, x.R, 1e-9);
  near('tMax 266.7', c.tMax, 800 / 3);
}

/* Ramsey: revenue met; optimum close to t_A/t_B = k_B/k_A; beats a uniform tax */
{
  const b = M.ramseyBest(), u = M.ramseyUniform();
  near('revenue met', b.r.tA * (100 - b.r.kA * b.r.tA) + b.r.tB * (100 - b.r.kB * b.r.tB), 1000, 1e-6);
  near('inverse-elasticity rule (small tax)', b.r.tA / b.r.tB, b.r.kB / b.r.kA, 0.05);
  ok('optimum beats uniform', b.dwl < u.dwl, `${b.dwl} vs ${u.dwl}`);
  near('uniform: equal taxes', u.tA, u.tB, 1e-9);
}

/* Laffer: numeric peak = 1/(1+ae); SSG example e = 0.5, a = 1.6: 55.6%, 43.1% lost at τ = 35%, MEB 76% */
for (const [e, a] of [[0.12, 1.6], [0.25, 1.6], [0.4, 1.6], [0.5, 1.6], [0.25, 1]]) {
  let bt = 0, bR = -1; for (let t = 0; t < 1; t += 1e-4) { const R = M.laffer(e, a, t).R; if (R > bR) { bR = R; bt = t; } }
  near(`peak (${e},${a})`, bt, 1 / (1 + a * e), 2e-4);
}
{ const L = M.laffer(0.5, 1.6, 0.35); near('SSG τ* 55.6%', L.star, 0.5556, 1e-4); near('SSG 43.1% lost', L.lost, 0.431, 5e-4); near('SSG MEB 0.76', L.meb, 0.757, 1e-3); }
{ let s = 0; const ae = 0.4, tau = 0.5; const m = 200000; for (let i = 0; i < m; i++) { const x = (i + 0.5) * tau / m; s += x * ae * Math.pow(1 - x, ae - 1) * tau / m; } near('excess burden integral', M.laffer(0.25, 1.6, 0.5).eb, s, 1e-5); }

/* IIT: quick deductions agree with the bracket sum; bonus notches */
for (const x of [0, 20000, 36000, 100000, 144000, 250000, 420000, 700000, 1500000]) near(`quick deduction ${x}`, M.iit(x + 60000).tax, M.bracketTax(M.IIT_YEAR, x), 1e-6);
{
  const N = M.bonusNotches();
  near('bonus 36,000 tax 1,080', N[0].before, 1080); near('bonus 36,001 tax 3,390.1', N[0].after, 3390.1, 1e-6);
  near('dead zone ends 38,566.67', N[0].end, 38566.6667, 1e-3); near('144,000 jump 13,200.2', N[1].jump, 13200.2, 1e-6); near('dead zone ends 160,500', N[1].end, 160500, 1e-6);
  near('benefit cliff: 603% implied', M.iit(95000, { benefit: { B: 6000, cut: 95000 } }).implied, 6.03, 1e-9);
}

/* VAT chain */
{
  near('VAT = rate × final value', M.vat('vat', 0.13).total, 13); near('retail sales tax same', M.vat('retail', 0.13).total, 13);
  near('turnover cascade', M.vat('turnover', 0.13).total, 0.13 * 30 + 0.13 * (33.9 + 30) + 0.13 * (33.9 + 30 + 0.13 * 63.9 + 40), 1e-9);
  near('exempt middle raises tax', M.vat('exMid', 0.13).total, 3.9 + 0.13 * 103.9, 1e-9);
  near('exempt last lowers tax', M.vat('exLast', 0.13).total, 7.8, 1e-9); near('exempt last price', M.vat('exLast', 0.13).final, 107.8, 1e-9);
}

/* price cap */
{
  const C = M.cap();
  near('year 0 shortage 9', C.path[0].shortage, 9); near('year 0 shadow 103', C.path[0].shadow, 103);
  near('year 10 stock', C.path[10].Q, 85 + 13.5 * Math.pow(0.7, 10)); near('long-run shadow 130', C.closed.shadow, 130);
  near('shadow clears demand', M.qd(C.path[10].shadow, 0.5), C.path[10].Q);
}

/* land: price drop = PV of taxes */
{ const L = M.land(0.03, 0.01, 0.6); near('drop 25%', L.drop, 0.25); near('drop = PV tax', 100 - L.P, L.pvTax); near('full pass-through 7→5', M.fullPass(0.07, 0.05), 1.05 / 1.07 - 1); }


/* ── prose bindings: each {=name} pinned to its literal; the model ones re-derived by hand ── */
const fs = require('fs');
const B = require(path.join(__dirname, '..', 'bindings.cjs'))(M);
const WANT = {
  'ch2.pb': '107.5', 'ch2.ps': '97.5', 'ch2.buy': '75', 'ch2.sell': '25', 'ch2.q': '96.25', 'ch2.rev': '962.5', 'ch2.dwl': '18.75',
  'ch2.tagB': '97.5', 'ch2.tagS': '107.5', 'ch2.pbE': '104.3', 'ch2.buyE': '42.9', 'ch2.prEmp': '101.7', 'ch2.prWk': '91.7', 'ch2.prShare': '83.3',
  'ch3.dwl20': '75', 'ch3.dwl5': '4.69', 'ch3.rev20': '1850', 'ch3.best': '74.3', 'ch3.bestD': '8.88', 'ch3.uniD': '11.75', 'ch3.halfD': '11.89',
  'ch3.tA': '7.56', 'ch3.tB': '2.62', 'ch3.uniT': '5.12', 'ch3.ratio': '2.89', 'ch3.tRatio': '2.89',
  'ch4.tMax': '266.7', 'ch4.tPeak': '133.3', 'ch4.rPeak': '6666.7', 'ch4.tCross': '177.8', 'ch4.r50': '4062.5', 'ch4.d50': '468.75',
  'ch4.m50': '0.30', 'ch4.m10': '0.04', 'ch4.m100': '1.5', 'ch4.eLo': '0.12', 'ch4.eHi': '0.4', 'ch4.a': '1.6',
  'ch4.s12': '83.9', 'ch4.s25': '71.4', 'ch4.s40': '61.0', 'ch4.s50': '55.6', 'ch4.eEx': '0.5', 'ch4.tauEx': '35', 'ch4.lost': '43.1', 'ch4.meb': '76',
  'ch5.inc': { zh: '50', en: '500,000' }, 'ch5.ti': { zh: '44', en: '440,000' }, 'ch5.tax': '79,080', 'ch5.avg': '15.8', 'ch5.marg': '30', 'ch5.avgTi': '18.0',
  'ch5.b0': '1080', 'ch5.b1': '3390.1', 'ch5.j1': '2310.1', 'ch5.e1': '38,566.67', 'ch5.j2': '13,200.2', 'ch5.e2': '160,500', 'ch5.cliff': '603',
  'ch6.vat': '13', 'ch6.final': '113', 'ch6.s1': '3.9', 'ch6.s2': '3.9', 'ch6.s3': '5.2', 'ch6.t2': '7.8', 'ch6.turn': '26.79', 'ch6.merge': '17.41',
  'ch6.exMid': '17.41', 'ch6.exMidP': '117.41', 'ch6.exLast': '7.8', 'ch6.exLastP': '107.8',
  'ch7.sell': '80', 'ch7.ps': '108', 'ch7.pb': '98', 'ch7.cost': '1016', 'ch7.dwl': '8', 'ch7.cut': '2',
  'ch8.d': '107.5', 'ch8.q': '98.5', 'ch8.short': '9', 'ch8.sh': '103', 'ch8.gap': '15',
  'ch9.q1': '94.45', 'ch9.q10': '85.4', 'ch9.short10': '22.1', 'ch9.sh10': '129.2', 'ch9.target': '85', 'ch9.shInf': '130',
  'ch10.drop': '25', 'ch10.p': '75', 'ch10.pv': '25', 'ch10.tax': '0.75', 'ch10.house': '15', 'ch10.sell0': '100',
  'ch11.asym': '2', 'ch11.fnsN': '60,000', 'ch11.fnsDrop': '1.3', 'ch11.fnsPass': '70', 'ch11.pass7': '1.87', 'ch11.pass19': '2.52',
  'ch11.dmqStay': '20', 'ch11.dmqSup': '15', 'ch11.dmqRent': '5.1', 'ch11.fpsN': '6800', 'ch11.fpsY': '20',
  'ch11.sszO': '40', 'ch11.sszW': '30–35', 'ch11.sszL': '25–30', 'ch11.sssFrom': '31', 'ch11.sssTo': '15', 'ch11.sssAge': '26', 'ch11.sssEmp': '2–3',
  'ch11.p2min': '15', 'ch11.vatSmall': { zh: '500', en: '5' }, 'ch11.levy': '3'
};
// per-language bindings ({ zh, en }) are pinned per language
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
for (const k of Object.keys(B)) ok(`binding ${k} pinned`, same(WANT[k], B[k]), `got ${JSON.stringify(B[k])}, pinned ${JSON.stringify(WANT[k])}`);
for (const k of Object.keys(WANT)) ok(`pinned ${k} still bound`, k in B);
// hand derivations of the model bindings (independent of models.js formulas)
{
  // ch2: linear curves through (100,100); Pb = 100 + t·es/(es+ed)
  const pb = (ed, es, t) => 100 + t * es / (es + ed);
  near('ch2 pb by hand', pb(0.5, 1.5, 10), 107.5); near('ch2 q by hand', 100 * (1 - 0.5 * 0.075), 96.25);
  near('ch2 elastic buyers', pb(2, 1.5, 10), 100 + 10 * 1.5 / 3.5); near('payroll employer', pb(0.5, 0.1, 10), 100 + 10 / 6);
  near('payroll workers share', 0.5 / 0.6, 0.8333333, 1e-6);
  // ch3: square law, DWL = ½·t·ΔQ with ΔQ = k·t, k = 0.375
  near('ch3 dwl 20', 0.5 * 20 * 0.375 * 20, 75); near('ch3 dwl 5', 0.5 * 5 * 0.375 * 5, 4.6875); near('ch3 rev 20', 20 * (100 - 7.5), 1850);
  // Ramsey: brute force over shares with a hand-written quadratic root
  const k = (ed, es) => ed * es / (ed + es), tf = (kk, R) => (100 - Math.sqrt(10000 - 4 * kk * R)) / (2 * kk);
  let bs = 0, bd = Infinity; for (let i = 1; i < 10000; i++) { const s = i / 10000, a = tf(k(0.3, 1), 1000 * s), b = tf(k(2, 1), 1000 * (1 - s)); const d = 0.5 * k(0.3, 1) * a * a + 0.5 * k(2, 1) * b * b; if (d < bd) { bd = d; bs = s; } }
  near('ramsey share by hand', bs, 0.7429, 2e-4); near('ramsey loss by hand', bd, 8.8785, 1e-3);
  // ch4: Laffer τ* = 1/(1 + 1.6e)
  near('laffer 0.12', 1 / (1 + 1.6 * 0.12), 0.8389, 1e-4); near('laffer 0.4', 1 / (1 + 0.64), 0.6098, 1e-4);
  near('MCF at t=50: kt/(Q0−2kt)', 0.375 * 50 / (100 - 2 * 0.375 * 50), 0.3);
  // ch5: bracket sum for 440,000 of taxable income
  near('iit 440,000 by brackets', 36000 * 0.03 + 108000 * 0.10 + 156000 * 0.20 + 120000 * 0.25 + 20000 * 0.30, 79080, 1e-6);
  near('bonus 36,001: 10% − 210', 36001 * 0.1 - 210, 3390.1, 1e-9); near('dead zone: B − 0.1B + 210 = 34,920', (36000 - 1080 - 210) / 0.9, 38566.6667, 1e-3);
  // ch6: exempt mill: farm 3.9, bakery 13% of (33.9 + 30 + 40)
  near('exempt mill by hand', 3.9 + 0.13 * 103.9, 17.407, 1e-9);
  // ch7: subsidy, sellers' share = ed/(ed+es)
  near('subsidy sellers 80%', 0.8 / 1.0, 0.8); near('subsidy cost', 10 * 100 * (1 + 0.2 * 0.08), 1016, 1e-9);
  // ch8–9: D = 100(1 + 0.5·0.15), Q0 = 100(1 − 0.1·0.15); year 10: 85 + 13.5·0.7^10
  near('cap demand', 107.5, 100 * (1 + 0.5 * 0.15)); near('year 10 shortage', 107.5 - (85 + 13.5 * Math.pow(0.7, 10)), 22.1187, 1e-4);
  // ch10: P = 3/(0.03 + 0.01)
  near('land price', 3 / 0.04, 75);
}
// no Chinese in app.js or the partials (copy lives in content.*.md)
{
  const CJK = /[㐀-鿿＀-￯]/;
  for (const f of ['app.js', 'models.js', 'bindings.cjs']) ok(`no CJK in ${f}`, !CJK.test(fs.readFileSync(path.join(__dirname, '..', f), 'utf8')));
  for (const f of fs.readdirSync(path.join(__dirname, '..', 'figures'))) ok(`no CJK in figures/${f}`, !CJK.test(fs.readFileSync(path.join(__dirname, '..', 'figures', f), 'utf8')));
}

console.log(`${n - fails}/${n} checks passed`);
if (fails) process.exit(1);
