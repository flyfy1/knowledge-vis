// Prose numbers computed from models.js at build time ({=name} in content.*.md).
// Language-neutral strings; tests/models.cjs re-derives every value.
module.exports = M => {
  const b = {};
  const f = (x, d) => M.fmt(x, d, 'en');
  const pc = (x, d) => f(x * 100, d == null ? 0 : d);
  const C = M.CONST;

  /* ch2: segments and the sparse index (lab defaults) */
  const log = M.buildLog({ valueLen: 100, segBytes: 65536, interval: 4096 });
  const L = M.lookup(log, 1234);
  b['ch2.batch'] = f(log.batchSize, 0);
  b['ch2.segs'] = String(log.segs.length);
  b['ch2.file'] = L.file;
  b['ch2.entries'] = String(L.seg.index.length);
  b['ch2.steps'] = String(L.steps);
  b['ch2.scanned'] = String(L.scanned);
  b['ch2.full'] = String(L.fullScan);
  const RI = M.realIndex();
  b['ch2.realEntries'] = f(RI.entries, 0);
  b['ch2.realIdxMiB'] = f(RI.bytes / 1048576, 0);
  b['ch2.realSteps'] = String(RI.steps);
  b['ch2.segGiB'] = f(C.SEGMENT_BYTES / 1073741824, 0);
  b['ch2.intervalKiB'] = f(C.INDEX_INTERVAL_BYTES / 1024, 0);
  b['ch2.idxMaxMiB'] = f(C.INDEX_MAX_BYTES / 1048576, 0);
  b['ch2.retDays'] = f(C.RETENTION_HOURS / 24, 0);

  /* ch3: the v2 batch and the partitioner */
  const b10 = M.encodeBatch({ count: 10, valueLen: 100 }), b1 = M.encodeBatch({ count: 1, valueLen: 100 });
  b['ch3.hdr'] = String(M.headerBytes());
  b['ch3.rec0'] = String(b10.recordBytes[0]);
  b['ch3.b10'] = f(b10.size, 0);
  b['ch3.v10'] = f(b10.v1Size, 0);
  b['ch3.ovh10'] = f(b10.overheadPerRecord, 1);
  b['ch3.v1ovh'] = String(b10.v1OverheadPerRecord);
  b['ch3.b1'] = String(b1.size);
  b['ch3.v1'] = String(b1.v1Size);
  b['ch3.crc'] = '0x' + b10.crc.toString(16).toUpperCase().padStart(8, '0');
  b['ch3.save10'] = pc(1 - b10.size / b10.v1Size, 0);
  b['ch3.p42'] = String(M.partitionFor('user-42', 6));
  b['ch3.move7'] = pc(M.keyMoves(6, 7).frac, 0);
  b['ch3.move12'] = pc(M.keyMoves(6, 12).frac, 0);
  b['ch3.batchKiB'] = f(C.BATCH_SIZE / 1024, 0);

  /* ch4: copies on the fetch path */
  b['ch4.ratio'] = f(C.DOC_LINEAR_MBPS * 1000 / C.DOC_RANDOM_KBPS, 0);
  const tls = M.fetchPath({ mode: 'tls', consumers: 5, mbps: 100, lagMin: 0, cacheGB: 32 });
  const snd = M.fetchPath({ mode: 'send', consumers: 5, mbps: 100, lagMin: 0, cacheGB: 32 });
  const cold = M.fetchPath({ mode: 'send', consumers: 5, mbps: 100, lagMin: 60, cacheGB: 32 });
  b['ch4.tlsCopy'] = f(tls.cpuCopyMBps, 0);
  b['ch4.sendCopy'] = f(snd.cpuCopyMBps, 0);
  b['ch4.coldLagGB'] = f(cold.lagMB / 1024, 1);
  b['ch4.coldDisk'] = f(cold.diskReadMBps, 0);

  /* ch6: the replication table (every combination the lab offers, crash at ticks 2..16) */
  const crash = []; for (let t = 2; t <= 16; t++) crash.push(t);
  const T = M.replTable(crash);
  const rows = (acks, minIsr, unclean) => T.filter(r => r.acks === acks && (minIsr == null || r.minIsr === minIsr) && (unclean == null || r.unclean === unclean));
  const per = rows('all', 2, false).length;
  b['ch6.cases'] = String(per);
  b['ch6.all'] = f(T.length, 0);
  b['ch6.a1loss'] = String(rows('1', 1, false).filter(r => r.lost > 0).length);
  b['ch6.a1lossU'] = String(rows('1', 1, true).filter(r => r.lost > 0).length);
  b['ch6.aAll1U'] = String(rows('all', 1, true).filter(r => r.lost > 0).length);
  b['ch6.aAll1off'] = String(rows('all', 1, false).filter(r => r.offline).length);
  b['ch6.aAll2loss'] = String(rows('all', 2).filter(r => r.lost > 0).length);
  b['ch6.aAll2rej'] = String(rows('all', 2, false).filter(r => r.rejected > 0).length);
  b['ch6.aAll3rej'] = String(rows('all', 3, false).filter(r => r.rejected > 0).length);
  const d1 = M.replSim({ acks: '1', minIsr: 1, unclean: false, lagging: 0, crashAt: 10 });
  const dU = M.replSim({ acks: 'all', minIsr: 1, unclean: true, lagging: 2, crashAt: 16 });
  b['ch6.dUtick'] = '16';
  b['ch6.d1lost'] = String(d1.lost.length);
  b['ch6.dUlost'] = String(dU.lost.length);
  b['ch6.dUleo'] = String(dU.newLeo);

  /* ch7: consumer offsets topic */
  b['ch7.offParts'] = String(C.OFFSETS_TOPIC_PARTITIONS);

  /* ch8: idempotence (lab default: batch 2 hit, five in flight) */
  const nA = M.idemSim({ idem: false, fault: 'ack', which: 2, inflight: 5 });
  const nR = M.idemSim({ idem: false, fault: 'req', which: 2, inflight: 5 });
  b['ch8.dupLog'] = nA.log.join(' ');
  b['ch8.reoLog'] = nR.log.join(' ');
  b['ch8.reoInv'] = String(nR.inversions);
  b['ch8.window'] = String(C.PRODUCER_STATE_BATCHES);

  /* ch9: compaction (lab defaults) */
  const c = M.compact({ activeFrom: 18 });
  b['ch9.n'] = String(c.recs.length);
  b['ch9.kept'] = String(c.kept.length);
  b['ch9.keys'] = String(c.keysInClean);
  b['ch9.saved'] = pc(c.saved, 0);
  b['ch9.dirty'] = pc(C.MIN_CLEANABLE_DIRTY_RATIO, 0);
  b['ch9.delH'] = String(C.DELETE_RETENTION_HOURS);
  return b;
};
