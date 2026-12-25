// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, H = M.head(M.HEAD.year, M.HEAD.spread), S = M.STORE, D = M.shed(M.SHED.white, M.SHED.lost);
  return {
    'ch1.m': f(M.monthsAgo(M.HAIR.mark, M.HAIR.rate)),
    'ch2.year': f(M.HEAD.year), 'ch2.w': f(H.white), 'ch2.f': f(H.fresh),
    'ch3.net': f(S.use - S.back + S.stuck), 'ch3.n': f(M.store({}).coloured), 'ch3.free': f(M.store({ stuck: 0 }).coloured),
    'ch5.b': f(M.store({}).coloured), 'ch5.n': f(M.store({ burst: S.burst, at: S.at }).coloured),
    'ch6.b': f(D.after * 100), 'ch6.l': f(D.left * 100),
  };
};
