// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral, except the money amounts, which
// are per language { zh, en } (scripts/lib/num-format.cjs): zh writes "{=x} 元", en "RMB {=x}". Both come from one
// rounded figure, so neither language gains or loses precision.
const NF = require('../../../scripts/lib/num-format.cjs');
module.exports = M => {
  const f = M.fmt, pc = (x, d) => f(x * 100, d == null ? 0 : d);
  const yuan = (x, d) => { const r = Number(x.toFixed(d == null ? 0 : d)); return { zh: NF.num(r, d == null ? 0 : d), en: NF.num(r, d == null ? 0 : d) }; };

  const c = M.cycle(), cI = M.cycle({ eta: 1 }), c2 = M.cycle({ te: -10, tc: 50 });
  const r735 = M.realCop(7, 35), r755 = M.realCop(7, 55);
  const s15 = M.coldPoint(-15, 'std'), c15 = M.coldPoint(-15, 'cc'), s20 = M.coldPoint(-20, 'std'), c20 = M.coldPoint(-20, 'cc');
  const h = M.house(), run = M.running(h.annual);
  const b410 = M.refrigerantBill('r410a'), b32 = M.refrigerantBill('r32'), b290 = M.refrigerantBill('r290'), b03 = M.refrigerantBill('r410a', { grid: 0.3 });
  const k = M.coast(), kH = M.coast({ mass: 'heavy' }), kO = M.coast({ level: 'old' }), kP = M.coast({ level: 'passive', mass: 'heavy' });
  // ch7: dated facts (not model outputs; sources in BRIEF.md): Ofgem price cap, Oct–Dec 2026, p/kWh
  // and Jan–Mar 2027
  const FRONT = { ukElec: 26.32, ukGas: 7.97, ukElec27: 32.69, ukGas27: 10.96 };
  const ukRatio = FRONT.ukElec / FRONT.ukGas, ukRatio27 = FRONT.ukElec27 / FRONT.ukGas27;

  return {
    'ch1.ratio': f(M.WATER.hfg / M.WATER.cp, 0), 'ch1.atm': f(M.tsat(1.01325), 0), 'ch1.p0': f(M.psat(0), 1), 'ch1.p40': f(M.psat(40), 1),
    'ch1.L0': f(M.hfg(0), 0), 'ch1.K0': f(M.hfg(0) / M.WATER.cp, 0), 'ch1.w05': f(M.waterBoil(0.5), 0),

    'ch2.pe': f(c.pe, 1), 'ch2.pc': f(c.pc, 1), 'ch2.ratio': f(c.ratio, 1), 'ch2.qe': f(c.qe, 1), 'ch2.w': f(c.w, 1), 'ch2.qc': f(c.qc, 1),
    'ch2.cop': f(c.copH, 1), 'ch2.copC': f(c.copC, 1), 'ch2.x4': pc(c.x4), 'ch2.wIs': f(c.wIs, 0), 'ch2.copIs': f(cI.copH, 1),
    'ch2.t2s': f(c.t2s, 0), 'ch2.t2': f(c.t2, 0), 'ch2.ratio2': f(c2.ratio, 1), 'ch2.cop2': f(c2.copH, 1),

    'ch3.c735': f(M.carnotHeat(7, 35), 1), 'ch3.y735': f(M.cycleCop(7, 35), 1), 'ch3.r735': f(r735, 1), 'ch3.r755': f(r755, 1),
    'ch3.rm755': f(M.realCop(-7, 55), 1), 'ch3.save': pc(1 - r755 / r735),

    'ch4.balS': f(M.balancePoint('std'), 0), 'ch4.balC': f(M.balancePoint('cc'), 0), 'ch4.d15': f(s15.d, 0),
    'ch4.capS15': f(s15.cap, 1), 'ch4.effS15': f(s15.eff, 1), 'ch4.capC15': f(c15.cap, 1), 'ch4.effC15': f(c15.eff, 1),
    'ch4.effS20': f(s20.eff, 1), 'ch4.effC20': f(c20.eff, 1),

    'ch5.ua': f(h.ua, 0), 'ch5.design': f(h.design, 1), 'ch5.annual': f(Math.round(h.annual / 10) * 10, 0), 'ch5.perM2': f(h.perM2, 0),
    'ch5.old': f(Math.round(M.house({ level: 'old' }).annual / 10) * 10, 0), 'ch5.oldM2': f(M.house({ level: 'old' }).perM2, 0),
    'ch5.passive': f(Math.round(M.house({ level: 'passive' }).annual / 10) * 10, 0), 'ch5.passiveM2': f(M.house({ level: 'passive' }).perM2, 0),
    'ch5.airShare': pc(h.parts.air / h.ua), 'ch5.winShare': pc(h.parts.win / h.ua),
    'ch5.gasM3': f(run.gasM3, 0), 'ch5.gasCost': yuan(run.gasCost), 'ch5.hpKwh': f(run.elecKwh, 0), 'ch5.hpCost': yuan(run.hpCost),
    'ch5.beRatio': f(run.breakEven, 1), 'ch5.ratio': f(run.ratio, 1), 'ch5.elecBE': yuan(run.elecBE, 2),

    'ch6.lost': f(b410.lost, 1), 'ch6.life': f(b410.life, 0), 'ch6.perYear': f(b410.perYear, 0), 'ch6.avoided': f(b410.avoided, 0),
    'ch6.share': pc(b410.share), 'ch6.shareR32': pc(b32.share), 'ch6.perYearR290': f(b290.perYear, 1), 'ch6.gridBE': f(M.gridBreakEven(), 2),
    'ch6.avoided03': f(b03.avoided, 0),

    'ch7.tau': f(k.tau, 0), 'ch7.hours': f(k.hours, 1), 'ch7.banked': f(k.banked, 1), 'ch7.elec': f(k.elec, 1),
    'ch7.heavy': f(kH.hours, 1), 'ch7.old': f(kO.hours, 1), 'ch7.passiveHeavy': f(kP.hours, 0),
    'ch7.ukRatio': f(ukRatio, 1), 'ch7.ukScop': f(ukRatio * M.PRICE.boiler, 1),
    'ch7.ukScop27': f(ukRatio27 * M.PRICE.boiler, 1),
  };
};
