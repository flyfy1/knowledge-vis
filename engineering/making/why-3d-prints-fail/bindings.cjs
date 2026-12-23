// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, W = M.weld(M.WELD0), lift = (l, H) => M.warp({ l, H, Tc: 75 }).lift;
  return {
    'ch1.line': f(M.FIL / (0.45 * 0.2), 0),
    'ch2.start': f(W.start, 0),
    'ch2.above': f(W.above, 1),
    'ch2.peak': f(W.peak1, 0),
    'ch2.thin': f(M.weld({ ...M.WELD0, L: 0.1 }).above, 1),
    ...Object.fromEntries([210, 250, 270].flatMap(Tn => { const r = M.weld({ ...M.WELD0, Tn }), e = r.teq * 1000; return [['ch2.e' + Tn, f(e, e < 1 ? 2 : 1)], ['ch2.a' + Tn, f(r.above, 1)]]; })),
    'ch4.abs': f(M.warp({ l: 100, Tc: 25 }).shrink, 1),
    'ch4.pla': f(M.warp({ l: 100, Tc: 25, mat: 'pla' }).shrink, 1),
    'ch4.m20': f(lift(20, 3.5), 2),
    ...Object.fromEntries([60, 100, 140].map(l => ['ch4.d' + l, f(lift(l, 3.5) - lift(20, 3.5), 2)])),
    'ch4.m60': f(lift(60, 3.5), 2),
    'ch4.m100': f(lift(100, 3.5), 2),
    'ch4.m140': f(lift(140, 3.5), 2),
    'ch4.thin': f(lift(140, 1.5), 1),
    'ch4.thick': f(lift(140, 5.5), 1),
    'ch5.need': f(M.ooze({ K: 0.5 }).storedMm, 1),
    'ch6.on': f((1 - 0.2 / 0.45) * 100, 0),
    'ch7.need': f(0.45 * 0.2 * 300, 0),
    'ch7.mit': f(M.prism({}), 0),
  };
};
