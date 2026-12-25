// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt;
  const B = { n0: 2, sdN0: 0.6, T: 5, sdT: 1.5 };                       // the batch lab's own settings
  const steps = [{ T: 4, h: 0.5 }, { T: 22, h: 1 }, { T: 9, h: 2 }, { T: 4, h: 44 }];  // the trip lab's own settings
  const c = M.chain(steps), bag = c.per[1].logs;
  const O = M.outage(6), O24 = M.outage(24);
  return {
    'ch2.dbl4': f(M.doubleHours(4), 1),
    'ch2.dbl22': f(M.doubleHours(22), 1),
    'ch2.logs4': f(M.logsPerDay(4), 2),
    'ch2.logs22': f(M.logsPerDay(22), 1),
    'ch3.b': f(M.SPOIL.b, 4),
    'ch3.tmin': f(M.SPOIL.Tmin, 2),
    'ch3.d0': f(M.shelf(0, 2), 1),
    'ch3.d4': f(M.shelf(4, 2), 1),
    'ch3.d8': f(M.shelf(8, 2), 1),
    'ch3.e4': f(M.efsaExact(4, 2), 1),
    'ch3.ratio': f(M.shelf(4, 2) / M.efsaExact(4, 2), 1),
    'ch8.share': f(M.batch(7, B) * 100, 0),
    'ch8.d1': f(M.dateFor(0.01, B), 1),
    'ch8.d5': f(M.dateFor(0.05, B), 1),
    'ch8.flat': f(M.dateFor(0.01, Object.assign({}, B, { sdN0: 0.05, sdT: 0.01 })), 1),
    'ch9.bag': f(bag, 2),
    'ch9.tot': f(c.logs, 2),
    'ch9.eq': f(bag / M.logsPerDay(4) * 24, 1),
    'ch9.share': f(bag / c.logs * 100, 0),
    'ch9.b.t6': f(O.Tend, 1),
    'ch9.b.l6': f(O.logsEnd, 2),
    'ch9.b.e6': f(O.fridgeDays * 24, 1),
    'ch9.b.l24': f(O24.logsEnd, 1)
  };
};
