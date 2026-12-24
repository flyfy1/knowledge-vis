// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, der = M.align(M.PAIRS.slice(0, 3), 10).hist.map(t => t.der.the), bite = M.rank('bite', 12), one = id => M.scores(false, 2).find(x => x.id === id).score, major = M.back(0.7, 0.2, 'major'), draw = M.back(0.7, 0.2, 'draw');
  const orders = n => (n < 2 ? 1 : n * orders(n - 1));
  return {
    'w.1': f(der[1], 3), 'w.2': f(der[2], 3), 'w.3': f(der[3], 3), 'w.10': f(der[10], 3),
    'o.top': f(100 * bite.list[0].p, 1), 'o.right': f(100 * bite.right.p, 1), 'o.eat': f(M.rank('eat', 0).n), 'o.ten': f(orders(10)),
    'b.swap': f(one('swap'), 3), 'b.lost': f(one('lost'), 3), 'b.pass': f(one('pass'), 3),
    'r.p': f(70), 'r.he': f(100 * major.he), 'r.right': f(100 * major.right), 'r.draw': f(100 * draw.right, 1),
    'd.now': f(M.learn(50, 0.4, 1).right), 'd.clean': f(M.learn(50, 0, 1).right),
    'g.closed': f(100 * M.closed(M.PUB.gnmt)),
  };
};
