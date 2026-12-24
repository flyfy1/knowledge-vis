// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral, except where zh counts in 万.
module.exports = M => {
  const f = M.fmt, r100 = x => f(Math.round(x / 100) * 100), r1000 = x => f(Math.round(x / 1000) * 1000), wan = (x, d = 0) => ({ zh: f(x / 1e4, d) + ' 万', en: f(x / 1e6, 2) + ' million' });
  const t365 = M.traffic({}), t300 = M.traffic({ days: 300 }), t120 = M.traffic({ days: 120 }), dry = M.mu('iso', 0), wet = M.mu('iso', 0.055), P = M.people({}), S = M.spread({}, 0.4);
  const brier = [M.straight({ h: M.HIGH, slope: 4.574, w: 8, lean: 0.1 }).vol / M.VOL, M.straight({ h: M.HIGH, slope: 4.574, w: 8, lean: 1 }).vol / M.VOL];
  return {
    'ch1.vol': wan(M.VOL), 'ch1.lo': { zh: f(M.VOL * 2.2 / 1e4) + ' 万', en: f(M.VOL * 2.2 / 1e6, 1) + ' million' }, 'ch1.hi': { zh: f(M.VOL * 2.6 / 1e4) + ' 万', en: f(M.VOL * 2.6 / 1e6, 1) + ' million' },
    'ch1.each': f(M.VOL / M.BLOCKS, 1), 'ch1.day': f(t365.perDay), 'ch1.every': f(t365.every, 1), 'ch1.e300': f(t300.every, 1), 'ch1.e120': f(t120.every * 60),
    'ch5.dry': f(M.haul({ m: dry }).crew), 'ch5.wet': f(M.haul({ m: wet }).crew), 'ch5.up': f(M.haul({ m: wet, slope: 6 }).crew), 'ch5.over': f(M.overhead(wet, 6), 1),
    'ch6.long': r100(M.straight({ h: M.HIGH, slope: 4.574, w: 8, lean: 0.1 }).out), 'ch6.steep': f(brier[0] * 100), 'ch6.loose': f(brier[1], 1),
    'ch7.half': f(M.below(M.HIGH / 2) * 100, 1), 'ch7.lift': f(M.liftBelow(M.HIGH / 2) * 100), 'ch7.top': f((1 - M.below(M.HIGH * 0.8)) * 100, 1), 'ch7.h10': f(M.heightAt(0.5)), 'ch7.p10': f(M.heightAt(0.5) / M.HIGH * 100),
    'ch8.off': f(M.sideways(3.6) * 100), 'ch8.one': f(M.oneSight(5, 5), 1), 'ch8.four': f(M.oneSight(5, 20), 1),
    'ch10.up': f(P.up / 1e12, 1), 'ch10.ramp': f(P.ramp / 1e12, 1), 'ch10.flat': f(P.flat / 1e12, 1), 'ch10.liftmen': r100(P.up / 450e3 / (20 * 300)), 'ch10.site': r1000(P.site), 'ch10.lo': r1000(S.lo), 'ch10.hi': r1000(S.hi), 'ch10.kj': r100(P.haulers * 450 * 300 / 365 / 2000),
  };
};
