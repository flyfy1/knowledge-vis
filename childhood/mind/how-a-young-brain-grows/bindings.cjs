// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, st = M.studies('two', 12, 0.2, 90 + 12), e = M.eyes({ start: 4, days: 14, end: 13 }), G = 0.8, a = M.FADE.avg.start;   // the same seeds and settings as the labs' defaults in app.js
  return {
    'ch3.first': f(100 * st.first), 'ch5.a': f(100 * e.at(e.stop)), 'ch6.win': f(100 * M.earlierWins(M.PUB.slope, 12)),
    'ch7.a1': f(M.gap(1, a, G, 0), 2), 'ch7.a2': f(M.gap(2, a, G, 0), 2), 'ch7.p3': f(M.gap(3, M.FADE.perry.start, G, 0), 2),
  };
};
