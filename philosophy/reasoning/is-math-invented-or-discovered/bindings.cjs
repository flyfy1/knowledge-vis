// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, tab = o => M.table(o), side = 50, two = { 6: 2, 7: 3 };
  return {
    'ch3.id': f(tab({ n: 5, law: 'id' }).total, 0), 'ch3.assoc': f(tab({ n: 5, law: 'assoc' }).total, 0), 'ch3.latin': f(tab({ n: 5, law: 'latin' }).total, 0),
    'ch3.kinds4': f(tab({ n: 4, law: 'assoc' }).kinds, 0), 'ch3.kinds5': f(tab({ n: 5, law: 'latin' }).kinds, 0), 'ch3.forced': f(tab({ n: 5, law: 'assoc', fills: two }).nForced, 0),
    'ch4.side': f(M.triangle({ q: side }).s, 2), 'ch4.sph': f(M.triangle({ geo: 'sphere', q: side }).sum, 1), 'ch4.hyp': f(M.triangle({ geo: 'hyper', q: side }).sum, 1),
    'ch6.a96': f(M.roadA({ k: 4 }).at(-1).half, 4), 'ch6.b20': f(M.roadB({ terms: 20 }).at(-1), 4), 'ch6.b20c': f(M.roadB({ terms: 20, fix: 'third' }).at(-1), 7),
    'ch10.miss': f(M.nest({}).miss * 100, 1), 'ch10.thick': f(M.nest({ mode: 'thick' }).miss * 100, 1), 'ch10.luck': f(M.luck() * 100, 0)
  };
};
