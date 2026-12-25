// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, p = x => f(x * 100), after = (type, n) => { const L = M.learner(), r = M.rng(1); for (let i = 0; i <= n; i++) M.play(L, type, r); return L.last.bits; };
  return {
    'ch1.reg': f(after('fixed', 10), 2), 'ch1.any': f(M.entropy('any')),
    'ch3.def': p(M.oldPlace(1, 3, 6)), 'ch3.zero': p(M.oldPlace(1, 0, 6)), 'ch3.bright': p(M.oldPlace(2, 3, 6)),
    'ch6.b': f(M.look('knows', 3, true).diff, 1), 'ch6.f7': f(-M.look('familiar', 7, true).diff, 1), 'ch6.q': f(M.blur),
    'ch7.e': p(M.eye(0.5)), 'ch7.h': p(M.hand(0.5, 0.3)),
    'ch8.k1': p(M.higher(1, 1)), 'ch8.k5': p(M.higher(5, 1)), 'ch8.k20': p(M.higher(20, 1)), 'ch8.a': f(M.plain, 2), 'ch8.b': f(M.odd, 2),
  };
};
