// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral. None comes from a random run.
const W = require('./words-data.js');
module.exports = M => {
  const f = M.fmt, pc = (x, d) => f(x * 100, d);
  const score = v => W.GERMANIC.filter(w => M.germanic(w.segs, { verner: v }).join() === w.want.join()).length;
  const sweet = W.HAN.find(w => w.id === 'sweet');
  const E = M.chainExact(), Ew = M.chainExact({ wall: true }), mid = M.CHN.L / 2;
  const k5 = M.binomRange(100, M.share({ T: 5 }), 0.025);
  return {
    'ch2.grimm': f(W.GERMANIC.length), 'ch2.g0': f(score(false)),
    'ch3.bj': f(M.candidates(sweet, ['bj']).length), 'ch3.bjgz': f(M.candidates(sweet, ['bj', 'gz']).length),
    'ch4.N': f(M.SP.N), 'ch4.i0': f(M.SP.i0),
    'ch4.t0110': f(M.roundsBetween(0.01, 0.1, 1.1), 0), 'ch4.t4555': f(M.roundsBetween(0.45, 0.55, 1.1), 0), 'ch4.t1090': f(M.roundsBetween(0.1, 0.9, 1.1), 0),
    'ch5.N': f(M.DR.N), 'ch5.i0': f(M.DR.i0), 'ch5.neutral': pc(M.fixProb(M.DR.i0, M.DR.N, 1), 0), 'ch5.r11': pc(M.fixProb(M.DR.i0, M.DR.N, 1.1), 0), 'ch5.one': pc(M.fixProb(1, 100, 1.1), 0),
    'ch8.L': f(M.CHN.L), 'ch8.W': f(M.CHN.W), 'ch8.near': pc(E.near, 0), 'ch8.ends': pc(E.ends, 0), 'ch8.linked': f(E.linked), 'ch8.strict': f(E.strict),
    'ch8.pair': pc(E.S[mid - 1][mid], 0), 'ch8.pairw': pc(Ew.S[mid - 1][mid], 0),
    'ch9.c1': pc(M.share({ T: 1 }), 0), 'ch9.c3': pc(M.share({ T: 3 }), 0), 'ch9.c5': pc(M.share({ T: 5 }), 0), 'ch9.c10': pc(M.share({ T: 10 }), 0),
    'ch9.ice': f(M.clock1(0.96) * 1000, 0), 'ch9.nor': f(M.clock1(0.8) * 1000, 0),
    'ch9.k5a': f(k5[0]), 'ch9.k5b': f(k5[1]), 'ch9.t5a': f(M.clock(k5[1] / 100), 1), 'ch9.t5b': f(M.clock(k5[0] / 100), 1),
  };
};
