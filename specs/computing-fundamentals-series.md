# Computing fundamentals series (计算机基础 · 横向扩展) — design

Designer: Claude Code (claude-fable-5-2), 2026-12-10. Status: plan only; no essay written, no site file touched.
Angle 2 of three (owner request 2026-12-10): widen the computer-science fundamentals. Angle 1 owns the ladder
bits → gates → CPU → computability → complexity; angle 3 owns tear-downs of named software. This series is about
**concepts, not products**: a product appears only as a one-line example and a link.

Compact by instruction (lead, 2026-12-10: writing comes first). House style, length, lab rules, files, review
gate and registration are **`specs/child-development-series.md` §1 and §5**, unchanged, with two substitutions:

- The mandatory "which findings held up" ledger chapter becomes **"what this costs, and where it breaks"**
  (the trade-off the mechanism buys and the published failures or measurements that show its edge).
- The last chapter is **"下次遇到时怎么判断"** (a usable checklist), not registered as a concept.
- A lab's anchor is an RFC, a paper, or a simulation with an exact known answer that `tests/models.cjs` derives.
  If the anchor does not say what this file assumes, the lab becomes a schematic diagram or is cut.

Nothing below was checked against the primary sources: papers and RFCs are named from the designer's memory as
pointers. **The writer opens each one before using a number.** Existing atlas ids were checked against
`atlas/data.js` and `site-registry.json` in this clone on 2026-12-10 (see §4).

---

## 1. Gap map

"existing" = live page that already teaches it; link, do not re-teach. Paths are under the site root.

| Area | Existing (link) | Missing | Proposed |
|---|---|---|---|
| **OS: memory** | `computing/systems/how-virtual-memory-works` (paging, TLB, faults, replacement, CoW) | nothing | — |
| **OS: kernel boundary, I/O** | `computing/systems/how-the-os-talks-to-hardware` (privilege, system call and its cost, interrupts, epoll/io_uring); `how-a-computer-boots` | nothing | — |
| **OS: processes, threads, scheduling** | only fragments: `context-switch-tlb`, container CPU throttling, React/GPU/USB "scheduling" in product senses | what a process and a thread are, who runs next and why, MLFQ, fair share, priority inversion | **E1** |
| **OS: concurrency, locks, deadlock** | `computing/systems/how-cores-share-memory` (hardware level: coherence, lost update, atomic instructions, spinlock scaling, memory ordering) | everything above the instruction: mutex and sleeping, condition variables, deadlock, lock-free and ABA, linearizability, message passing | **E2** |
| **OS: file systems** | devices only: `what-a-drive-is-made-of`, `why-nvme-is-fast`, `storage-over-a-network` (block/file/object); overlayfs in the containers essay | inodes and directories, allocation, page cache and fsync, crash consistency (journal, CoW, log-structured) | **E3** |
| **Databases: theory** | products: `computing/software/how-postgresql-runs-a-query` (its MVCC, WAL, nbtree, planner), `how-redis-answers-in-microseconds` | transactions and isolation as a theory (anomalies, serializability, 2PL against snapshot isolation, recovery); index structures compared (B-tree against LSM, Bloom filters, the read/write/space trade) | **E4, E5** |
| **Distributed systems** | `computing/systems/distributed-systems` (a short lesson, one concept: quorum replication); `how-a-blockchain-agrees` (PoW, PoS/BFT); replication against erasure coding in `storage-over-a-network` | time and ordering, FLP, crash-fault consensus (Paxos/Raft), state-machine replication, CAP/PACELC | **E6** |
| **Programming-language ideas** | products: `how-v8-runs-javascript` (one GC chapter, hidden classes, JIT), `how-llvm-compiles-your-code` (SSA, passes, UB) | memory management as a design space (stack/heap, refcount, tracing, generational, ownership); type systems; closures and evaluation | **E7**; types queued |
| **Networking** | `computing/systems/tcp-congestion` (short lesson); `how-a-nic-moves-packets`; `tech/networks/how-much-a-wire-can-carry` (Shannon, coding); **`tech/networks/how-a-web-page-arrives`: a finished but unreviewed, unregistered draft** covering DNS resolution, packets, link-state routing, queue loss, ARQ, Reno, DH and the latency budget | between networks: addressing, longest-prefix match, BGP and policy, NAT, IPv6; application transport: HTTP/1.1 → 2 → 3, head-of-line blocking, TLS 1.3 handshake, QUIC | **E8, E9**. DNS and intra-domain routing are *not* proposed: the draft owns them |
| **Security** | crypto is well covered: `a-secret-in-public` (DH, RSA signatures, ECC, certificates, post-quantum), `rsa-encryption`, `algorithms/hashing`, `how-to-crack-an-encrypted-image`, `spectre` in `how-a-cpu-guesses-ahead` | how software is actually broken: memory corruption and its mitigations, injection, password storage, sessions | **E10** |
| **Data structures** | `algorithms/hashing`, `sorting`, `binary-search`, `graph-algorithms`, `shortest-path`, `recursion-divide`, `pagerank`; skip list and rehashing inside the Redis essay | balanced trees, heaps, tries; probabilistic sketches (Bloom, HyperLogLog, count-min) | B-tree, LSM and Bloom go in E5; the rest queued (§3.11) |
| **Compression** | `tech/networks/how-much-a-wire-can-carry` ch1–2 (Huffman, arithmetic coding, compression as prediction); `inside-a-phone` (predictive compression) | dictionary methods (LZ77, DEFLATE, zstd), image/video transform coding | queued |
| **ML, quantum, graphics, hardware buses** | 12 + 1 + 2 + about 20 live pages | out of this angle's scope; LLM pretraining is with another writer | — |

**Recommendation outside this series:** review and register `tech/networks/how-a-web-page-arrives`. It is the
missing networking overview, it is already written, and E8 and E9 are designed to start where it stops.

---

## 2. Placement

All ten go in **`computing/systems/<slug>/`**, the existing subtopic (31 live pages), stage `senior`, layout
`essay`, atlas region `computing`. No new category or subtopic row, so no shared-file change beyond the normal
registration. If angle 1 opens a new subtopic for foundations, the lead may move E5 and E7 there; nothing in
the briefs depends on the folder. Kicker: 计算 · 系统 · 一篇可以动手的长文.

