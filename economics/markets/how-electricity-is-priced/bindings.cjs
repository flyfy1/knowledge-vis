// Prose numbers computed from models.js at build time ({=name} in content.*.md).
// Language-neutral, except hourly bills and rents, which are per-language { zh, en } (scripts/lib/template.cjs):
// zh in 万元 as the model counts them, en in million yuan, both from the same rounded figure.
// tests/models.cjs pins every value.
const NF = require('../../../scripts/lib/num-format.cjs');
module.exports = M => {
  const b = {};
  const f = (x, d) => M.fmt(x, d, 'en');
  const P = id => M.PLANTS.find(p => p.id === id);
  const wan = x => M.wanPerHour(x);
  const money = x => { const w = Math.round(wan(x)); return { zh: f(w, 0), en: NF.million(w * 1e4) }; };   // zh 3,614 (wan yuan), en 36.14 (million yuan)

  /* ch2 merit order */
  b['ch2.mcHydro'] = f(M.mcOf(P('hydro')), 0); b['ch2.mcNuc'] = f(M.mcOf(P('nuclear')), 0);
  b['ch2.mcCoalA'] = f(M.mcOf(P('coalA')), 0); b['ch2.mcCoalB'] = f(M.mcOf(P('coalB')), 0);
  b['ch2.mcCcgt'] = f(M.mcOf(P('ccgt')), 0); b['ch2.mcOcgt'] = f(M.mcOf(P('ocgt')), 0);
  const mo = M.meritOrder({}), mo600 = M.meritOrder({ gas: 600 }), mo55 = M.meritOrder({ D: 55 });
  const gasQ = mo.byPlant.find(x => x.id === 'ccgt').q + mo.byPlant.find(x => x.id === 'ocgt').q;
  b['ch2.P'] = f(mo.P, 0); b['ch2.gasQ'] = f(gasQ, 0); b['ch2.gasShare'] = f(gasQ / mo.served * 100, 1);
  b['ch2.P600'] = f(mo600.P, 0); b['ch2.rise600'] = f((mo600.P / mo.P - 1) * 100, 0); b['ch2.P55'] = f(mo55.P, 0);
  b['ch2.swB'] = f(M.fuelSwitch('coalB'), 0); b['ch2.swA'] = f(M.fuelSwitch('coalA'), 0);

  /* ch3 uniform vs pay-as-bid */
  b['ch3.uni'] = money(mo.uniform); b['ch3.cost'] = money(mo.atCost); b['ch3.pab'] = money(mo.learned);
  b['ch3.save'] = f((1 - mo.learned / mo.uniform) * 100, 1);

  /* ch4 scarcity */
  b['ch4.m1'] = f(M.scarcity(-1, 0.05), 2); b['ch4.m01'] = f(M.scarcity(-0.1, 0.05), 2);
  b['ch4.m005'] = f(M.scarcity(-0.05, 0.05), 2); b['ch4.m002'] = f(M.scarcity(-0.02, 0.05), 1);

  /* ch5 a day */
  const d0 = M.day({ solar: 0 }), d40 = M.day({ solar: 40 });
  b['ch5.noon0'] = f(d0.noon, 0); b['ch5.eve0'] = f(d0.eve, 0); b['ch5.avg0'] = f(d0.avg, 0);
  b['ch5.zeroH'] = f(d40.price.filter(p => p < 10).length, 0); b['ch5.avg40'] = f(d40.avg, 0);
  b['ch5.eve40'] = f(d40.eve, 0); b['ch5.curt40'] = f(d40.curtail, 1);

  /* ch6 negative prices */
  const n0 = M.day({ solar: 50 }), n50 = M.day({ solar: 50, subsidy: 50 }), n150 = M.day({ solar: 50, subsidy: 150 });
  b['ch6.min0'] = f(n0.minPrice, 0); b['ch6.curt0'] = f(n0.curtail, 1);
  b['ch6.h50'] = f(n50.negHours, 0); b['ch6.min50'] = f(n50.minPrice, 0);
  b['ch6.min150'] = f(n150.minPrice, 0); b['ch6.curt150'] = f(n150.curtail, 1);
  b['ch6.curtMr0'] = f(M.day({ solar: 50, mustRun: 0 }).curtail, 1); b['ch6.curtMr20'] = f(M.day({ solar: 50, mustRun: 20 }).curtail, 1);

  /* ch7 storage */
  const sw = M.storageSweep({ solar: 40 }, [0.5, 10, 20, 30]);
  b['ch7.p05'] = f(sw[0].perKWyr, 0); b['ch7.p10'] = f(sw[1].perKWyr, 0); b['ch7.p20'] = f(sw[2].perKWyr, 0); b['ch7.p30'] = f(sw[3].perKWyr, 0);
  b['ch7.s0'] = f(d40.spread, 0); b['ch7.s20'] = f(sw[2].spread, 0); b['ch7.s30'] = f(sw[3].spread, 0);

  /* ch8 missing money */
  const mm = M.missingMoney({});
  b['ch8.mc'] = f(mm.mc, 0); b['ch8.margin'] = f(mm.margin, 1); b['ch8.gap'] = f(mm.gap, 0);
  b['ch8.capStar'] = f(mm.capStar, 0); b['ch8.hStar'] = f(mm.hStar, 0);

  /* ch9 two nodes */
  const nw = M.twoNode({}), nwW = M.twoNode({ W: 30 }), nwT = M.twoNode({ T: 30 });
  b['ch9.pN'] = f(nw.pN, 0); b['ch9.pS'] = f(nw.pS, 0); b['ch9.rent'] = money(nw.rent); b['ch9.redis'] = money(nw.redispatch);
  b['ch9.curtW30'] = f(nwW.curtail, 0); b['ch9.pNW30'] = f(nwW.pN, 0); b['ch9.pT30'] = f(nwT.pS, 0);

  /* ch10 LCOE and capture */
  b['ch10.L6'] = f(M.lcoe({}), 0); b['ch10.L3'] = f(M.lcoe({ r: 3 }), 0); b['ch10.L10'] = f(M.lcoe({ r: 10 }), 0);
  const cs = M.captureSweep([20, 30, 40]);
  [['20', 0], ['30', 1], ['40', 2]].forEach(([k, i]) => {
    b['ch10.sh' + k] = f(cs[i].share * 100, 0); b['ch10.c' + k] = f(cs[i].capture, 0); b['ch10.v' + k] = f(cs[i].vf, 2);
  });

  /* ch11 demos */
  b['ch11.h10k'] = f(M.missingMoney({ cap: 10000 }).hStar, 0);
  return b;
};
