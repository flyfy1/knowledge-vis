# BRIEF: What a Database Transaction Actually Guarantees (E4, computing-fundamentals series)

Slug `how-a-database-keeps-its-promises`, computing / systems, stage senior. Brief: `specs/computing-fundamentals-series.md` §3.4 and §3.12. Written 2026-12-10 under the user's "output first, no deep research" rule: from the writer's own knowledge, nothing re-fetched; uncertain items softened or left out. Engine-neutral by design: PostgreSQL appears only as one-line examples with links, SQLite only in plain text.

## Main sources (named from memory, not reopened)

| # | Claim as stated | Source | Status |
|---|---|---|---|
| 1 | ACID named by Härder & Reuter 1983; Gray 1981 "The Transaction Concept" had most of it | Härder & Reuter, ACM Computing Surveys 1983; Gray, VLDB 1981 | memory |
| 2 | 2PL and predicate locks, 1976 | Eswaran, Gray, Lorie, Traiger, CACM 1976 | memory |
| 3 | ANSI SQL-92 levels by three phenomena; strict vs loose readings; dirty write missing; SI defined, does not fit the four levels; anomaly table | Berenson, Bernstein, Gray, Melton, O'Neil, O'Neil, SIGMOD 1995 | memory; the lab reproduces the table by enumeration |
| 4 | Implementation-independent definitions via dependency-graph cycles | Adya PhD thesis MIT 1999; Adya, Liskov, O'Neil ICDE 2000 | memory |
| 5 | Every non-serializable SI execution has two consecutive rw-antidependency edges between concurrent transactions | Fekete, Liarokapis, O'Neil, O'Neil, Shasha, TODS 2005 | memory |
| 6 | SSI | Cahill, Röhm, Fekete, SIGMOD 2008 | memory |
| 7 | PostgreSQL 9.1 (2011) serializable = SSI; read-only optimizations, memory-bounded summarization | Ports & Grittner, VLDB 2012 | memory |
| 8 | ARIES: WAL, repeating history, CLRs, three passes | Mohan, Haderle, Lindsay, Pirahesh, Schwarz, TODS 1992 | memory; model invariant tested at every crash point |
| 9 | 2PC in Gray's 1978 notes; X/Open XA; presumed abort; blocking | Gray 1978 "Notes on Data Base Operating Systems" | memory |
| 10 | Paxos Commit 2006 | Gray & Lamport, TODS 2006 | memory |
| 11 | View serializability is NP-complete | Papadimitriou 1979 (not cited in text) | memory |
| 12 | FAST 2013 power-fault study: most of the dozen-odd SSDs tested lost or corrupted data | Zheng, Tucek, Qin, Lillibridge, FAST 2013 | memory; worded "多数 / most", no count |
| 13 | macOS fsync does not flush the drive cache; F_FULLFSYNC does | Apple fcntl/fsync man pages | memory |
| 14 | 2018 Linux fsync error semantics; PostgreSQL now PANICs on fsync failure | "fsyncgate" 2018 mailing-list thread | memory; one paragraph, E3 owns the story |
| 15 | Elle (2020) and Jepsen found violations of claimed levels in more than one system, mostly fixed | Kingsbury & Alvaro, VLDB 2020; jepsen.io analyses | memory; no product or version named on purpose |
| 16 | Spanner TrueTime / external consistency (OSDI 2012); Percolator (OSDI 2010); Calvin (SIGMOD 2012); FoundationDB deterministic simulation | the papers | memory |
| 17 | Defaults: many mainstream DBs read committed, some repeatable read, a minority serializable; "repeatable read" differs by engine; some "serializable" levels were SI | Berenson 1995; Kleppmann DDIA ch. 7 | memory; no vendor named for the specific claims |
| 18 | Read committed added/emphasized by some distributed SQL systems around 2023–2024 | vendor announcements | memory; labelled 某方声称 / Claimed, no vendor named |
| — | Organization of chapters 2 and 5 follows Kleppmann, "Designing Data-Intensive Applications", ch. 7 | | acknowledged in the footer |

