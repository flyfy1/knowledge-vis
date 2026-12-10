// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt;
  const G = M.gm();
  const Ga0 = M.gm({ A: 0 }), Ga0h = M.gm({ A: 0, g30: M.GM.g30 / 2 });
  const S = M.sel(), Se10 = M.sel({ ext: 0.1, age: 40 });
  const AP = M.ap(), AP40 = M.ap({ late: 40 });
  const R = M.rel(), Rf = M.rel({ mode: 'full' });
  const LH = M.life(M.LT.high), LL = M.life(M.LT.low);
  const SL = M.slow(), SLc = M.slow({ X: 0, f: 0.3 });
  return {
    'ch1.h30': f(G.h30 * 100, 2),
    'ch1.h50': f(G.h(50) * 100, 2),
    'ch1.h80': f(G.h80 * 100, 1),
    'ch1.med': f(G.median, 1),
    'ch1.mean': f(G.mean, 1),
    'ch1.mode': f(G.mode, 1),
    'ch1.s80': f(G.s80 * 100, 0),
    'ch1.s100': f(G.s100 * 100, 1),
    'ch1.p1': f(G.p1, 1),
    'ch1.medHalf': f(Ga0h.median - Ga0.median, 1),
    'ch2.s20': f(S.s20 * 100, 0),
    'ch2.s60': f(S.sa * 100, 1),
    'ch2.ratio': f(S.ratio, 1),
    'ch2.alive': f(S.alive * 100, 1),
    'ch2.blind': f(S.blind, 0),
    'ch2.s40e10': f(Se10.sa * 100, 1),
    'ch3.wpct': f((AP.w - 1) * 100, 1),
    'ch3.half': f(AP.half, 0),
    'ch3.lost': f(AP.lost, 1),
    'ch3.w40pct': f((AP40.w - 1) * 100, 1),
    'ch3.lost40': f(AP40.lost, 1),
    'ch4.h30': f(R.h30 * 100, 2),
    'ch4.dbl4080': f(R.dbl4080, 1),
    'ch4.dbl80100': f(R.dbl80100, 1),
    'ch4.med': f(R.median, 1),
    'ch4.plat': f(R.plateau, 0),
    'ch4.fmed': f(Rf.median, 1),
    'ch8.e0H': f(LH.e0, 1),
    'ch8.e15H': f(LH.e15, 1),
    'ch8.e65H': f(LH.e65, 1),
    'ch8.u5H': f(LH.under5 * 100, 0),
    'ch8.p1H': f(LH.p1, 0),
    'ch8.e0L': f(LL.e0, 1),
    'ch8.e15L': f(LL.e15, 1),
    'ch8.e65L': f(LL.e65, 1),
    'ch8.u5L': f(LL.under5 * 100, 1),
    'ch8.p1L': f(LL.p1, 0),
    'ch9.baseE': f(SL.base.e, 1),
    'ch9.nowE': f(SL.now.e, 1),
    'ch9.gain': f(SL.gain, 1),
    'ch9.s100B': f(SL.base.s100 * 100, 1),
    'ch9.s100N': f(SL.now.s100 * 100, 1),
    'ch9.cureGain': f(SLc.gain, 1),
    'ch9.cureDelay': f(SLc.eqDelay, 1),
  };
};
