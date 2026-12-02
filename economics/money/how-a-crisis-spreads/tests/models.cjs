'use strict';
// Pins every number the essay's prose states to the page's own models (models.js), checks that the built prose
// (copy.zh.js) says exactly that, that slider defaults match the model defaults the prose describes, that every
// live-sentence branch is reachable, that the facts quoted in the prose match the FACTS block, and that the models
// behave as the prose claims (spiral > naive sale, robust-yet-fragile flip, tranche mean invariant to ρ, …).
// Run: node economics/money/how-a-crisis-spreads/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const dir = path.join(__dirname, '..');
const M = require(path.join(dir, 'models.js'));
const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(dir, 'copy.zh.js'), 'utf8'), ctx);
const Z = ctx.window.ESSAY_COPY.zh;
const { unprefill } = require(path.join(dir, '../../../scripts/lib/prefill.cjs'));
const html = unprefill(fs.readFileSync(path.join(dir, 'index.html'), 'utf8'), Z).replace(/<meta name="description" content="[^"]*">/, '').replace(/<title>[^<]*<\/title>/, '');
const B = require(path.join(dir, 'bindings.cjs'))(M);

let n = 0, fails = 0;
function check(name, got, want) { n++; if (got !== want) { fails++; console.error(`FAIL ${name}: got ${got}, expected ${want}`); } }
function ok(name, cond) { n++; if (!cond) { fails++; console.error('FAIL ' + name); } }
function says(key, phrase) { n++; if (!Z[key] || !Z[key].includes(phrase)) { fails++; console.error(`FAIL prose ${key} should contain "${phrase}"`); } }
const f = (x, d) => M.fmt(x, d, 'en');
const slider = id => { const m = html.match(new RegExp(`id="${id}" min="([^"]+)" max="([^"]+)" step="([^"]+)" value="([^"]+)"`)); if (!m) throw new Error('no slider ' + id); return { min: +m[1], max: +m[2], step: +m[3], value: +m[4] }; };
const near = (a, b, tol) => Math.abs(a - b) <= (tol || 1e-9);

/* ── normal distribution helpers ── */
ok('Phi(0) = 0.5', near(M.Phi(0), 0.5, 1e-7)); ok('Phi(1.96)', near(M.Phi(1.96), 0.9750021, 1e-6));
for (const p of [0.001, 0.02, 0.3, 0.5, 0.9]) ok(`PhiInv round trip ${p}`, near(M.Phi(M.PhiInv(p)), p, 1e-7));

/* ── ch2 repo ── */
check('ch2 default h', slider('rpH').value, 2);
check('ch2 cash at 2%', B['ch2.cash2'], '98'); says('ch2.p2', '只借 98 块'); says('ch2.p2', '剩下的 2 块');
check('ch2 1/h at 2%', B['ch2.lev2'], '50'); check('ch2 1/h at 4%', B['ch2.lev4'], '25'); check('ch2 1/h at 50%', B['ch2.lev50'], '2');
says('ch2.p3', '2% 时是 50 倍'); says('ch2.p3', '4% 时是 25 倍'); says('ch2.p3', '50% 时只有 2 倍');
says('ch11.d1', '最多 2 倍杠杆');

