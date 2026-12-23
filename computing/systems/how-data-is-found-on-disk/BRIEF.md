# BRIEF: How Database Indexes Work: B-Trees vs LSM Trees (E5, computing-fundamentals series)

Slug `how-data-is-found-on-disk`, computing / systems, stage senior. Brief: `specs/computing-fundamentals-series.md` §3.5, §3.12.
Departures from the plan: (1) write amplification uses Monkey's (T−1)/2 and (T−1)/T per level, not "about T × levels"; RocksDB's estimate
of 33 is given as the contrast. (2) The binary-search trace planned as a ch1 lab is the computed Figure 2, to stay at six labs.
Title changed from the plan's "How One Row Is Found Among a Hundred Million" to the words people search for (WRITER.md §4).

## Sources (opened 2026-12-23 while writing, unless marked)

"PDF text" = the text was extracted and the passage read; "page" = read through a fetch tool that quotes the page.

| # | Claim as stated | Source | How read |
|---|---|---|---|
| 1 | B-tree: 1970 report, 1972 paper; retrieval in log_k of index size; ≥ 50% utilisation | Bayer & McCreight, https://infolab.usc.edu/csci585/Spring2010/den_ar/indexing.pdf ; Acta Informatica 1, 173–189, 1972 (https://link.springer.com/article/10.1007%2FBF00288683, search result only) | PDF text; journal data from search |
| 2 | Yao 1978: fill of random B-trees approaches ln 2 ≈ 69% | Comer, "The Ubiquitous B-Tree", 1979, https://users.cs.utah.edu/~pandey/courses/cs6530/fall24/papers/trees/p121-comer.pdf | PDF text of Comer; **Yao's own paper not opened**. Also reproduced by the fringe recurrence in tests |
| 3 | Seek 8.5 ms, average latency 4.16 ms, 7,200 rpm, manual Rev. B dated February 2009 | Seagate Barracuda 7200.12 manual, https://www.seagate.com/staticfiles/support/disc/manuals/desktop/Barracuda%207200.12/100529369b.pdf | PDF text |
| 4 | 13,000 IOPS QD1 random read (2021) | Samsung 870 EVO data sheet rev 1.1, https://download.semiconductor.samsung.com/resources/data-sheet/Samsung_SSD_870_EVO_Data_Sheet_Rev1.1.pdf | PDF text; 77 µs is 1/13,000 |
| 5 | 22K IOPS QD1; 1,200K at QD32 × 16 threads (1 TB, October 2022) | Samsung 990 PRO data sheet rev 1.0, https://download.semiconductor.samsung.com/resources/data-sheet/Samsung_NVMe_SSD_990_PRO_Datasheet_Rev.1.0_10129514072296.pdf | PDF text; 45 µs is 1/22,000 |
| 6 | InnoDB: 16 KB page; 15/16 full in order, 1/2 to 15/16 at random | https://dev.mysql.com/doc/refman/8.4/en/innodb-physical-structure.html | page |
| 7 | PostgreSQL B-tree fillfactor 90 | https://www.postgresql.org/docs/18/sql-createindex.html | page |
| 8 | Leftmost-column rule; skip scan with few distinct leading values | https://www.postgresql.org/docs/18/indexes-multicolumn.html ; https://dev.mysql.com/doc/refman/8.4/en/multiple-column-indexes.html | page |
| 9 | Covering index may still visit the heap (visibility map) | https://www.postgresql.org/docs/18/indexes-index-only-scans.html | page |
| 10 | random_page_cost 4.0 against seq_page_cost 1.0 | https://www.postgresql.org/docs/18/runtime-config-query.html | page |
| 11 | LSM tree: four authors, 1996, history table with 1,000 inserts a second | O'Neil et al., https://www.cs.umb.edu/~poneil/lsmtree.pdf | PDF text (preprint, "to be published: Acta Informatica"); year, volume 33(4) and pages from the reference lists of 15 and 17 |
| 12 | Bloom's hyphenation example: 500,000 words, 450,000 by rule, 50,000 in the dictionary, 291,200 bits → 84.4% of accesses saved | Bloom 1970, https://www.cs.princeton.edu/courses/archive/spr05/cos598E/bib/p422-bloom.pdf | PDF text, Table I. 5.8 bits per word = 291,200 / 50,000. The modern formula is not attributed to him |
| 13 | 10 bits per key, about 1% | RocksDB Tuning Guide, https://github.com/facebook/rocksdb/wiki/RocksDB-Tuning-Guide ; Monkey | page; PDF text |
| 14 | RUM conjecture | Athanassoulis et al., EDBT 2016, https://openproceedings.org/2016/conf/edbt/paper-12.pdf | PDF text |
| 15 | (T−1)/2 and (T−1)/T merges per level; at most T−1 runs; identical at T = 2 | Dayan et al., Monkey, https://nivdayan.github.io/monkeykeyvaluestore.pdf | PDF text, Eq. 10 and Table |
| 16 | 1 + 2 + 10 + 10 + 10 = 33 | RocksDB Tuning Guide (as 13) | page |
| 17 | Worst space 1.111…; InnoDB pages 1/2–2/3 full; RocksDB half the space of compressed InnoDB, 10–15% of the writes, 10–20% more reads | Dong et al., CIDR 2017, https://www.cidrdb.org/cidr2017/papers/p82-dong-cidr17.pdf | PDF text |
| 18 | shared_buffers 25%, above 40% unlikely to help | https://www.postgresql.org/docs/18/runtime-config-resource.html | page |
| 19 | HDD random I/O over 100 times slower than sequential | Lu et al., WiscKey, https://www.usenix.org/system/files/conference/fast16/fast16-papers-lu.pdf | PDF text |
| 20 | Up to two orders of magnitude lower p99 | Balmau et al., SILK, https://www.usenix.org/system/files/atc19-balmau.pdf | PDF text |
| 21 | Hash index supports only `=` | https://www.postgresql.org/docs/18/hash-index.html | page |
| 22 | Column store design | Stonebraker et al., C-Store, https://www.cs.umd.edu/~abadi/vldb.pdf | PDF text; the 100-column arithmetic is ours |
| 23 | Learned index: up to 70% faster, order of magnitude less memory, read-only in memory | Kraska et al., https://arxiv.org/pdf/1712.01208 | PDF text |
| 24 | Bigtable: mean point-lookup latency −36% | Abu-Libdeh et al., https://arxiv.org/pdf/2012.12501 | PDF text |
| 25 | Eight learned indexes in LSM trees; much memory, small gain | Liu et al., https://arxiv.org/abs/2506.08671 | abstract only |
| 26 | HNSW layers, skip-list likeness | Malkov & Yashunin, https://arxiv.org/pdf/1603.09320 | PDF text |
| 27 | pgvector: approximate search trades recall for speed | https://github.com/pgvector/pgvector | page |
| 28 | S3 small-object latency about 100–200 ms | https://docs.aws.amazon.com/AmazonS3/latest/userguide/optimizing-performance.html | page |
| 29 | SlateDB design, no API guarantee; v0.18.1 on 2026-11-07 | https://github.com/slatedb/slatedb ; https://api.github.com/repos/slatedb/slatedb/releases | page |
| 30 | S3 Vectors, 2 December 2025, 2 billion vectors per index, latencies | https://aws.amazon.com/about-aws/whats-new/2025/12/amazon-s3-vectors-generally-available | page |

