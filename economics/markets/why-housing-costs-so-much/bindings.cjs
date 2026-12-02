// Prose numbers computed from models.js at build time ({=name} in content.*.md).
// Language-neutral, except money in 万元, which is per-language { zh, en } (scripts/lib/template.cjs):
// zh in 万元 as the model counts them, en in million yuan, both from the same rounded figure.
// tests/models.cjs pins every value.
const NF = require('../../../scripts/lib/num-format.cjs');
module.exports = M => {
  const b = {};
  const f = (x, d) => M.fmt(x, d || 0);
  const pc = (x, d) => M.fmt(x * 100, d || 0);
  const money = w => { const r = Math.round(w); return { zh: NF.num(r, 0), en: NF.million(r * 1e4, 2) }; };   // zh 158 (万元), en 1.58 (million)

  /* ch1 monocentric city */
  const c = M.city({}), c50 = M.city({ N: 50e4 }), c1000 = M.city({ N: 1000e4 }), c5k = M.city({ D: 5000 });
  b['ch1.edge'] = f(c.edge, 1); b['ch1.rent'] = f(Math.round(c.rentC / 100) * 100, 0);
  b['ch1.pc'] = money(c.pc); b['ch1.pa'] = money(c.pa);
  b['ch1.rc'] = f(c.ratioC, 1); b['ch1.ra'] = f(c.ratioAvg, 1); b['ch1.shc'] = pc(c.shareC);
  b['ch1.edge50'] = f(c50.edge, 1); b['ch1.rc50'] = f(c50.ratioC, 1);
  b['ch1.pc1000'] = money(c1000.pc); b['ch1.rc1000'] = f(c1000.ratioC, 1);
  b['ch1.edge5k'] = f(c5k.edge, 1); b['ch1.rc5k'] = f(c5k.ratioC, 1);
  // household counts: zh in 万户, en in million households
  const hh = n => ({ zh: NF.num(n / 1e4, 0), en: NF.million(n, 1) });
  b['ch1.N'] = hh(M.CH1.N); b['ch1.N50'] = hh(50e4); b['ch1.N1000'] = hh(1000e4); b['ch1.D'] = { zh: NF.num(M.CH1.D / 1e4, 0), en: NF.num(M.CH1.D, 0) };
  const c20 = M.city({ N: 1000e4, D: 5000, t: 3000 });
  b['ch1.rc20'] = f(c20.ratioC, 1); b['ch1.ra20'] = f(c20.ratioAvg, 1);
  // fixed parameters in 万元: zh as 万元, en in yuan
  const small = w => ({ zh: NF.num(w, 0), en: NF.num(w * 1e4, 0) });
  b['ch1.C'] = small(M.CH1.C); b['ch1.A'] = small(M.CH1.A); b['ch1.y'] = small(M.CH1.y);
  b['ch3.rent'] = small(M.EX.rent); b['ch3.price'] = small(M.EX.price);
  const bal = M.balance(M.EX.price, 0.7, 0.2);
  b['ch6.price'] = small(M.EX.price); b['ch6.debt'] = small(bal.debt); b['ch6.eq0'] = small(bal.eq0); b['ch6.eq1'] = small(bal.eq1);
  b['ch6.lost'] = pc(bal.lost);

  /* ch2 supply elasticity */
  const L = M.shock(0.3, M.CH2.esLoose), T = M.shock(0.3, M.CH2.esTight), D = M.shock(-0.2, M.CH2.esTight);
  b['ch2.lp'] = pc(L.dp, 1); b['ch2.lq'] = pc(L.dq); b['ch2.lb'] = f(M.builtPer100(0.3, M.CH2.esLoose));
  b['ch2.tp'] = pc(T.dp, 1); b['ch2.tq'] = pc(T.dq); b['ch2.tb'] = f(M.builtPer100(0.3, M.CH2.esTight));
  b['ch2.down'] = pc(-D.dp, 1);

  /* ch3 user cost */
  const u = M.userCost({}), uLow = M.userCost({ r: 0.02 });
  b['ch3.u'] = pc(u.u, 1); b['ch3.pr'] = f(u.pr, 1); b['ch3.y'] = pc(u.yieldObs, 1); b['ch3.gneed'] = pc(u.gNeed, 1);
  b['ch3.l1'] = pc(u.less1); b['ch3.l1low'] = pc(uLow.less1);

  /* ch4 two borrowing limits */
  const a = M.afford({}), a7 = M.afford({ r: 0.07 }), a2 = M.afford({ r: 0.02 }), a85 = M.afford({ ltv: 0.85 });
  b['ch4.pay4'] = f(a.byPay, 2); b['ch4.down4'] = f(a.byDown, 2); b['ch4.pay7'] = f(a7.byPay, 2); b['ch4.pay2'] = f(a2.byPay, 2);
  b['ch4.ltv85'] = f(a85.max, 2); b['ch4.share'] = pc(a.share); b['ch4.dy'] = f(a.downYears, 0); b['ch4.share7'] = pc(a7.share);

  /* ch5 housing need */
  const n = M.need({}), n1 = M.need({ n: -0.01 });
  b['ch5.r20'] = pc(n.ratio20); b['ch5.r40'] = pc(n.ratio40); b['ch5.repl20'] = pc(n.replShare20); b['ch5.r20n'] = pc(n1.ratio20);

  /* ch6 collateral loop */
  const l = M.loop({}), l9 = M.loop({ ltv: 0.9 });
  b['ch6.m'] = f(l.m, 2); b['ch6.mult'] = f(l.mult, 2); b['ch6.peak'] = pc(l.peak, 1); b['ch6.keep'] = pc(l.keep);
  b['ch6.m90'] = f(l9.m, 2); b['ch6.mult90'] = f(l9.mult, 2); b['ch6.peak90'] = pc(l9.peak, 1);

  /* ch7 readings put into the models */
  const u0 = M.userCost({ r: M.READINGS.pmmsYearAgo }), u1 = M.userCost({ r: M.READINGS.pmmsNow });
  b['ch7.u0'] = pc(u0.u, 2); b['ch7.u1'] = pc(u1.u, 2); b['ch7.pr0'] = f(u0.pr, 1); b['ch7.pr1'] = f(u1.pr, 1); b['ch7.prd'] = pc(1 - u1.pr / u0.pr, 1);
  const s1a = M.afford({ r: 0.03, ltv: 0.75, S: 1 }), s1b = M.afford({ r: 0.03, ltv: 0.85, S: 1 }), s2 = M.afford({ r: 0.03, ltv: 0.85, S: 2 });
  b['ch7.s1a'] = f(s1a.max, 2); b['ch7.s1b'] = f(s1b.max, 2); b['ch7.s2'] = f(s2.max, 2);
  b['ch7.cs'] = f((M.READINGS.csAug2026 / M.READINGS.csJan2020 - 1) * 100, 0);
  b['ch7.land'] = f((1 - M.READINGS.land2025 / M.READINGS.land2021) * 100, 0);
  // dated readings: zh in 亿元 / 万平方米 / 万户, en in billion yuan / million m² / million households
  const R = M.READINGS;
  const yi = x => ({ zh: NF.num(x, 0), en: NF.billion(x * 1e8, 0) });
  const wanM = x => ({ zh: NF.num(x, 0), en: NF.million(x * 1e4, 0) });
  b['ch7.inv25'] = yi(R.inv2025); b['ch7.area25'] = wanM(R.salesArea2025); b['ch7.val25'] = yi(R.salesVal2025);
  b['ch7.inv26'] = yi(R.inv2026JanOct); b['ch7.area26'] = wanM(R.salesArea2026JanOct);
  b['ch7.land21'] = yi(R.land2021); b['ch7.land24'] = yi(R.land2024); b['ch7.land25'] = yi(R.land2025);
  b['ch7.hh'] = wanM(R.pbocHouseholds);
  return b;
};
