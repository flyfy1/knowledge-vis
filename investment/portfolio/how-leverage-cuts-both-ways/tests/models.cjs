'use strict';
// Checks the models against published worked examples and separate calculations, then pins numbers typed into the prose.
// Run: node investment/portfolio/how-leverage-cuts-both-ways/tests/models.cjs
const path = require('path'), fs = require('fs');
const DIR = path.join(__dirname, '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M), D = M.DEFAULTS;
const zh = fs.readFileSync(path.join(DIR, 'content.zh.md'), 'utf8'), en = fs.readFileSync(path.join(DIR, 'content.en.md'), 'utf8');
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error('FAIL ' + name + (info != null ? ': ' + info : '')); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const has = (name, z, e) => { ok('zh ' + name, zh.includes(z), z); ok('en ' + name, en.includes(e), e); };

/* ── published worked examples ── */
// SEC, margin page: $50 stock, half borrowed; to $75 is +100 %, to $25 is −100 %
near('SEC 50 to 75', M.house({ price: 50, down: 0.5, chg: 0.5, rate: 0 }).ret, 1, 1e-12);
near('SEC 50 to 25', M.house({ price: 50, down: 0.5, chg: -0.5, rate: 0 }).ret, -1, 1e-12);
// SEC: $16,000 with an $8,000 loan, worth $12,000: equity 4,000; 25 % needs 3,000; 40 % needs 4,800, short 800
{ const k = 160, a = M.account({ own: 0.5, m: 0.25, price: 75 }), b = M.account({ own: 0.5, m: 0.4, price: 75 });
  near('SEC equity', a.equity * k, 4000, 1e-9); near('SEC need 25', a.need * k, 3000, 1e-9); near('SEC call 25', a.call, 0, 1e-12); near('SEC need 40', b.need * k, 4800, 1e-9); near('SEC short 40', b.call * k, 800, 1e-9);
  // after selling b.sell and repaying, or after adding b.call in cash, the account is exactly on the line
  near('sale restores the ratio', b.equity / (75 - b.sell), 0.4, 1e-12); near('cash restores the ratio', (b.equity + b.call) / 75, 0.4, 1e-12); }
// FINRA, margin calls: a $6,000 call at 40 % takes 15,000 of sales
ok('FINRA sale', B['ch3.fsell'] === '15,000');
// the line, found by walking the price down a cent at a time
for (const [own, m] of [[0.5, 0.25], [0.5, 0.4], [0.3, 0.25]]) { let p = 10000; const loan = 10000 * (1 - own); while ((p - loan) / p > m + 1e-12) p--; near('call price by search ' + own + '/' + m, p / 100, M.callPrice(100, own, m), 0.011); }
// a short sale, found by walking the price up a cent at a time; and at the line exactly m of the buy-back cost is left
for (const [i, m] of [[0.5, 0.3], [0.5, 0.4], [1, 0.3]]) { let p = 10000; while ((10000 * (1 + i) - p) / p >= m) p++; near('short call by search ' + i + '/' + m, p / 100, M.shortCallPrice(100, i, m), 0.011); }
ok('short line above the sale price', B['ch3.sp'] === '115.4');
// SEC/FINRA alert: index −1 %, 2× fund −4 %
{ const r = M.reset([-0.1, 0.1], 2); near('alert index', r.index, -0.01, 1e-12); near('alert fund', r.fundRet, -0.04, 1e-12); }
// FINRA 09-31: inverse fund, 100 → 101 → 100 loses 0.02 %, 100 → 110 → 100 loses 1.82 %
near('09-31 small', M.reset([0.01, 100 / 101 - 1], -1).fundRet, -0.0002, 5e-6); near('09-31 large', M.reset([0.1, 100 / 110 - 1], -1).fundRet, -0.0182, 5e-5);
// Avellaneda & Zhang formula against the compounding, small moves
for (const L of [2, 3, -1]) { const r = M.reset(M.route({ route: 'rnd', a: 0.01, days: 60, seed: 5 }), L); near('formula L=' + L, r.approx, r.fundRet, 0.001); }

/* ── ch2 ── */
for (const [d, c, r] of [[0.2, 0.1, 0.05], [0.35, -0.2, 0.07]]) near('return identity', M.house({ price: 100, down: d, chg: c, rate: r }).ret, c / d - (1 / d - 1) * r, 1e-12);
{ const h = M.house({ price: 100, down: 0.2, chg: 0.04, rate: 0.05 }); near('break-even', h.ret, 0, 1e-12); }

/* ── ch4: normal distribution, theory against a fine simulation with another generator, drawing order and step ── */
near('N(1.96)', M.ncdf(1.96), 0.9750021048517795, 1e-12); near('N(−5)', M.ncdf(-5), 2.866515718791946e-7, 1e-15); near('N symmetric', M.ncdf(1.3) + M.ncdf(-1.3), 1, 1e-13);
{ const K = M.callPrice(1, 0.5, 0.25), th = M.touchProb(K, 0.4, 1), th3 = M.touchProb(M.callPrice(1, 0.3, 0.25), 0.4, 1);
  let s = 123456789; const U = () => { s = (s * 48271) % 2147483647; return s / 2147483647; };
  const steps = 250, N = 20000, dt = 1 / steps, b = Math.log(K); let hit = 0, below = 0;
  for (let k = 0; k < N; k++) { let x = 0, surv = 1; for (let i = 0; i < steps; i++) { const z = Math.sqrt(-2 * Math.log(U())) * Math.cos(2 * Math.PI * U()), y = x - 0.08 * dt + 0.4 * Math.sqrt(dt) * z; if (y <= b) surv = 0; else if (surv) surv *= 1 - Math.exp(-2 * (x - b) * (y - b) / (0.16 * dt)); x = y; } hit += 1 - surv; if (x <= b) below++; }
  near('touch, bridge-corrected simulation', hit / N, th.touch, 0.011); near('below, simulation', below / N, th.below, 0.011);
  ok('nearly twice', th.touch / th.below > 1.75 && th.touch / th.below < 2, th.touch / th.below); ok('thin cushion is likelier', th3.touch > 2 * th.touch);
  const r = M.touchPaths(D.touch); ok('lab a little below theory', r.hit < th.touch && r.hit > th.touch - 0.09, r.hit + ' vs ' + th.touch); ok('hit ≥ below', r.hit >= r.below); ok('1,000 paths', r.P.length === 1000); }

/* ── ch5: a separate program with 20,000 accounts, one sale at a time, and the fixed point by bisection ── */
for (const o of [D.crowd, { shock: 0.08, share: 0.5, impact: 0.1 }, { shock: 0.05, share: 0.5, impact: 0.1 }, { shock: 0.15, share: 0.3, impact: 0.15 }, { shock: 0.1, share: 0.8, impact: 0.2 }]) {
  const N = 20000, loan = Array.from({ length: N }, (_, i) => 0.7 - 0.5 * (i + 0.5) / N), l = Math.log(1 / (1 - o.impact)) * 10; let sold = 0, p = 1 - o.shock;
  while (sold < N && (p - loan[sold]) / p < 0.25) { sold++; p = (1 - o.shock) * Math.exp(-l * o.share * sold / N); }
  const c = M.crowd(o); near('crowd price ' + JSON.stringify(o), c.price, p, 0.002);
}
ok('below the threshold nothing happens', M.crowd({ ...D.crowd, shock: 0.066 }).sold === 0 && M.crowd({ ...D.crowd, shock: 0.068 }).sold > 0);
ok('runaway sells everyone', M.crowd({ shock: 0.1, share: 0.8, impact: 0.2 }).wiped); ok('no borrowers, no echo', M.crowd({ shock: 0.3, share: 0, impact: 0.2 }).extra === 0);

/* ── ch6 ── */
{ const z = M.reset(M.route(D.reset), 2), v = M.reset(M.route({ ...D.reset, route: 'vee' }), 2); near('zigzag index', z.index, 0, 1e-12); near('order does not matter', z.fundRet, v.fundRet, 1e-12); near('zigzag by hand', z.fundRet, Math.pow(1.1 * (1 - 2 / 21), 10) - 1, 1e-12);
  near('steady by hand', M.reset(M.route({ ...D.reset, route: 'up' }), 2).fundRet, Math.pow(1.02, 20) - 1, 1e-12); ok('a −50 % day ends a 2× fund', M.reset([-0.5, 0.5], 2).fundRet === -1);
  near('daily purchase', 2 * (100 + 100 * 0.2) - 200 * 1.1, Number(B['ch6.buy']), 1e-9); }

// the fund beats the multiple when the index's total change exceeds the root of the summed squares: 500 seeds of small daily moves
for (const L of [2, 3, -1]) { let same = 0, ahead = 0; for (let seed = 1; seed <= 500; seed++) { const r = M.reset(M.route({ route: 'rnd', a: 0.01, days: 20, seed }), L); if (r.gap > 0) ahead++; if ((Math.abs(r.index) > Math.sqrt(r.v)) === (r.gap > 0)) same++; } ok('when the fund leads, L=' + L, same / 500 > 0.94 && ahead > 50 && ahead < 250, same + ' / ' + ahead); }
// touching stays near theory, and near twice finishing below, over 60 seeds
{ let h = 0, b = 0; const th = M.touchProb(M.callPrice(1, 0.5, 0.25), 0.4, 1); for (let seed = 101; seed <= 160; seed++) { const r = M.touchPaths({ ...D.touch, seed }); h += r.hit / 60; b += r.below / 60; ok('lab seed ' + seed, r.hit > th.touch - 0.09 && r.hit < th.touch + 0.05, r.hit); } ok('mean over seeds', h < th.touch && h > th.touch - 0.04 && Math.abs(b - th.below) < 0.01, h + ' ' + b); }

/* ── ch7: agrees with the neighbouring page; crash version against a long simulation of the logarithm ── */
ok('same growth rates as how-much-risk-is-worth-taking', B['ch7.n1'] === '5.38%' && B['ch7.n2'] === '4.52%' && B['ch7.n3'] === '0.42%', [B['ch7.n1'], B['ch7.n2'], B['ch7.n3']].join());
near('hilltop without frictions', M.growthPeak({ ...D.grow, J: 0, spread: 0 }).L, 0.04 / 0.0324, 0.0011);
{ const G = D.grow, zf = M.normals(M.rng(77)), R = M.rng(78), dt = 1 / 252, days = 252 * 60000, L = 2; let g = 0;
  // compound exact daily returns of the asset at leverage 2, with crashes; many years so that the average settles
  const lam = 1 / G.every, drift = G.mu + lam * G.J, sd = G.sig * Math.sqrt(dt);
  for (let i = 0; i < days; i++) { const x = drift * dt + sd * zf(); g += Math.log(1 + G.r * dt + L * (x - G.r * dt) - G.spread * (L - 1) * dt); if (R() < lam * dt) g += Math.log(1 - L * G.J); }
  near('growth at 2× by simulation', g / 60000, M.growth(2, G), 0.0035); }
ok('cliff', M.growth(4, D.grow) === -Infinity && isFinite(M.growth(3.99, D.grow)));

/* ── ch8: option price by integrating the pay-off ── */
{ const O = M.OPTION, o = M.call(O.S, O.K, O.sig, O.r, O.T), P = S0 => { let s = 0; const h = 0.001; for (let z = -8; z < 8; z += h) { const S = S0 * Math.exp((O.r - O.sig * O.sig / 2) * O.T + O.sig * Math.sqrt(O.T) * (z + h / 2)); s += Math.max(0, S - O.K) * Math.exp(-((z + h / 2) ** 2) / 2) * h; } return Math.exp(-O.r * O.T) * s / Math.sqrt(2 * Math.PI); };
  near('option price', o.price, P(100), 1e-4); near('option elasticity', o.elastic, (P(100.05) - P(99.95)) / 0.1 * 100 / P(100), 0.01); }

/* ── numbers typed into the prose ── */
has('house up', '净值变成 30 万', 'so your equity is $300,000'); has('house down', '净值只剩 10 万', 'you are left with $100,000');
has('interest', '一年利息 4 万', 'or $40,000'); has('SEC at 12,000', '停在 12,000 美元', 'stops at $12,000');
near('80 of margin carries 100', 80 / 0.8, 100, 1e-12); near('drag 2×', M.reset([0.1, -0.1], 2).fundRet, -0.04, 1e-12); near('drag 3×', M.reset([0.1, -0.1], 3).fundRet, -0.09, 1e-12);
has('drag', '剩 96，少 4%', 'leaves 96, so 4% has gone'); has('firm', '2.5 倍杠杆', 'carries 2.5 times leverage'); near('firm', 100 / 40, 2.5, 1e-12);
has('cliff', '1 ÷ 25% = 4 倍', '1 ÷ 25% = 4×'); near('spread of loans', M.CROWD.LO, 0.2, 0); near('spread of loans top', M.CROWD.HI, 0.7, 0); near('maintenance', M.CROWD.M, 0.25, 0);
ok('reset lever 2.25', Math.abs(200 * 0.9 / 80 - 2.25) < 1e-12 && zh.includes('180 ÷ 自己的钱 80 = 2.25') && en.includes('make 2.25×'));
ok('no advice words', !/建议你|应该买|应该卖|you should (buy|sell|borrow)/i.test(zh + en));

if (process.argv.includes('--print')) console.log(B);
console.log(`${n - fails}/${n} model checks passed`);
process.exit(fails ? 1 : 0);
