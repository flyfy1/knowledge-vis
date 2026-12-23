// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, A = M.REAL.apart, off = M.plasmid(), on = M.plasmid({ on: true }), S = M.share(), gut = d => f(M.course({ days: d }).peakGut * 100, 0);
  return {
    'ch3.ratio': f(M.variance(A) / M.mean(A), 0), 'ch3.wildB': f(M.wild(11, 'before', 4, 20000) * 100, 0),
    'ch5.a': f(off.halfA), 'ch5.b': f(off.halfB), 'ch5.aOn': f(on.halfA), 'ch5.bOn': f(on.halfB),
    'ch6.reach': f(S.reach, 1), 'ch6.peak': f(S.peak * 100, 0), 'ch6.back': f(S.back, 0),
    'ch7.g5': gut(5), 'ch7.g12': gut(12),
    'ch8.e0': f(M.ward().eq * 100, 0), 'ch8.e50': f(M.ward({ hyg: 0.5 }).eq * 100, 0),
  };
};
