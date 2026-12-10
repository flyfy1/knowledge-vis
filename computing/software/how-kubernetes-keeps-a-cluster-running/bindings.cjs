// Prose numbers computed from models.js at build time ({=name} in content.*.md).
// Language-neutral: identical strings go into zh and en; tests/models.cjs re-derives every value.
module.exports = M => {
  const b = {};
  const f = (x, d) => M.fmt(x, d || 0, 'en');
  const K = M.CONST;
  const A = K.L1_ACTION_T;

  /* ch2 */
  b['ch2.compact'] = String(K.COMPACTION_MIN);

  /* ch3: the reconcile-loop cluster */
  const del1 = M.clusterSim({ action: 'del1' });
  const del2p = M.clusterSim({ action: 'del2', pause: true });
  const node = M.clusterSim({ action: 'node' });
  const crash = M.clusterSim({ action: 'crash' });
  b['ch3.del1Conv'] = f(del1.tConv - A);
  b['ch3.pauseConv'] = f(del2p.tConv - A);
  b['ch3.grace'] = f(K.NODE_GRACE_S);
  b['ch3.toler'] = f(K.TOLERATION_S);
  b['ch3.nodeDrop'] = f(node.tDrop - A);
  b['ch3.nodeNew'] = f(node.firstCreate - A);
  b['ch3.nodeConv'] = f(node.tConv - A);
  b['ch3.crashConv'] = f(crash.tConv - A);
  b['ch3.burst'] = f(K.BURST_REPLICAS);
  b['ch3.batches'] = M.slowStartBatches(10).join(', ');
  b['ch3.startup'] = f(K.L1_STARTUP_S);

  /* ch4: workqueue and rate limiter */
  const wq = M.workqueueSim({});
  b['ch4.base'] = f(K.WQ_BASE_MS);
  b['ch4.seq'] = [0, 1, 2, 3, 4].map(M.itemBackoffMs).join(', ');
  b['ch4.capS'] = f(K.WQ_MAX_MS / 1000);
  b['ch4.capN'] = f(M.failuresToCap());
  b['ch4.qps'] = f(K.WQ_QPS);
  b['ch4.burst'] = f(K.WQ_BURST);
  b['ch4.events'] = f(wq.events);
  b['ch4.recs'] = f(wq.reconciles);
  b['ch4.webRuns'] = f(wq.webRuns);
  b['ch4.dedup'] = f(wq.dedup);

  /* ch5: scheduler */
  const least = M.schedule({ strategy: 'least' }), most = M.schedule({ strategy: 'most' });
  b['ch5.leastSeq'] = least.placements.join(' → ');
  b['ch5.mostSeq'] = most.placements.join(' → ');
  b['ch5.maxScore'] = f(K.MAX_NODE_SCORE);
  b['ch5.nzCpu'] = f(K.NONZERO_MILLICPU);
  b['ch5.nzMem'] = f(K.NONZERO_MEM_MIB);
  const big = M.schedule({ cpu: 1000, mem: 2048, count: 8 });
  b['ch5.bigPending'] = f(big.unplaced);

  /* ch6: kubelet */
  b['ch6.backoff'] = M.crashBackoff(7).join(', ');
  b['ch6.backoffMax'] = f(K.CRASH_BACKOFF_MAX_S);
  b['ch6.reset'] = f(K.CRASH_BACKOFF_RESET_S / 60);
  b['ch6.oomG'] = String(K.OOM_GUARANTEED);
  b['ch6.oomB'] = f(K.OOM_BESTEFFORT);
  b['ch6.oomEx'] = f(M.burstableOomAdj(1024, 16384));
  b['ch6.grace'] = f(K.TERMINATION_GRACE_S);

  /* ch7: rolling update */
  const r = M.rollingSim({}), rb = M.rollingSim({ broken: true });
  b['ch7.surge'] = f(r.fp.surge);
  b['ch7.unav'] = f(r.fp.unav);
  b['ch7.peak'] = f(r.peak);
  b['ch7.min'] = f(r.minAvail);
  b['ch7.done'] = f(r.done);
  b['ch7.stuckOld'] = f(rb.last.oldSpec);
  b['ch7.stuckNew'] = f(rb.last.newSpec);
  b['ch7.deadline'] = f(K.PROGRESS_DEADLINE_S);
  const r3 = M.resolveFenceposts(3, 25, 25);
  b['ch7.r3'] = `${r3.surge} / ${r3.unav}`;

  /* ch8: Service */
  b['ch8.chain3'] = M.iptablesChain(3).map(p => (p === 1 ? '1' : p.toFixed(5))).join(', ');
  b['ch8.longMax'] = f(M.serviceSim({ conn: 'long' }).maxShare * 100);
  b['ch8.slice'] = f(K.MAX_ENDPOINTS_PER_SLICE);

  /* ch10: limits */
  b['ch10.nodes'] = f(K.LARGE.nodes);
  b['ch10.pods'] = f(K.LARGE.pods);
  b['ch10.ctrs'] = f(K.LARGE.containers);
  b['ch10.ppn'] = f(K.LARGE.podsPerNode);
  return b;
};
