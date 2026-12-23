// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, pc = (x, d = 0) => f(x * 100, d);
  const m15 = M.massFor(0.15), law = M.orbit({ kind: 'law', d: 1.6e-7 }), L = W => M.light({ ...M.PLATES.sobral, W }).overVague;
  const ring = M.network('ring', 10, 0.001), all = M.network('all', 10, 0.001), r1 = M.network('ring', 10, 0.01), a1 = M.network('all', 10, 0.01);
  return {
    'ch1.most50': pc(M.claim({ lo: 3, hi: 11, n: 50 }).caught),
    'ch3.m15': f(m15, 2), 'ch3.v15': f(M.hidden(M.PL.venus, 0.15, m15), 1), 'ch3.vlaw': f(law.venus.v, 1), 'ch3.e15': f(M.hidden(M.PL.earth, 0.15, m15), 1), 'ch3.elaw': f(law.earth.v, 1),
    'ch4.v5': f(L(5), 1), 'ch4.v20': f(L(20), 0),
    'ch5.n5': f(M.planets({ rule: 5 }).neptune.off + 1, 2), 'ch5.n4': f(M.planets({ rule: 4 }).neptune.off + 1, 1),
    'ch8.all': pc(all.right), 'ch8.ring': pc(ring.right), 'ch8.tall': f(all.rounds, 0), 'ch8.tring': f(ring.rounds, 0), 'ch8.gap01': f((r1.right - a1.right) * 100, 1)
  };
};