/* ── ch3 haircut spiral ── */
{
  check('ch3 default h', slider('spH').value, M.SPIRAL_DEFAULT.h); check('ch3 default b', slider('spB').value, M.SPIRAL_DEFAULT.b); check('ch3 default mu', slider('spMu').value, M.SPIRAL_DEFAULT.mu);
  says('ch3.model.how', '涨到 4%'); says('ch3.model.how', '跌 2 个基点');
  const s = M.spiral({}), sm = M.spiral({ mu: 1 }), s0 = M.spiral({ b: 0 });
  check('ch3 naive = A − E/h', f(s0.S, 6), '50.000000'); says('ch3.p1', '卖掉 50 份');
  check('ch3 sold', f(s.S, 1), '72.6'); says('ch3.p3', '卖掉 72.6 份');
  check('ch3 mult', f(s.mult, 2), '1.45'); says('ch3.p3', '的 1.45 倍');
  check('ch3 drop', f(s.priceDrop, 2), '1.44'); says('ch3.p3', '跌了 1.44%');
  check('ch3 equity left', f(s.E, 2), '1.08'); says('ch3.p3', '只剩 1.08');
  ok('ch3 "将近一半没了": 40–50% of equity lost', s.eqLost > 40 && s.eqLost < 50);
  check('ch3 margin haircut end', f(sm.hEnd, 1), '5.6'); says('ch3.p3', '升到 5.6%'); check('ch3 margin sold', f(sm.S, 1), '81.1'); says('ch3.p3', '升到 81.1 份');
  check('ch3 critical b', f(M.spiralCritical(4, 0), 1), '4.1'); says('ch3.p4', '约 4.1 个基点');
  ok('ch3 critical b does not depend on the haircut or the margin spiral', [3, 6, 10].every(h => near(M.spiralCritical(h, 0), M.spiralCritical(4, 0), 1e-6)) && near(M.spiralCritical(4, 2), M.spiralCritical(4, 0), 1e-6));
  ok('ch3 sales rise with price impact', M.spiral({ b: 1 }).S < s.S && s.S < M.spiral({ b: 3 }).S);
  ok('ch3 margin spiral sells more', sm.S > s.S);
  ok('ch3 fail branch reachable', M.spiral({ b: 5 }).failed); ok('ch3 ok branch reachable', !s.failed);
  // the constraint holds at the settled point: debt ≤ (1 − h)·holdings
  const last = s.rounds[s.rounds.length - 1]; ok('ch3 haircut constraint met', last.debt <= (1 - 0.04) * last.hold + 1e-6);
  says('ch3.p5', '接近 50%'); says('ch3.p5', '12 万亿美元'); says('ch3.p5', '约 10 万亿');
  check('FACTS GM peak', M.FACTS.gmHaircutPeak, 50); check('FACTS GM repo', M.FACTS.gmRepoTn, 12); check('FACTS GM banks', M.FACTS.gmBankTn, 10);
}

/* ── ch4 leverage targeting ── */
{
  check('ch4 default L', slider('lvL').value, M.LEV_DEFAULT.L); says('ch4.p1', '杠杆是 5 倍');
  says('ch4.p1', '再买 4 块'); check('ch4 worked example: 5 × 21 − 101', 5 * 21 - 101, 4);
  says('ch4.p3', 'λ = 5%'); check('ch4 λ', M.LEV_DEFAULT.lam, 5);
  const c = M.levCompare({});
  check('ch4 V up', f(c.vUp, 2), '5.10'); check('ch4 V fall', f(c.vFall, 2), '4.90');
  check('ch4 target up', f(c.target.upPct, 2), '6.59'); check('ch4 target fall', f(c.target.fallPct, 2), '6.33');
  check('ch4 rebal up', f(c.rebal.upPct, 2), '4.98'); check('ch4 rebal fall', f(c.rebal.fallPct, 2), '4.79');
  says('ch4.p4', '基本价值涨了 5.10%'); says('ch4.p4', '价格却涨了 6.59%'); says('ch4.p4', '跌了 4.90%'); says('ch4.p4', '价格跌了 6.33%'); says('ch4.p4', '涨 4.98%、跌 4.79%');
  check('ch4 g', f(c.gain, 2), '0.20'); check('ch4 amp', f(c.amp, 2), '1.25'); says('ch4.limit', '这里是 0.20，放大 1.25 倍');
  // linearised elasticity matches the first period: dlogP/dlogV ≈ 1/(1 − g)
  const el = Math.log(c.target.P[1]) / Math.log(M.vPath()[1]); ok(`ch4 first-period elasticity ≈ 1/(1−g) (${el.toFixed(3)})`, Math.abs(el - c.amp) < 0.03);
  ok('ch4 passive tracks V', c.passive.P.every((p, i) => near(p, M.vPath()[i], 1e-6)));
  ok('ch4 dead branch near 9x', M.levCompare({ L: 9 }).target.dead && !c.target.dead); says('ch4.model.how', '拖到 9 倍附近');
}