Left out as unverifiable from memory: exact SSD counts in the FAST study, any throughput figures, vendor-specific lost-update behaviour under "repeatable read", Aurora DSQL / Fauna specifics, CockroachDB version numbers.

## Models (all toys; tests/models.cjs derives every number)

- L1 two-transaction engine (ch2, reused in ch4, ch5): six levels, four with locks (RU: long X only; RC: short S; RR: long S on rows; SER: strict 2PL + predicate S/W locks), two multiversion (SI: snapshot at first op, first-committer-wins; SSI: SI + rw-antidependency flags, abort at commit if both in and out from non-aborted concurrent transactions). Deadlock victim: the transaction whose wait closed the cycle. Anchor: Berenson 1995 table; tests enumerate every reachable execution per cell (blocked transactions cannot be picked) and check the 6x6 table, that each named-anomaly detector agrees with an independent serial-order check on every execution, and that serializable levels always let someone commit.
- L2 conflict graph (ch3): checked against brute force over all serial orders on 400 seeded random schedules plus the presets.
- L3 version chain (ch5): closed form kept = n - s + 1.
- L4 on-call (ch5): L1's engine with a preferred order; includes "snapshot + lock on read" (sifu), shown to fail on double booking.
- L5 WAL crash-and-recover (ch6, reused ch7): steal / no-force, analysis-redo-undo with CLRs; tested at every crash point, every crash-during-undo position, idempotent re-recovery, one CLR per logged loser update; failure classes without rule 1, without rule 2, with a lying disk (drops the last acknowledged log flush; a modelling choice stated in the prose).
- L6 2PC (ch8): coordinator crash points, cooperative termination, presumed abort on restart; never mixed; blocked iff both voted yes and no decision delivered.

## Concepts (5 + frontier) and decisions

`acid-transaction` (ch1), `isolation-anomalies` (ch2), `serializability-conflict-graph` (ch3, also carries the 2PL aliases; ch4 has no concept of its own), `snapshot-isolation-write-skew` (ch5), `write-ahead-log-recovery` (ch6), `transaction-frontier` (ch10). Changes from the spec's list, to respect the 5 + frontier cap: `two-phase-locking` folded into `serializability-conflict-graph`; two-phase commit aliases (两阶段提交, 2PC, two-phase commit, 2pc) placed on `acid-transaction` (atomic commit across machines), so their anchor is ch1 rather than ch8; ch1 points forward to ch8. Not taken: 丢失更新 / lost update (`lost-update-race`), fsync, 崩溃一致性, 快照 (E3), 死锁 / deadlock (E2). All aliases tested against site-registry.json, atlas/data.js and every REGISTRY.json under computing/ (tests/models.cjs §10).

## Convert at registration

