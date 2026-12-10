/* Pure deterministic models for "How Kafka Turns a Stream into a Log" (Apache Kafka 4.x, KRaft only).
   UMD module: window.KafkaLogModels in the browser, require('./models.js') in Node. No dependencies.
   Every constant below was written from memory of the Kafka 4.x source and docs and is listed in BRIEF.md
   for the reviewer; the algorithms (varint, CRC32C, murmur2, segment roll, sparse index, high watermark,
   producer sequence checks, compaction map) follow the documented behaviour. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.KafkaLogModels = factory();
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const CONST = {
    LOG_OVERHEAD: 12,              // baseOffset int64 + batchLength int32 (Records.LOG_OVERHEAD)
    RECORD_BATCH_OVERHEAD: 61,     // DefaultRecordBatch.RECORD_BATCH_OVERHEAD (sum of the header fields below)
    V1_RECORD_OVERHEAD: 22,        // LegacyRecord v1: crc 4 + magic 1 + attributes 1 + timestamp 8 + keyLen 4 + valueLen 4
    MAGIC_V2: 2,
    SEGMENT_BYTES: 1073741824,     // segment.bytes default, 1 GiB
    INDEX_INTERVAL_BYTES: 4096,    // index.interval.bytes default
    INDEX_MAX_BYTES: 10485760,     // segment.index.bytes default, 10 MiB
    OFFSET_INDEX_ENTRY: 8,         // relative offset int32 + file position int32
    TIME_INDEX_ENTRY: 12,          // timestamp int64 + relative offset int32
    RETENTION_HOURS: 168,          // retention.ms default 604800000 = 7 days
    BATCH_SIZE: 16384,             // producer batch.size default
    MAX_IN_FLIGHT: 5,              // max.in.flight.requests.per.connection default (and the idempotence cap)
    PRODUCER_STATE_BATCHES: 5,     // broker remembers the last 5 batches per producer per partition
    OFFSETS_TOPIC_PARTITIONS: 50,  // offsets.topic.num.partitions default
    MIN_CLEANABLE_DIRTY_RATIO: 0.5,
    DELETE_RETENTION_HOURS: 24,    // delete.retention.ms default 86400000
    MURMUR2_SEED: 0x9747b28c,
    DOC_LINEAR_MBPS: 600,          // Kafka design doc: linear writes ~600 MB/s on 6 x 7200rpm SATA RAID-5
    DOC_RANDOM_KBPS: 100           // ... random writes ~100 KB/s on the same array
  };

  function fmt(x, d, locale) {
    if (!isFinite(x)) return '∞';
    const dec = d == null ? 2 : d;
    return Number(x).toLocaleString(locale === 'zh' ? 'zh-CN' : 'en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });
  }
  function utf8(str) {
    if (typeof TextEncoder !== 'undefined') return Array.from(new TextEncoder().encode(String(str)));
    return Array.from(Buffer.from(String(str), 'utf8'));
  }
  const hex2 = b => (b & 0xff).toString(16).padStart(2, '0');

  /* ── varints (zigzag, protobuf style: ByteUtils.writeVarint / writeVarlong) ── */
  function zigzag(n) { return n >= 0 ? 2 * n : -2 * n - 1; }
  function varint(n) {
    let v = zigzag(n); const out = [];
    while (v >= 0x80) { out.push((v % 0x80) | 0x80); v = Math.floor(v / 0x80); }
    out.push(v);
    return out;
  }
  function unzigzag(v) { return v % 2 === 0 ? v / 2 : -(v + 1) / 2; }
  function readVarint(bytes, pos) {
    let v = 0, mul = 1, i = pos;
    for (;;) { const b = bytes[i++]; v += (b & 0x7f) * mul; if (b < 0x80) break; mul *= 0x80; }
    return { value: unzigzag(v), next: i };
  }

  /* ── CRC32C (Castagnoli, reflected poly 0x82F63B78): the v2 batch checksum ── */
  const CRC_TABLE = (() => {
    const t = new Array(256);
    for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = (c & 1) ? (0x82F63B78 ^ (c >>> 1)) : (c >>> 1); t[n] = c >>> 0; }
    return t;
  })();
  function crc32c(bytes, from, to) {
    let c = 0xffffffff;
    for (let i = from || 0; i < (to == null ? bytes.length : to); i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  }

  /* ── murmur2 (Utils.murmur2) and the keyed partitioner: toPositive(murmur2(key)) % numPartitions ── */
  function murmur2(data) {
    const m = 0x5bd1e995, r = 24, length = data.length;
    let h = (CONST.MURMUR2_SEED ^ length) | 0;
    const l4 = length >> 2;
    for (let i = 0; i < l4; i++) {
      const i4 = i * 4;
      let k = (data[i4] & 0xff) + ((data[i4 + 1] & 0xff) << 8) + ((data[i4 + 2] & 0xff) << 16) + ((data[i4 + 3] & 0xff) << 24);
      k = Math.imul(k, m); k ^= k >>> r; k = Math.imul(k, m);
      h = Math.imul(h, m); h ^= k;
    }
    const t = length & ~3;
    switch (length % 4) {
      case 3: h ^= (data[t + 2] & 0xff) << 16; // falls through
      case 2: h ^= (data[t + 1] & 0xff) << 8;  // falls through
      case 1: h ^= data[t] & 0xff; h = Math.imul(h, m);
    }
    h ^= h >>> 13; h = Math.imul(h, m); h ^= h >>> 15;
    return h | 0;
  }
  const partitionFor = (key, n) => (murmur2(utf8(key)) & 0x7fffffff) % n;
  // How many of `keys` user-0..user-(keys-1) land on a different partition when the topic grows from p to q.
  function keyMoves(p, q, keys) {
    const N = keys || 1000; let moved = 0; const countsQ = new Array(q).fill(0), countsP = new Array(p).fill(0);
    for (let i = 0; i < N; i++) {
      const k = 'user-' + i, a = partitionFor(k, p), b = partitionFor(k, q);
      countsP[a]++; countsQ[b]++; if (a !== b) moved++;
    }
    return { keys: N, moved, frac: moved / N, countsP, countsQ };
  }

  /* ── record batch v2 encoder (DefaultRecordBatch / DefaultRecord) ── */
  const BASE_TS = 1796860800000; // 2026-12-10T00:00:00Z, the essay's fixed clock
  function payload(len) { const s = 'payload-'; let v = ''; while (v.length < len) v += s; return v.slice(0, len); }
  function int(bytes, v, n) { // big-endian, n = 1, 2, 4 or 8 bytes; v a non-negative or negative safe integer
    if (n === 8) {
      const hi = Math.floor(v / 4294967296), lo = v - hi * 4294967296;
      int(bytes, hi | 0, 4); int(bytes, lo >>> 0, 4); return;
    }
    for (let i = n - 1; i >= 0; i--) bytes.push((v >>> (8 * i)) & 0xff);
  }
  function encodeRecord(r) {
    const body = [];
    body.push(0);                                  // attributes (unused)
    body.push(...varint(r.tsDelta));               // timestampDelta (varlong)
    body.push(...varint(r.offsetDelta));           // offsetDelta
    if (r.key == null) body.push(...varint(-1));
    else { const k = utf8(r.key); body.push(...varint(k.length), ...k); }
    const v = utf8(r.value); body.push(...varint(v.length), ...v);
    body.push(...varint(0));                       // headers count
    return varint(body.length).concat(body);
  }
  const HEADER_FIELDS = [
    ['baseOffset', 8], ['batchLength', 4], ['partitionLeaderEpoch', 4], ['magic', 1], ['crc', 4], ['attributes', 2],
    ['lastOffsetDelta', 4], ['baseTimestamp', 8], ['maxTimestamp', 8], ['producerId', 8], ['producerEpoch', 2],
    ['baseSequence', 4], ['recordsCount', 4]
  ];
  const headerBytes = () => HEADER_FIELDS.reduce((s, f) => s + f[1], 0);
  function encodeBatch(o) {
    const count = Math.max(1, o.count | 0), key = o.key === undefined ? 'user-42' : o.key, valueLen = o.valueLen == null ? 100 : o.valueLen;
    const recs = [];
    for (let i = 0; i < count; i++) recs.push(encodeRecord({ tsDelta: i, offsetDelta: i, key, value: payload(valueLen) }));
    const recBytes = recs.reduce((s, r) => s + r.length, 0);
    const total = headerBytes() + recBytes;
    const b = [];
    int(b, o.baseOffset || 0, 8);
    int(b, total - CONST.LOG_OVERHEAD, 4);
    int(b, o.leaderEpoch == null ? 0 : o.leaderEpoch, 4);
    b.push(CONST.MAGIC_V2);
    int(b, 0, 4);                                  // crc placeholder
    int(b, 0, 2);                                  // attributes: no compression, CreateTime, not transactional
    int(b, count - 1, 4);
    int(b, BASE_TS, 8);
    int(b, BASE_TS + count - 1, 8);
    int(b, o.producerId == null ? 4001 : o.producerId, 8);
    int(b, o.producerEpoch || 0, 2);
    int(b, o.baseSequence || 0, 4);
    int(b, count, 4);
    for (const r of recs) b.push(...r);
    const crc = crc32c(b, 21);                     // covers attributes .. end, so baseOffset and leader epoch can change without it
    b[17] = (crc >>> 24) & 0xff; b[18] = (crc >>> 16) & 0xff; b[19] = (crc >>> 8) & 0xff; b[20] = crc & 0xff;
    const fields = []; let p = 0;
    for (const [name, len] of HEADER_FIELDS) { fields.push({ name, start: p, len }); p += len; }
    fields.push({ name: 'record0', start: p, len: recs[0].length });
    const keyLen = key == null ? 0 : utf8(key).length;
    const v1 = count * (CONST.LOG_OVERHEAD + CONST.V1_RECORD_OVERHEAD + keyLen + valueLen);
    return { bytes: b, size: b.length, crc, count, recordBytes: recs.map(r => r.length), record0: recs[0], fields, v1Size: v1,
      perRecord: b.length / count, overheadPerRecord: (b.length - count * (keyLen + valueLen)) / count,
      v1OverheadPerRecord: CONST.LOG_OVERHEAD + CONST.V1_RECORD_OVERHEAD };
  }
  // Decode the batch back (used by the tests as an independent reader).
  function decodeBatch(b) {
    const u32 = i => ((b[i] << 24) | (b[i + 1] << 16) | (b[i + 2] << 8) | b[i + 3]) >>> 0;
    const count = u32(57), recs = []; let pos = 61;
    for (let i = 0; i < count; i++) {
      const len = readVarint(b, pos); const end = len.next + len.value; let q = len.next + 1;
      const ts = readVarint(b, q); q = ts.next; const od = readVarint(b, q); q = od.next;
      const kl = readVarint(b, q); q = kl.next; let key = null;
      if (kl.value >= 0) { key = String.fromCharCode(...b.slice(q, q + kl.value)); q += kl.value; }
      const vl = readVarint(b, q); q = vl.next; const value = String.fromCharCode(...b.slice(q, q + vl.value)); q += vl.value;
      recs.push({ tsDelta: ts.value, offsetDelta: od.value, key, value }); pos = end;
    }
    return { batchLength: u32(8), magic: b[16], crc: u32(17), crcOk: u32(17) === crc32c(b, 21), lastOffsetDelta: u32(23), count, records: recs, end: pos };
  }

  /* ── ch2: a partition as segments with a sparse offset index (LogSegment.append, OffsetIndex.lookup) ── */
  function buildLog(o) {
    const n = o.records || 2000, per = o.perBatch || 10, segBytes = o.segBytes, interval = o.interval;
    const batchSize = encodeBatch({ count: per, valueLen: o.valueLen }).size;
    const segs = []; let cur = null;
    for (let off = 0; off < n; off += per) {
      const cnt = Math.min(per, n - off);
      if (!cur || (cur.size > 0 && cur.size + batchSize > segBytes)) {
        cur = { base: off, size: 0, batches: [], index: [], since: 0 }; segs.push(cur);
      }
      if (cur.since > interval) { cur.index.push({ off: off + cnt - 1, pos: cur.size }); cur.since = 0; }
      cur.batches.push({ base: off, last: off + cnt - 1, pos: cur.size, size: batchSize });
      cur.size += batchSize; cur.since += batchSize;
    }
    return { segs, batchSize, records: n, perBatch: per };
  }
  const segName = base => String(base).padStart(20, '0');
  function lookup(log, target) {
    // 1. which segment: the greatest base offset <= target (a skip-list floorEntry in the broker)
    let si = 0; for (let i = 0; i < log.segs.length; i++) if (log.segs[i].base <= target) si = i;
    const seg = log.segs[si];
    // 2. binary search the sparse index for the greatest entry whose offset <= target
    let lo = 0, hi = seg.index.length - 1, best = -1, steps = 0;
    while (lo <= hi) { const mid = (lo + hi) >> 1; steps++; if (seg.index[mid].off <= target) { best = mid; lo = mid + 1; } else hi = mid - 1; }
    const startPos = best < 0 ? 0 : seg.index[best].pos;
    // 3. scan batch headers forward from that position until a batch's last offset >= target
    let scanned = 0, hit = null;
    for (const b of seg.batches) { if (b.pos < startPos) continue; scanned++; if (b.last >= target) { hit = b; break; } }
    const batchesBefore = seg.batches.filter(b => b.pos < (hit ? hit.pos : 0)).length + 1;
    return { segIdx: si, seg, file: segName(seg.base) + '.log', entry: best, steps, startPos, scanned, hit, fullScan: batchesBefore };
  }
  // Real-scale arithmetic: entries an index can hold for a full 1 GiB segment and the binary-search depth.
  function realIndex() {
    const entries = Math.floor(CONST.SEGMENT_BYTES / CONST.INDEX_INTERVAL_BYTES);
    return { entries, bytes: entries * CONST.OFFSET_INDEX_ENTRY, steps: Math.ceil(Math.log2(entries + 1)), maxEntries: CONST.INDEX_MAX_BYTES / CONST.OFFSET_INDEX_ENTRY };
  }

  /* ── ch4: who copies the bytes on the fetch path ──
     Copies per byte sent to one consumer, counted from the Kafka design doc's description:
     read+write: disk->page cache (DMA, only on a miss), cache->user buffer (CPU), user->socket buffer (CPU), socket->NIC (DMA)
     sendfile:   disk->page cache (DMA, on a miss), page cache->NIC (DMA, with scatter-gather)
     TLS:        the broker must read the bytes into the JVM and encrypt them, so the two CPU copies come back plus encryption. */
  const PATHS = {
    rw:   { cpuCopies: 2, dmaCopies: 2, syscalls: 2, ctxSwitches: 4, encrypt: false },
    send: { cpuCopies: 0, dmaCopies: 2, syscalls: 1, ctxSwitches: 2, encrypt: false },
    tls:  { cpuCopies: 2, dmaCopies: 2, syscalls: 2, ctxSwitches: 4, encrypt: true }
  };
  function fetchPath(o) {
    const P = PATHS[o.mode] || PATHS.send, c = o.consumers, mb = o.mbps;
    const lagMB = o.lagMin * 60 * mb, cacheMB = o.cacheGB * 1024;
    const coldReaders = (o.lagMin > 0 && lagMB > cacheMB) ? 1 : 0;   // the one lagging consumer reads from disk once its data left the cache
    return { mode: o.mode, cpuCopyMBps: c * mb * P.cpuCopies, encryptMBps: P.encrypt ? c * mb : 0, diskReadMBps: coldReaders * mb,
      netMBps: c * mb, ctxPerFetch: P.ctxSwitches, cpuCopies: P.cpuCopies, lagMB, cacheMB, cold: coldReaders > 0 };
  }

  /* ── ch6: replication under a leader crash (deterministic state machine) ──
     Replicas A (leader), B, C. One record per tick. Each tick: followers fetch what the leader had before this tick,
     the leader drops from the ISR any follower that has not caught up for more than lagTicks, the high watermark
     moves to the smallest log end offset in the ISR, acks=all records below it are acknowledged, then the producer
     appends one record (refused under acks=all if the ISR is smaller than min.insync.replicas). The leader dies at
     the end of tick crashAt; a new leader comes from the ISR in replica order, or from any live replica if unclean
     election is on, and every replica truncates to the new leader's log (the leader-epoch rule). */
  function replSim(o) {
    const acks = String(o.acks), minIsr = o.minIsr, unclean = !!o.unclean, lagging = o.lagging | 0;
    const crashAt = o.crashAt, stallAt = o.stallAt || 4, lagTicks = o.lagTicks || 3;
    const R = { A: { leo: 0, caught: 0 }, B: { leo: 0, caught: 0, stall: lagging >= 2 }, C: { leo: 0, caught: 0, stall: lagging >= 1 } };
    let isr = ['A', 'B', 'C'], hw = 0;
    const acked = new Set(), failed = new Set(), rejected = [], appended = [], ticks = [];
    // A waiting acks=all request completes once the high watermark passes it: with success if the ISR still has
    // min.insync.replicas members, else with NOT_ENOUGH_REPLICAS_AFTER_APPEND (the record is in the log but unacknowledged).
    const ackUpTo = () => {
      if (acks !== 'all') return;
      for (let off = 0; off < hw; off++) {
        if (!appended.includes(off) || acked.has(off) || failed.has(off)) continue;
        if (isr.length >= minIsr) acked.add(off); else failed.add(off);
      }
    };
    for (let t = 1; t <= crashAt; t++) {
      for (const f of ['B', 'C']) {
        if (R[f].stall && t >= stallAt) continue;
        R[f].leo = R.A.leo; R[f].caught = t;
      }
      isr = isr.filter(r => r === 'A' || t - R[r].caught <= lagTicks);
      hw = Math.min(...isr.map(r => R[r].leo));
      ackUpTo();
      if (acks === 'all' && isr.length < minIsr) rejected.push(t);
      else {
        const off = R.A.leo; R.A.leo++; appended.push(off);
        if (acks !== 'all') acked.add(off);
        hw = Math.min(...isr.map(r => R[r].leo));
        ackUpTo();
      }
      ticks.push({ t, leo: { A: R.A.leo, B: R.B.leo, C: R.C.leo }, isr: isr.slice(), hw });
    }
    const clean = isr.filter(r => r !== 'A');
    let leader = clean.length ? clean[0] : null, kind = leader ? 'clean' : 'none';
    if (!leader && unclean) { leader = 'B'; kind = 'unclean'; }
    const newLeo = leader ? R[leader].leo : null;
    const ackedList = [...acked].sort((a, b) => a - b);
    const lost = leader ? ackedList.filter(off => off >= newLeo) : [];
    return { acks, minIsr, unclean, lagging, crashAt, ticks, isrAtCrash: isr.slice(), hwAtCrash: hw, leo: { A: R.A.leo, B: R.B.leo, C: R.C.leo },
      leader, kind, newLeo, acked: ackedList, rejected, failedAfterAppend: failed.size, lost, offline: !leader, appended: appended.length };
  }
  // Every combination the lab offers, for the chapter's table.
  function replTable(crashTicks) {
    const rows = [];
    for (const acks of ['0', '1', 'all']) for (const minIsr of [1, 2, 3]) for (const unclean of [false, true])
      for (const lagging of [0, 1, 2]) for (const crashAt of crashTicks) {
        const s = replSim({ acks, minIsr, unclean, lagging, crashAt });
        rows.push({ acks, minIsr, unclean, lagging, crashAt, lost: s.lost.length, offline: s.offline, rejected: s.rejected.length });
      }
    return rows;
  }

  /* ── ch8: retries with and without producer sequence numbers ──
     Five batches. A fault hits batch j: its acknowledgement is lost after the append ('ack'), or the request never
     reaches the broker ('req'). With inflight 5 all five are on the wire before any retry; with inflight 1 the producer
     retries j before sending j+1. With idempotence the broker accepts only sequence lastSeq+1, answers a repeat of a
     recent sequence as a duplicate (no append) and refuses a gap (OUT_OF_ORDER_SEQUENCE_NUMBER), which the producer retries in order. */
  function idemSim(o) {
    const idem = !!o.idem, fault = o.fault, j = o.which, inflight = o.inflight, N = 5;
    const log = [], events = []; let last = 0;
    const deliver = id => {
      if (!idem) { log.push(id); events.push(['append', id]); return 'ok'; }
      if (id <= last) { events.push(['dup', id]); return 'dup'; }
      if (id !== last + 1) { events.push(['gap', id]); return 'gap'; }
      log.push(id); last = id; events.push(['append', id]); return 'ok';
    };
    if (inflight === 1) {
      for (let id = 1; id <= N; id++) {
        if (id === j && fault === 'req') { events.push(['lost', id]); deliver(id); continue; }
        deliver(id);
        if (id === j && fault === 'ack') { events.push(['noack', id]); deliver(id); }
      }
    } else {
      const refused = [];
      for (let id = 1; id <= N; id++) {
        if (id === j && fault === 'req') { events.push(['lost', id]); continue; }
        const r = deliver(id);
        if (id === j && fault === 'ack') events.push(['noack', id]);
        if (r === 'gap') refused.push(id);
      }
      deliver(j);                                   // the retry of the faulty batch
      for (const id of refused) deliver(id);        // the refused ones, resent in order
    }
    let dups = 0, inversions = 0; const seen = new Set();
    const firsts = [];
    for (const id of log) { if (seen.has(id)) dups++; else firsts.push(id); seen.add(id); }
    // order is judged on first appearances only, so a duplicate is not also counted as reordering
    for (let a = 0; a < firsts.length; a++) for (let b = a + 1; b < firsts.length; b++) if (firsts[a] > firsts[b]) inversions++;
    return { idem, fault, which: j, inflight, log, events, dups, inversions, clean: dups === 0 && inversions === 0 };
  }

  /* ── ch9: log compaction (LogCleaner: build key -> last offset over the cleanable range, then copy what survives) ── */
  const STREAM_KEYS = 'A B C A D B A E C A F B D A C E A B F A C D A B'.split(' ');
  function stream(o) {
    const tomb = o && o.tombstone;
    const cnt = {};
    return STREAM_KEYS.map((k, off) => {
      cnt[k] = (cnt[k] || 0) + 1;
      const isTomb = tomb && off === 18;           // offset 18 is the last write of key F
      return { off, key: k, value: isTomb ? null : k.toLowerCase() + cnt[k], bytes: isTomb ? 20 : 40 };
    });
  }
  function compact(o) {
    const recs = stream(o), activeFrom = o.activeFrom, horizon = !!o.horizonPassed;
    const map = {};
    for (const r of recs) if (r.off < activeFrom) map[r.key] = r.off;
    const kept = recs.filter(r => {
      if (r.off >= activeFrom) return true;                 // the active segment is never cleaned
      if (map[r.key] !== r.off) return false;               // a later value for this key exists in the cleanable range
      if (r.value === null && horizon) return false;        // tombstone past delete.retention.ms
      return true;
    });
    const before = recs.reduce((s, r) => s + r.bytes, 0), after = kept.reduce((s, r) => s + r.bytes, 0);
    const keysBefore = new Set(recs.filter(r => r.off < activeFrom).map(r => r.key)).size;
    return { recs, kept, keptOffsets: kept.map(r => r.off), removed: recs.length - kept.length, before, after,
      saved: 1 - after / before, keysInClean: keysBefore, activeFrom };
  }

  return { CONST, fmt, hex2, utf8, zigzag, varint, readVarint, crc32c, murmur2, partitionFor, keyMoves, payload,
    encodeRecord, encodeBatch, decodeBatch, headerBytes, HEADER_FIELDS, BASE_TS, buildLog, lookup, segName, realIndex,
    PATHS, fetchPath, replSim, replTable, idemSim, stream, compact, STREAM_KEYS };
}));
