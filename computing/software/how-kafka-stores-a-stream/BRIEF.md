# BRIEF: how-kafka-stores-a-stream

Writer: Claude (claude-opus-5-5), 2026-12-10. Series: software teardown T2 (`specs/software-teardown-series.md`).
Status: unregistered draft (`page.json` has no `"status"`). Both languages written by the writer (English is not a stub).

**Rule for this round (user, 2026-12-10): output first, no deep research.** Everything below was written from the
writer's memory. No web page, KIP or source file was opened. The reviewer should treat every row as a lead to
check, not a fact. Anything the writer was unsure of was softened in the text or left out.

## Pinned version

Apache Kafka 4.x, the KRaft-only line (4.0 released 2025-03-18 per memory). No exact tag was opened. Defaults
are stated as of 4.0; later 4.x releases may have changed some (flagged in the `.note`).

## Sources the essay names (all from memory, none opened this round)

- Kafka docs: Design ("Don't fear the filesystem!", the 6 x 7200 rpm SATA RAID-5 figures ~600 MB/s linear vs
  ~100 KB/s random; the four-copy read/write path vs sendfile), Implementation (log layout, index), Configuration.
- KIPs by number: 98 (idempotence + transactions, 0.11), 101 (leader epoch truncation, 0.11), 345 (static
  membership), 405 (tiered storage; early access 3.6, production-ready in a later 3.x, writer believes 3.9),
  429 (cooperative incremental rebalance, 2.4), 480 (sticky partitioner, 2.4), 794 (uniform sticky / adaptive,
  3.3), 500 (replace ZooKeeper, proposed 2019) and 595 (KRaft Raft protocol), 679 (acks=all + idempotence
  default in 3.0), 848 (new consumer group protocol, GA for consumers in 4.0), 932 (share groups, early access
  in 4.0), 1030 (linger.ms default 0 -> 5 ms in 4.0), 1150 (Diskless Topics, Aiven, 2025, under discussion),
  890 (transaction server-side defence), 724 (drop old message formats in 4.0; NOT stated in the essay).
- Source files / classes named: `UnifiedLog`, `LogSegment` (`append`: index entry when bytesSinceLastIndexEntry >
  indexIntervalBytes), `OffsetIndex` (`lookup`), `AbstractIndex` (warm-section binary search: the essay says
  "a source comment describes"), `TimeIndex`, `DefaultRecordBatch` (`RECORD_BATCH_OVERHEAD = 61`, CRC32C from
  attributes), `DefaultRecord`, `ByteUtils` varints, `RecordAccumulator`, `Sender`, `BuiltInPartitioner` /
  `Utils.murmur2` (seed 0x9747b28c), `LogCleaner`. `ConcurrentSkipListMap` for segments.
- Paper: Kreps, Narkhede, Rao, "Kafka: a Distributed Messaging System for Log Processing", NetDB 2011.
- Kreps, "The Log: What every software engineer should know about real-time data's unifying abstraction",
  LinkedIn Engineering, Dec 2013.
- Kreps, "Benchmarking Apache Kafka: 2 Million Writes Per Second (On Three Cheap Machines)", 2014 (essay states
  only: ~2 million/s, three producers, 100-byte messages, async replication; sync replication lower).
- Kingsbury, "Jepsen: Kafka", 2013 (ISR shrink to leader + leader loss loses acknowledged writes; essay says
  min.insync.replicas and unclean-election-off came after).
- Confluent 2017 exactly-once announcement (Narkhede): mentioned only as "Confluent announced it in 2017".

## Claims to check (writer confidence: H high, M medium, L low)

