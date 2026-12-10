// Numbers in the prose, computed from models.js at build time ({=name} in content.*.md).
// Language-neutral: the same string goes into both languages. tests/models.cjs re-derives every value.
module.exports = M => {
  const b = {};
  const f = x => M.fmt(x, 0, 'en');
  const m = M.matrix();
  const cell = (lv, s) => m[lv][s];

  /* ch2: the anomaly bench */
  b['a.lostInter'] = f(M.interleavings(3, 3));
  b['a.skewInter'] = f(M.interleavings(4, 4));
  b['a.ruDirtyBad'] = f(cell('ru', 'dirty').bad);
  b['a.ruDirtyRuns'] = f(cell('ru', 'dirty').runs);
  b['a.rcLostBad'] = f(cell('rc', 'lost').bad);
  b['a.rcLostRuns'] = f(cell('rc', 'lost').runs);
  let cells = 0, allowed = 0;
  for (const lv of M.LEVELS) for (const s of M.SCENARIO_IDS) { cells++; if (cell(lv, s).bad) allowed++; }
  b['a.cells'] = f(cells);
  b['a.allowed'] = f(allowed);

  /* ch4: two-phase locking */
  b['l.rrSkewRuns'] = f(cell('rr', 'skew').runs);
  b['l.rrSkewAborts'] = f(cell('rr', 'skew').aborts);
  b['l.rrBookBad'] = f(cell('rr', 'booking').bad);
  b['l.rrBookRuns'] = f(cell('rr', 'booking').runs);
  b['l.serLostAborts'] = f(cell('ser', 'lost').aborts);
  b['l.serLostRuns'] = f(cell('ser', 'lost').runs);

  /* ch5: snapshots */
  b['s.siSkewBad'] = f(cell('si', 'skew').bad);
  b['s.siSkewRuns'] = f(cell('si', 'skew').runs);
  b['s.siLostAborts'] = f(cell('si', 'lost').aborts);
  b['s.siLostRuns'] = f(cell('si', 'lost').runs);
  b['s.ssiSkewAborts'] = f(cell('ssi', 'skew').aborts);
  const vc = M.versionChain({ n: 12, s: 3 });
  b['s.vcKept'] = f(vc.kept);
  b['s.vcFree'] = f(vc.reclaimable);
  b['s.vcSees'] = f(vc.readerSees.v);
  b['s.vcLatest'] = f(vc.latest.v);

  /* ch6–7: WAL */
  const sweep = o => M.walSweep(o).filter(x => !x.ok).length;
  b['w.points'] = f(M.WAL_SCRIPT.length + 1);
  b['w.badNoWal'] = f(sweep({ wal: false }));
  b['w.badNoForce'] = f(sweep({ force: false }));
  b['w.badLies'] = f(sweep({ lies: true }));

  /* ch8: two-phase commit */
  let block = 0;
  for (let k = 0; k <= M.TPC_EVENTS.length; k++) if (M.twoPC({ crash: k }).outcome === 'pending') block++;
  b['t.points'] = f(M.TPC_EVENTS.length + 1);
  b['t.block'] = f(block);
  return b;
};
