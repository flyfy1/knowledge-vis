// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, one = n => M.shared(n, 0.1, 0);
  return {
    'ch1.lb': f(M.lb(10, 2, 21)),
    'ch3.m19': f(M.mean(M.GALTON.centiles), 1),
    'ch4.n100': '100', 'ch4.w100': f(one(100).worth, 1), 'ch4.cap': f(one(100).cap),
    'ch6.half': f(M.expertLine(0.5) * 100), 'ch6.five': f(one(5).sd, 1), 'ch6.hund': f(one(100).sd, 1),
    'ch8.rep': f(M.MARKET.replicated), 'ch8.mkt': f(100 * M.MARKET.right / M.MARKET.done), 'ch8.sur': f(100 * M.MARKET.survey[0] / M.MARKET.survey[1]),
  };
};
