// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, C = M.CROWD, L = M.LINK, m = (cause, ask) => f(M.earliest({ cause, ask }).median, 1);
  return {
    'ch1.a': f(M.DATED[0]), 'ch1.b': f(M.DATED[1]), 'ch1.c': f(M.DATED[2], 1),
    'ch2.up': f(M.scan('all', M.SCAN.all.n).up * 100),
    'ch4.m30': m('fast', C.ref), 'ch4.f5': m('fast', 5), 'ch4.n5': m('never', 5),
    'ch5.l14': f(M.left(14, L.r) * 100),
  };
};
