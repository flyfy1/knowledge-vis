// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, out = {};
  for (const n of [30, 100, 1000]) { const b = M.band(n); out['c.a' + n] = f(b.lo); out['c.b' + n] = f(b.hi); }
  const T = M.TALK, share = ([a, b]) => 100 * a / b, ahead = k => 100 * M.right(M.hint(T[k].a[0] / T[k].a[1], M.SHORT), M.LONG, 0);
  return Object.assign(out, {
    't.ep': f(ahead('eliza'), 1), 't.eo': f(share(T.eliza.b), 1), 't.lp': f(ahead('llama'), 1), 't.lo': f(share(T.llama.b), 1), 't.la': f(share(T.llama.a), 1),
    'b.zeros': f(M.digits(1000, 20, 10)), 'b.words': f(M.passes(1000)),
  });
};
