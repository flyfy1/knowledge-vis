// Prose numbers computed from models.js at build time ({=name} in content.*.md).
// Language-neutral strings; tests/models.cjs re-derives every value from the models.
module.exports = M => {
  const b = {};
  const f = (x, d) => M.fmt(x, d);

  /* ch1: what a hangup kills */
  const plain = M.hangupModel('plain'), tm = M.hangupModel('tmux'), dis = M.hangupModel('disown');
  b['ch1.plainAlive'] = String(plain.alive);
  b['ch1.plainUser'] = String(plain.procs.length - 1);
  b['ch1.tmuxAlive'] = String(tm.alive);
  b['ch1.tmuxDead'] = String(tm.dead);
  b['ch1.tmuxProcs'] = String(tm.procs.length);
  b['ch1.disownSig'] = String(dis.signals);

  /* ch2: line discipline */
  const cooked = M.ldisc({ preset: 'typo' }), raw = M.ldisc({ preset: 'typo', icanon: false, echo: false, isig: false });
  b['ch2.typoKeys'] = String(cooked.input.length);
  b['ch2.cookedReads'] = String(cooked.readCount);
  b['ch2.cookedBytes'] = String(cooked.readBytes);
  b['ch2.rawReads'] = String(raw.readCount);

  /* ch5: the tree */
  const t4 = M.treeAt(4), tEnd = M.treeAt(7), tNo = M.treeAt(7, { link: false });
  b['ch5.panes'] = String(t4.counts.panes);
  b['ch5.winlinks'] = String(t4.counts.winlinks);
  b['ch5.windows'] = String(t4.counts.windows);
  b['ch5.closed'] = String(tEnd.counts.closed);
  b['ch5.closedNo'] = String(tNo.counts.closed);
  b['ch5.leftWin'] = String(tEnd.counts.windows);

  /* ch6 / ch7: history and parser */
  b['ch6.hist'] = f(M.CONST.HISTORY_LIMIT, 0);
  const ls = M.parseBytes('ls'), sc = M.parseBytes('scroll');
  b['ch7.lsBytes'] = String(ls.total);
  b['ch7.lsPrinted'] = String(ls.printed);
  b['ch7.lsSeq'] = String(ls.sequences);
  b['ch7.w'] = String(M.GRID_W);
  b['ch7.h'] = String(M.GRID_H);
  b['ch7.scrollLines'] = String(sc.text.filter(Boolean).length + sc.history.length);
  b['ch7.scrollHist'] = String(sc.history.length);

  /* ch8: sizes */
  const sm = M.windowSize({ policy: 'smallest' }), lg = M.windowSize({ policy: 'largest' });
  b['ch8.small'] = `${sm.sx}×${sm.sy}`;
  b['ch8.large'] = `${lg.sx}×${lg.sy}`;
  b['ch8.smallSplit'] = `${sm.left} + 1 + ${sm.right}`;
  b['ch8.hidden'] = String(lg.view[1].hiddenCols);
  b['ch8.fill'] = String(sm.view[0].fillCols);

  /* ch9: slow client */
  const s = M.slowClient();
  b['ch9.start'] = f(s.START, 0);
  b['ch9.stop'] = f(s.STOP, 0);
  b['ch9.rate'] = String(s.opts.rate);
  b['ch9.bw'] = String(s.opts.bw);
  b['ch9.maxOut'] = f(s.maxOut, 0);
  b['ch9.maxLag'] = f(s.maxLagMs / 1000, 1);
  b['ch9.naiveMax'] = f(s.naiveMax, 0);
  b['ch9.naiveLag'] = f(s.naiveLagS, 0);
  b['ch9.blockAt'] = String(s.blockSpans[0][0]);
  b['ch9.lastScreen'] = f(s.lastScreenAt, 0);
  b['ch9.escape'] = String(M.CONST.ESCAPE_TIME_MS);
  return b;
};
