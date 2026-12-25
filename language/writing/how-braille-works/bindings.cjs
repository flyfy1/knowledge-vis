// Prose numbers computed from models.js and data.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, G = M.GROUPS, chars = (s, m) => f(M.alike(s, m).chars.length), P = (w, s) => M.book(300, 1800, w, s);
  let all = 0, left = 0; for (const k of M.KEYS) { if (k.endsWith('0')) continue; const q = [...M.SYL[k]].length; all += q; if (M.syllable(k, 'rule').length < M.syllable(k, 'full').length) left += q; }
  const it = id => M.ITEMS.find(x => x.id === id), a = id => M.plain(M.textOf(it(id))).length, b = id => M.count(M.contract(it(id), ['w', 'g', 's']));
  return {
    'z.full': f(G.full.size), 'z.rule': f(G.rule.size), 'z.none': f(G.none.size), 'z.left': f(100 * left / all),
    'z.shi4': chars('shi4', 'full'),
    'p.40': f(P(40, false).pages), 'p.40s': f(P(40, true).pages), 'p.cells': f(M.LINES * 40), 'p.save': f(100 * (1 - (M.cellsIn(true) - 1) / (M.cellsIn(false) - 1))),
    's.a': f(a('dinner')), 's.b': f(b('dinner')), 's.c': f(a('you')), 's.d': f(b('you')),
    'a.cell': f(M.SIZE.cell * M.SIZE.line),
  };
};