/* ── ch5 common holdings ── */
{
  check('ch5 default ω', slider('chW').value, M.CH_DEFAULT.omega); check('ch5 default f', slider('chF').value, M.CH_DEFAULT.f);
  says('ch5.model.how', '默认重合度 50%'); says('ch5.model.how', '资产 1 先跌 5%'); says('ch5.p2', '资产 100、杠杆 10 倍');
  const h0 = M.commonHoldings({ omega: 0 }), h5 = M.commonHoldings({ omega: 50 });
  check('ch5 iso E0', f(h0.E[0], 2), '2.06'); says('ch5.p3', '只剩 2.06');
  check('ch5 iso bystanders', f(h0.bystanderLoss, 6), '0.000000'); says('ch5.p3', '毫发无损');
  check('ch5 iso sales', f(h0.totalSales, 1), '71.5'); says('ch5.p3', '卖出 71.5');
  check('ch5 half E0', f(h5.E[0], 2), '4.91'); says('ch5.p3', '剩下 4.91');
  check('ch5 half bystanders', f(h5.bystanderLoss, 1), '12.1'); says('ch5.p3', '一共亏了 12.1');
  check('ch5 half each', f(h5.E[1], 2), '6.96'); says('ch5.p3', '降到 6.96');
  check('ch5 half sales', f(h5.totalSales, 1), '155.2'); says('ch5.p3', '升到 155.2');
  check('ch5 ratio', f(h5.totalSales / h0.totalSales, 1), '2.2'); says('ch5.p3', '原来的 2.2 倍');
  ok('ch5 shocked fund better off with overlap, bystanders worse (monotone over ω)', [0, 25, 50, 75, 100].every((w, i, a) => i === 0 || (M.commonHoldings({ omega: w }).E[0] >= M.commonHoldings({ omega: a[i - 1] }).E[0] - 1e-9 && M.commonHoldings({ omega: w }).bystanderLoss >= M.commonHoldings({ omega: a[i - 1] }).bystanderLoss - 1e-9)));
  ok('ch5 symmetric bystanders', h5.E.slice(1).every(e => near(e, h5.E[1], 1e-9)));
  ok('ch5 fail branch reachable', M.commonHoldings({ omega: 0, f: 12 }).nDead > 0); ok('ch5 no failures by default', h5.nDead === 0);
}

