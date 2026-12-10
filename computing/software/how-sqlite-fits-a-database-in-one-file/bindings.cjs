// Prose numbers computed from models.js at build time ({=name} in content.*.md).
// Language-neutral: the same strings go into zh and en; tests/models.cjs re-derives each one.
module.exports = M => {
  const b = {};
  const f = (x, d) => M.fmt(x, d || 0, 'en');
  const C = M.CONST;
  const R = C.APPLE_RESERVED;

  /* ch2: header and pages */
  b['h.hdr'] = String(C.HEADER_BYTES);
  b['h.defPage'] = f(C.DEFAULT_PAGE);
  b['h.maxPage'] = f(C.MAX_PAGE);
  b['h.reserved'] = String(R);
  b['h.usable512'] = String(C.MIN_PAGE - R);
  const fruit = M.buildDbFile([['apple', 3], ['banana', 12], ['cherry', -1]]);
  b['f.fileBytes'] = f(fruit.bytes.length);
  b['f.version'] = String(M.parseHeader(fruit.bytes).versionNumber);

  /* ch3: cells, varints, serial types */
  b['f.v137'] = M.hexStr(M.varint(137));
  b['f.appleType'] = String(M.serialType('apple').type);
  b['f.cherryByte'] = M.hexStr(M.encodeRecord([null, 'cherry', -1]).bytes.slice(-1));
  const U = C.MIN_PAGE - R;
  b['t.X500'] = String(M.localPayload(10000, U, true).X);
  b['t.M500'] = String(M.localPayload(10000, U, true).M);
  b['t.X4096'] = f(M.localPayload(10000, C.DEFAULT_PAGE, true).X);

  /* ch4: splits and tree height */
  b['t.split'] = String(M.firstSplitRow({ pageSize: 512, reserved: R }));
  b['t.split0'] = String(M.firstSplitRow({ pageSize: 512, reserved: 0 }));
  const i40 = M.inspect(40);
  b['t.leafA'] = String(i40.leafCounts[0]);
  b['t.freeA'] = String(i40.leafFree[0]);
  const m1 = M.treeHeight({ pageSize: 4096, reserved: 0, rows: 1e6, payload: 100 });
  b['t.cap1m'] = String(m1.leafCap);
  b['t.leaves1m'] = f(m1.leaves);
  b['t.fan1m'] = String(m1.fanout);
  b['t.h1m'] = String(m1.height);
  b['t.mb1m'] = f(m1.fileBytes / 1e6);
  const b1 = M.treeHeight({ pageSize: 4096, reserved: 0, rows: 1e9, payload: 100 });
  b['t.h1b'] = String(b1.height);
  b['t.gb1b'] = f(b1.fileBytes / 1e9);
  b['t.cc200k'] = f(M.treeHeight({ pageSize: 4096, reserved: R, rows: 200000, payload: 43 }).leaves);

  /* ch5: bytecode */
  const vp = M.vdbeRun('point'), vs = M.vdbeRun('scan'), vi = M.vdbeRun('index'), vn = M.vdbeRun('insert');
  b['v.pointSteps'] = String(vp.steps);
  b['v.pointPages'] = String(vp.pageReads);
  b['v.scanSteps'] = String(vs.steps);
  b['v.scanRows'] = String(vs.out.length);
  b['v.scanPages'] = String(vs.pageReads);
  b['v.idxSteps'] = String(vi.steps);
  b['v.idxPages'] = String(vi.pageReads);
  b['v.insRec'] = M.hexStr(vn.newRow.record);

  /* ch6: crash anywhere */
  const honest = M.crashSweep('journal', {});
  const lies = M.crashSweep('journal', { lies: true });
  b['j.tornHonest'] = String(Math.max(...honest.map(r => r.outcomes.torn)));
  b['j.tornLies'] = String(Math.max(...lies.map(r => r.outcomes.torn)));

  /* ch7: WAL */
  b['w.frame4096'] = f(C.WAL_FRAME_HDR + C.DEFAULT_PAGE);
  b['w.auto'] = f(C.WAL_AUTOCHECKPOINT);
  b['w.autoMiB'] = f((C.WAL_HDR + C.WAL_AUTOCHECKPOINT * (C.WAL_FRAME_HDR + C.DEFAULT_PAGE)) / 1048576, 1);
  const pin = M.readerSim({ mode: 'wal', longReader: true });
  b['w.pinFrames'] = f(pin.maxWalFrames);
  b['w.pinMB'] = f(pin.walFileBytes / 1e6, 1);

  /* ch8: locks */
  const jr = M.readerSim({ mode: 'journal', longReader: true });
  b['l.busy'] = String(jr.busy);
  b['l.ticks'] = String(jr.series.length);

  return b;
};
