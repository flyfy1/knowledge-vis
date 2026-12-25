'use strict';
// language-neutral numbers for the prose: {=ch1.len} and so on
module.exports = M => {
  const f = M.fmt, um = x => f(x, x < 10 ? 1 : 0), cm = v => f(100 * v, 0), max = db => f(M.side(20, db, 0.2, false).max, 0), ratio = M.R_IN / M.R_OUT;
  return {
    'ch1.rout': f(M.R_OUT, 0), 'ch1.rin': f(M.R_IN, 1), 'ch1.turns': f(20 * M.RPM, 0), 'ch1.len': f(M.grooveLength(20), 0),
    'ch2.speed': f(M.speed(M.R1), 2), 'ch2.w50': f(M.wave(M.R1, 50) / 1000, 0), 'ch2.w10k': um(M.wave(M.R1, 10000)), 'ch2.y100': um(M.swing(5, 100)), 'ch2.y10k': um(M.swing(5, 10000)),
    'ch4.min224': f(M.BAND / (25.4 / 224) / M.RPM, 0), 'ch4.v78': cm(M.speed(47.6, 78)), 'ch4.v45': cm(M.speed(54, 45)), 'ch4.v33': cm(M.speed(M.R_IN)), 'ch4.ratio': f(100 * ratio, 0) + '%', 'ch4.share': f(100 * M.bestShare(ratio), 0) + '%',
    'ch5.outcm': f(M.TAU * M.R_OUT / 10, 0), 'ch5.incm': f(M.TAU * M.R_IN / 10, 0), 'ch5.vout': cm(M.speed(M.R_OUT)), 'ch5.vin': cm(M.speed(M.R_IN)), 'ch5.lout': um(M.wave(M.R_OUT, 10000)), 'ch5.lin': um(M.wave(M.R_IN, 10000)), 'ch5.times': f(1 / (ratio * ratio), 1),
    'ch6.flat50': um(M.swingFlat(50)), 'ch6.cut50': um(M.swingCut(50)), 'ch6.flat10k': um(M.swingFlat(10000)), 'ch6.cut10k': um(M.swingCut(10000)), 'ch6.p20': '+' + f(M.playDb(20), 2), 'ch6.p20k': f(M.playDb(20000), 2),
    'ch7.band': f(M.BAND, 0), 'ch7.per20': f(M.BAND * 1000 / (20 * M.RPM), 0), 'ch7.m0': max(0), 'ch7.m6': max(6), 'ch7.m12': max(12),
    'ch8.c1': f(M.wobbleTop(60, 1), 0), 'ch8.cstd': f(M.wobbleTop(M.R_IN, M.RUNOUT / 2), 0), 'ch8.cstdout': f(M.wobbleTop(M.R_OUT, M.RUNOUT / 2), 0),
    'ch10.ru': f(M.SALES.vinyl.units / M.SALES.cd.units, 1), 'ch10.rm': f(M.SALES.vinyl.money / M.SALES.cd.money, 1),
    'ch11.mpa': f(30000 * 0.00689476, 0) + '–' + f(69000 * 0.00689476, 0),
  };
};
