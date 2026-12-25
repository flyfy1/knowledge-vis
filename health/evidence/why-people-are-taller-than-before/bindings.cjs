// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, c = M.crowd(8.3, 7), s = M.selection(13, 4, M.SPLIT.h2), b = M.bone(45, 1), chi = k => 8 * M.CHI.find(q => q[0] === k)[1];
  return {
    'ch2.even': f(100 * M.split(0, true).h2),
    'ch3.m100': f(M.meanError(7, 100), 1),
    'ch3.m10k': f(M.meanError(7, 10000), 2),
    'ch3.hi0': f(100 * c.hi0, 1),
    'ch3.hi': f(100 * c.hi, 1),
    'ch5.lead': f(s.S, 1),
    'ch5.none': f(100 * s.none),
    'ch5.real': f(M.fathersLead(), 1),
    'ch6.now': f(chi('now')),
    'ch6.han': f(chi('han')),
    'ch7.a': f(b.a.m, 1),
    'ch7.b': f(b.b.m, 1),
    'ch7.d': f(b.apart, 1),
    'ch7.one': f(M.BONE.one.k * 45 + M.BONE.one.c, 1),
  };
};
