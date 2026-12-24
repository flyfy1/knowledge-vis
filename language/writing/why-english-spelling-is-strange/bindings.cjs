// Prose numbers computed from models.js and data.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, N = M.D.length, H = M.HANNA, p = (a, b) => f(100 * a / b), all = L => L.filter(e => M.right(e)).length;
  const r2 = M.reform(M.LIST, 'us'), r9 = M.reform(M.D, 'us'), ee = M.spellingsOf('IY'), ea = M.soundsOf('ea');
  return {
    'n.all': f(N), 'n.spell': p(M.guess('s', 'v'), N), 'n.read': p(M.guess('v', 's'), N), 'ee.ways': f(ee.length), 'ea.ways': f(ea.length), 'ea.n': f(ea.reduce((a, x) => a + x.n, 0)), 'ea.top': f(ea[0].n),
    'r.n': f(all(M.LIST)), 'r.miss': f(200 - all(M.LIST)), 'r.miss1': f(100 - all(M.D.slice(0, 100))), 'r.first': p(all(M.D.slice(0, 100)), 100), 'r.all': p(all(M.D), N), 'r.last': p(all(M.D.slice(-500)), 500),
    'v.pairs': f(M.PAIRS), 'v.late': f(M.collisions(M.V7.map(v => v.id), true).length),
    'f.chg': f(200 - r2.same.length), 'f.diff9': f(r9.differ),
    'h.n': f(H.words), 'h.right': p(H.right, H.words), 'h.near': p(H.right + H.one, H.words),
  };
};
