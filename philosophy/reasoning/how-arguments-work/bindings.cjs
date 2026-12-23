// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, pc = (x, d = 0) => f(x * 100, d);
  const R = M.reviews(), S = o => M.slope({ base: 0, ...o });
  const strict = M.census(false).length, loose = M.census(true).length;
  return {
    'ch4.strict': String(strict), 'ch4.loose': String(loose), 'ch4.gap': String(loose - strict), 'ch4.bad': String(256 - strict),
    'ch5.queue': pc(M.bayes(0.3, 0.7, 0.2)), 'ch5.promo': pc(M.bayes(0.3, 0.7, 0.65)),
    'ch5.indep': pc(R.indep), 'ch5.copied': pc(R.post), 'ch5.worth': f(R.worth, 1),
    'ch8.p5': pc(S().reach), 'ch8.p9': pc(S({ p: 0.9 }).reach), 'ch8.p95': pc(S({ p: 0.95 }).reach), 'ch8.half': pc(S().half)
  };
};