| 31 | Worst space: O(T) tiering, O(1/T) leveling, higher if the last level is not full | Dayan & Idreos, Dostoevsky, SIGMOD 2018, https://nivdayan.github.io/dostoevsky.pdf (section "Analyzing Space-Amplification") | PDF text (reviewer) |
| 32 | Per-level cost is the fanout at worst, usually less; trivial move; major compaction at 200% estimated extra space by default | RocksDB wiki: Compaction, Compaction-Trivial-Move, Universal-Compaction, Tuning Guide | page source (reviewer) |
| 33 | InnoDB secondary index stores the primary key; midpoint insertion at 3/8 | MySQL 8.4 manual: innodb-index-types, innodb-buffer-pool | page (reviewer) |
| 34 | Skip scan in MySQL 8.4, SQLite, PostgreSQL 18 | MySQL range-optimization; https://www.sqlite.org/optoverview.html ; PostgreSQL 18 release notes | page (reviewer) |
| 35 | Column storage in ClickHouse, BigQuery, Redshift | their documentation (clickhouse.com/docs/intro, BigQuery storage_overview, Redshift c_columnar_storage_disk_mem_mgmnt) | page (reviewer) |

Our own arithmetic, labelled so on the page: the tiered figure of nearly 10 times (999 stored batches / 100 live). The growth rule is row 31. PostgreSQL and MySQL pages were read through a fetch tool.

The three general statements the writer flagged now name products and are sourced (rows 32, 33, 35; PostgreSQL's ring is on the site's own page).

Left out because not opened or not confirmed: Micron 7500 latency, Exos X24 (its figure is at queue depth 16, not a latency),
learned-index papers seen only as search hits, any throughput comparison between products.

## Models (toys; the page says that sizes and workloads are our choice)

