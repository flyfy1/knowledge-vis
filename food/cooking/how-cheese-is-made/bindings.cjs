// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, R = M.REN, c = M.cheese(), one = M.rennet({ E: 1 }), two = M.rennet({ E: 2 }), Z = M.ZHAO;
  const T = M.cheese({ fat: 3.3, protein: 3.2, moist: 40 });
  return {
    'ch2.need': f(100 * R.need, 0), 'ch2.t1': f(one.tNeed, 0), 'ch2.t2': f(two.tNeed, 0), 'ch2.c1': f(one.tClot, 0), 'ch2.c2': f(two.tClot, 0),
    'ch4.y': f(c.y, 2), 'ch4.book': f(100 * T.share, 1), 'ch4.step': f(100 * (M.cheese({ moist: 39 }).y / c.y - 1), 1),
    'ch5.hi': f(Z[7].ca, 0), 'ch5.mid': f(Z[2].ca, 0), 'ch5.lo': f(Z[1].ca, 0),
    'ch7.d8': f(M.eyes({ n: 8 }).d, 1), 'ch7.d64': f(M.eyes({ n: 64 }).d, 1),
  };
};
