// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt;
  return {
    'd.vf': f(M.reach('vf', 1.5), 1), 'd.sch': f(M.reach('sch', 1.5), 1), 'd.new': f(M.reach('new', 1.5), 1),
    'e.vf': f(M.reach('vf', 4), 1), 'e.sch': f(M.reach('sch', 4), 1), 'e.new': f(M.reach('new', 4), 1),
    'b.dir': f(M.bitsKappa(24.9), 1), 'b.dist': f(M.distBits(147.246, 14000), 1),
    'l.list': f(M.learned('list', 10)), 'l.rule': f(M.learned('rule', 10)),
    'c.box': f(M.boxes(4)), 'c.bits': f(Math.log2(M.boxes(4)), 1), 'c.old': f(Math.log2(21), 1),
    'k.right': f(2 * 14 + 5),
  };
};
