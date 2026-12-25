// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt;
  const C = M.chain({}), e50 = M.erlang(C.o.k, C.o.u, 50), e85 = M.erlang(C.o.k, C.o.u, 85);
  const T = M.tissue({}, 2), end = T.snap[T.snap.length - 1];
  const S7 = M.smoke({}), S9 = M.screen({}), R = M.resist({});
  return {
    'ch3.slope': f(M.realSlope(25, 75), 2),
    'ch3.slope2': f(M.realSlope(25, 90), 2),
    'ch3.gap50': f((e50.approx / e50.hazard - 1) * 100, 0),
    'ch3.gap85': f((e85.approx / e85.hazard - 1) * 100, 0),
    'ch4.cov': f(end.covered * 100, 0) + '%',
    'ch4.clones': f(end.clones, 0),
    'ch4.fix': f(M.moranFix(M.TIS.s, M.TIS.N) * 100, 1) + '%',
    'ch5.dbl': f(3 * Math.log2(10 / 0.02), 0),
    'ch7.q30': f(S7.risk(30) * 100, 1), 'ch7.q40': f(S7.risk(40) * 100, 1),
    'ch7.q50': f(S7.risk(50) * 100, 1), 'ch7.q60': f(S7.risk(60) * 100, 1),
    'ch7.never': f(S7.never * 100, 1),
    'ch9.mf': f(S9.meanFound, 1), 'ch9.mi': f(S9.meanIncident, 1), 'ch9.bias': f(S9.bias, 1),
    'ch9.slow': f(S9.slowShare * 100, 0) + '%',
    'ch10.fail': f(R.failDual * 100, 1) + '%',
  };
};
