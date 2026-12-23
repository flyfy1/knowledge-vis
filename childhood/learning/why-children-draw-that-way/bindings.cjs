// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, pc = (x, d) => f(x * 100, d || 0) + '%';
  const P = o => M.plan(Object.assign({}, M.PLAN, o));
  const arc = M.hiddenArc(50, 2.5), H = M.HAND, F = M.FIG, i = a => F.ages.indexOf(a), rise = k => f(F[k][i(8)] - F[k][i(4)], 0);
  const S = M.sign(M.SIGN), I = M.IMUTA;
  return {
    'ch2.h': pc(P({ order: 'head' }).share), 'ch2.a': pc(M.AIMS.child.head), 'ch2.half': pc(P({ order: 'head', look: 50 }).share),
    'ch3.arc': f(arc, 0), 'ch3.p': pc(arc / 360), 'ch3.lo': f(M.hiddenArc(200, 4), 0), 'ch3.hi': f(M.hiddenArc(30, 1.5), 0),
    'ch5.tc': f(M.time(H.A, H.W, 'child'), 2), 'ch5.ta': f(M.time(H.A, H.W, 'adult'), 2), 'ch5.x': f(M.TP.adult / M.TP.child, 1),
    'ch5.all': rise('all'), 'ch5.low': rise('low'), 'ch5.mid': rise('mid'), 'ch5.high': rise('high'),
    'ch7.a27': pc(M.lowestAboveMedian(0.27, 0.25)), 'ch7.a33': pc(M.lowestAboveMedian(0.33, 0.25)), 'ch7.a20': pc(M.lowestAboveMedian(0.2, 0.25)),
    'ch7.exp': f(I.high * M.caught(I.r, I.flagged / I.n, I.high / I.n), 1),
    'ch8.f': f(S.flagged, 0), 'ch8.t': f(S.tp, 0), 'ch8.p': pc(S.ppv), 'ch8.even': pc(M.evenFalse(M.SIGN.base / 100, M.SIGN.hit / 100)), 'ch8.even100': pc(M.evenFalse(M.SIGN.base / 100, 1)),
    'ch8.weak': pc(M.caught(0.3, 0.1, 0.1)),
  };
};