| # | Claim | Conf. | Where |
|---|---|---|---|
| 1 | Paper at NetDB 2011; open-sourced 2011; Apache TLP the next year | M | ch1 |
| 2 | Name: Kreps said "a system optimized for writing" and he liked Kafka's work | M | ch1 |
| 3 | Segment file names are 20-digit zero-padded base offsets; `.index`, `.timeindex`, `.snapshot`, `.txnindex`, `leader-epoch-checkpoint` in the dir | H | ch2 |
| 4 | segment.bytes 1 GiB; segment.ms / log.roll.hours 7 days; retention.ms 7 days | H | ch2 |
| 5 | index.interval.bytes 4096; offset index entry 8 B (4 relative offset + 4 position); time index 12 B; segment.index.bytes 10 MiB, preallocated, mmap'd, trimmed on roll | H | ch2 |
| 6 | Warm-section binary search in the index (8 KiB, from a source comment) | M | ch2 |
| 7 | Time index keeps only non-decreasing max timestamps | M | ch2 |
| 8 | Partitioner: toPositive(murmur2(key)) % numPartitions | H | ch3 |
| 9 | Sticky partitioner 2.4 (KIP-480); adaptive by broker backlog 3.3 (KIP-794) | M | ch3 |
| 10 | batch.size 16 KiB; linger.ms default 0 before 4.0, 5 ms from 4.0 (KIP-1030) | M | ch3 |
| 11 | v2 format since 0.11 (2017) with KIP-98; 13 header fields totalling 61 B; CRC32C from attributes to end | H | ch3 |
| 12 | v1 per-message overhead 34 B (12 log overhead + 22 record overhead) | M | ch3 |
| 13 | Design doc numbers 600 MB/s vs 100 KB/s, 6 x 7200 rpm SATA RAID-5 | M | ch4 |
| 14 | Kafka does not fsync per message by default (log.flush.interval.messages = Long.MAX_VALUE) | H | ch4 |
| 15 | transferTo/sendfile; zero copy lost under TLS (encryption in JVM) | H | ch4 |
| 16 | replica.lag.time.max.ms 30 s since 2.5 (10 s before); lag-by-messages criterion removed | M | ch5 |
| 17 | Pre-0.11 HW truncation bugs; KIP-101 leader epoch + OffsetsForLeaderEpoch | H | ch5 |
| 18 | acks=all + idempotence default since 3.0 (KIP-679); min.insync.replicas default 1; unclean election off by default since 0.11 | H | ch6 |
| 19 | Jepsen 2013 tested Kafka 0.8 | M | ch6 |
| 20 | offsets.topic.num.partitions 50; coordinator = leader of hash(group.id) partition | H | ch7 |
| 21 | auto-commit every 5 s; max.poll.interval.ms 5 min; session.timeout.ms 45 s since 3.0 | M | ch7 |
| 22 | KIP-429 cooperative in 2.4; KIP-345 static membership; KIP-848 GA for consumers in 4.0 (`group.protocol=consumer`) | M | ch7 |
| 23 | Broker keeps the last 5 batches per producer per partition; max.in.flight <= 5 with idempotence; DUPLICATE_SEQUENCE_NUMBER / OUT_OF_ORDER_SEQUENCE_NUMBER | H | ch8 |
| 24 | Transactions: transactional.id fencing by epoch, __transaction_state, PREPARE_COMMIT, control records, LSO, .txnindex | H | ch8 |
| 25 | min.cleanable.dirty.ratio 0.5; delete.retention.ms 24 h; active segment never cleaned; cleaner map keyed by key hash | H | ch9 |
| 26 | KRaft: KIP-500 2019, production-ready 3.3 (2022), ZooKeeper removed 4.0 (March 2025) | H | ch10 |
| 27 | KIP-405 early access 3.6 (2023), production-ready in a later 3.x | M | ch10 |
| 28 | KIP-932 early access in 4.0 | M | ch10 |
| 29 | WarpStream launched 2023, acquired by Confluent 2024 | M | ch10 |
| 30 | KIP-1150 proposed 2025 by Aiven engineers, under discussion | M | ch10 |

## Labs (6) and what each reproduces

| Lab | Model (`models.js`) | Anchor and check |
|---|---|---|
| ch2 segment + sparse index | `buildLog`, `lookup` (roll when size + batch > segment.bytes; index entry when bytes since last > interval; floor segment, binary search, header scan) | Brute-force: every one of 2,000 offsets found in the right batch; real-scale arithmetic 2^30/2^12 entries |
| ch3 batch bytes + partitioner | `encodeBatch`, `decodeBatch`, `crc32c`, `varint`, `murmur2`, `keyMoves` | CRC32C check value 0xE3069283; varint round trip; murmur2 matches 6 Kafka UtilsTest vectors (from memory, all match); record size derived by hand in the test. **Not done: byte-for-byte comparison with `kafka-dump-log` output.** |
| ch4 copies | `fetchPath` (counting copies per the design doc) | Arithmetic only; labelled "counting, not benchmarking" |
| ch6 replication (central) | `replSim`, `replTable`: one record per tick, followers lag 1 tick, stall from tick 4, ISR drop after 3 ticks, HW = min ISR LEO, acks=all completes with NOT_ENOUGH_REPLICAS_AFTER_APPEND if ISR < min.insync, clean election in replica order | Test enumerates all 810 combinations; invariants: lost ⊆ acked, acks=all + clean never loses, min.insync=2 never loses. Assumptions (tick model, 3-tick lag window) stated in the .take |
| ch8 idempotence | `idemSim` (broker accepts last+1, drops repeats, refuses gaps; retry order) | Every idempotent case clean; non-idempotent lost reply = 1 duplicate; lost request with 5 in flight = 5 - j inversions |
| ch9 compaction | `compact` (key -> last offset over the cleanable range, active segment untouched, tombstone horizon as a switch) | Equals a brute-force reference for all 72 lab settings |

## Concepts (REGISTRY.json: 6 + frontier)