/* ── ch6 LDI ── */
{
  check('ch6 default shock', slider('ldS').value, M.LDI_DEFAULT.shock); check('ch6 default rho', slider('ldRho').value, M.LDI_DEFAULT.rho); check('ch6 default cap', slider('ldCap').value, M.LDI_DEFAULT.cap);
  ok('ch6 cb off by default', !/id="ldCb" checked/.test(html));
  says('ch6.model.how', '收益率先涨 50 个基点'); says('ch6.model.how', '杠杆 3 倍、国债久期 20 年'); says('ch6.model.how', '20% 由养老金'); says('ch6.model.how', '收益率涨 1 个基点');
  const l = M.ldi({});
  check('ch6 total', f(l.total, 0), '143'); says('ch6.p3', '最后变成 143 个基点'); check('ch6 amp', f(l.amp, 1), '2.9'); says('ch6.p3', '最初的 2.9 倍');
  check('ch6 gain', f(l.gain, 2), '0.84'); says('ch6.p3', '回路增益是 0.84');
  check('ch6 rho 50', f(M.ldi({ rho: 50 }).total, 0), '70'); says('ch6.p3', '只涨到 70');
  check('ch6 cb 10', f(M.ldi({ cb: true, cap: 10 }).total, 0), '92'); says('ch6.p3', '只涨到 92');
  ok('ch6 fail branch reachable (4x, no top-up)', M.ldi({ L: 4, rho: 0 }).failed); check('ch6 default L', slider('ldL').value, M.LDI_DEFAULT.L); ok('ch6 default survives', !l.failed);
  check('ch6 bp loss', f(M.LDI_DEFAULT.L * 20 / 1e4 * 100, 1), '0.6'); says('ch11.d2', '净值亏损 0.6%'); says('ch11.d2', '上升约 167 个基点');
  check('ch6 L needed for 250bp', f(1 / (20 * 0.025), 0), '2'); says('ch11.d2', '不能超过约 2 倍');
  const b = M.FACTS.boe;
  says('ch6.p2', '上升了 130 个基点'); says('ch6.p2', '三个交易日'); says('ch6.p2', '三倍'); check('FACTS boe', [b.gilt30Rise, b.days, b.multiple].join(), '130,3,3');
  says('ch6.p4', '193 亿英镑'); says('ch6.p4', '121 亿传统国债'); says('ch6.p4', '72 亿通胀挂钩'); check('BoE purchases add up', f(b.conv + b.il, 1), f(b.buy, 1));
  says('ch6.p4', '约 0.5 个基点'); says('ch6.p4', '2.5 个基点'); says('ch6.p4', '约 250 个基点'); says('ch6.p4', '约 300 到 400 个基点');
}

/* ── ch7 Eisenberg–Noe ── */
{
  check('ch7 default s', slider('enS').value, M.EN_DEFAULT.s); ok('ch7 default net complete', /value="complete" checked/.test(html));
  says('ch7.p3', '每家欠同业 10、欠外部优先债务 10'); says('ch7.p3', '多 1');
  const E = (net, s) => M.eisenbergNoe({ net, s }).nDef;
  check('ch7 small complete', E('complete', 6), 1); check('ch7 small ring', E('ring', 6), 5); check('ch7 small clusters', E('clusters', 6), 5);
  check('ch7 big complete', E('complete', 12), 10); check('ch7 big ring', E('ring', 12), 10); check('ch7 big clusters', E('clusters', 12), 5);
  says('ch7.p4', '只倒下 1 家'); says('ch7.p4', '倒下 5 家'); says('ch7.p4', '两个团倒下 5 家'); says('ch7.p4', '10 家全倒'); says('ch7.p4', '环形也是 10 家'); says('ch7.p4', '团的 5 家倒下');
  check('ch7 complete threshold', B['ch7.cThr'], '10'); check('ch7 clusters threshold', B['ch7.kThr'], '5.1');
  says('ch7.p4', '冲击超过 10 时'); says('ch7.p4', '超过约 5.1 时');
  ok('ch7 complete: 1 default just below 10, all just above', E('complete', 9.9) === 1 && E('complete', 10.2) === 10);
  // the clearing vector is a fixed point
  const r = M.eisenbergNoe({ net: 'ring', s: 6 });
  ok('ch7 fixed point', r.p.every((p, i) => { let inflow = 0; for (let j = 0; j < 10; j++) inflow += r.Pi[j][i] * r.p[j]; const a = 11 - (i === 0 ? 6 : 0); return near(p, M.clamp(a + inflow - 10, 0, 10), 1e-9); }));
  ok('ch7 rows of Π sum to 1', ['ring', 'complete', 'clusters'].every(net => M.enMatrix(net, 10, 0.02).every(row => near(row.reduce((s, x) => s + x, 0), 1, 1e-12))));
  ok('ch7 no shock, no default', ['ring', 'complete', 'clusters'].every(net => E(net, 0) === 0));
}

