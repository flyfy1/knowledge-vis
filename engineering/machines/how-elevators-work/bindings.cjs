// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, mid = M.CLASS.mid, r = M.fall('mid', 0.6, true), vt = mid.trip * M.FPM, dec = d => vt * vt / 2 / (d * M.FT) / M.G, j = M.jump(30, 0.5, 0);
  const h = H => M.hoist('rope', H, 12), S = M.stopsMean(13, 16), H = M.highMean(13, 16), w = (q, k, g) => M.peak(q, 3, k)[g];
  return {
    'ch2.e0': f(M.liftWork(2000, 30) / 1000), 'ch2.e1': f(M.liftWork(550, 30) / 1000),
    'ch3.flat': f(M.gripLimit(0.08, 'flat', 180), 2), 'ch3.round': f(M.gripLimit(0.08, 'round', 180), 2), 'ch3.cut': f(M.gripLimit(0.08, 'cut', 180), 2), 'ch3.empty': f(M.tensionRatio(0, 1450, 0), 2), 'ch3.full': f(M.tensionRatio(1000, 1450, 0), 2), 'ch3.stop': f(M.tensionRatio(0, 1450, 1), 2),
    'ch4.one6': f(M.left(10.25, 6, 5), 1), 'ch4.one10': f(M.left(8.6, 10, 9), 2),
    'ch5.dmin': f(mid.dmin * M.FT, 1), 'ch5.dmax': f(mid.dmax * M.FT, 1), 'ch5.gmin': f(dec(mid.dmax), 1), 'ch5.gmax': f(dec(mid.dmin), 1), 'ch5.vp': f(r.vp, 1), 'ch5.d': f(r.d, 1), 'ch5.vpit': f(M.fall('mid', 0.6, false).v, 1), 'ch5.q': f(100 - Math.round(100 * r.kin / r.work)),
    'ch6.v': f(j.v, 1), 'ch6.land': f(j.land, 1), 'ch6.same': f(j.same, 1), 'ch6.win': f(j.window, 1), 'ch6.push': f(Math.sqrt(2 * M.G * 0.9), 1), 'ch6.land2': f(j.v - Math.sqrt(2 * M.G * 0.9), 1),
    'ch8.bl': f(M.breakLength('rope') / 1000), 'ch8.blw': f(M.breakLength('wire') / 1000), 'ch8.max': f(Math.floor(M.breakLength('rope') / 12)), 'ch8.n500': f(h(500).n), 'ch8.m500': f(h(500).mass), 'ch8.n1000': f(h(1000).n), 'ch8.m1000': f(h(1000).mass / 1000),
    'ch9.run': f(2 * H * M.B.tv), 'ch9.stop': f((S + 1) * M.B.ts),
    'ch9.wa60': f(w(60, 'all', 'wait')), 'ch9.wg60': f(w(60, 'group', 'wait')), 'ch9.ja60': f(w(60, 'all', 'journey')), 'ch9.jg60': f(w(60, 'group', 'journey')), 'ch9.wa120': f(w(120, 'all', 'wait') / 60), 'ch9.wg120': f(w(120, 'group', 'wait'))
  };
};
