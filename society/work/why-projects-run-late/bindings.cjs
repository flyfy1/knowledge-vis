// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, p = (x, d) => f(x * 100, d || 0), D = M.DATA;
  const c = o => M.chain(o), w = o => M.network(o), h = o => M.handoff(o), b = o => M.brooks(o), u = o => M.outside(o);
  const T = M.taskShape(0.6), C = c(), C5 = c({ r: 0.5 }), N = w(), H = h(), B = b(), B4 = b({ W: 400 }), U = u(), U4 = u({ n: 4 });
  // the same chain with a gamma instead of a log-normal task: same median (5 days) and same spread relative to the mean
  const cv2 = Math.exp(0.36) - 1, k = 1 / cv2, th = M.MED / M.solve(x => M.gammaP(k, x), 0.5, 0, 50);
  // a triangle from 3 to 15 with its peak at 4, stretched so that its middle value is 5 days too
  const tri = x => (x <= 3 ? 0 : x < 4 ? (x - 3) * (x - 3) / 12 : x < 15 ? 1 - (15 - x) * (15 - x) / 132 : 1), triMed = M.solve(tri, 0.5, 3, 15);
  return {
    'ch1.mode': f(T.mode, 1), 'ch1.mean': f(T.mean, 1), 'ch1.p80': f(T.p80, 1),
    'ch1.on': p(C.on), 'ch1.on5': p(c({ n: 5 }).on), 'ch1.on20': p(c({ n: 20 }).on), 'ch1.p50': f(C.p50), 'ch1.p80f': f(C.p80), 'ch1.avg': f(C.mean),
    'ch1.onMode': f(c({ est: 'mode' }).on * 100, 1), 'ch1.onMean': p(c({ est: 'mean' }).on), 'ch1.onMean20': p(c({ est: 'mean', n: 20 }).on), 'ch1.planMean': f(c({ est: 'mean' }).plan),
    'ch1.on3': p(c({ s: 0.3 }).on), 'ch1.on10': p(c({ s: 1 }).on), 'ch1.gam': p(c({ F: x => M.gammaP(k, x / th) }).on),
    'ch1.expo': p(c({ F: x => 1 - Math.pow(2, -x / M.MED) }).on), 'ch1.tri': p(c({ F: x => tri(x * triMed / M.MED) }).on), 'ch1.p80All': f(10 * T.p80),
    'ch1.onR': p(C5.on), 'ch1.p80R': f(C5.p80), 'ch1.book': p(c({ booked: true }).on), 'ch1.bookMean': p(c({ booked: true, est: 'mean' }).on),
    'ch2.all5': f(M.allOn(0.8, 5) * 100, 1), 'ch2.all3': p(M.allOn(0.8, 3)), 'ch2.all10': p(M.allOn(0.8, 10)), 'ch2.need': p(Math.pow(0.8, 1 / 5)), 'ch2.ship': f(0.8 * 5),
    'ch3.on': p(N.on), 'ch3.p50': f(N.p50), 'ch3.p80': f(N.p80), 'ch3.alone': p(w({ c: 1, d: 1 }).on), 'ch3.cB': p(N.crit[0]), 'ch3.cO': p(1 - N.crit[0]), 'ch3.onR': p(w({ r: 0.5 }).on), 'ch3.p808': f(w({ b: 8 }).p80, 1), 'ch3.p80d': f(N.p80, 1),
    'ch5.one': f(H.fewer), 'ch5.mean': f(H.mean), 'ch5.fast': f(H.mean - H.work / 2), 'ch5.m50': f(h({ rho: 0.5 }).mean), 'ch5.m90': f(h({ rho: 0.9 }).mean), 'ch5.m95': f(h({ rho: 0.95 }).mean), 'ch5.p80': f(H.p80), 'ch5.same': f(H.same), 'ch5.two': f(4 * M.pooled({ c: 2 })), 'ch5.k3': f(h({ k: 3 }).mean),
    'ch8.keep': f(B.keep.days, 1), 'ch8.add': f(B.add.days, 1), 'ch8.even': f(B.even), 'ch8.keep4': f(B4.keep.days), 'ch8.add4': f(B4.add.days),
    'ch8.more1': p(D.lego.four1 / D.lego.two1 - 1), 'ch8.more': p(D.lego.four / D.lego.two - 1), 'ch8.c2': f(D.lego.two / 2), 'ch8.c4': f(D.lego.four / 4),
    'ch9.k': f(U.k), 'ch9.cov': p(U.cov), 'ch9.in': p(U.inside), 'ch9.inT': p(u({ shape: 'tail' }).inside), 'ch9.in2': p(u({ shape: 'two' }).inside), 'ch9.lo': p(U.lo), 'ch9.hi': p(U.hi), 'ch9.lo4': p(U4.lo), 'ch9.hi4': p(U4.hi), 'ch9.off': p(u({ off: 1.3 }).cov)
  };
};
