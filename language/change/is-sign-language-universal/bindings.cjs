// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, five = M.atLeast('non', 5), all = M.atLeast('non', 1), P = id => M.PAIRS.find(p => p.id === id), JSL = P('lsmjsl').lo;
  let k = 0; for (let s = 1; s <= 4000; s++) k += M.census(M.naming(0.5, s)[20]).kinds / 4000;
  return {
    'd.n': f(all.n), 'd.half': f(all.half), 'd.n5': f(five.n), 'd.p5': f(100 * five.half / five.n), 'd.z5': f(100 * five.none / five.n),
    'k.lsf': f(M.beyond(P('asllsf').lo, JSL)), 'k.lsf33': f(M.beyond(P('asllsf').lo, P('lsmlse').lo)), 'k.bsl': `${f(M.beyond(P('aslbsl').lo, JSL))}–${f(M.beyond(P('aslbsl').hi, JSL))}`,
    's.k3': f(M.space(3, 12).k), 's.k8': f(M.space(8, 12).k), 's.p8': f(100 * M.space(8, 12).right), 'n.half20': f(k),
  };
};