/* ── ch8 Minsky ── */
{
  check('ch8 default n', slider('mnN').value, M.MINSKY_DEFAULT.n); check('ch8 default r', slider('mnR').value, M.MINSKY_DEFAULT.r);
  says('ch8.model.how', '平静 10 年、利率 3%、本金分 10 年还'); says('ch8.p2', '中位数是 3 倍'); says('ch8.p2', '涨 8%');
  const m = M.minsky({}), m6 = M.minsky({ r: 6 }), m0 = M.minsky({ n: 0 });
  check('ch8 hedge', f(m.hedge, 1), '59.7'); check('ch8 spec', f(m.spec, 1), '39.3'); check('ch8 ponzi', f(m.ponzi, 1), '1.0');
  says('ch8.p3', '对冲型占 59.7%'); says('ch8.p3', '投机型 39.3%'); says('ch8.p3', '庞氏型 1.0%');
  check('ch8 hedge r6', f(m6.hedge, 1), '48.0'); check('ch8 ponzi r6', f(m6.ponzi, 1), '8.8'); check('ch8 ratio', f(m6.ponzi / m.ponzi, 0), '9');
  says('ch8.p3', '降到 48.0%'); says('ch8.p3', '升到 8.8%'); says('ch8.p3', '原来的 9 倍');
  check('ch8 hedge n0', f(m0.hedge, 1), '91.1'); says('ch8.p3', '对冲型有 91.1%');
  ok('ch8 shares sum to 100', near(m.hedge + m.spec + m.ponzi, 100, 1e-9));
  // closed form check: hedge share = Φ((ln(1/(r+a)) − μ)/σ)
  ok('ch8 closed form', near(m.hedge / 100, M.Phi((Math.log(1 / (0.03 + 0.1)) - Math.log(3 * Math.pow(1.08, 10))) / 0.7), 1e-12));
  const v5 = M.varHaircut(5), v20 = M.varHaircut(20);
  check('ch8 VaR h 5%', f(v5.h, 1), '2.3'); check('ch8 lev 5%', f(v5.maxLev, 0), '43'); check('ch8 VaR h 20%', f(v20.h, 1), '9.3'); check('ch8 lev 20%', f(v20.maxLev, 0), '11');
  says('ch8.limit', 'h 约为 2.3%，杠杆最多 43 倍'); says('ch8.limit', 'h 约为 9.3%，杠杆最多 11 倍');
}

/* ── ch9 tranches ── */
{
  check('ch9 default rho', slider('trRho').value, M.TR_DEFAULT.rho); check('ch9 default p', slider('trP').value, M.TR_DEFAULT.p);
  says('ch9.model.how', '违约概率 2%，违约后损失 60%，相关性 10%');
  const t10 = M.tranches({ rho: 10 }), t30 = M.tranches({ rho: 30 });
  check('ch9 mean', f(t10.mean, 1), '1.2'); says('ch9.p3', '平均损失是 1.2%');
  ok('ch9 mean = p·LGD for any ρ', [1, 10, 30, 60].every(r => near(M.tranches({ rho: r }).mean, 1.2, 1e-4)));
  check('ch9 eq10', f(t10.el[0], 1), '23.8'); check('ch9 mz10', f(t10.el[1], 2), '0.11'); check('ch9 sn10', f(t10.pHit[2], 4), '0.0004');
  says('ch9.p3', '亏掉 23.8%'); says('ch9.p3', '中间级 0.11%'); says('ch9.p3', '约为 0.0004%');
  check('ch9 eq30', f(t30.el[0], 1), '20.5'); check('ch9 mz30', f(t30.el[1], 2), '1.61'); check('ch9 sn30', f(t30.pHit[2], 2), '0.33');
  says('ch9.p3', '降到 20.5%'); says('ch9.p3', '升到 1.61%'); says('ch9.p3', '升到 0.33%');
  check('ch9 ratio', f(t30.pHit[2] / t10.pHit[2], 0), '840'); says('ch9.p3', '原来的 840 倍');
  // tail probability: closed form vs quadrature of the same model
  let q = 0; const n = 20000; for (let i = 0; i < n; i++) { const z = -8 + 16 * (i + 0.5) / n; if (0.6 * t30.X(z) > 0.15) q += Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI) * 16 / n; }
  ok(`ch9 senior-hit closed form = quadrature (${(q * 100).toFixed(4)} vs ${t30.pHit[2].toFixed(4)})`, Math.abs(q * 100 - t30.pHit[2]) < 0.002);
}

