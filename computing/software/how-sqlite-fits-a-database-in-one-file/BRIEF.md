# BRIEF: How SQLite Fits a Whole Database in One File (T1, software-teardown series)

Slug `how-sqlite-fits-a-database-in-one-file`, computing / software, stage university. Written 2026-12-10 under the user's "output first, no deep research" rule: from the writer's own knowledge, cross-checked against the local sqlite3 binary, with uncertain items softened or left out.

## Sources

- sqlite.org: `fileformat2.html` (header, pages, cells, varints, serial types, overflow formulas), `atomiccommit.html`, `wal.html` (frames, checksums, wal-index, checkpoints, starvation, NORMAL durability), `lockingv3.html`, `howtocorrupt.html`, `testing.html`, `arch.html`, `opcode.html`, `queryplanner-ng.html`, `datatype3.html`. Cited from memory, not re-fetched.
- Source files, by name and function only, not opened at a release tag: `btree.c` (`balance`, `balance_deeper`, `balance_quick`, `balance_nonroot`), `pager.c`, `wal.c`, `vdbe.c` (`sqlite3VdbeExec`), `where.c`, `os_unix.c`.
- Binary: `/usr/bin/sqlite3` 3.54.0 shipped with macOS (built 2026-04-09). **It reserves 12 bytes per page**, unlike the stock 0; the models take `reserved` as a parameter. `tools/crosscheck.cjs` (needs sqlite3; temp dir removed in `finally`) last ran at 156/156: whole files byte for byte for 0–120 rows, overflow cases, dbstat leaf and interior counts for 1k/20k/200k rows, four EXPLAIN listings and results, plan switch, a real WAL's checksums, defaults.
- Fixtures in `tests/fixtures/` are real files from that binary, so `tests/models.cjs` runs without sqlite3.

## Unverified (softened in the text)

Test-suite ratio (said only as "hundreds of times"); frontier dates and versions (ch10 says written from memory); the Hipp origin story (cut to one sentence); the `pager.c` comment about the two journal syncs ("按源码注释的说法"); journal per-page checksum detail; whether unlinking the journal is durable (model treats it as possibly lost); planner cost internals (not described); Turso/Limbo naming and claims (labelled vendor claims); begin-concurrent / wal2 / HC-tree status (said to be unreleased branches).

## Convert at registration

- Fundamentals series owns the generic concepts. When E3 (file systems / fsync), E4 (transactions, the write-ahead idea) and E5 (data on disk, B-tree fan-out) are live, turn the plain-text mentions in ch1 note, ch4 (fan-out paragraph), ch6 take and ch7 into links.
- Concepts in `REGISTRY.json` are all `sqlite-*`, aliases product-prefixed; `tests/models.cjs` checks they collide with no alias or title in `site-registry.json`.

## Proposed edges

block-device-lba-sectors → sqlite-rollback-journal-atomic-commit (foundation); io-stack → sqlite-rollback-journal-atomic-commit (foundation); binary-search → sqlite-file-format-pages (foundation); pg-nbtree-lehman-yao ↔ sqlite-btree-cells (contrast: single writer needs no right links); pg-wal-full-page-writes ↔ sqlite-rollback-journal-atomic-commit (contrast redo vs undo); pg-mvcc-snapshot ↔ sqlite-wal-checkpoint (row versions vs frame snapshots); v8-ignition-bytecode ↔ sqlite-vdbe-bytecode (accumulator vs register machine); fork-copy-on-write → sqlite-wal-checkpoint (shared mmap for -shm); hashing → sqlite-wal-checkpoint (wal-index hash); redis-bgsave-cow-aof ↔ sqlite-wal-checkpoint (append-only logs).

## Status 2026-12-10 (writer)

Draft complete, zh + en, 11 chapters, 5 labs, 8 generated diagrams. Not registered (no `status: live`). Checks: build + `--check` OK, `tests/models.cjs`, `tests/browser.cjs` (port 18909), `tests/google-analytics.cjs` pass. Awaiting Fable review and lead commit.

## Status 2026-12-10 (reviewer, Fable)

Read cold in zh and en, checked against the reviewer's own knowledge (no re-fetching). Verdict: sound; the layer picture lands in ch1. Changes, same in both languages, all inside existing paragraphs (430 keys/lang unchanged):

- ch4 body + take: random inserts no longer said to leave pages "about half full" with "nearly double" the leaves (`balance_nonroot()` spreads over up to three siblings); now "partly full, noticeably more leaves", no number.
- ch9: "three independent harnesses" → "several", dbsqlfuzz named with the other three.
- ch6: the text's "steps 5 and 6" clashed with its own 5-step list (where step 5 is the commit); now names the actions ("write database page A / B"). Added that `synchronous=EXTRA` syncs the directory after the journal is deleted.
- ch7: zh and en now say the same thing about a lying drive under WAL (committed data can be lost; torn too once a checkpoint starts copying, as the model shows); autocheckpoint fires at 1000 pages, not above; both WAL magics in `<code>` in en.
- ch2: change counter qualified to rollback-journal mode; sqlite_schema's old name sqlite_master; freeblocks and fragment bytes explained in one clause.
- ch4 law: WITHOUT ROWID tables noted as the exception. ch11: "rollback journal with FULL".
- Trimmed a few duplicated asides (file list in the hero note, repeated crosscheck mentions) to keep content.zh.md under the 32,000-character test cap (now 31,997; any further zh addition needs a matching cut).

Checks after edits: build + `--check` OK; `tests/models.cjs` 263/263; `tools/crosscheck.cjs` 156/156 against 3.54.0; `tests/browser.cjs` 37/37 (port 18928). No test changed. Left for the lead: `page.json` provenanceNote still says "independent review pending"; not registered; no git writes.