**Atlas index budget.** `atlas/atlas-index.js` is 148,953 bytes of 160,000 (about 11 KB free). This series as
briefed registers 69 concepts (at most 6 + a frontier concept each), about 7–9 KB. The child-development series
plans 68 concepts on the same 11 KB, angle 1 plans 55 and angle 3 plans 70: about 260 concepts, roughly 30 KB,
against 11 KB free. **The four series cannot fit.** Four wave 1s together are about 80 concepts, roughly 10 KB:
that alone nearly fills the index. The lead must compress the index or raise the limit before the wave-1
registrations finish, not before wave 2. This plan does neither.

---

## 3. The essays, in priority order

Order = how foundational the idea is × how much is missing today. `+id` = new concept (collision-checked, §4).
Chapter ladders are a planning pass; a writer may reorder or merge and reports why.

### 3.1 E1 · `how-an-os-shares-a-cpu`

**一颗 CPU 怎么同时跑一百个程序 / How One CPU Runs a Hundred Programs at Once.**

One question: 机器只有几颗核，却有几百个程序都觉得自己在独占 CPU。谁决定下一个轮到谁，凭什么？

1. 进程是什么：一份运行中的程序 = 地址空间 + 寄存器 + 打开的文件；线程是共享地址空间的多条执行流。(`+process-thread-model`)
2. 抢回 CPU：时钟中断与上下文切换；直接代价（保存恢复）和间接代价（缓存、TLB 变冷）。(`+context-switch-cost`)
3. 先来先服务的车队效应；最短作业优先为什么让平均周转时间最小，却需要预知未来。(`+scheduling-turnaround-response`)
4. 时间片轮转：响应时间换周转时间；时间片取多长。
5. 不知道作业多长怎么办：多级反馈队列，用过去猜未来；防饿死的提权和防作弊的记账。(`+multilevel-feedback-queue`)
6. 按份额分：彩票调度、步长调度、虚拟运行时间（CFS 的想法）到 EEVDF。(`+proportional-share-scheduling`)
7. 优先级反转：低优先级握着锁，中优先级插队，高优先级饿死；优先级继承。火星探路者 1997 的重启。(`+priority-inversion`)
8. 多核：每核一条队列、负载均衡、缓存亲和性、工作窃取。（不单独登记概念）
9. 代价与边界：没有一种策略同时赢下吞吐、响应和公平；尾延迟。
10. 前沿：EEVDF 进入 Linux（2023）、sched_ext 用 eBPF 写调度器、大小核调度。日期和来源逐条标注。(`+scheduling-frontier`)
11. 下次遇到时怎么判断：机器"卡"是 CPU 不够、在等 I/O，还是调度延迟。

Labs:
- **L1 (central) 调度器对比台**: one fixed job set, policies FCFS / SJF / STCF / RR(q) / MLFQ; Gantt chart, mean turnaround and response. Anchor: the worked examples in OSTEP ch. 7–8 (Arpaci-Dusseau), whose answers are exact; tests derive them from the simulator, including the proof case that SJF is optimal for simultaneous arrivals (brute force over all orders).
- **L2 份额调度**: lottery against stride against virtual-runtime for tickets 3:2:1; share error over time. Anchor: Waldspurger & Weihl 1994 (lottery) and 1995 (stride): stride's error is bounded by one quantum, lottery's shrinks as 1/√n; tests pin both.
- **L3 优先级反转**: three tasks and one lock, with and without priority inheritance; blocking time of the high task. Anchor: Sha, Rajkumar & Lehoczky 1990; exact timeline.

Must link: `system-call`, `interrupt-handling`, `privilege-levels`, `context-switch-tlb`, `why-virtual-addresses`, `fork-copy-on-write`, `cache-levels-why`, `memory-wall-littles-law`, `poisson-process`, `container-cgroups-cpu-throttling`, `numa-two-socket`, `amdahl-gustafson-bus-cap`.
Aliases owned: 进程, 线程, 进程和线程的区别, 调度, 时间片, 上下文切换, 优先级反转, CFS, EEVDF, 饿死; process, thread, scheduler, time slice, context switch, priority inversion. Not taken: 上下文切换 tlb (`context-switch-tlb`), 协程 and async (E2), 竞态条件 (`lost-update-race`).

### 3.2 E2 · `why-concurrent-programs-break`

**两个线程为什么会把程序弄坏，又怎么管住它们 / Why Concurrent Programs Break, and How to Tame Them.**

One question: 同一段代码单独跑永远对，两个线程一起跑偶尔错。错从哪来，锁到底保证了什么，锁本身又带来什么麻烦？

1. 交错：n 步的两个线程有 C(2n, n) 种执行顺序，测试只碰到其中几种。三句话回顾丢失更新并链接 `lost-update-race`。
2. 临界区与互斥锁：互斥、前进、有限等待三条要求；Peterson 算法为什么对；自旋还是睡眠（链接 `spinlock-scaling`）。(`+mutex-critical-section`)
3. 等一个条件：条件变量与信号量；生产者–消费者；为什么必须在循环里重查条件。(`+condition-variable-semaphore`)
4. 死锁：四个必要条件；资源分配图里的环；哲学家就餐；锁排序为什么够用。(`+deadlock-four-conditions`)
5. 不用锁：比较并交换的重试循环，ABA 问题，内存回收为什么难。(`+lock-free-cas-aba`)
6. "正确"是什么意思：线性一致性，把并发历史排成一条合法的顺序历史。(`+linearizability`)
7. 换一种思路：不共享内存而传消息。CSP 通道、actor、事件循环与 async/await；各自把问题搬到了哪里。(`+message-passing-csp-actors`)
8. 代价与边界：锁的粒度与 Amdahl；锁护送；为什么"加把大锁"常常是对的。
9. 前沿：Rust 的 Send/Sync 在编译期排除数据竞争、结构化并发、确定性模拟测试、模型检查（TLA+）进入工业。(`+concurrency-frontier`)
10. 下次遇到时怎么判断。

Labs:
- **L1 (central) 交错枚举器**: two threads of a few atomic steps (read, add, write, lock, unlock); the model checker enumerates every interleaving and reports how many end wrong. Anchor: exact count C(2n, n) and exact bad-outcome counts by enumeration; the reader adds a lock and the count goes to zero.
- **L2 哲学家就餐**: N philosophers as a Markov chain over states; probability of deadlock by step t, then with ordered forks (provably zero). Anchor: Dijkstra's problem; reachable-state graph searched exhaustively in tests.
- **L3 线性一致性检查**: a small history of overlapping operations on a register or queue; the reader drags linearization points, the checker says whether any legal order exists. Anchor: the example histories in Herlihy & Wing 1990.

