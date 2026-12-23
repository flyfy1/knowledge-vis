// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, A = M.lives('all'), RC = M.regroup('calmer'), RJ = M.regroup('joined');
  const D = M.fiscal(), at = (s, t) => M.fiscal({ shock: s, shockT: t }).life;
  const Q1 = M.roll(), Q0 = M.roll({ kap: 0 }), RT = M.roll({ mode: 'rate' });
  const E = M.queue(), EP = M.queue({ gp: 0.007 }), X = M.complexity(), X2 = M.complexity({ budget: 30 }), C = M.chance();
  return {
    'ch1.nA': f(A.n), 'ch1.mA': f(A.mean), 'ch1.medA': f(A.median, 1), 'ch1.over': f(A.over200),
    'ch1.a0': f(A.bands[0].risk * 100, 1), 'ch1.early': f(A.bands[0].ends), 'ch1.mF': f(M.lives('famous').mean),
    'ch1.nC': f(RC.n), 'ch1.mC': f(RC.mean), 'ch1.c0': f(RC.early * 100, 1), 'ch1.c2': f(RC.late * 100, 1), 'ch1.nJ': f(RJ.n), 'ch1.mJ': f(RJ.mean), 'ch1.j0': f(RJ.early * 100, 1), 'ch1.j2': f(RJ.late * 100, 1),
    'ch2.st': f(D.peakST), 'ch2.nt': f(D.peakNT), 'ch2.lag': f(D.peakNT - D.peakST), 'ch2.ratio': f(M.DF.rho / M.DF.r),
    'ch2.short': f(M.fiscal({ r: 0.04, beta: 0.4 }).life), 'ch2.long': f(M.fiscal({ r: 0.01, beta: 0.1, T: 1500 }).life),
    'ch3.dbl': f(Q1.dbl), 'ch3.gap': f(Q1.broke - Q1.dbl), 'ch3.b0': f(Q0.at(300).burden, 1), 'ch3.rev': f(RT.at(300).rev * 100),
    'ch4.pop': f(E.popX, 1), 'ch4.wait': f(E.waitX, 0), 'ch4.o0': f(E.odds0 * 100), 'ch4.o1': f(E.odds1 * 100, 1), 'ch4.waitP': f(EP.waitX, 1), 'ch4.o1P': f(EP.odds1 * 100),
    'ch5.c11': f(X.cost(11), 1), 'ch5.n': f(X.solved), 'ch5.n2': f(X2.solved), 'ch5.more': f(X2.solved - X.solved),
    'ch7.per': f(C.perWindow, 1), 'ch7.hit': f(C.hit * 100), 'ch7.exp': f(C.exp),
    'ch8.mid': f(at(25, 160)), 'ch8.cut': f(D.life - at(25, 160)), 'ch8.s40': f(D.at(40).S), 'ch8.s160': f(D.at(160).S), 'ch8.s230': f(D.at(230).S),
    'ch11.p50': f((1 - Math.exp(-0.005 * 50)) * 100),
  };
};