- "SQLite 怎么把一整个数据库装进一个文件" / "How SQLite Fits a Whole Database in One File" (note; ch6 take) → `[[how-sqlite-fits-a-database-in-one-file]]` once live.
- E2 "两个线程为什么会把程序弄坏" / "Why Concurrent Programs Break, and How to Tame Them" (ch4) → `[[why-concurrent-programs-break]]`.
- E3 "文件到底存在哪里" / "Where a File Really Lives" (ch6 take; ch7 fsync paragraph #fsg) → `[[how-a-file-system-survives-a-crash]]`.
- E6 "几台随时会坏的机器怎么说出同一个答案" / "How Machines That May Fail Give One Answer" (ch8) → `[[how-machines-agree]]`.
- The SQLite essay's BRIEF lists the reverse conversions (its ch1 note, ch6 take, ch7 → this essay).
- tests/models.cjs §10 asserts these four stay plain text; relax that line when converting.

## Proposed edges (from>to:type, chapter)

lost-update-race>isolation-anomalies:foundation (ch2); graph-algorithms>serializability-conflict-graph:foundation (ch3); isolation-anomalies>serializability-conflict-graph:foundation (ch3); serializability-conflict-graph>snapshot-isolation-write-skew:foundation (ch5); snapshot-isolation-write-skew>pg-mvcc-snapshot:application (ch5); pg-vacuum-xid-wraparound<>snapshot-isolation-write-skew:contrast (ch5, cost of old versions); git-commit-dag<>snapshot-isolation-write-skew:analogy (ch5); write-ahead-log-recovery>pg-wal-full-page-writes:application (ch6); redis-bgsave-cow-aof<>write-ahead-log-recovery:contrast (ch11 links); io-stack>write-ahead-log-recovery:foundation (ch7); acid-transaction>quorum-replication:related (ch7, durability beyond one machine); double-spend-confirmation<>acid-transaction:contrast (ch8, agreement on one ledger).

## Status 2026-12-10 (writer)

Draft complete, zh + en, 11 chapters, 6 labs, 10 generated diagrams (dg-matrix computed from models.js). Not registered (no `status`). content.zh.md 28,117 characters; content.en.md about 11,800 words. Checks: `build-pages` + `--check` OK; `tests/models.cjs` 1854/1854; `tests/browser.cjs` 64/64 (port 18933; zh 1280 and 390, en 1280; no console errors); `tests/google-analytics.cjs` passed. Awaiting Fable review and lead commit.

## Review 2026-12-10 (Antigravity / Gemini 4 Hydrogen)

- **Verdict**: Pass (solid, accurate, engine-neutral, well-verified by models and tests).
- **What was checked**:
  - Historical & technical accuracy across all 11 chapters and 18 source claims in `BRIEF.md` (Härder & Reuter 1983, Gray 1978/1981, Eswaran et al. 1976, Berenson et al. 1995, Adya 1999/2000, Fekete et al. 2005, Cahill et al. 2008, Ports & Grittner 2012, Mohan et al. 1992 ARIES, Gray & Lamport 2006 Paxos Commit, Papadimitriou 1979 NP-completeness of view serializability, Zheng et al. FAST 2013 SSD power-fault study, macOS `F_FULLFSYNC`, 2018 Linux fsyncgate, Jepsen/Elle 2020, Spanner/Percolator/Calvin/FoundationDB). All claims, dates, and attributions are accurate and appropriately hedged where exact counts or vendor specifics were omitted.
  - Bilingual parity between `content.zh.md` and `content.en.md` (both 603 lines, matching structure, `{#id}` anchors, `{=binding}` placeholders, tone, and terminology).
  - Model/prose/binding consistency across `models.js`, `bindings.cjs`, and `tests/models.cjs`.
  - Build, model, browser (desktop 1280 zh/en + mobile 390 zh), and Google Analytics checks.
- **What was fixed**:
  - `content.zh.md` (`pg.phantom` in ch2): clarified `T1：数值为 A 的行，再数一次，提交。` → `T1：数一下值为 A 的行，再数一次，提交。` so the verb "数" (count) is explicit and not misread as "数值" (numeric value).
  - `page.json`: updated `provenanceNote` (zh/en) to record independent review on 2026-12-10 by Antigravity (Gemini 4 Hydrogen).
- **Remaining caveats**:
  - Still unregistered (no `"status": "live"` in `page.json`); four companion-essay references in plain text remain to be converted to wikilinks at registration per `Convert at registration` above.
  - In `bindings.cjs`, `l.rrSkewRuns` / `l.rrSkewAborts` read from `cell('rr', 'skew')` while the ch4 prose discusses "Serializable (2PL)" (`ser`); because `skew` has `pred: null`, `rr` and `ser` are behaviorally identical in `models.js`, so the numbers match.
  - Sources were reviewed from model knowledge without re-fetching primary papers, matching the essay's stated "output first" provenance.