Must link: `lost-update-race`, `atomic-instructions`, `spinlock-scaling`, `contended-cache-line`, `false-sharing`, `sequential-consistency-store-buffer`, `tso-weak-ordering-fences`, `markov-chains`, `amdahl-gustafson-bus-cap`, `redis-event-loop`, `nginx-c10k-architecture`, `v8-eventloop-microtasks`, `epoll-io-uring`, `graph-algorithms` (cycle detection).
Aliases owned: 互斥锁, 临界区, 信号量, 条件变量, 死锁, 哲学家就餐, 无锁, CAS, ABA 问题, 线性一致性, 协程, actor 模型, async await, 线程安全; mutex, semaphore, deadlock, lock-free, compare-and-swap, linearizability, coroutine, thread safety. Not taken: 竞态条件, 自旋锁, 原子指令, 内存序 (all `how-cores-share-memory`); 万向节死锁 (`quaternion-slerp`).
Ownership with E1: E1 owns priority inversion; E2 mentions it in one sentence.

### 3.3 E3 · `how-a-file-system-survives-a-crash`

**文件到底存在哪里，断电时为什么不会全丢 / Where a File Really Lives, and Why a Power Cut Does Not Destroy It.**

One question: 磁盘只是一长排编号的块。名字、目录、"保存成功"是怎么搭出来的，写到一半断电时又靠什么不坏？

1. 从块到文件：inode 记录"哪些块属于我"，目录只是名字到 inode 号的表；硬链接、软链接、删除打开着的文件。(`+inode-directory-tree`)
2. 块怎么分：直接与间接指针、extent、位图；碎片和局部性（FFS 的柱面组想法）。(`+block-allocation-extents`)
3. 写其实没落盘：页缓存、回写、`fsync` 的真正含义；"保存"的三种强度。(`+page-cache-fsync`)
4. 一次追加要改三处：数据块、inode、位图。任意时刻断电的 2³ 种后果，哪些只是丢数据，哪些是结构损坏。
5. 事后检查（fsck）为什么不够；预写日志：先记账再动手，幂等重放；元数据日志与数据日志的差别。(`+crash-consistency-journaling`)
6. 从不原地改：写时复制的树，改一片叶子连根换；快照为什么几乎免费；校验和发现静默损坏。(`+copy-on-write-filesystem`)
7. 全是日志：日志结构文件系统与清理代价；它和 SSD 的 FTL、和 LSM 树（E5，纯文字提及）是同一个想法。(`+log-structured-filesystem`)
8. 代价与边界：应用层的坑。rename 的原子性、目录也要 fsync、2018 年 PostgreSQL 的 fsync 错误语义事件、磁盘谎报刷盘。
9. 前沿：bcachefs、ext4/XFS 的近况、分区存储（ZNS）上的文件系统、持久内存的退场。(`+filesystem-frontier`)
10. 下次遇到时怎么判断：这个"保存"能挺过哪一种崩溃。

Labs:
- **L1 (central) 断电模拟器**: a tiny disk (bitmap, inode table, data blocks, journal). The reader performs an append, picks the crash point, and sees the on-disk state and what recovery does under: no protection, fsck, metadata journal, data journal, copy-on-write. Anchor: the crash-scenario table in OSTEP ch. 42 (all subsets of {bitmap, inode, data}); tests enumerate every crash point and assert the invariant each mode promises.
- **L2 最大文件有多大**: inode with 12 direct + single/double/triple indirect pointers against extents; block size and pointer size owned by the reader. Anchor: exact arithmetic (4 KB blocks, 4-byte pointers: 12 + 1024 + 1024² + 1024³ blocks); tests derive.
- **L3 清理的代价**: log-structured write cost against segment utilisation u. Anchor: Rosenblum & Ousterhout 1992, write cost = 2/(1−u); simulation converges to the formula.

Must link: `block-device-lba-sectors`, `block-file-object-storage`, `hdd-seek-rotation-latency`, `flash-translation-layer-gc`, `ssd-write-amplification-trim`, `io-stack`, `system-call`, `page-replacement`, `fork-copy-on-write`, `container-overlayfs-copyup`, `git-tree-snapshots`, `merkle-proof`, `hashing`, `t10-pi-dif`, `pg-wal-full-page-writes`, `redis-bgsave-cow-aof`.
Aliases owned: 文件系统, inode, 硬链接, 软链接, 页缓存是什么, fsync, 日志文件系统, 崩溃一致性, 快照, ext4, ZFS, Btrfs, 文件删了为什么能恢复; file system, hard link, symlink, what is the page cache, journaling, crash consistency, snapshot. Not taken: the bare 写时复制 (exact alias of `fork-copy-on-write`; register 写时复制文件系统), the bare 页缓存 / page cache (exact aliases of `io-stack`), 预写日志 and WAL (E4).

### 3.4 E4 · `how-a-database-keeps-its-promises`

**数据库的事务到底保证了什么 / What a Database Transaction Actually Guarantees.**

One question: 两个人同时转账、机器中途断电，账为什么还能对？"隔离级别"每降一级，放进来的是哪一种错？

1. 没有事务的世界：转账的两步之间断电；两个人同时扣库存。ACID 四个字各管什么，哪个是数据库给的、哪个是应用给的。(`+acid-transaction`)
2. 并发出的错有名字：脏读、不可重复读、幻读、丢失更新、写偏斜。每种一个两事务的最小例子。(`+isolation-anomalies`)
3. 正确的定义：可串行化。把调度画成冲突图，无环等价于某个串行顺序。(`+serializability-conflict-graph`)
4. 用锁做到：两阶段锁为什么保证可串行，代价是等待和死锁（链接 E2，纯文字）。(`+two-phase-locking`)
5. 不让读等写：多版本与快照隔离；读一张旧照片；它挡不住写偏斜；可串行快照隔离怎么补上。(`+snapshot-isolation-write-skew`)
6. SQL 标准的四个级别为什么说不清（Berenson 等 1995 的批评），各家的"可重复读"不是一回事。
7. 持久性：预写日志；先写日志后写数据页；redo 与 undo；检查点；ARIES 的三遍恢复，讲想法不讲全部细节。(`+write-ahead-log-recovery`)
8. 跨机器的事务：两阶段提交和它的阻塞；一句话指向 E6。
9. 代价与边界：隔离越强吞吐越低是有条件的；Jepsen 式测试发现过哪些"声称可串行其实不是"；多数生产库默认并不是可串行。
10. 前沿：确定性数据库（Calvin 一脉）、用同步时钟做外部一致、分布式 SQL 的默认隔离级别之争。(`+transaction-frontier`)
11. 下次遇到时怎么判断：这段业务逻辑在我的隔离级别下安全吗。