/* ── frontier facts quoted in the prose ── */
{
  const F = M.FACTS;
  says('ch10.p1', '跌了 19.3%'); says('ch10.p1', '大约上升了 60 个基点'); says('ch10.p1', '约为 −4.9%'); check('FACTS hk', [F.hk2020.stocks, F.hk2020.tsyRise, F.hk2020.tsyRet].join(), '-19.3,60,-4.9');
  says('ch10.p3', '5,000 亿美元国债'); says('ch10.p3', '1.77 万亿美元国债'); says('ch10.p3', '8,920 亿美元'); check('FACTS nyfed', [F.nyfed2020.tsy, F.nyfed2020.mbs, F.nyfed2020.minDirective].join(), '1.77,892,500');
  says('ch11.e1', '256.8 万亿美元'); says('ch11.e1', '51%'); says('ch11.e1', '增长 9.4%'); says('ch11.e1', '银行增长 4.7%'); says('ch11.e1', '76.3 万亿美元，增长 12%');
  check('FACTS fsb', [F.fsb2025.nbfi, F.fsb2025.share, F.fsb2025.nbfiGrowth, F.fsb2025.bankGrowth, F.fsb2025.narrow, F.fsb2025.narrowGrowth].join(), '256.8,51,9.4,4.7,76.3,12');
  says('ch11.e2', '约 2.0 万亿美元'); says('ch11.e2', '28.9 万亿美元'); says('ch11.e2', '的 7%'); says('ch11.e2', '约 1.4 万亿美元'); says('ch11.e2', '3,500 亿到 1.5 万亿美元');
  ok('OFR share ≈ 2.0 / 28.9', Math.round(F.ofr2026.hfCash / F.ofr2026.marketable * 100) === F.ofr2026.share);
  says('ch11.e3', '2.6 万亿美元'); check('FACTS fed', F.fedMay2026.bankCommit, 2.6);
  says('ch11.c1', '约 13 万亿美元'); says('ch11.c1', '三倍多'); check('FACTS imf', F.imf2026.hfAssets, 13);
  says('ch11.e6', '1.06 万亿美元'); says('ch11.e6', '2,810 亿美元'); says('ch11.e6', '6,310 亿美元'); check('FACTS bis', [F.bis2025.futShort, F.bis2025.swapQ124, F.bis2025.swapQ225].join(), '1060,281,631');
  ok('BIS swap trade "more than doubled"', F.bis2025.swapQ225 / F.bis2025.swapQ124 > 2);
  says('ch11.e4', '2026 年 12 月 31 日'); says('ch11.e4', '2027 年 6 月 30 日');
}

/* ── markup hygiene ── */
ok('no CJK left in index.html after unprefill (except the toggle)', !/[一-鿿]/.test(html.replace(/<details class="page-provenance"[\s\S]*?<\/details>/, '').replace(/>中</g, '><')));
const appSrc = fs.readFileSync(path.join(dir, 'app.js'), 'utf8'), modSrc = fs.readFileSync(path.join(dir, 'models.js'), 'utf8');
ok('no CJK in app.js', !/[一-鿿]/.test(appSrc)); ok('no CJK in models.js', !/[一-鿿]/.test(modSrc));
const figs = fs.readdirSync(path.join(dir, 'figures')).filter(x => x.startsWith('dg-'));
ok(`at least 6 diagrams (${figs.length})`, figs.length >= 6);
for (const k of Object.keys(B)) { n++; const used = Object.values(Z).some(v => typeof v === 'string' && v.includes(B[k])); if (!used) { fails++; console.error('FAIL binding value not found in prose ' + k); } }

console.log(`${n - fails}/${n} checks passed`);
process.exit(fails ? 1 : 0);
