// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const w = M.worth(100, 1000000, 10), g = M.good(1000, 1), r = M.reports(100, 1000, 1000, 1);
  return {
    'ch4.raven': M.times(...w.raven), 'ch4.apple': M.times(...w.apple), 'ch4.per': M.group(w.perRaven), 'ch4.nr': M.group(M.need(0.99, w.lr)), 'ch4.na': M.group(M.need(0.99, w.la)),
    'ch6.ten': M.fmt(g.both[1] / g.both[0], 0), 'ch7.even': M.group(M.budget('ravens', 1, 1).even), 'ch8.half': M.fmt(r.white, 1), 'ch8.five': M.group(1 / r.white ** 5), 'ch10.cats': M.fmt(M.blackOthers(100, 100000, 10), 2), 'ch10.met': M.fmt(w.met, 2)
  };
};
