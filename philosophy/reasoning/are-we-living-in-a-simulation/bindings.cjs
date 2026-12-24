// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const p = v => M.fmt(v * 100, 0) + '%';
  return {
    'ch2.f': p(0.01),
    'ch2.s1': p(M.share(0.01, 1000)),
    'ch2.s2': p(M.share(0.001, 1000)),
    'ch2.s3': p(M.unequal(0.01, 1000, 10).sim),
    'ch2.enough': M.fmt(M.enough, 0),
    'ch5.lo': M.sci(M.ops(1e14), 1),
    'ch5.hi': M.sci(M.ops(1e17), 1),
    'ch5.top': M.sci(M.runs(1e14, M.TOP, 1).time / M.YEAR, 1)
  };
};
