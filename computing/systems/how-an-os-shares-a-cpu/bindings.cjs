// Prose numbers computed from models.js at build time ({=name} in content.*.md).
// Language-neutral strings; tests/models.cjs re-derives every value from the models.
module.exports = M => {
  const b = {};
  const f = (x, d) => M.fmt(x, d);
  const p = (x, d) => f(x * 100, d) + '%';

  /* ch1: cooperative vs timer */
  const coop = M.preempt({ mode: 'coop', loop: false }), coopL = M.preempt({ mode: 'coop', loop: true });
  const t1 = M.preempt({ mode: 'timer', q: 1, loop: true }), t4 = M.preempt({ mode: 'timer', q: 4, loop: true }), t10 = M.preempt({ mode: 'timer', q: 10, loop: true });
  b['ch1.horizon'] = String(M.PRE.HORIZON);
  b['ch1.burst'] = String(M.PRE.BUILD_BURST);
  b['ch1.coopWorst'] = String(coop.worstWait);
  b['ch1.keys'] = String(coopL.keys);
  b['ch1.coopLoopLeft'] = String(coopL.unanswered);
  b['ch1.coopLoopShare'] = p(coopL.cpu.loop / coopL.horizon, 0);
  b['ch1.loopStart'] = String(coopL.segs.find(s => s.id === 'loop').start);
  b['ch1.t4Worst'] = String(t4.worstWait);
  b['ch1.t1Worst'] = String(t1.worstWait);
  b['ch1.t10Worst'] = String(t10.worstWait);
  b['ch1.t1Sw'] = String(t1.switches);
  b['ch1.t10Sw'] = String(t10.switches);

  /* ch2: the bench, OSTEP ch. 7 workloads */
  const W = M.WORKLOADS;
  b['ch2.equalFifo'] = f(M.bench(W.equal, 'fifo').meanTurnaround, 0);
  b['ch2.convoyFifo'] = f(M.bench(W.convoy, 'fifo').meanTurnaround, 0);
  b['ch2.convoySjf'] = f(M.bench(W.convoy, 'sjf').meanTurnaround, 0);
  b['ch2.lateSjf'] = f(M.bench(W.late, 'sjf').meanTurnaround, 2);
  b['ch2.lateStcf'] = f(M.bench(W.late, 'stcf').meanTurnaround, 0);
  const lens = [7, 3, 12, 1, 5], bo = M.bestOrder(lens);
  b['ch2.bfCount'] = String(bo.count);
  b['ch2.bfBest'] = f(bo.best, 1);
  b['ch2.bfWorst'] = f(bo.worst, 0);
  b['ch2.bfOrder'] = bo.order.join(', ');
  const ioF = M.bench(W.io, 'fifo'), ioS = M.bench(W.io, 'stcf');
  b['ch2.ioFifoUtil'] = p(ioF.util, 0);
  b['ch2.ioStcfUtil'] = p(ioS.util, 0);
  b['ch2.ioFifoB'] = f(ioF.per[1].turnaround, 0);
  b['ch2.ioStcfB'] = f(ioS.per[1].turnaround, 0);

  /* ch3: round robin and the slice */
  const rr = M.bench(W.rr, 'rr', { q: 1 }), sj = M.bench(W.rr, 'sjf');
  b['ch3.rrResp'] = f(rr.meanResponse, 0);
  b['ch3.rrTurn'] = f(rr.meanTurnaround, 0);
  b['ch3.sjfResp'] = f(sj.meanResponse, 0);
  b['ch3.sjfTurn'] = f(sj.meanTurnaround, 0);
  const sc = q => M.sliceCost({ q });
  b['ch3.perSwitch'] = f(sc(1).perSwitch * 1000, 0);
  b['ch3.lost01'] = p(sc(0.1).lostShare, 0);
  b['ch3.lost1'] = p(sc(1).lostShare, 1);
  b['ch3.lost10'] = p(sc(10).lostShare, 1);
  b['ch3.lat01'] = f(sc(0.1).meanLat, 0);
  b['ch3.lat1'] = f(sc(1).meanLat, 0);
  b['ch3.lat10'] = f(sc(10).meanLat, 0);
  b['ch3.lat100'] = f(sc(100).meanLat, 0);
  // the fastest interactive response on the lab's slice grid, with the default parameters
  const QS = [0.1, 0.2, 0.5, 1, 2, 4, 6, 10, 15, 20, 30, 50, 100];
  const best = QS.map(sc).reduce((a, r) => (r.meanLat < a.meanLat ? r : a));
  b['ch3.bestQ'] = f(best.opts.q, best.opts.q < 1 ? 1 : 0);
  b['ch3.bestLat'] = f(best.meanLat, 0);
  b['ch3.bestLost'] = p(best.lostShare, 0);

  /* ch4: MLFQ */
  const st0 = M.mlfq({ work: 'starve', rule: 'old', boost: 0 }), st50 = M.mlfq({ work: 'starve', rule: 'old', boost: 50 });
  b['ch4.starveA'] = String(st0.cpuAfter(100).A);
  b['ch4.boostA'] = String(st50.cpuAfter(100).A);
  b['ch4.boostGap'] = String(st50.longestGapA);
  const gOld = M.mlfq({ work: 'game', rule: 'old' }), gNew = M.mlfq({ work: 'game', rule: 'strict' });
  b['ch4.gameOld'] = p(gOld.share.G, 0);
  b['ch4.gameNew'] = p(gNew.share.G, 0);
  // the cheat only arrives at GAME_AT; its share of the time from then on (9 of every 10 ms under the old rule)
  const gAt = M.MLFQ_WORK.game.find(j => j.id === 'G').arrive;
  b['ch4.gameAt'] = String(gAt);
  b['ch4.gameOldAfter'] = p(gOld.cpuAfter(gAt).G / (gOld.horizon - gAt), 0);
  const mix = M.mlfq({ work: 'mix', rule: 'strict' });
  b['ch4.mixWait'] = f(mix.meanWait, 2);
  b['ch4.mixA'] = p(mix.share.A, 0);

  /* ch5: shares */
  b['ch5.strideMax'] = f(M.share({ policy: 'stride', steps: 600 }).maxErr, 1);
  const l1 = M.lotteryError(100, 200), l2 = M.lotteryError(1000, 200), l3 = M.lotteryError(10000, 200);
  b['ch5.lotAbs100'] = f(l1.abs, 1); b['ch5.lotAbs10k'] = f(l3.abs, 0);
  b['ch5.lotRel100'] = p(l1.rel, 1); b['ch5.lotRel1k'] = p(l2.rel, 1); b['ch5.lotRel10k'] = p(l3.rel, 1);
  b['ch5.zeroStreak'] = String(M.share({ policy: 'stride', steps: 600, join: 'zero' }).joinStreak);
  b['ch5.join'] = String(M.SHARE.JOIN);

  /* ch6: inversion */
  const raw10 = M.inversion({ mLen: 10 }), inh10 = M.inversion({ mLen: 10, inherit: true }), raw40 = M.inversion({ mLen: 40 });
  b['ch6.cs'] = String(M.INV.CS);
  b['ch6.raw10'] = String(raw10.hBlocked);
  b['ch6.raw40'] = String(raw40.hBlocked);
  b['ch6.inh'] = String(inh10.hBlocked);
  b['ch6.rawResp'] = String(raw10.hResponse);
  b['ch6.inhResp'] = String(inh10.hResponse);

  /* ch8: where A finishes in the convoy under FIFO and SJF */
  b['ch8.convoyFifoA'] = String(M.bench(W.convoy, 'fifo').per[0].done);
  b['ch8.convoySjfA'] = String(M.bench(W.convoy, 'sjf').per[0].done);

  /* ch8: queueing near saturation (M/M/1) */
  b['ch8.w50'] = f(M.mm1Wait(0.5), 0);
  b['ch8.w90'] = f(M.mm1Wait(0.9), 0);
  b['ch8.w95'] = f(M.mm1Wait(0.95), 0);
  return b;
};
