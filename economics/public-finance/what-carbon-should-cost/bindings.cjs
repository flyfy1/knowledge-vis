// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral except the money amounts, which
// are per language { zh, en } (scripts/lib/num-format.cjs): zh writes 亿美元, en writes US$ … million / billion, each
// scaled from one rounded figure so neither language gains precision.
//   ch1 amounts are in $ million in the model: zh 亿美元, en "US$… million".
//   ch3 amounts are in $ billion a year in the model: zh 亿美元, en "US$… billion".
const NF = require('../../../scripts/lib/num-format.cjs');
module.exports = M => {
  const f = M.fmt, pc = (x, d) => f(x * 100, d == null ? 0 : d) + '%';
  const mn = (m, d) => { const r = Number(m.toFixed(d == null ? 0 : d)); return { zh: NF.yi(r * 1e6, 2), en: NF.num(r, 0) }; };
  // abatement in Gt CO2 a year: zh 亿吨, en "Gt" (or "billion tonnes")
  const gt = g => ({ zh: NF.num(g * 10, 0), en: NF.num(g, 0) });
  // zh keeps one more digit (亿 is a tenth of a billion) so the prose matches the lab readout exactly
  const bn = m => ({ zh: NF.yi(Math.round(m * 10) / 10 * 1e9, 0), en: NF.num(Math.round(m), 0) });

  const p0 = M.pigou({ t: 0 }), pD = M.pigou({ t: M.PIGOU.d }), pH = M.pigou({ t: M.PIGOU.d / 2 });

  const th = 15, B = 0.25, d2 = M.pq(B, th), e2 = M.pqExpected(B), e24 = M.pqExpected(4);

  const P3 = 50, m0 = M.macAtPrice(P3, 0), m2 = M.macAtPrice(P3, 2);
  const solar = n => M.macCost(M.MEASURES.find(m => m.id === 'solar'), n);

  const s = o => M.scc(o);
  const s20 = s({ r: 0.02 }), s14 = s({ r: 0.014 }), s44 = s({ r: 0.044 });

  const tq = M.tail({ dmg: 'quad', cap: 10 }), ts = M.tail({ dmg: 'steep', cap: 10 }), ts20 = M.tail({ dmg: 'steep', cap: 20 });

  const L = M.leakage({ tau: 80 }), L3 = M.leakage({ tau: 80, bF: 0.3 }), LC = M.leakage({ tau: 80, cbam: true });

  // ch7: dated, sourced figures (not model outputs; sources in BRIEF.md), bound so each language writes its own unit
  const FRONT = { wbRevenue2025: 107e9, chinaLaunchGt: 5, chinaAddGt: 3, euEtsCutGt: 1 };

  return {
    'ch7.rev': { zh: NF.yi(FRONT.wbRevenue2025, 0), en: NF.billion(FRONT.wbRevenue2025, 0) },
    'ch7.cn0': gt(FRONT.chinaLaunchGt), 'ch7.cn1': gt(FRONT.chinaAddGt), 'ch7.ets': gt(FRONT.euEtsCutGt),
    'ch1.d': f(M.PIGOU.d, 0), 'ch1.qm': f(p0.Qm, 0), 'ch1.qs': f(p0.Qs, 0), 'ch1.over': f(p0.Qm - p0.Qs, 0),
    'ch1.loss0': mn(p0.loss), 'ch1.rev': mn(pD.revenue), 'ch1.buy': f(pD.buyRise, 0), 'ch1.sell': f(pD.sellFall, 0),
    'ch1.half': f(M.PIGOU.d / 2, 0), 'ch1.loss15': mn(pH.loss),

    'ch2.th': f(th, 0), 'ch2.qtax': f(d2.qTax, 0), 'ch2.qopt': f(d2.qOpt, 0), 'ch2.qcap': f(d2.qCap, 0), 'ch2.pcap': f(d2.pCap, 0),
    'ch2.ltax': f(d2.lTax, 1), 'ch2.lcap': f(d2.lCap, 1), 'ch2.sigma': f(M.PQ.sigma, 0),
    'ch2.etax': f(e2.eTax, 1), 'ch2.ecap': f(e2.eCap, 1), 'ch2.etax4': f(e24.eTax, 0), 'ch2.ecap4': f(e24.eCap, 1),
    'ch2.collar': f(M.PQ.collar, 0), 'ch2.lhyb': f(d2.lHyb, 1), 'ch2.ehyb': f(e2.eHyb, 1),

    'ch3.p': f(P3, 0), 'ch3.a': gt(m0.A), 'ch3.cost': bn(m0.cost), 'ch3.unif': bn(M.macUniform(m0.A, 0)),
    'ch3.ratio': f(M.macUniform(m0.A, 0) / m0.cost, 1), 'ch3.solar0': f(solar(0), 0), 'ch3.solar2': f(solar(2), 1),
    'ch3.a2': gt(m2.A), 'ch3.eff': f(-M.macCost(M.MEASURES[0], 0), 0),

    'ch4.s20': f(s20.scc, 0), 'ch4.late20': pc(s20.lateShare), 'ch4.s14': f(s14.scc, 0), 'ch4.s44': f(s44.scc, 0),
    'ch4.ratio': f(s14.scc / s44.scc, 0), 'ch4.sS45': f(s({ S: 4.5 }).scc, 0), 'ch4.sA6': f(s({ a3: 0.06 }).scc, 0),
    'ch4.warm50': f(s20.dT[50] * 1e12, 2), 'ch4.pv14': f(M.pv100(0.014), 1), 'ch4.pv44': f(M.pv100(0.044), 2),

    'ch5.med': f(ts.median, 1), 'ch5.p45': pc(ts.p45), 'ch5.p6': pc(ts.p6),
    'ch5.edQ': pc(tq.eD, 1), 'ch5.dmQ': pc(tq.dMedian, 1), 'ch5.edS': pc(ts.eD, 1), 'ch5.dmS': pc(ts.dMedian, 1),
    'ch5.tailS': pc(ts.tailShare), 'ch5.ce10': pc(ts.ce), 'ch5.ce20': pc(ts20.ce),

    'ch6.eH': f(M.LEAK.eH, 1), 'ch6.eF': f(M.LEAK.eF, 1), 'ch6.tau': f(80, 0),
    'ch6.dh': f(-L.dHome, 1), 'ch6.df': f(L.dFor, 1), 'ch6.rate': pc(L.rate), 'ch6.dw': f(-L.dWorld, 1), 'ch6.rate3': pc(L3.rate),
    'ch6.dhC': f(-LC.dHome, 1), 'ch6.dfC': f(-LC.dFor, 1), 'ch6.dwC': f(-LC.dWorld, 1), 'ch6.phC': f(LC.now.pH, 0), 'ch6.ph': f(L.now.pH, 0)
  };
};
