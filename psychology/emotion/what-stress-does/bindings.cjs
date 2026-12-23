// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, p = x => f(x * 100, 0);
  const D = M.pulse(), O = M.pulse({ open: true }), half = M.rest(0.5);
  const L = M.load(), L2 = M.load({ off: 2 }), LC = M.load({ off: 2, n: 8 });
  const q = M.cue();
  const Oo = M.yoke({ theory: 'old' }), Ox = M.yoke({ theory: 'old', pfc: false }), N = M.yoke({ theory: 'new' }), Nx = M.yoke({ theory: 'new', pfc: false });
  const A = M.appraise(), A0 = M.appraise({ r: 0 }), C = M.CONF;
  return {
    'ch2.tp': f(D.tPeak), 'ch2.peak': f(D.ratio, 1), 'ch2.back': f(D.back), 'ch2.eback': f(D.backE),
    'ch2.openPeak': f(O.ratio, 1), 'ch2.openBack': f(O.back), 'ch2.halfRest': p(half - 1),
    'ch3.pk1': f(M.peakArousal(1), 1), 'ch3.pk6': f(M.peakArousal(6), 1), 'ch3.nul': f(q.nul * 100, 0), 'ch3.win3': p(q.win),
    'ch4.r': p(L.Rend), 'ch4.first': f(L.first, 2), 'ch4.last': f(L.Cend, 2), 'ch4.back': f(L.back), 'ch4.rOff': p(L2.Rend), 'ch4.rCram': p(LC.Rend),
    'ch6.oldB': p(Oo.yoked.fail), 'ch6.newB': p(N.yoked.fail), 'ch6.oldOffB': p(Ox.yoked.fail), 'ch6.newOffA': p(Nx.exec.fail),
    'ch7.tip': f(A.tip, 1), 'ch7.free': f(A.free, 1), 'ch7.flat': f(A0.tip, 0),
    'ch8.rr': f(C.rr, 2), 'ch8.adj': f(C.adj, 2), 'ch8.eadj': f(M.eValue(C.adj), 2), 'ch8.e': f(M.eValue(C.rr), 2), 'ch8.e3': f(M.eValue(3), 1), 'ch8.p': p(C.p), 'ch8.paf': f(M.paf(C.rr, C.p) * 100, 1),
  };
};
