// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, pc = (x, d) => f(x * 100, d || 0) + '%';
  let slip = 0; while (M.stairs({ slip, other: 0 }).west > 0.8) slip += 0.1; // slips that bring one tidy route down to 80%
  const E = M.EPOCH, start = M.weigh(E, 0);
  return {
    'ch2.half': f(M.half('plain'), 0), 'ch2.halfall': f(M.half('plain', true), 0), 'ch2.p56': pc(M.right(56)),
    'ch3.slip': pc(slip / 100), 'ch3.wrong': pc(M.stairs({ slip: 0, other: 100 }).west),
    'ch5.n': f(M.overtakes(E, 40), 0), 'ch5.n3': f(M.overtakes(Object.assign({}, E, { lucky: 3 }), 40), 0), 'ch5.n12': f(M.overtakes(Object.assign({}, E, { lucky: 12 }), 40), 0), 'ch5.sc': pc(start.oldC, 1), 'ch5.ss': pc(1 - start.oldP),
    'ch7.p': pc(M.whoLied(M.LIE.r, M.LIE.share)), 'ch7.p2': pc(M.whoLied(M.ifYesNo(M.LIE.r, M.LIE.share), M.LIE.share)), 'ch7.sq': pc(M.LIE.r * M.LIE.r),
  };
};
