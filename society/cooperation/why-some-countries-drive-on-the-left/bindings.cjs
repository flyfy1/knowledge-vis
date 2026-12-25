// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const p = (v, d = 0) => M.fmt(v * 100, d), P = M.PEOPLE, f = M.abroad(3, 0.3).a, g = (how, k, y) => p(-M.gap('all', k, how, y));
  return {
    'ch1.n': String(P.members), 'ch1.c': p(P.members / P.un), 'ch1.p': p(P.left / P.world), 'ch1.i': p(P.india / P.left), 'ch1.o': p((P.left - P.india) / P.world),
    'ch6.m68': g('mean', 3, 1968), 'ch6.l68': g('line', 7, 1968), 'ch6.l69': g('line', 7, 1969),
    'ch8.f': p(f, 1), 'ch8.t': p(M.tip(f), 1), 'ch9.a': M.fmt(M.view(15, true).seen, 0), 'ch9.b': M.fmt(M.view(15, false).seen, 0)
  };
};
