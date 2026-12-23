// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral, except where zh counts in 万 or 亿.
module.exports = M => {
  const f = M.fmt, soot = M.winter(), W = M.web({ dark: 18, store: 24 }), P = M.web({ dark: 18, store: 6 }), mass = M.massFromIridium() / 1000, mam = M.rates(), v = M.rates({ group: 'vert' }), v2 = M.rates({ group: 'vert', count: 'cons' }), sp = n => f(M.speciesLoss(0.39, M.xForMean(n)) * 100);
  return {
    'ch2.miss': f(M.missChance(0.5, 3) * 100), 'ch2.gap': f(M.meanGap(0.5), 1),
    'ch3.mass': { zh: f(Math.round(mass / 1e10) * 100) + ' 亿', en: f(Math.round(mass / 1e10) * 10) + ' billion' }, 'ch3.d': f(M.sphereD(M.massFromIridium(), M.IR.density) / 1000, 1),
    'ch4.d180': f(M.sizeFor(180)), 'ch4.d200': f(M.sizeFor(200)), 'ch4.ir55': f(M.sphereD(M.massFromIridium(M.IR.mean * 1e-8), 2700) / 1000), 'ch4.irall': f(M.sphereD(M.massFromIridium(M.IR.mean * 1e-8, M.IR.share, 1), 2700) / 1000),
    'ch4.slow1': f(M.sizeFor(180, { v: 12 })), 'ch4.slow2': f(M.sizeFor(200, { v: 12 })), 'ch4.fast1': f(M.sizeFor(180, { v: 30 })), 'ch4.fast2': f(M.sizeFor(200, { v: 30 })), 'ch4.c17': f(M.impact({ d: 17, v: 12, rho: 2630 }).crater), 'ch4.sun': f(M.impact().sun), 'ch5.quake': f(M.impact().quake),
    'ch6.land': f(-soot.minL), 'ch6.sea': f(-soot.minO), 'ch6.d5': f(-M.steady(0.05), 1), 'ch6.d10': f(-M.steady(0.1), 1),
    'ch7.k': f(Math.ceil(W.gone[2])), 'ch7.h': f(Math.ceil(W.gone[1])), 'ch7.w': f(Math.ceil(P.gone[4])),
    'ch9.g': '39', 'ch9.s4': sp(4), 'ch9.s8': sp(8), 'ch9.fam': f(M.familyLoss(0.61) * 100),
    'ch10.exp': f(v.expect), 'ch10.ratio': f(v.ratio), 'ch10.ratio2': f(v2.ratio), 'ch10.t': { zh: f(mam.t75 / 1e4, 1) + ' 万', en: f(Math.round(mam.t75 / 1000) * 1000) },
    'ch11.bare': f(M.nudge().bare * 1000, 1), 'ch11.bare2': f(M.nudge(M.DART.weighed).bare * 1000, 1), 'ch11.need': f(6.371e6 / (10 * M.YR) * 100),
  };
};