Labs:
- **L1 (central) 异常实验台**: two short transactions on a few rows; the reader picks the isolation level (read uncommitted, read committed, snapshot, serializable) and steps the interleaving; the page names the anomaly that appears. Anchor: the anomaly-by-level table of Berenson et al. 1995 ("A Critique of ANSI SQL Isolation Levels"); tests enumerate all interleavings and reproduce the table.
- **L2 冲突图**: the reader edits a schedule; the precedence graph is drawn and tested for a cycle; an equivalent serial order is shown when one exists. Anchor: the conflict-serializability theorem; tests check against brute force over all serial orders.
- **L3 崩溃与恢复**: a log, a buffer pool and a disk with a few pages; crash at any point; replay redo then undo. Anchor: the worked example in the ARIES paper (Mohan et al. 1992) or a textbook's; invariant tested at every crash point: committed effects present, uncommitted absent.

Must link: `pg-mvcc-snapshot`, `pg-wal-full-page-writes`, `pg-vacuum-xid-wraparound`, `redis-bgsave-cow-aof`, `lost-update-race`, `graph-algorithms`, `quorum-replication`, `double-spend-confirmation`, `io-stack`, `git-commit-dag`.
Aliases owned: 事务, ACID, 隔离级别, 脏读, 幻读, 不可重复读, 写偏斜, 可串行化, 两阶段锁, 快照隔离, MVCC (the bare term; PostgreSQL's phrasing stays with `pg-mvcc-snapshot`), 预写日志, WAL, redo undo, 两阶段提交; transaction, isolation level, dirty read, phantom, write skew, serializable, two-phase locking, snapshot isolation, write-ahead log, two-phase commit.
Boundary with angle 3: PostgreSQL's implementation (tuple headers, xmin/xmax, vacuum, full-page writes) stays with the live essay; E4 teaches the theory any engine must satisfy.

### 3.5 E5 · `how-data-is-found-on-disk`

**一亿行里怎么一下找到那一行 / How One Row Is Found Among a Hundred Million.**

One question: 数据比内存大得多时，查一行为什么只要读三四次盘？为什么有的引擎把它组织成 B 树，有的偏要写成一层层的日志？

1. 代价模型换了：数的是读了几个页，不是比较了几次。二分查找在磁盘上为什么慢。
2. B 树：一个节点塞满一页，扇出几百，高度 log_B N；一亿行只有三四层。(`+b-tree-fanout`)
3. 插入与分裂；叶子串成链做范围扫描；填充率。
4. 索引不是免费的：复合索引的最左前缀、覆盖索引、每多一个索引写入就多一份。(`+composite-covering-index`)
5. 写多读少怎么办：把随机写变成顺序写。内存表、不可变的有序文件、合并。(`+lsm-tree-compaction`)
6. 读要翻很多层：布隆过滤器，用每个键约 10 比特换掉 99% 的无效读盘。(`+bloom-filter`)
7. 三样只能要两样：读放大、写放大、空间放大；分层合并与分级合并各站在哪。(`+rum-amplification-tradeoff`)
8. 页缓存与缓冲池：常用的页留在内存，淘汰策略（链接已有的页面置换）。
9. 代价与边界：SSD 改变了哪些旧结论；哈希索引为什么没有赢；列式存储换了一个问题。
10. 前沿：学习型索引（2018 起）的实际落地、向量索引（HNSW）、面向对象存储的 LSM。(`+storage-engine-frontier`)
11. 下次遇到时怎么判断：这个负载该选哪种引擎，这条查询该不该加索引。

Labs:
- **L1 (central) 同一批操作，两种引擎**: the same insert/lookup workload on a small B-tree and a small LSM tree side by side; pages read and written are counted. Anchor: exact structure simulation; height = ⌈log_fanout N⌉ and LSM write amplification ≈ size ratio × levels (leveled), from O'Neil et al. 1996 and the RocksDB tuning notes; tests derive from the model.
- **L2 布隆过滤器**: bits per key m/n and hash count k owned by the reader; measured false-positive rate against (1 − e^(−kn/m))^k, optimum k = (m/n) ln 2. Anchor: Bloom 1970 and the standard formula; seeded simulation within a stated tolerance.
- **L3 B 树的高度**: page size, key size and row count; height and page reads per lookup, with and without the upper levels cached. Anchor: exact arithmetic.

Must link: `binary-search`, `big-o-notation`, `hashing`, `sorting-algorithms` (merge), `pg-nbtree-lehman-yao`, `pg-shared-buffers-clock`, `redis-zset-skiplist`, `cache-replacement`, `page-replacement`, `hdd-seek-rotation-latency`, `ssd-write-amplification-trim`, `flash-translation-layer-gc`, `exp-log`.
Aliases owned: 索引, 数据库索引, B 树, B+ 树, LSM 树, 布隆过滤器, 覆盖索引, 最左前缀, 写放大 (the storage-engine sense; SSD 写放大 stays with `ssd-write-amplification-trim`), 回表, compaction; database index, B-tree, B+ tree, LSM tree, Bloom filter, covering index, compaction. Not taken: PostgreSQL B-tree 原理, 为什么有索引还走全表扫描 (pg essay), git 索引文件, 布隆过滤器 in the Blink sense (prefixed alias, no clash).

### 3.6 E6 · `how-machines-agree`

**几台随时会坏的机器怎么说出同一个答案 / How Machines That May Fail Give One Answer.**

One question: 消息会丢会慢，机器会宕，谁也分不清对方是死了还是慢了。在这种条件下，一组机器怎么对"下一步是什么"达成一致，而且永不反悔？

1. 为什么难：部分失败；慢和死无法区分；两将军问题的不可能性。
2. 没有共同的"现在"：物理时钟会漂；Lamport 逻辑时钟与向量时钟，只保留因果顺序。(`+logical-clocks-causality`)
3. 目标：复制状态机。同一份日志、同样的顺序，就有同样的状态。(`+state-machine-replication`)
4. 一堵墙：FLP 不可能性（1985）。异步系统里哪怕只坏一台，也没有确定性算法保证终止；现实怎么绕过去（超时、随机化）。(`+flp-impossibility`)
5. 多数派为什么够：任意两个多数派必有交集；单值 Paxos 的两阶段。三句话回顾并链接 `quorum-replication`。(`+paxos-quorum-intersection`)
6. Raft：选主、任期、日志复制、提交规则；为什么不能提交旧任期的日志。(`+raft-consensus`)
7. 分区来了：CAP 的准确表述和常见误读；没有分区时还有延迟与一致性的取舍（PACELC）。(`+cap-pacelc`)
8. 不要共识行不行：最终一致、CRDT；哪些问题可以不用排队。
9. 代价与边界：一轮提交要几次往返和几次落盘；Jepsen 找到过的真实错误；拜占庭容错是另一个问题（链接区块链那篇）。
10. 前沿：无主与多主变体、用同步时钟省往返、形式化验证过的实现。(`+consensus-frontier`)
11. 下次遇到时怎么判断：一个系统说自己"强一致""高可用"时该追问什么。

Labs:
- **L1 (central) Raft 小集群**: five nodes; the reader crashes nodes, cuts links and delays messages; terms, logs and commit index are shown. Anchor: Ongaro & Ousterhout 2014 (figures 2, 7 and 8 scenarios reproduced as presets); tests assert the paper's safety properties (election safety, log matching, leader completeness) over seeded random schedules.
- **L2 向量时钟**: three processes exchanging messages; the reader picks two events and the page says before, after or concurrent. Anchor: Lamport 1978, Fidge/Mattern 1988; tests check against the happens-before closure computed directly.
- **L3 多数派的算术**: N nodes each failing independently with probability p; availability of a majority quorum, exact binomial. Anchor: closed form; shows why 5 beats 3 and 4 does not beat 3.

Must link: `quorum-replication` (owner of 多数派 and R+W>N; recap only), `proof-of-stake-bft`, `double-spend-confirmation`, `smart-contract-state-machine`, `replication-vs-erasure-coding`, `network-storage-latency`, `latency-bandwidth`, `redis-hash-slots`, `git-commit-dag`, `markov-chains`, `prisoners-dilemma` (two generals is not a game; say so).
Aliases owned: 共识算法, Raft, Paxos, CAP 定理的准确含义, PACELC, 逻辑时钟, 向量时钟, FLP, 复制状态机, 脑裂, 选主, 最终一致性, CRDT, 两将军问题; consensus, leader election, split brain, logical clock, vector clock, eventual consistency. Not taken: the bare CAP 定理 (exact alias of `quorum-replication`), 拜占庭容错, 拜占庭将军问题, 以太坊怎么达成共识 (`proof-of-stake-bft`); two-phase commit (E4).

### 3.7 E7 · `how-memory-is-reclaimed`

**程序用完的内存是谁收走的 / Who Takes Back the Memory a Program Is Done With.**

One question: 程序不停地要内存，却很少说"我用完了"。语言是怎么知道哪块内存再也不会被用到的，这件事要付多少时间和空间？

1. 两种寿命：栈上的随函数生灭，堆上的不知道活多久。手动 free 的两种错：忘了放、放了还用。(`+stack-heap-lifetime`)
2. 分配器本身：空闲链表、按大小分级、碎片。
3. 数一数还有谁指着我：引用计数；立即回收；环收不掉；每次赋值都要记账。(`+reference-counting-cycles`)
4. 从根出发能走到的才算活：标记–清除、标记–整理、复制式回收；代价与活对象成正比，而不是与垃圾。(`+tracing-mark-sweep`)
5. 大多数对象死得早：分代假说；新生代频繁小回收；写屏障记住老指新。(`+generational-gc`)
6. 不想停下整个程序：增量、并发回收；三色不变式；停顿时间与吞吐的交换。(`+concurrent-gc-barriers`)
7. 编译期就算清楚：所有权与借用；没有回收器也没有悬空指针；代价搬到了程序员和类型系统上。(`+ownership-borrowing`)
8. 闭包为什么需要这一切：一个函数带着它出生时的环境活下去，变量就不能留在栈上。逃逸分析。
9. 代价与边界：回收器要几倍于活数据的内存才跑得快（Hertz & Berger 2005）；"有 GC 就不会泄漏"为什么是错的。
10. 前沿：亚毫秒停顿的并发整理回收器、硬件内存标记、给 C/C++ 补内存安全的各种路线。(`+memory-management-frontier`)
11. 下次遇到时怎么判断：内存一直涨是泄漏、碎片，还是回收器还没来。

Labs:
- **L1 (central) 一个堆，四种回收**: an object graph the reader edits (allocate, link, drop a root); run reference counting, mark-sweep, copying, generational; work done and memory touched are counted; a cycle shows refcount failing. Anchor: exact algorithms; tests assert that every tracing collector frees exactly the unreachable set (checked by an independent reachability pass) and that copying work equals live size.
- **L2 堆开多大**: mutator allocating at a fixed rate with live size L in a heap of size H; collection cost per allocated byte ∝ L/(H−L) for a copying collector. Anchor: Appel 1987 ("Garbage collection can be faster than stack allocation") for the formula; Hertz & Berger 2005 for the measured multiples, quoted only after opening the paper.
- **L3 分代值不值**: object lifetimes drawn from a distribution the reader shapes; young-collection survival and total work against a single-generation collector. Anchor: simulation with an exact expected survival for the chosen distribution.

Must link: `v8-orinoco-gc`, `llvm-o0-alloca-stack`, `why-virtual-addresses`, `page-faults`, `graph-algorithms` (reachability), `cache-levels-why`, `flash-translation-layer-gc` (same word, different thing; one sentence), `arm64-calling-convention`, `big-o-notation`, `mixture-of-exponentials`.
Aliases owned: 垃圾回收 (the bare term; the flash, git and V8 phrasings are prefixed and stay), GC 原理, 引用计数, 循环引用, 标记清除, 分代回收, 内存泄漏, 悬空指针, 堆和栈的区别, 所有权, 借用检查, 闭包, 逃逸分析; garbage collection, reference counting, mark and sweep, generational GC, memory leak, dangling pointer, stack vs heap, ownership, borrow checker, closure.
Boundary with E10: E7 explains why use-after-free exists; E10 explains how it is exploited.

### 3.8 E8 · `how-networks-become-the-internet`

**几万张各管各的网怎么拼成一张互联网 / How Tens of Thousands of Separate Networks Become One Internet.**

One question: 没有任何机构掌握全网地图，每家运营商只顾自己的生意。一个包凭什么能从你家走到地球另一边，又为什么偶尔整片国家会从网上消失？

Starts where the unregistered draft `tech/networks/how-a-web-page-arrives` ch3 stops (shortest paths *inside* one network; it names BGP as omitted). Plain-text mention until that page is live.

1. 地址是分层的：前缀与掩码；路由表记的是一片而不是一台。(`+ip-prefix-longest-match`)
2. 最长前缀匹配：同一个包命中多条规则时听最具体的那条；聚合让全球路由表只有约一百万条而不是几十亿。
3. 网中之网：自治系统；网内用最短路，网间不能用，因为谁也不肯公开自己的拓扑和成本。(`+autonomous-system-bgp`)
4. BGP：只通告"经过我能到哪，路径是这一串"；路径向量为什么不会成环。
5. 钱决定路：客户、对等、上游三种关系；"无谷"规则；为什么包常常不走最短的路。(`+bgp-policy-valley-free`)
6. 地址不够用：IPv4 的 2³² 与耗尽；NAT 把一栋楼藏在一个地址后面，代价是谁也连不进来。(`+nat-address-translation`)
7. IPv6：2¹²⁸、取消 NAT 的初衷、三十年还没换完的原因。(`+ipv6-transition`)
8. 一句通告的威力：路由泄漏与劫持（2008 年巴基斯坦电信与 YouTube，2021 年 Facebook 自己撤掉了自己）；RPKI 能防什么。(`+bgp-hijack-rpki`)
9. 代价与边界：收敛要几十秒到几分钟；BGP 基于信任；任播；海缆与物理集中。
10. 前沿：RPKI 覆盖率、ASPA、低轨卫星网的路由、IPv6 占比。每条带日期。(`+internet-routing-frontier`)
11. 下次遇到时怎么判断：traceroute 上每一跳在告诉你什么。

Labs:
- **L1 (central) 自治系统小世界**: about a dozen ASes with customer/peer/provider edges; routes propagate under Gao–Rexford export rules; the reader breaks a link, changes a relationship or announces someone else's prefix and watches which ASes are captured; RPKI filtering as a switch. Anchor: Gao & Rexford 2001 (stable routing under the valley-free conditions); tests assert convergence, valley-freeness of every chosen path, and the exact captured set for each preset.
- **L2 最长前缀匹配**: a routing table the reader edits and an address to look up; the matching entries light up as a binary trie walk. Anchor: RFC 4632 (CIDR) semantics; tests against brute force over all entries.
- **L3 NAT 表**: several inside hosts opening connections through one public address; the translation table fills; an unsolicited inbound packet is dropped; port exhaustion at 65,535 per destination tuple. Anchor: RFC 3022 behaviour; exact arithmetic.

Must link: `shortest-path`, `graph-algorithms`, `latency-bandwidth`, `tcp-congestion-control`, `ethernet-frame`, `container-veth-bridge-nat`, `binary-search`, `certificates-chain-of-trust` (RPKI is the same idea applied to prefixes), `prisoners-dilemma` and `game-theory` (peering incentives), `exp-log` (2³² against 2¹²⁸), `preferential-attachment-hubs`.
Aliases owned: IP 地址, 子网掩码, CIDR, 全球路由表, BGP, 自治系统, 运营商互联, NAT, 内网穿透, 公网 IP, IPv6, 路由劫持, RPKI, traceroute, 任播; IP address, subnet, autonomous system, peering, transit, NAT traversal, route leak, BGP hijack, anycast. Not taken (reserved by the draft's `REGISTRY.json`): 路由, 路由表, 路由器是干什么的, OSPF, 转发表, DNS and every DNS phrasing, 数据包, 丢包.

### 3.9 E9 · `why-the-web-changed-its-protocol`

**同一个网页，为什么要换三代协议来传 / Why the Web Rewrote Its Protocol Three Times.**

One question: HTTP/1.1 能用，为什么还要 HTTP/2，又为什么干脆离开 TCP 造了 QUIC？每一代到底搬走了哪一种等待？

Starts where the draft's ch8 latency budget stops (it counts round trips per protocol; it does not explain multiplexing, head-of-line blocking or how the handshake is built).

1. 一问一答：HTTP 的语义（方法、状态码、首部、缓存）三十年没变，变的只是怎么装车。(`+http-message-semantics`)
2. 一条连接一次只能办一件事：队头阻塞；浏览器开六条连接和各种土办法。(`+head-of-line-blocking`)
3. HTTP/2：一条连接里的多条流、帧、首部压缩、优先级。(`+http2-stream-multiplexing`)
4. 没搬走的那一层：TCP 只认字节顺序，丢一个包，所有流一起等。丢包率高时 HTTP/2 反而更慢。
5. 加密握手怎么缩到一个来回：TLS 1.2 的两个来回和 TLS 1.3 的一个；密钥交换只做三句话回顾并链接。(`+tls13-handshake`)
6. QUIC：在 UDP 上重做传输层；每条流各自排序；握手与加密合并；连接 ID 让换网络不断线。(`+quic-transport`)
7. 零往返恢复与它的代价：重放攻击，哪些请求不能放进 0-RTT。(`+zero-rtt-replay`)
8. 为什么非得绕开 TCP：中间盒僵化；协议要加密到连包头都不给人看，才能继续演进。
9. 代价与边界：QUIC 的 CPU 开销、UDP 被限速、HTTP/3 在好网络上赢得很少而在差网络上赢得多。
10. 前沿：HTTP/3 的部署占比、加密的 ClientHello、多路径 QUIC、WebTransport 与 MASQUE。带日期。(`+web-protocol-frontier`)
11. 下次遇到时怎么判断：开发者工具的瀑布图怎么读。

Labs:
- **L1 (central) 三代协议赛跑**: one page of N objects over a path with RTT, bandwidth and loss rate p owned by the reader; HTTP/1.1 with 6 connections, HTTP/2 on one TCP connection, HTTP/3 on QUIC; per-object completion times as a waterfall. Anchor: deterministic model for p = 0 (exact round-trip counts: TCP 1 + TLS 1.3 1 against QUIC 1, from RFC 8446 and RFC 9000) plus a seeded loss simulation; tests pin the no-loss totals exactly and the qualitative crossover (HTTP/2 worse than HTTP/1.1 above some loss rate) with the rate derived from the model, not asserted.
- **L2 队头阻塞的期望**: k streams sharing one ordered byte stream against k independently ordered streams; expected extra delay per stream when one packet in n is lost. Anchor: exact expectation by enumeration over which packet is lost.
- **L3 握手的往返**: step through TLS 1.2, TLS 1.3, QUIC 1-RTT and 0-RTT message by message; what each side can compute after each flight; replay a captured 0-RTT flight. Anchor: the message flows in RFC 8446 §2 and RFC 9001; counts pinned.

Must link: `tcp-congestion-control`, `latency-bandwidth`, `diffie-hellman-key-exchange`, `certificates-chain-of-trust` (owner of TLS 握手 as an alias; see below), `key-distribution-problem`, `source-coding-huffman-arithmetic` (HPACK uses a static Huffman code), `nginx-http3-pingora-frontier`, `redis-resp-pipelining`, `chromium-html-parser-blocking`, `expected-value`, `poisson-process`.
Aliases owned: HTTP, HTTP/2, HTTP/3 原理, QUIC 协议, HTTP 队头阻塞, 多路复用, 首部压缩, TLS 1.3, 0-RTT, 为什么 HTTP/3 用 UDP, 连接迁移, 状态码; HTTP, multiplexing, HTTP head-of-line blocking, header compression, connection migration, zero round trip. Not taken: the bare HTTP/3, QUIC, 队头阻塞 and head-of-line blocking (reserved by the draft's `latency-budget` and `reliable-transport-arq`; the draft teaches the transport-level blocking in its ch5, E9 recaps it in three sentences), TLS 握手 / TLS handshake and HTTPS 锁头 (`certificates-chain-of-trust`; register TLS 1.3 握手 instead), TCP 三次握手 (`tcp-congestion-control`), nginx HTTP/3 QUIC.

### 3.10 E10 · `how-programs-get-broken-into`

**软件是怎么被攻破的 / How Software Gets Broken Into.**

One question: 加密算法几乎从没被正面攻破，系统却天天被攻破。漏洞到底是什么，为什么同样的几类错误四十年了还在出现？

1. 攻击面与威胁模型：攻击者能送进来什么，系统信任了什么。一切漏洞都是"把不该信的当成了可信的"。(`+threat-model-attack-surface`)
2. 写过了头：栈上的缓冲区和返回地址挨在一起；溢出改写返回地址；1988 年 Morris 蠕虫。(`+buffer-overflow-control-hijack`)
3. 一轮轮攻防：栈金丝雀、不可执行栈、返回导向编程、地址随机化、控制流完整性。每一层挡住什么，又被什么绕过。(`+exploit-mitigations-aslr-cfi`)
4. 时间上的错：释放后使用、双重释放；三句话指向 E7。内存安全类漏洞约占大型 C/C++ 项目严重漏洞的七成（微软、Chromium 的公开统计，写作者须打开原始出处）。
5. 把数据当成了代码：SQL 注入、跨站脚本、命令注入是同一个错误；参数化查询为什么是根治而转义不是。(`+injection-code-data-confusion`)
6. 借用别人的身份：会话、cookie、令牌；跨站请求伪造；同源策略在保护什么。(`+session-token-authentication`)
7. 密码不该被存下来：明文、裸哈希、彩虹表、加盐、故意算得慢（bcrypt、scrypt、Argon2）；一张显卡每秒能试多少次。(`+password-hashing-salt-stretching`)
8. 从旁边看：时间侧信道；一句话链接 Spectre。
9. 代价与边界：防御的性能开销；供应链（2024 年 xz 后门）；人永远是最短的那块板，但本文只讲机制。
10. 前沿：内存安全语言的迁移与硬件内存标记、通行密钥取代密码、自动化漏洞发现。带日期。(`+software-security-frontier`)
11. 下次遇到时怎么判断：读一条漏洞公告时该看哪三样。

The essay explains mechanisms on toy machines only: no working exploit for any real system, no target, no tool walkthrough. Say so once in the `.note`.

Labs:
- **L1 (central) 一个会被改写的栈**: a toy machine with a stack frame (buffer, saved canary, return address) and a tiny memory map; the reader types input of chosen length and content and watches which bytes land where; switches for canary, non-executable stack and ASLR (with n bits of entropy). Anchor: exact toy semantics; success probability under ASLR = 2^(−n) per try, pinned; the layout follows the stack-frame picture in Aleph One 1996 and the canary design of Cowan et al. 1998 (StackGuard).
- **L2 破解一张泄漏的密码表**: N users, a password popularity distribution, a guess rate; time to crack a given share under bare fast hash, salted fast hash, and a slow hash with cost factor c. Anchor: exact expected-work arithmetic (salt multiplies work by the number of distinct salts; cost factor multiplies by 2^c); guess rates quoted only from a named, dated benchmark the writer opens.
- **L3 数据变成了代码**: a toy query template and a toy parser; the reader's input is concatenated or bound as a parameter; the parse tree is drawn, and changes shape only in the concatenated case. Anchor: exact; tests assert the tree shape is input-independent under binding.

Must link: `hashing`, `hash-chain-tamper-evidence`, `bits-of-security`, `certificates-chain-of-trust`, `key-distribution-problem`, `spectre`, `btb-ras`, `arm64-adrp-aslr`, `arm64-calling-convention`, `llvm-o0-alloca-stack`, `llvm-ub-nsw-poison`, `privilege-levels`, `system-call`, `container-seccomp-capabilities`, `stored-program-machine` (code and data share memory: the root of chapter 2), `twos-complement-overflow`, `zipf-law` (password popularity), `exp-log`.
Aliases owned: 漏洞, 缓冲区溢出, 栈溢出攻击, 内存安全, ASLR (the bare term; ASLR 基址 stays), 金丝雀, ROP, SQL 注入, XSS, CSRF, 同源策略, cookie 和 session, 密码怎么存, 加盐, 彩虹表, bcrypt, 撞库, 通行密钥; vulnerability, exploit, buffer overflow, memory safety, stack canary, SQL injection, cross-site scripting, session, password hashing, salt, rainbow table, credential stuffing, passkey. Not taken: token in any bare form (`tokens-bpe`), 密码学哈希函数, 幽灵漏洞, 推测执行漏洞.

### 3.11 Queued (not briefed)

| Slug | Question | Why later |
|---|---|---|
| (not proposed) compiler front ends: lexing, parsing, IR | — | Angle 1's F6 brief expects an "angle 2 compiler essay"; there is none here. F6 plus the live `how-llvm-compiles-your-code` cover it; tell F6's writer to link LLVM only |
| `what-types-are-for` | 类型系统在运行之前到底证明了什么；静态与动态、推断、泛型、健全性 | High value but hardest to make into real labs (a type checker for a tiny language with Hindley–Milner inference is the candidate) |
| `how-data-gets-smaller` | LZ77、DEFLATE、zstd 与变换编码；链接已有的熵编码章节 | Half is already taught in `how-much-a-wire-can-carry` |
| `counting-without-remembering` | 布隆之外：HyperLogLog、count-min、蓄水池抽样 | E5 takes the Bloom filter; the rest is a smaller essay |
| `trees-heaps-and-tries` | 平衡树、堆、前缀树各自换来了什么 | Closest to textbook material and to the existing algorithm lessons |

### 3.12 Ownership across the series and against live pages

| Topic | Owner | Others may |
|---|---|---|
| Lost update, atomic instructions, spinlocks, memory ordering | `how-cores-share-memory` (live) | E2 ch1–2: three-sentence recap and link |
| System call, interrupts, epoll | `how-the-os-talks-to-hardware` (live) | E1, E3: link |
| Paging, TLB, CoW of pages, page replacement | `how-virtual-memory-works` (live) | E1, E3, E5, E7: link |
| Priority inversion | E1 | E2 one sentence |
| Deadlock | E2 | E4 ch4 applies it to lock managers |
| Write-ahead logging as an idea | E4 | E3 ch5 teaches the file-system journal and names E4 in plain text; whichever registers second links the first |
| Log-structured writing | E3 (file systems), E5 (LSM trees) | each one sentence on the other |
| Bloom filter | E5 | — |
| Quorum intersection, R + W > N | `distributed-systems` (live) | E6 recap and link |
| Two-phase commit | E4 | E6 one sentence |
| Byzantine faults, PoW, PoS | `how-a-blockchain-agrees` (live) | E6 link |
| Use-after-free: why it exists / how it is exploited | E7 / E10 | each links the other after registration |
| Key exchange, certificates, RSA, ECC | `a-secret-in-public` (live) | E9, E10: link only |
| DNS, packets, intra-domain routing, queue loss, ARQ, Reno, latency budget | draft `how-a-web-page-arrives` (unregistered; ids reserved) | E8, E9: plain-text mention until live |
| Any PostgreSQL, Redis, Git, V8, LLVM, Nginx, Chromium internals | the live software essays and angle 3 | one-line example and link |
| Gates, adders, the stored-program machine, computability, complexity classes | `switches-that-compute` (live) and angle 1 (`specs/computing-first-principles-series.md`) | link |
| The call stack, stack frames, pointers as addresses | angle 1 F6 `from-machine-code-to-a-language` | E7 ch1 and E10 ch2 recap in three sentences; E7 owns only the stack-against-heap lifetime question |
| The real Linux scheduler (EEVDF arithmetic, PELT, cgroup weights) | angle 3 T4 `how-linux-picks-the-next-task` (their wave 2, after E1) | E1 ch6 and ch10 teach the idea on a toy run queue and name T4 in plain text |
| Raft as implemented in etcd (Ready loop, WAL, ReadIndex, membership change, pre-vote) | angle 3 T6 `how-etcd-agrees-on-one-log` (their wave 2) | E6 ch6 teaches the algorithm from the paper only; E6 owns time, FLP, Paxos, CAP |
| SQLite's file format, rollback journal, WAL mode, B-tree pages | angle 3 T1 `how-sqlite-fits-a-database-in-one-file` (their wave 1) | E4 and E5 stay engine-neutral and link it once live |

---

## 4. Collision check (2026-12-10, this clone)

- All 69 proposed ids (`+…` above) were tested against every node id in `atlas/data.js` (1,278 with the
  registry's concepts) and every `REGISTRY.json` in the tree, including unregistered drafts: **no collision**.
- Aliases: about 70 of the riskiest terms were grepped against every registered alias. Then every "Aliases owned" term was exact-matched by script against registered aliases and every draft
  `REGISTRY.json`. Exact clashes found and already moved to "Not taken": 写时复制 (`fork-copy-on-write`),
  页缓存 / page cache (`io-stack`), CAP 定理 (`quorum-replication`), and the draft's 路由表, HTTP/3, QUIC,
  队头阻塞 / head-of-line blocking. Near clashes are ruled on in each brief's "Not taken" line; the pattern is
  that live pages hold product-prefixed phrasings (postgresql mvcc, v8 垃圾回收, git gc, nginx http/3 quic) and
  the bare term is free. `tls 握手` and `tcp 三次握手` are held by live concepts and are not taken.
- The generic ids `frontier` and `spectre` already exist unprefixed; this series prefixes every frontier id.
- This was a targeted grep, not every alias. The registrar's collision pass (child-development §5.5) still runs.
- Sibling specs: none of the 69 ids or 10 slugs appears in `specs/computing-first-principles-series.md`
  (55 new ids) or `specs/software-teardown-series.md` (70 new ids). Topic overlaps with them are ruled in §3.12.
- Every "Must link" id above exists in `atlas/data.js` or the registry (checked by script).

---

## 5. Production

As `specs/child-development-series.md` §5 (writer → cold reviewer → registrar; Opus writes both languages;
claims table in BRIEF.md; every claim checked; scratch under `.agent/<round>/`).

| Wave | Essays | Why |
|---|---|---|
| **1 (first three)** | **E1 `how-an-os-shares-a-cpu`, E4 `how-a-database-keeps-its-promises`, E6 `how-machines-agree`** | One each from operating systems, databases and distributed systems: the three areas with the least on the site and the most-asked questions. They share no owned concept, so three writers cannot collide. All three central labs are exact simulations with published worked answers (OSTEP schedules, the Berenson anomaly table, the Raft paper's figures), which is the lowest anchor risk in the series. |
| 2 | E2 concurrency, E3 file systems, E5 indexes | E2 follows E1 (threads); E3 and E5 link E4's logging. Measure the atlas index first (§2). |
| 3 | E7 memory reclamation, E8 internet routing, E9 web protocols, E10 software security | E8 and E9 are better after `how-a-web-page-arrives` is reviewed and registered. |

Risks: E6 L1 (a correct Raft with safety tests is the largest model in the series; the fallback is preset
scenarios only); E9 L1 (the loss crossover depends on modelling choices: state them, or cut to the exact
no-loss comparison plus L2); E10 (keep to toy machines, see its note).
