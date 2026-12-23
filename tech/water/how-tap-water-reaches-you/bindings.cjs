// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, F = { dc: 1e-3, U: 10 / 3600, L: 1 }, floc = d => M.settle(d, M.flocDrho(d)), one = M.settle(1e-6, M.CLAY);
  const pct = d => f(M.pass({ ...F, dp: d }) * 100, 0), who = M.kill({ C: 0.5, time: 30, bf: 1, T: 10, pH: 7.5 });
  const day = { pump: 1.1, vol: 800, H: 30, d: 0.3 }, T = M.tower(day), S = M.wave('steel'), hole = M.leak(0.005, 40) * M.SECDAY;
  return {
    'ch2.days': f(2 / one / M.SECDAY, 0), 'ch2.um': f(one * 1e6, 1), 'ch2.dens': f(M.flocDrho(3e-4), 0), 'ch2.fmm': f(floc(3e-4) * 1e3, 1), 'ch2.fmin': f(2 / floc(3e-4) / 60, 0), 'ch2.fcold': f(2 / M.settle(3e-4, M.flocDrho(3e-4), 2) / 60, 0),
    'ch2.rate': f(0.5 / 900 * 3600, 1), 'ch2.ratemm': f(0.5 / 900 * 1000, 2),
    'ch3.gap': f(Math.round((2 / Math.sqrt(3) - 1) * 100) * 10, 0), 'ch3.p1': pct(1e-6), 'ch3.p20': pct(2e-5), 'ch3.psmall': pct(2e-8), 'ch3.weak': f(M.weakest(F).dp * 1e6, 1),
    'ch4.whoct': f(who.ct, 0), 'ch4.whog': f(who.g, 1), 'ch4.whoshare': f((1 - Math.pow(10, -who.g)) * 100, 0), 'ch4.reg': f(M.giardia3(1, 10, 7.5), 0), 'ch4.bact': f(0.08 / 0.5 * 60, 0),
    'ch4.gap': f((M.giardia3(0.4, 25, 9) / 70 - 1) * 100, 0),
    'ch5.slow': f(Math.log(2) / 0.2 * 24, 0), 'ch5.fast': f(Math.log(2) / 1 * 24, 0), 'ch6.more': f(M.tower({ ...day, people: 1.3 }).low, 0), 'ch6.rough': f(M.tower({ ...day, C: 90 }).low, 0), 'ch7.pvc': f(Math.round(M.wave('pvc') / 10) * 10, 0),
    'ch5.half': f(Math.log(2) / 0.5 * 24, 0), 'ch5.c20': f(0.7 * Math.exp(-M.bulk(0.5, 20)), 2), 'ch5.k30': f(M.bulk(0.5, 30), 1), 'ch5.c30': f(0.7 * Math.exp(-M.bulk(0.5, 30)), 2),
    'ch6.kpa': f(M.kPa(30), 0), 'ch6.peak': f(M.PEAK, 1), 'ch6.mean': f(M.QBAR * 1000, 0), 'ch6.six': f(M.floorHead(6), 0), 'ch6.thirty': f(M.floorHead(30), 0), 'ch6.loss': f(M.headloss(M.QBAR * M.PEAK, 0.3, M.TOWN.L), 1), 'ch6.low': f(T.low, 0), 'ch6.half': f(Math.pow(2, 4.871), 0),
    'ch6.lift': f(M.lift(100, 1), 2), 'ch6.liftr': f(M.lift(100), 1),
    'ch7.leak': f(hole, 0), 'ch7.people': f(Math.round(hole / 0.15 / 10) * 10, 0), 'ch7.c': f(Math.round(S / 10) * 10, 0), 'ch7.cp': f(Math.round(M.wave('plastic') / 10) * 10, 0), 'ch7.bar': f(S * 1000 / 1e5, 0), 'ch7.trip': f(1200 / S, 0), 'ch7.home': f(20 / S, 3),
    'ch8.litres': f(M.pipeLitres(0.015, 10), 1), 'ch8.sec': f(M.pipeLitres(0.015, 10) / 6 * 60, 0), 'ch9.miss': f(M.missed(1, 100) * 100, 0),
  };
};
