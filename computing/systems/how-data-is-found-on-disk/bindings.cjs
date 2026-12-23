// Numbers in the prose, computed from models.js at build time ({=name} in content.*.md).
// Language-neutral: the same string goes into both languages. tests/models.cjs re-derives them independently.
module.exports = M => {
  const b = {}, f = (x, d) => M.fmt(x, d || 0, 'en');
  /* ch1: one binary search over 100 million 100-byte rows, 8 KB pages */
  const t = M.probeTrace({ rows: 1e8, perPage: 81, target: 73000000 });
  b['p.comp'] = f(t.comparisons); b['p.pages'] = f(t.pages); b['p.file'] = f(t.filePages);
  b['p.hdd'] = f(t.pages * (8.5 + 4.16) / 1000, 2);
  b['p.ssd'] = f(t.pages * 1000 / 13000, 1);
  /* ch2: an index with 8-byte keys */
  const ix = (rows, keyBytes, fill) => M.indexShape({ rows, pageBytes: 8192, keyBytes, fill, ramBytes: 0 });
  const h = ix(1e8, 8, 0.7);
  b['h.per'] = f(h.per); b['h.leaves'] = f(h.levels[0]); b['h.l2'] = f(h.levels[1]); b['h.l3'] = f(h.levels[2]); b['h.h'] = f(h.height);
  b['h.innerMB'] = f(h.innerBytes / 1e6, 1); b['h.gb'] = f(h.bytes / 1e9, 1); b['h.inner'] = f(h.inner);
  b['h.full'] = f(ix(1e8, 8, 1).height); b['h.big'] = f(ix(1e10, 8, 0.7).height);
  b['h.wide'] = f(ix(1e8, 100, 0.7).height); b['h.widePer'] = f(ix(1e8, 100, 0.7).per);
  /* ch3 */
  const g = (order, edge) => f(M.growTree({ n: 20000, cap: 100, order, edge }).tree.fill() * 100);
  b['s.rand'] = g('random', false); b['s.asc'] = g('asc', false); b['s.edge'] = g('asc', true);
  /* ch4 */
  const q = (i, k) => M.runQuery(i, k);
  b['c.pages'] = f(q('none', 'city').total);
  b['c.cityM'] = f(q('ca', 'city').matches); b['c.cityT'] = f(q('ca', 'city').tablePages); b['c.cityCov'] = f(q('cov', 'city').total);
  b['c.bothM'] = f(q('ca', 'both').matches); b['c.bothAll'] = f(q('ca', 'both').total);
  b['c.rangeS'] = f(q('ca', 'range').scanned); b['c.rangeM'] = f(q('ca', 'range').matches); b['c.rangeAc'] = f(q('ac', 'range').scanned);
  b['c.ageIp'] = f(q('ca', 'age').indexPages); b['c.ageT'] = f(q('ca', 'age').tablePages); b['c.ageM'] = f(q('ca', 'age').matches);
  /* ch5, ch6, ch8: the bench */
  const w = M.bench({ writes: 100 }), half = M.bench({ writes: 50 }), noB = M.bench({ writes: 50, bloom: false }), rd = M.bench({ writes: 0 }), ap = M.bench({ writes: 100, keys: 'new' });
  b['e.bAll'] = f(w.b.r + w.b.w); b['e.lAll'] = f(w.l.r + w.l.w); b['e.x'] = f((w.b.r + w.b.w) / (w.l.r + w.l.w));
  b['e.bJ'] = f(w.b.j); b['e.lJ'] = f(w.l.j); b['e.bAmp'] = f(w.b.w * 64 / w.puts); b['e.lAmp'] = f(w.l.amp, 1);
  b['e.rdB'] = f(rd.b.r); b['e.rdL'] = f(rd.l.r);
  b['e.apB'] = f(ap.b.r + ap.b.w); b['e.apL'] = f(ap.l.r + ap.l.w);
  b['e.noB'] = f(noB.l.r); b['e.withB'] = f(half.l.r);
  b['e.leaves'] = f(rd.b.leaves); b['e.inner'] = f(rd.b.inner); b['e.innerHit'] = f(rd.b.innerHit * 100); b['e.leafHit'] = f(rd.b.leafHit * 100, 1);
  b['e.space'] = f(w.b.space, 2);
  /* ch6 */
  b['f.p10'] = f(M.bloomRate(10, 7) * 100, 2); b['f.z10'] = f(Math.exp(-0.7), 3); b['f.o10'] = f(1 - Math.exp(-0.7), 3);
  b['f.p16'] = f(M.bloomRate(16, M.bloomBestK(16)) * 100, 2); b['f.waste'] = f(5 * M.bloomRate(10, 7), 3); b['f.mb'] = f(1e8 * 10 / 8 / 1e6);
  b['f.bpw'] = f(291200 / 50000, 1);
  /* ch7 */
  const d = (T, policy) => M.design({ T, ratio: 1000, policy }), a = d(10, 'level'), c = d(10, 'tier'), e = d(2, 'level');
  b['d.lW'] = f(a.write, 1); b['d.lR'] = f(a.runs); b['d.lS'] = f(a.space, 2);
  b['d.tW'] = f(c.write, 1); b['d.tR'] = f(c.runs); b['d.tS'] = f(c.space);
  b['d.2W'] = f(e.write); b['d.2R'] = f(e.runs);
  return b;
};
