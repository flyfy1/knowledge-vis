// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, pc = (x, d) => f(x * 100, d || 0);
  const up = x => f(Math.ceil(x - 1e-9), 0);
  const R = M.regress({}), R3 = M.regress({ rho: 0.3 }), R8 = M.regress({ rho: 0.8 });
  const S = M.coSaddle({});
  const O = M.overlap(M.CH5.sp);
  const A = M.adjust({}), A8 = M.adjust({ rel: 0.8 }), A7 = M.adjust({ rel: 0.7 });
  return {
    'ch1.share': pc(R.share), 'ch1.week': f(R.perWeek, 1), 'ch1.today': f(R.mToday, 2), 'ch1.next': f(R.mNext, 2),
    'ch1.better': pc(R.better), 'ch1.better3': pc(R3.better), 'ch1.better8': pc(R8.better),
    'ch2.r50': up(M.matchRounds({}, 0.5)), 'ch2.r90': up(M.matchRounds({}, 0.9)), 'ch2.s10': pc(M.matchPath({}, 10)[10]),
    'ch2.r50w5': up(M.matchRounds({ pW: 0.5 }, 0.5)),
    'ch3.basin': pc(M.coBasin({}, 21)), 'ch3.basinP3': pc(M.coBasin({ p: 0.3 }, 21)), 'ch3.basinR6': pc(M.coBasin({ r: 0.6 }, 21)),
    'ch3.thr': pc(M.coHoldThreshold({})), 'ch3.sx': pc(S.x), 'ch3.sy': pc(S.y),
    'ch4.e': f(M.extinctTries(0.25), 0), 'ch4.e1': f(M.extinctTries(1), 0), 'ch4.e10': f(M.extinctTries(0.1), 0),
    'dg.overlap.ovl': pc(O.ovl), 'ch5.u3': pc(O.u3), 'ch5.ps': pc(O.ps), 'ch5.ovl': pc(O.ovl), 'ch5.per': f(O.per100, 0),
    'ch5.d14': f(M.rToD(M.CH5.fergRaw), 2), 'ch5.d07': f(M.rToD(M.CH5.fergAdj), 2),
    'ch6.lam': f(A.lam, 2), 'ch6.adj8': f(A8.partTrue, 3), 'ch6.adj7': f(A7.partTrue, 3),
    'ch8.per21': f(M.overlap(M.CH5.uni).per100, 0), 'ch8.per69': f(M.overlap(M.CH5.cli).per100, 0),
  };
};
