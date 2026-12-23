// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, big = M.fix(500, 0.01), E = x => M.eye(x), B = M.buri(19), eq = mig => M.split({ mig }).eqB;
  const sc = P => f(M.score(M.TREE0, P, 2000, 1).share * 100, 0);
  return {
    'ch1.R': f(M.four().R, 2),
    'ch2.cover': f(M.HUMAN.cover, 0),
    'ch3.u': f(big.u * 100, 1), 'ch3.lost': f((1 - big.u) * 100, 0), 'ch3.n': f(100 / 500, 1),
    'ch3.sweep': f(M.sweep(1e6, 0.01), 0), 'ch3.bad20': f(M.fix(20, -0.01).u * 100, 1),
    'ch4.het': f(B.het, 2), 'ch4.h32': f(M.hetTheory(32, 19), 2), 'ch4.M': f(M.bestM().M), 'ch4.coin': f(M.coin(B.lo, B.hi) * 100, 1), 'ch4.pool': f(M.coin(B.lo + M.BURI.other.lost, B.hi + M.BURI.other.taken) * 100, 0),
    'ch5.p10': f(M.pairs(10)), 'ch5.p20': f(M.pairs(20)), 'ch5.p40': f(M.pairs(40)), 'ch5.K01': f(eq(0.1), 0), 'ch5.K1': f(eq(1), 0),
    'ch6.l50': sc({ L: 50 }), 'ch6.l200': sc({ L: 200 }), 'ch6.upfast': sc({ L: 1000, method: 'upgma', fast: 1 }),
    'ch6.njfast': sc({ L: 1000, fast: 1 }), 'ch6.fastmu': sc({ L: 200, mu: 0.5 }),
    'ch7.a0': f(E(0).angle), 'ch7.a1': f(E(1).angle), 'ch7.a2': f(E(2).angle), 'ch7.light': f(E(2).light * 100, 0),
    'ch7.per': f(M.perGen() * 100, 3), 'ch7.gens': f(M.gensFor(M.NP.steps)),
  };
};
