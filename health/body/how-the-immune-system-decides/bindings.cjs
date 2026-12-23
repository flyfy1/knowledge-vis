// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, pc = (x, d) => f(x * 100, d);
  const c6 = M.cov(), c5 = M.cov({ N: 1e5 });
  const V = M.vdj();
  const T = M.thy(), Tl = M.thy({ p: 1e-6 }), Th = M.thy({ p: 1e-4 });
  const C = M.clo(), Cs = M.clo({ N: 100 }), C7 = C.at(7);
  const A = M.mat(), A0 = M.mat({ m: 0 }), An = M.mat({ keep: 1 });
  const W0 = M.vir({ eps: 0 }), W1 = M.vir({ eps: 0.9, ti: 1 }), W2 = M.vir({ eps: 0.9, ti: 2 }), Wh = M.vir({ eps: 0.5, ti: 1 });
  const a = M.cbc(M.CBC.a), b = M.cbc(M.CBC.b);
  return {
    'ch2.fits': f(c6.fits), 'ch2.miss6': pc(c6.miss, 3), 'ch2.fits5': f(c5.fits), 'ch2.miss5': pc(c5.miss, 0),
    'ch3.pieces': f(V.pieces), 'ch3.heavy': f(V.heavy), 'ch3.light': f(V.light), 'ch3.pairs': f(V.pairs), 'ch3.total': M.sci(V.total), 'ch3.cross': f(Math.ceil(V.cross)), 'ch3.two': pc(V.twoTries, 0),
    'ch4.pass': pc(T.pass, 0), 'ch4.cover': pc(T.cover, 0), 'ch4.escape': pc(T.escape, 1),
    'ch4.passL': pc(Tl.pass, 0), 'ch4.coverL': pc(Tl.cover, 0), 'ch4.leftH': f(Th.left), 'ch4.coverH': pc(Th.cover, 1),
    'ch5.grown': f(C.grown), 'ch5.top': f(C7.top), 'ch5.tpk': f(C.tPeak, 1), 'ch5.clr': f(C.cleared, 1), 'ch5.clrS': f(Cs.cleared, 1), 'ch5.pkRatio': f(Cs.peakA / C.peakA, 0),
    'ch6.fold': f(A.fold), 'ch6.fold0': f(A0.fold, 1), 'ch6.lossN': f(1 / An.fold),
    'ch7.r0': f(W0.R0, 0), 'ch7.tpk': f(W0.tpk, 1), 'ch7.low': f(W0.low, 1), 'ch7.savedH': pc(Wh.saved, 1), 'ch7.saved1': pc(W1.saved, 0), 'ch7.saved2': pc(W2.saved, 1), 'ch7.re1': f(W1.Re, 1), 'ch7.saved60': pc(M.vir({ eps: 0.9, ti: 1, days: 60 }).saved, 0), 'ch7.saved85': pc(M.vir({ eps: 0.85, ti: 1 }).saved, 0),
    'ch9.esc': pc(T.escape, 1), 'ch9.esc99': pc(M.thy({ f: 0.99 }).escape, 1),
    'ch11.totA': f(a.tot, 1), 'ch11.totB': f(b.tot, 1), 'ch11.lymA': pc(a.lym, 0), 'ch11.lymB': pc(b.lym, 0), 'ch11.neuA': pc(a.neu, 0), 'ch11.neuB': pc(b.neu, 0), 'ch11.out': pc(M.outOf(20), 0),
  };
};
