// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, js = M.juneSeries(), past = js.slice(0, 801), o = M.orbit(0), es = past.map((_, i) => M.orbit(i - 800)), E = M.ebm(0.62), Q = M.EBM.Q, y0 = E.settle(0.95, Q);
  const im = M.imbrie(), LR = Array.from({ length: 801 }, (_, i) => M.lr(800 - i)), sp = s => M.bands(M.windowOf('real', s), 2), pc = x => f(x * 100, 0);
  const many = m => M.mean(Array.from({ length: 200 }, (_, i) => M.retune(M.noise(i + 1), m).after)), cave = M.caveRec();
  return {
    'ch3.emin': f(Math.min(...es.map(q => q.e)), 3), 'ch3.emax': f(Math.max(...es.map(q => q.e)), 3), 'ch3.tilt': f(o.tilt, 1), 'ch3.e': f(o.e, 3),
    'ch4.now': f(js[800], 0), 'ch4.melt': f(js[789], 0), 'ch4.grow': f(js[684], 0), 'ch4.lo': f(Math.min(...past), 0), 'ch4.hi': f(Math.max(...past), 0),
    'ch4.year': f(M.yearMean({ e: Math.max(...es.map(q => q.e)) }) - M.yearMean({ e: Math.min(...es.map(q => q.e)) }), 1), 'ch4.days': f(M.summerDays(o), 0), 'ch4.rest': f(365.2422 - M.summerDays(o), 0),
    'ch5.edge': f(M.latOf(y0), 0), 'ch5.one': f(M.latOf(y0) - M.latOf(E.settle(y0, Q * 0.99)), 0), 'ch5.fold': f(E.qFold / Q * 100, 0), 'ch5.thaw': f(E.qIced / Q * 100, 0),
    'ch6.f': f(M.co2Force(190, 278), 1), 'ch6.t': f(M.co2Force(190, 278) / 3.93 * 3, 1), 'ch6.min': f(Math.min(...M.D.co2), 0),
    'ch7.g': f(im.grow, 1), 'ch7.m': f(im.melt, 1), 'ch7.r': f(M.corr(im.y.slice(0, 801), LR), 1),
    'ch8.a0': pc(sp(0).p100), 'ch8.b0': pc(sp(0).p41), 'ch8.a12': pc(sp(1200).p100), 'ch8.b12': pc(sp(1200).p41), 'ch8.sun': f(M.bands(js.slice(200, 801), 1).p100 * 100, 1),
    'ch9.k': f(M.june65(0) - M.june65(-1), 1).replace('\u2212', ''),
    'ch11.n4': f(many(4), 1), 'ch11.n8': f(many(8), 2), 'ch11.c0': f(M.retune(cave, 0).after, 2),
  };
};
