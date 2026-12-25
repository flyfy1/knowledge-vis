'use strict';
// language-neutral numbers for the prose: {=ch1.gap} and so on
module.exports = M => {
  const f = M.fmt, box = M.geo(M.ROOMS.box), hall = M.geo(M.ROOMS.hall), mid = M.decay('hall', 0.25, false, false), dead = M.decay('hall', 0.8, false, false), flo = M.decay('hall', 0.25, true, false), db = (x, d) => (x > 0 ? '+' : '') + f(x, d || 0);
  const h = M.house(2000, 2000, 0.55, true), w = M.house(2000, 0, 0.55, false);
  return {
    'ch1.gap': f(M.arrivals(23, 18, 20, 0.35).gap), 'ch1.gap0': f(M.arrivals(23, 18, 20, 0).gap), 'ch1.w18': f(M.widthLimit(18), 1), 'ch1.w8': f(M.widthLimit(8), 1), 
    'ch3.k': f(M.K, 3), 'ch3.a2': f(M.K * 19000 / 2), 'ch3.mfp': f(4 * hall.V / hall.S, 1), 'ch3.box': f(M.sabine(box.V, box.S), 3),
    'ch3.s25': f(mid.TS, 1), 'ch3.e25': f(mid.TE, 1), 'ch3.t25': f(mid.T, 1), 'ch3.s80': f(dead.TS, 2), 'ch3.e80': f(dead.TE, 2), 'ch3.t80': f(dead.T, 2),
    'ch3.fa': f(100 * flo.mean), 'ch3.fs': f(flo.TS, 1), 'ch3.fe': f(flo.TE, 1), 'ch3.ft': f(flo.T, 1),
    'ch4.l2': db(M.leftover(2, 0.2)), 'ch4.l6': db(M.leftover(6, 0.2)), 'ch4.l24': db(M.leftover(2, 0.4)), 'ch4.c2': db(M.c80Room(2), 1), 'ch4.need': f(M.needAt1(40, 60)), 'ch4.fall': f(20 * Math.log10(60)),
    'ch6.us': f(1e6 * M.earGap(90)), 'ch6.v60': f(M.alike(60, 0.02, false, Math.pow(10, -3 / 20)), 2),
    'ch8.sza': f(M.K * 25000 / 2.2), 'ch8.szb': f(M.K * 25000 / 2.0), 'ch8.per': f((M.K * 25000 / 2 - M.K * 25000 / 2.2) / 1576, 2), 'ch8.full': f(h.full, 1), 'ch8.empty': f(h.empty, 1), 'ch8.wood': f(w.empty, 0), 'ch8.heads': f(h.heads, 1), 'ch8.a42': f(M.house(2000, 2000, 0.42, true).full, 1),
  };
};
