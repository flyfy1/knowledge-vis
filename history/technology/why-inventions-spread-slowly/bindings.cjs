// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, B = M.BASS, S = M.SOLAR, D = M.DRIVE, io = M.fitLevels(M.CORN.iowa, 100, M.CORN.y0), R = y => M.ceilings(y), r39 = R(1939), r42 = R(1942), c = M.corn({}), r = M.rebuild({});
  const mil = i => f(D.other[i] / 1000, 1);
  return {
    'ch2.frpeak': f(M.bassPeak(B.fridge.p, B.fridge.q)), 'ch2.tvpeak': f(M.bassPeak(B.tv.p, B.tv.q)), 'ch2.half': f(M.bassWhen(0.012, 0.42, 0.5)), 'ch2.alone': f(M.bassWhen(0.012, 0, 0.5)),
    'ch3.more': f(c.more, 1), 'ch3.worth': f(c.worth, 2),
    'ch4.blocks': f(M.PRINT.blocks), 'ch4.cities': f(M.PRINT.cities), 'ch4.all': f(M.PRINT.all), 'ch4.share': f(100 * M.PRINT.cities / M.PRINT.all),
    'ch5.dbl': f(Math.log2(S.x1 / S.x0)), 'ch5.drop': f(Math.round(S.c0 / S.c1 / 100) * 100), 'ch5.rate': f(100 * M.learnRate(S.c0, S.c1, S.x0, S.x1)), 'ch5.f20': f(100 * M.learn({}).F), 'ch5.f10': f(100 * M.learn({ lr: 0.1 }).F),
    'ch6.t0': f(M.PORT.t0, 1), 'ch6.t1': f(M.PORT.t1),
    'ch7.even': f(r.even), 'ch7.m99': mil(0), 'ch7.m19': mil(2), 'ch7.m29': mil(3),
    'ch9.b39': f(M.bestCeil(1939)), 'ch9.b42': f(M.bestCeil(1942)), 'ch9.lo39': f(r39[0]), 'ch9.hi39': f(r39[r39.length - 1]), 'ch9.lo42': f(r42[0]), 'ch9.hi42': f(r42[r42.length - 1]),
    'ch9.log39': f(M.logCeil(1939)), 'ch9.log42': f(M.logCeil(1942)), 'ch9.ci39': M.band(1939).join('\u2013'), 'ch9.ci42': M.band(1942).join('\u2013'), 'ch9.io36': f(M.bestCeil(1936, 'iowa')), 'ch9.io39': f(M.bestCeil(1939, 'iowa')), 'ch9.sia': f(io.b, 2), 'ch9.tia': f(M.span1090(io.b), 1),
    'ch10.s00': f(M.seen({ year: 2000 }).avg)
  };
};
