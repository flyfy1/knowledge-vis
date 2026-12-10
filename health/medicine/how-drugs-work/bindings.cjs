// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, s = M.sig;
  const T1 = M.tablet();
  const O10 = M.occupancy({ C: 10 }), O30 = M.occupancy({ C: 30 }), O90 = M.occupancy({ C: 90 }), Oant = M.occupancy({ C: 30, B: 9 });
  const A3 = M.agonist();
  const S4 = M.selectivity();
  const P5 = M.oral();
  const P5d = M.oral({ miss: 6, double: true });
  let dblPeak = 0;
  for (let t = 48; t <= 64; t += 0.05) { const c = P5d.conc(t); if (c > dblPeak) dblPeak = c; }
  const I6 = M.interaction();
  const I6h = M.interaction({ aG: 1, aH: 0.1 });
  const I6p = M.interaction({ aG: 1, aH: 0.1, prodrug: true });
  const R8 = M.rtm();
  const A9 = M.attrition();
  return {
    'ch1.n19': f(T1.n / 1e19, 1),
    'ch1.perCell': f(T1.perCell, 0),
    'ch1.uM': f(T1.uM, 2),
    'ch2.occ10': f(O10.occ * 100, 0),
    'ch2.occ30': f(O30.occ * 100, 0),
    'ch2.occ90': f(O90.occ * 100, 0),
    'ch2.occAnt': f(Oant.occ * 100, 0),
    'ch2.dr': f(Oant.dr, 0),
    'ch2.ec50Ant': f(Oant.ec50, 0),
    'ch3.aMax': f(A3.A.max * 100, 0),
    'ch3.aEc50': s(A3.A.ec50, 2),
    'ch3.aOcc': f(A3.A.occAtEc50 * 100, 1),
    'ch3.bMax': f(A3.B.max * 100, 0),
    'ch3.bEc50': s(A3.B.ec50, 2),
    'ch3.aloneMix': f(A3.aloneMix * 100, 0),
    'ch3.withB': f(A3.withB * 100, 0),
    'ch4.ti': f(S4.TI, 0),
    'ch4.pBen': f(S4.pBen * 100, 0),
    'ch4.pHarm': f(S4.pHarm * 100, 2),
    'ch4.lo': f(S4.lo, 1),
    'ch4.hi': f(S4.hi, 1),
    'ch4.width': f(S4.width, 1),
    'ch4.sdClose': f(S4.sdClose, 2),
    'ch5.F': f(P5.F * 100, 0),
    'ch5.tmax': f(P5.tmax, 1),
    'ch5.cmax': f(P5.cmax, 2),
    'ch5.cminSS': f(P5.cminSS, 2),
    'ch5.cmaxSS': f(P5.cmaxSS, 2),
    'ch5.accum': f(P5.accum, 1),
    'ch5.t90': f(P5.t90, 1),
    'ch5.dblPeak': f(dblPeak, 2),
    'ch6.fg2': f(I6.FG2, 2),
    'ch6.gut': f(I6.gut, 2),
    'ch6.auc': f(I6.auc, 2),
    'ch6.hepAuc': f(I6h.auc, 1),
    'ch6.proActive': f(I6p.active, 2),
    'ch8.enrolled': f(R8.enrolled * 100, 0),
    'ch8.base': f(R8.base, 1),
    'ch8.drop': f(R8.drop, 1),
    'ch8.none': f(R8.none, 1),
    'ch8.placebo': f(R8.placebo, 1),
    'ch8.drug': f(R8.drug, 1),
    'ch8.truePlShare': f(R8.truePlShare * 100, 0),
    'ch9.p1': f(M.CH10.p1 * 100, 1),
    'ch9.p2': f(M.CH10.p2 * 100, 1),
    'ch9.p3': f(M.CH10.p3 * 100, 1),
    'ch9.pa': f(M.CH10.pa * 100, 1),
    'ch9.loa': f(A9.loa * 100, 1),
    'ch9.per': f(A9.per, 1),
  };
};