`kafka-partitioned-log-segments` (#ch2; also carries the `kafka 日志压实` / `kafka log compaction` and retention
aliases since compaction has no concept of its own), `kafka-record-batch-producer` (#ch3),
`kafka-page-cache-zero-copy` (#ch4), `kafka-isr-high-watermark` (#ch5), `kafka-consumer-groups-rebalance`
(#ch7), `kafka-idempotence-transactions` (#ch8), `kafka-frontier` (#ch10). All aliases are Kafka-prefixed or
product names (KRaft, KIP-848, __consumer_offsets). `tests/models.cjs` exact-matches every id and alias against
`site-registry.json`, `atlas/data.js` and every other `REGISTRY.json` in the clone: no collision on 2026-12-10.

Proposed edges (from>to:type, chapter): kafka-page-cache-zero-copy>nginx-sendfile-proxy-buffering:related (ch4);
kafka-page-cache-zero-copy>io-stack:builds-on (ch4); kafka-page-cache-zero-copy>copy-or-share:builds-on (ch4);
kafka-partitioned-log-segments>binary-search:uses (ch2); kafka-isr-high-watermark>quorum-replication:contrasts
(ch5); kafka-isr-high-watermark>replication-vs-erasure-coding:related (ch5);
kafka-partitioned-log-segments>pg-wal-full-page-writes:related (ch1, ch4);
kafka-partitioned-log-segments>redis-bgsave-cow-aof:related (ch1, ch4, ch9);
kafka-partitioned-log-segments>hash-chain-tamper-evidence:contrasts (ch1);
kafka-record-batch-producer>hashing:uses (ch3); kafka-page-cache-zero-copy>tcp-congestion-control:related (ch4).

## Convert at registration (plain text now)

- SQLite teardown (`computing/software/how-sqlite-fits-a-database-in-one-file`), ch2 ("another teardown in progress, on SQLite").
- Fundamentals "how machines agree" (E6, `how-machines-agree`, Raft): the `.note`, ch5 and ch10 (e1).
- Fundamentals indexes essay (E5, LSM trees): ch9.
- Teardown T6 etcd (`how-etcd-agrees-on-one-log`): ch10 (e1).

## Checks run (2026-12-10, writer)

- `node scripts/build-pages.cjs computing/software/how-kafka-stores-a-stream`: built, 373 keys/lang, 11 chapters, 21 refs, 56 bound numbers (only the expected draft warning).
- `--check`: OK, outputs match the sources.
- `node computing/software/how-kafka-stores-a-stream/tests/models.cjs`: all checks pass.
- `tests/browser.cjs` (port 18910, own server, third-party requests aborted, zh 1280/390 + en 1280): all pass, no console errors.
- `node tests/google-analytics.cjs`: passes.

Status 2026-12-10 (writer): complete draft in both languages; awaiting the independent reviewer.

Status 2026-12-10 (reviewer, Fable): read cold and checked from memory only (no web page, KIP or source opened, so
the claims table above is still unverified against primary sources). No wrong default, version or KIP number found.
Changes, made in both languages:

- Inline code: the build does not convert Markdown backticks, so all 167 backticked spans per language were shown
  with literal backticks on the page. Every one is now `<code>` in `content.*.md` (0 backticks left, 166 balanced
  pairs per file after the lead rewrite).
- Hero lead: the one-sentence list of all 11 chapters became a five-part path, so the big picture lands sooner.
- ch1: "one leader thread" (zh) / "one leader" (en) became "one leader replica".
- ch2: the scan after the index lookup is "about one index interval plus at most one batch", not "at most 4 KiB".
- ch3: the record has a fixed 1-byte `attributes` field that the text omitted; the 9 bytes are 1 + 8 bytes of varints
  (matches `encodeRecord`).
- ch4: sendfile is zero CPU copies only with a scatter-gather NIC (otherwise one kernel copy remains); said so in the
  text and the Fig. 4 caption. Lab bug: `say.hot` said "with sendfile" in read+write mode too; reworded to be
  mode-neutral. The paragraph after the lab said TLS adds "as much again" in encryption, but the model copies
  1,000 MB/s and encrypts 500 MB/s; now "half as much: copied twice, encrypted once". Lab kept: its counting matches the design doc, and the TLS switch and the cold-reader threshold add
  what Fig. 4 does not show.
- ch6: "45 种全丢" read as "lost everything"; now "every one of the 45 cases loses acknowledged messages".
- ch7: `max.poll.interval.ms` no longer says the coordinator declares the member dead (in the classic protocol the
  client's heartbeat thread leaves the group).
- ch8: producer snapshots are written at segment roll and clean shutdown, not "periodically".
- ch9: the cleaner rewrites the closed segments; the zh sentence about what is cleaned after the active segment
  closes pointed at the tombstone, now at the offset-16 A as in en.
- ch10: KIP-405 production-ready stated as 3.9 (2024); KIP-932 stated as early access 4.0 and preview 4.1, with no
  claim about later status; KIP-1150 status hedged as from memory. The ch10 `.take`, the `.note` and the footer now say
  a second AI reviewed from memory and that checking against sources is still open.

Checks after the edits: build OK (373 keys/lang, 57 bound numbers), `--check` OK, `tests/models.cjs` 131/131,
`tests/browser.cjs` 28/28, `tests/google-analytics.cjs` passes. No number or test changed.

Left open: byte-for-byte comparison with `kafka-dump-log`; the M/L rows of the claims table against primary sources
(most worth a look: #6 warm-section size, #12 v1 overhead, #19, #27 to #30); `ch4.say.cold` shows the same sentence in
TLS mode, which is correct but does not mention encryption.