- Fig. 2 probe trace: exact; test re-implements the search recursively.
- L1 height (ch2): exact arithmetic; tests use the smallest h with fan^h ≥ rows and trees really built.
- L2 splits (ch3): real B+ tree; tests check invariants, and fill against a fringe recurrence (no tree) and ln 2.
- L3 composite index (ch4): 100,000 seeded rows; tests filter the table directly and check distinct pages by the occupancy formula.
- L4 bench (ch5, reused in ch6–8): B+ tree with an LRU pool against an LSM tree, 40,000 rows of 64 bytes, 64 pages of memory each;
  filters and fences are charged to the LSM side. Tests compare both with a Map (overwrites, absent keys), the pool with a naive
  list, and B+ tree I/O with the uniform-access closed form. Not modelled, and said on the page: WAL, merge buffers, merge time, trivial moves.
- L5 Bloom filter (ch6): really built; tests use an exact occupancy recurrence.
- L6 leveling against tiering (ch7): Monkey's formulas; tests check them against a base-T counter and the L4 engine with unique keys.
  A level holds T−1 batches and the T-th merges straight down, which is why T = 2 coincides.
  L full levels plus the batch in memory hold T^L batches, so 1,000 batches at T = 10 are three levels (Monkey Eq. 1 agrees).

## Concepts (5 + frontier)

`b-tree-fanout` (ch2), `composite-covering-index` (ch4), `lsm-tree-compaction` (ch5), `bloom-filter` (ch6),
`rum-amplification-tradeoff` (ch7), `storage-engine-frontier` (ch10). Ids and aliases exact-matched against site-registry.json and every
REGISTRY.json in this clone. Alias 误报率 is owned by another page, so 布隆过滤器误报率 is used.

## Proposed edges (from > to : type, chapter)

binary-search > b-tree-fanout : foundation (ch1–2); exp-log > b-tree-fanout : foundation (ch1–2); hdd-seek-rotation-latency > b-tree-fanout : foundation (ch1);
b-tree-fanout > composite-covering-index : foundation (ch4); b-tree-fanout > pg-nbtree-lehman-yao : application (ch3);
redis-zset-skiplist <> b-tree-fanout : contrast (ch2); sorting-algorithms > lsm-tree-compaction : foundation (ch5);
write-ahead-log-recovery > lsm-tree-compaction : foundation (ch5); flash-translation-layer-gc <> lsm-tree-compaction : analogy (ch5);
b-tree-fanout <> lsm-tree-compaction : contrast (ch5); hashing > bloom-filter : foundation (ch6); bloom-filter > lsm-tree-compaction : application (ch6);
lsm-tree-compaction > rum-amplification-tradeoff : foundation (ch7); ssd-write-amplification-trim <> rum-amplification-tradeoff : analogy (ch9).
Dropped by the reviewer: page-replacement > pg-shared-buffers-clock (neither end is a concept of this page).

## Pages that should link back here

`binary-search`, `hashing`, `how-postgresql-runs-a-query` (ch2, ch7), `how-sqlite-fits-a-database-in-one-file` (ch4), `how-kafka-stores-a-stream` (ch4),
`what-a-drive-is-made-of` (ch6). At registration also link E3 (file systems, its log-structured chapter) both ways once it is live;
E3 is not named on this page.

Status 2026-12-23 (writer): done, awaiting review. Build --check, model tests, browser test and canvas sweep pass. Not registered; no git writes.

Status 2026-12-23 (reviewer): READY for registration. Corrected: ch7 level count at the 1,000 boundary (4 levels to 3) and the "levels full" condition on
the space figures; table addresses in InnoDB and SQLite; skip scan is not new; general statements replaced by named, sourced products. Added everyday cases
(ch9 to ch11), limit notes (ch10, ch11) and Figure 12. Not opened: Yao 1978 and the 1972 B-tree paper (citations checked with Crossref). Sources 3 to 5, 11,
12, 14, 19, 20, 23 to 28 were not reopened by the reviewer.
Verified-By: independent reviewer (claude-opus-5-6): cold read zh and en, ch7 formulas against the papers, lab numbers re-derived with a separate script, build, model and browser tests

## Status 2026-12-23 (registrar)

Registered as computing/systems, stage senior. All 14 proposed edges added after checking each against its chapter (contrast and analogy
become the atlas type connection). Back-links added on binary-search, hashing, how-postgresql-runs-a-query (ch2, ch7),
how-sqlite-fits-a-database-in-one-file (ch4), how-kafka-stores-a-stream (ch4) and what-a-drive-is-made-of (ch6).
Still open: links to and from the file-systems essay (E3) once that one is live.
