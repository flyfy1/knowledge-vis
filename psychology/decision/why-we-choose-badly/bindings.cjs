// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, pc = (x, d) => f(x * 100, d || 0);
  const A5 = M.anchorMedians({ w: 0.5 });
  const H = M.choiceAt({}, 0);
  const D = M.defaults({});
  const C4 = M.coHold({});
  const P0 = M.pubBias({}), Pz = M.pubBias({ d0: 0 }), P3 = M.pubBias({ d0: 0.3 });
  return {
    'ch1.idx': f(M.tkIndex(), 2), 'dg.anchor.idx': f(M.tkIndex(), 2), 'ch1.m': f(M.tkBelief(), 0),
    'ch1.lo5': f(A5.lo, 0), 'ch1.hi5': f(A5.hi, 0),
    'ch2.vb0': f(H.vB, 1), 'ch2.flip': f(M.reversal({}), 0), 'ch2.kInd': f(M.kIndiff({}), 3),
    'ch2.ann': f(M.impliedAnnual(100, 110, 7) * 100, 0),
    'ch3.mu': f(M.CH3.mu, 2), 'ch3.c': f(M.CH3.c, 2), 'ch3.sway': pc(D.swayed), 'ch3.unw': pc(D.unwilling),
    'ch3.miss': pc(D.missing), 'ch3.act': pc(D.active),
    'ch4.cost': f(C4.cost, 0), 'ch4.cover': f(C4.cover, 0),
    'ch5.p8': pc(M.binomCdf(8, 10, 0.9)), 'ch5.p6': pc(M.binomCdf(6, 10, 0.9), 1), 'ch5.hit5': pc(M.hitRate(0.5)),
    'ch5.cfo': f(M.widthFor(M.CFO.hit, M.Z80), 2),
    'ch6.p41': pc(M.streakBias(4, 1).expected, 1), 'ch6.p103': pc(M.streakBias(10, 3).expected, 0),
    'ch7.share': pc(P0.published), 'ch7.naive': f(P0.naive, 2), 'ch7.infl': f(P0.naive / M.CH7.d0, 1),
    'ch7.naive0': f(Pz.naive, 2), 'ch7.pet': f(P0.pet, 2), 'ch7.pet0': f(Pz.pet, 2), 'ch7.pet3': f(P3.pet, 2),
    'dg.scale.acad': f(M.DL.acad, 1), 'dg.scale.unit': f(M.DL.unit, 1),
  };
};
