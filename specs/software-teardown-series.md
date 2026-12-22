# Software teardown series (主流软件拆解) — design

Designer: Claude Code (claude-fable-5-2), 2026-12-10. Status: plan only, compact by instruction (writing comes
first). Angle 3 of three: take widely used real software apart from its source, design docs and talks. Angle 1
(first principles) and angle 2 (general CS concepts) own the generic ideas; a teardown links them and does not
re-teach them.

**What is verified.** Existing atlas ids under "must link" were checked against `site-registry.json` at
`ab06cc63`; no live concept id or alias uses any of the product names below, and every new id is
product-prefixed (the `redis-*` / `pg-*` convention). **Everything else is from the designer's memory and is a
lead, not a fact**: versions, file and function names, constants, dates. The writer pins the latest stable tag
at writing time, opens the source at that tag, and records file + function + line for each claim in BRIEF.md.

House style, files, review gate, registration: `specs/child-development-series.md` §1 and §5 apply unchanged
(writer brief §5.3 and reviewer checklist §5.4, replacing the child-development quality bar with §2 below).
Reference essays to read in full: `computing/software/how-git-stores-history/` (models cross-checked against
the real binary, 58 byte-level checks) and `how-redis-answers-in-microseconds/` (constants cited by file).

---

## 1. Placement and budget

- Folder `computing/software/<slug>/`, category `computing`, subtopic `software` (exists, 10 live essays),
  stage `university`, kicker 计算机 · 软件原理 · 一篇可以动手的长文. No new category, no wave-0 work.
- Length: 48,000–60,000 bytes of `content.zh.md` (the ten live teardowns measure 48–73 KB), 10–11 chapters,
  6–9 labs, 8+ diagrams. Second-to-last chapter is 前沿在哪 (已确立 / 已演示 / 某方声称, dated); the last is
  "出问题时先问三件事", not registered as a concept.
- **Atlas index: 148,953 of 160,000 bytes, and two other series are drawing on the same ~11 KB.** At most
  **6 concepts + 1 frontier concept per essay**, at most 8 aliases per language per concept. Ten essays ≈ 70
  concepts ≈ 8–9 KB: this series alone nearly fills the budget, so the lead must decide on index compression or
  a per-series quota before wave 2. Wave 1 (21 concepts, ~2.7 KB) fits.

## 2. Rules for every teardown

1. **Pinned version.** One release tag named in the `.note` and the footer; every struct size, constant and
   default cites `path/file: function` at that tag. Anything from a blog or talk is dated and attributed.
2. **A lab reproduces the real algorithm**, with the code path cited in its title line or caption, and
   `tools/crosscheck.cjs` checks it against the real binary where one can be installed (sqlite3, git-style),
   else against the project's own test vectors or documented examples. Tuned timing parameters are labelled as
   the model's assumptions (as Redis ch1 does). No invented formulas.
3. **Generic concepts are linked, not taught**: at most three sentences of recap, then `[[ ]]` to the owner.
   Where the owner is an angle-1 or angle-2 essay not yet live, name it in plain text and list it in BRIEF.md
   under "convert at registration".
4. **Aliases are product-scoped** (`SQLite WAL`, `Kafka 为什么快`), never the bare generic term (`B 树`, `共识`,
   `调度器`, `倒排索引`, `CRDT`, `视频编码`). Bare terms are reserved for angle 2; the lead settles any that
   angle 2 does not claim.
5. Closed-source products are described only from their vendor's own published engineering posts and talks,
   each claim attributed and dated, and the runnable model is the open-source equivalent (T9, T10).

## 3. Targets, in priority order

Why these ten: software readers touch daily (phone database, chat app, editor, video player, search box) or
that runs behind what they touch (Kafka, Kubernetes, etcd, the kernel scheduler), each with source that can be
cited line by line, and no two sharing a core mechanism. Storage: T1. Distributed: T2, T3, T6. Kernel: T4.
Desktop app: T5. Search: T7. Media: T8. Collaboration: T9. Mobile: T10.

Dropped: Docker image layers (owned by `how-containers-isolate-a-process`: `container-oci-layer-chainid`,
`container-overlayfs-copyup`); Chromium network stack and JS event loop (too close to the Chromium and V8
essays); llama.cpp / vLLM (excluded by the lead: overlaps the LLM pretraining writer); Stripe idempotency (blog
posts only, no code; thin for a long essay). Queued: Cloudflare edge (Pingora is open source; the rest is blog
posts), Linux page cache (after angle 2's OS essays land).

### T1 · `how-sqlite-fits-a-database-in-one-file`

**SQLite 怎么把一整个数据库装进一个文件 / How SQLite Fits a Whole Database in One File.**

Why: the most deployed database there is (every phone, browser, WeChat's local store); small enough to read
end to end; the file format is documented byte by byte; `sqlite3` ships with macOS so labs can be cross-checked
against the real binary. Complements the PostgreSQL essay (server vs library, MVCC vs single writer).

One question: 一条 `INSERT` 之后，那个 `.db` 文件里到底改了哪些字节，断电为什么不会坏？

Sources: sqlite.org `fileformat2.html`, `arch.html`, `opcode.html`, `atomiccommit.html`, `wal.html`,
`lockingv3.html`, `howtocorrupt.html`, `testing.html`; source `src/btree.c`, `pager.c`, `wal.c`, `vdbe.c`,
`select.c`, `where.c`, `os_unix.c` at the pinned tag (3.5x); Hipp's talks; Gaffney et al. 2022 VLDB "SQLite:
Past, Present, and Future".

Chapters:
1. 一个库、一个文件、没有服务器：架构总图 (tokenizer → parser → code generator → VDBE → B-tree → pager → VFS).
2. 100 字节文件头与页：page size, 页号, freelist.
3. 表是 B+ 树，索引是 B 树：cell、varint、rowid、溢出页、页分裂 (`balance_nonroot`).
4. 记录格式：serial type 与动态类型.
5. SQL 编译成字节码：`EXPLAIN` 读 VDBE 程序 (register machine; contrast with V8's accumulator in one line).
6. 查询规划器：`WHERE` 怎么选索引 (N-nearest-neighbours, `sqlite_stat1`).
7. 回滚日志与原子提交：journal、两次 fsync、hot journal 恢复.
8. WAL 模式：frame、salt 与校验和、wal-index (`-shm`)、读者快照、checkpoint 为什么会被长读事务卡住.
9. 五级文件锁与 `SQLITE_BUSY`：一个写者.
10. 它凭什么敢说可靠：100% MC/DC、fuzz、故障注入 (the testing page's numbers, dated).
11. 前沿：`BEGIN CONCURRENT` / wal2 branches, libSQL / Turso rewrite, SQLite in the browser (OPFS + WASM), Litestream / LiteFS.
12. 出问题先问三件事.

Labs (central: L1):
- L1 Byte-level page inspector: build a small table in the page's own implementation of the file format
  (header, cell pointer array, varints, serial types), insert rows until a leaf splits. Crosscheck: hexdump of a
  real `sqlite3` database with the same rows, byte for byte.
- L2 VDBE stepper: a fixed set of real `EXPLAIN` listings (captured from the pinned binary) stepped opcode by
  opcode against the B-tree from L1.
- L3 Crash anywhere: journal vs WAL commit as a sequence of writes and fsyncs; the reader picks the power-cut
  point and sees what recovery restores. Plus WAL growth while a reader holds a snapshot.

Must link: `pg-nbtree-lehman-yao`, `pg-wal-full-page-writes`, `pg-mvcc-snapshot`, `pg-query-pipeline`,
`v8-ignition-bytecode`, `io-stack`, `binary-search`, `block-device-lba-sectors`, `fork-copy-on-write` (mmap),
`hashing`.

Owns: `+sqlite-file-format-pages`, `+sqlite-btree-cells`, `+sqlite-vdbe-bytecode`,
`+sqlite-rollback-journal-atomic-commit`, `+sqlite-wal-checkpoint`, `+sqlite-locking-single-writer`,
`+sqlite-frontier`.

### T2 · `how-kafka-stores-a-stream`

**Kafka 怎么把消息流存成一本日志 / How Kafka Turns a Stream into a Log.**

Why: the backbone of data pipelines at nearly every large company in China and abroad; one idea (the
append-only partitioned log) explains its speed, ordering and replay; open source with unusually good design
docs (KIPs).

One question: 一条消息 `send()` 之后落在哪块磁盘的哪个偏移，为什么顺序写磁盘能跑到每秒百万条，又凭什么说"不丢不重"？

Sources: apache/kafka at the pinned tag (4.x, KRaft only): `storage/` and `core/` log classes (`UnifiedLog`,
`LogSegment`, `OffsetIndex`, `TimeIndex`), `clients/` (`RecordAccumulator`, `Sender`, `DefaultRecordBatch`),
`raft/`, `group-coordinator/`; kafka.apache.org Design and Implementation docs; KIP-98 (idempotence and
transactions), KIP-101 (leader epoch), KIP-500 / KIP-595 (KRaft), KIP-405 (tiered storage), KIP-848 (new
rebalance protocol), KIP-932 (share groups); Kreps, Narkhede & Rao 2011 NetDB paper; Kreps 2013 "The Log".

Chapters:
1. 日志就是数据库：topic、partition、offset.
2. 磁盘上的一个分区：segment 文件、稀疏 `.index` / `.timeindex`、按 offset 二分定位.
3. Record batch v2 的字节：varint、增量时间戳、CRC32C、批压缩.
4. 生产者：分区器、`linger.ms` / `batch.size` 攒批.
5. 为什么快：顺序写、页缓存、`sendfile` 零拷贝 (and what TLS costs it).
6. 副本：leader / follower fetch、ISR、高水位、leader epoch 截断.
7. `acks` 与 `min.insync.replicas`：哪种配置在哪种故障下丢数据.
8. 消费者组：offset 提交、再均衡 (classic vs KIP-848).
9. 幂等与事务：producer id + sequence、事务协调器、"exactly once" 的确切含义与边界.
10. 保留与日志压实：cleaner 怎么只留每个 key 的最新值.
11. 前沿：KRaft 取代 ZooKeeper, tiered storage, share groups (queues), diskless / object-storage designs (WarpStream, AutoMQ: 某方声称).
12. 出问题先问三件事.

Labs (central: L2):
- L1 Segment and sparse index: append batches, roll segments, look up an offset (binary search in the index,
  then a scan). Crosscheck: the batch encoder against bytes dumped by `kafka-dump-log` examples in the docs.
- L2 Replication under failure: three brokers, the reader kills a leader at a chosen moment under each `acks` /
  `min.insync.replicas` / unclean-election setting; high watermark and leader-epoch truncation follow the
  documented algorithm; the readout is which acknowledged records survive.
- L3 Duplicates and idempotence: retry after a lost ack with and without producer sequence numbers; then log
  compaction on a keyed stream.

Must link: `quorum-replication`, `nginx-sendfile-proxy-buffering`, `copy-or-share`, `io-stack`,
`binary-search`, `pg-wal-full-page-writes`, `redis-bgsave-cow-aof`, `tcp-congestion-control`,
`replication-vs-erasure-coding`, `hash-chain-tamper-evidence` (a different append-only log).

Owns: `+kafka-partitioned-log-segments`, `+kafka-record-batch-producer`, `+kafka-page-cache-zero-copy`,
`+kafka-isr-high-watermark`, `+kafka-consumer-groups-rebalance`, `+kafka-idempotence-transactions`,
`+kafka-frontier`.

### T3 · `how-kubernetes-keeps-a-cluster-running`

**Kubernetes 怎么让集群自己保持想要的样子 / How Kubernetes Keeps a Cluster the Way You Declared It.**

Why: runs most cloud workloads; its whole architecture is one pattern (declared state, watch, reconcile) that
is easy to simulate and widely misunderstood as "a scheduler". Builds on the live containers essay.

One question: `kubectl apply` 一份 YAML 之后，谁在什么时候做了什么，才让三个副本出现在三台机器上，挂掉一个又自己补上？

Sources: kubernetes/kubernetes at the pinned tag: `staging/src/k8s.io/apiserver`, `client-go/tools/cache`
(Reflector, DeltaFIFO, informer), `client-go/util/workqueue`, `pkg/controller/replicaset`,
`pkg/controller/deployment`, `pkg/scheduler/framework`, `pkg/kubelet` (syncLoop, PLEG), `pkg/proxy`;
kubernetes.io concept docs; API conventions and KEPs in kubernetes/community and kubernetes/enhancements;
Burns et al. 2016 "Borg, Omega, and Kubernetes"; Verma et al. 2015 (Borg).

Chapters:
1. 声明而不是命令：对象 = spec + status，一切经过 API server.
2. API server 与 etcd：resourceVersion、乐观并发、watch (T6 is named in plain text for Raft).
3. 一次 `kubectl apply` 的接力：Deployment → ReplicaSet → Pod → 调度 → kubelet，谁也不直接调用谁.
4. 控制器模式：informer 本地缓存、work queue、level-triggered reconcile、指数退避.
5. 调度器：filter、score、bind；requests 才是调度依据.
6. kubelet：syncLoop、PLEG、CRI、探针、重启退避.
7. 滚动更新：maxSurge / maxUnavailable 的算术.
8. Service 与网络：EndpointSlice、kube-proxy (iptables / nftables / IPVS)、CNI 的一 Pod 一 IP.
9. 资源、QoS 与驱逐：requests / limits 落到 cgroups (link, do not re-teach).
10. 扩展：CRD + operator 就是再写一个控制循环.
11. 前沿：in-place pod resize, sidecar containers, Gateway API, DRA for GPUs, 5,000-node limits and what breaks first.
12. 出问题先问三件事 (Pending / CrashLoopBackOff / 流量没到).

Labs (central: L1):
- L1 Reconcile loop cluster: a miniature API store with watch events and the real ReplicaSet decision
  (`manageReplicas` diff) plus the work queue's rate limiter; the reader kills pods and nodes, pauses a
  controller, and watches the event relay converge.
- L2 Scheduler: the documented filter and score plugins (NodeResourcesFit, least-allocated vs most-allocated,
  taints) over a small node set, score table visible.
- L3 Rolling update calculator-simulator following `pkg/controller/deployment/rolling.go` arithmetic.

Must link: `container-linux-namespaces`, `container-cgroups-cpu-throttling`, `container-cgroups-memory-oom`,
`container-veth-bridge-nat`, `container-pid1-signals-zombies`, `feedback`, `pid-controller`,
`quorum-replication`, `react-key-reconciliation` (same word, different diff), `nginx-smooth-weighted-round-robin`.

Owns: `+k8s-declarative-api-objects`, `+k8s-controller-reconcile-loop`, `+k8s-scheduler-filter-score`,
`+k8s-kubelet-sync-loop`, `+k8s-rolling-update`, `+k8s-service-kube-proxy`, `+k8s-frontier`.

### T4 · `how-linux-picks-the-next-task`

**Linux 怎么决定下一个轮到谁运行 / How Linux Picks What Runs Next.**

Why: every Android phone and server runs it; the 2023 switch from CFS to EEVDF is recent, well documented and
small enough to reproduce exactly. Angle 2 owns "what a scheduler is"; this essay is the real one.

One question: 一百个线程抢八个核，内核凭什么数字决定下一个 4 毫秒给谁？

Sources: torvalds/linux at a pinned LTS tag (6.12 or later): `kernel/sched/fair.c` (`pick_eevdf`,
`update_curr`, `place_entity`, `avg_vruntime`, `entity_eligible`), `core.c` (`__schedule`, `try_to_wake_up`),
`sched.h`, `pelt.c`, `topology.c`, `ext.c`; `Documentation/scheduler/sched-eevdf.rst`, `sched-design-CFS.rst`,
`sched-bwc.rst`, `sched-ext.rst`; Stoica & Abdel-Wahab 1995 (EEVDF); LWN articles by Corbet (dated); Zijlstra's
patch series cover letters.

Chapters:
1. 调度类的栈：stop / deadline / rt / fair / ext / idle.
2. 公平是什么：nice → weight (`sched_prio_to_weight`, ×1.25 per step)、vruntime.
3. CFS 的做法与它的毛病：红黑树取最左、睡眠补偿的启发式.
4. EEVDF：lag、eligible、virtual deadline、slice.
5. 红黑树上的增强：`min_vruntime` 与加权平均的增量维护.
6. 唤醒与抢占：wakeup preemption、`sched_setattr` 自定 slice.
7. 多核：每核运行队列、PELT 负载跟踪、调度域、负载均衡、选核 (`select_task_rq_fair`).
8. 组调度与 CPU 配额：cgroup `cpu.weight` / `cpu.max` (link the containers essay for throttling).
9. 大小核与省电：EAS、uclamp (Android).
10. 前沿：sched_ext (BPF schedulers, merged 6.12), lazy preemption, proxy execution.
11. 出问题先问三件事.

Labs (central: L1):
- L1 EEVDF vs CFS run queue: tasks with nice values and slices; integer arithmetic copied from `fair.c`
  (weights table, `calc_delta_fair`, eligibility test, earliest virtual deadline); timeline of who ran, lag per
  task, latency of a short-slice interactive task under both policies. Crosscheck: hand-traced cases from the
  EEVDF paper and the kernel doc.
- L2 PELT decay: the geometric series with y^32 = 0.5 and the kernel's fixed-point table.
- L3 Two-level fairness: cgroup weights times task weights, and a `cpu.max` quota cutting a group off.

Must link: `context-switch-tlb`, `interrupt-handling`, `system-call`, `nginx-rbtree-timers`,
`container-cgroups-cpu-throttling`, `spinlock-scaling`, `cache-coherence-problem`, `react-lanes-scheduler`,
`usb-host-scheduling-microframe`, `real-processor-scale`.

Owns: `+linux-sched-classes`, `+linux-nice-weight-vruntime`, `+linux-eevdf-lag-deadline`,
`+linux-pelt-load-tracking`, `+linux-smp-load-balancing`, `+linux-cgroup-cpu-weight`, `+linux-sched-frontier`.

### T5 · `how-vscode-stays-responsive`

**VS Code 是怎么搭起来的 / How VS Code Is Put Together.**

Why: the most used editor among the site's readers; open source (microsoft/vscode, MIT) with an engineering
blog that explains its own data structures; its ideas (extension host isolation, LSP) reshaped every editor
since, including the AI ones.

One question: 一个跑在浏览器内核里的编辑器，装了五十个扩展、打开十万行的文件，为什么按键还能立刻出字？

Sources: microsoft/vscode at the pinned tag: `src/vs/editor/common/model/pieceTreeTextBuffer/`,
`src/vs/editor/browser/view/` and `viewParts/`, `src/vs/workbench/api/` (ext host, RPC protocol),
`src/vs/base/parts/ipc/`, `src/vs/platform/instantiation/`, `src/vs/workbench/services/textMate/`; the VS Code
blog ("Text Buffer Reimplementation" 2018, "Bracket pair colorization 10,000x faster" 2021, process sandboxing
and "Migrating to Process Reuse" posts, shrinking-with-name-mangling posts); the wiki's Source Code
Organization page; the LSP specification (3.17 or later) and DAP specification; microsoft/monaco-editor.

Chapters:
1. Electron 里的进程图：main、renderer (workbench)、shared process、extension host、pty host、utility processes.
2. 分层与依赖注入：base / platform / editor / workbench，`createDecorator`.
3. 文本缓冲：piece table 装在红黑树里，为什么不是行数组.
4. 只画看得见的行：view model、viewport、行高与折叠、装饰.
5. 语法高亮：TextMate 正则状态机逐行增量 tokenise，再叠加 semantic tokens / tree-sitter.
6. 扩展宿主：激活事件、RPC 代理、为什么扩展碰不到 DOM.
7. 语言服务器协议：JSON-RPC、增量 `didChange`、一个 M×N 问题变成 M+N.
8. 搜索、文件监视与终端：ripgrep 子进程、watcher、node-pty + xterm.js.
9. 远程开发与 Web：同一套代码拆到两台机器上 (vscode-server, vscode.dev).
10. 前沿：sandboxed renderers, tree-sitter highlighting, GPU-rendered editor lines, AI agents and MCP as "another extension host problem".
11. 出问题先问三件事 (哪个进程在吃 CPU / 哪个扩展拖慢启动 / 语言服务卡在哪).

Labs (central: L1):
- L1 Piece tree: type, delete and paste into a document; watch the original and added buffers, the pieces and
  the line-feed counts each tree node caches; compare the cost of an insert at line 50,000 with a line array.
  Model follows `pieceTreeBase.ts`. Crosscheck: against the published benchmark shape in the 2018 post and the
  repo's own unit-test cases.
- L2 LSP wire: the reader edits a tiny file and sees the exact `textDocument/didChange` (incremental range)
  and `publishDiagnostics` / `completion` messages, encoded per the spec (Content-Length framing, UTF-16
  positions).
- L3 A slow extension: the same 200 ms of blocking work placed in the renderer vs in the extension host, with
  typing latency as the readout.

Must link: `chromium-compositor-isolation`, `chromium-renderingng-pipeline`, `v8-eventloop-microtasks`,
`redis-event-loop`, `nginx-rbtree-timers`, `react-fiber-double-buffer`, `git-index-stat-cache`,
`container-linux-namespaces`, `copy-or-share`.

Owns: `+vscode-process-model`, `+vscode-piece-tree-buffer`, `+vscode-viewport-rendering`,
`+vscode-textmate-tokenisation`, `+vscode-extension-host-rpc`, `+vscode-language-server-protocol`,
`+vscode-frontier`.

### T6 · `how-etcd-agrees-on-one-log`

**etcd 里的 Raft：几台机器怎么对一本日志达成一致 / Raft Inside etcd: How a Few Machines Agree on One Log.**

Why: the store under every Kubernetes cluster; Raft was designed to be understood and etcd's implementation is
the reference one (also used by TiKV's port, CockroachDB originally). The site has proof-of-work and BFT
consensus (`how-a-blockchain-agrees`) and quorum arithmetic (`quorum-replication`), but no crash-fault
consensus.

One question: 三台机器随时可能死一台、网络随时可能断，凭什么对外表现得像一台永不出错的机器？

Sources: etcd-io/raft at the pinned tag (`raft.go`, `log.go`, `log_unstable.go`, `tracker/`, `quorum/`,
`confchange/`, `read_only.go`, `rawnode.go`, `doc.go`); etcd-io/etcd `server/storage/wal`, `server/storage/mvcc`,
`server/etcdserver`, `server/lease`; etcd-io/bbolt; Ongaro & Ousterhout 2014 (USENIX ATC) and Ongaro's thesis
(joint consensus, linearizable reads, pre-vote); etcd.io docs (data model, API guarantees); Jepsen analyses of
etcd 3.4.3 (2020).

Chapters:
1. 复制状态机：同一本日志，同一个顺序.
2. 任期与选举：随机超时、多数票、一任期一票.
3. 日志复制：AppendEntries 的一致性检查、冲突回退.
4. 提交规则：为什么只能直接提交本任期的条目 (the paper's Figure 8).
5. etcd/raft 的形状：一个不做 I/O 的状态机，`Ready` 把"要落盘的、要发送的、可应用的"交给调用者.
6. 落盘：WAL 记录格式与 fsync 的位置、快照与日志截断.
7. 读也要线性一致：ReadIndex 与 lease read，时钟假设在哪.
8. 成员变更：joint consensus、learner.
9. 活性的坑：pre-vote、check-quorum、被隔离节点回来捣乱.
10. Raft 之上的 etcd：MVCC revision、bbolt B+ 树、watch、lease (how Kubernetes uses each).
11. 前沿：Jepsen 发现过什么、etcd 3.6 的变化、大集群的 etcd 分片、对照 Paxos / Multi-Raft (TiKV) / KRaft.
12. 出问题先问三件事.

Labs (central: L1):
- L1 Raft cluster you can break: five nodes running the actual transition rules of `raft.go` (follower /
  pre-candidate / candidate / leader, `maybeCommit`, log matching); the reader partitions, kills, delays and
  proposes. Crosscheck: replay the repo's own datadriven test scripts (`testdata/*.txt`) and match the outcome.
- L2 Figure 8, step by step: the schedule that would lose a committed entry if the leader counted old-term
  replicas, with the rule on and off.
- L3 Stale read: a deposed leader answering locally vs ReadIndex, with a clock-drift slider for lease reads.

Must link: `quorum-replication`, `consensus-incentives-51-attack`, `proof-of-stake-bft`,
`pg-wal-full-page-writes`, `pg-mvcc-snapshot`, `pg-nbtree-lehman-yao`, `replication-vs-erasure-coding`,
`gps-pseudorange-clock-bias` (clocks disagree), `markov-chains` (if the timeout lab uses one).

Owns: `+etcd-raft-leader-election`, `+etcd-raft-log-replication-commit`, `+etcd-raft-ready-loop-wal`,
`+etcd-linearizable-read-index`, `+etcd-raft-membership-change`, `+etcd-mvcc-watch-lease`, `+etcd-frontier`.
T2 and T3 mention Raft in one sentence and point here.

### T7 · `how-elasticsearch-finds-a-document`

**Elasticsearch 和 Lucene 怎么在十亿篇文档里找到那一篇 / How Elasticsearch and Lucene Find One Document in a Billion.**

Why: behind site search, log search and most "搜索框" readers use; Lucene's index is a set of compact data
structures (FST, skip lists, block compression, BKD trees, HNSW) each worth a lab; Chinese tokenisation is a
natural reader hook.

One question: 你敲下三个词，它怎么在几十毫秒里从十亿篇文档中挑出最相关的十篇？

Sources: apache/lucene at the pinned tag (10.x): `codecs/lucene*/` postings format and its package javadoc
(file formats `.tim`, `.tip`, `.doc`, `.pos`), `util/fst/`, `search/similarities/BM25Similarity.java`,
`search/WANDScorer.java`, `MaxScoreBulkScorer.java`, `index/TieredMergePolicy.java`, `util/bkd/`, `util/hnsw/`;
elastic/elasticsearch `server/` (routing, translog, search phases) at the pinned tag; Elastic's and
Grand / Muir / Ferenczi's blog posts and talks on block-max WAND; Robertson & Zaragoza 2009 (BM25); Ding & Suel
2011 (block-max WAND); McCandless's blog on FSTs.

Chapters:
1. 倒排索引：从"文档里有哪些词"翻成"词在哪些文档里".
2. 分析链：分词、小写、词干；中文为什么难 (IK / smartcn / n-gram).
3. 词典：FST 把几百万个词压成一台共享前后缀的自动机.
4. Posting list：按块 delta + 位压缩 (FOR / PFOR)、跳表、位置与短语查询.
5. 相关性：BM25 的每一项在做什么 (k1, b, 长度归一).
6. Top-k 不必算完：MaxScore 与 block-max WAND 的动态剪枝.
7. 段：不可变、flush、refresh 为什么是"近实时"、删除是墓碑、tiered merge.
8. 不是文本的列：doc values、BKD 树 (数值和地理)、聚合.
9. Elasticsearch 的分布式：主分片与副本、路由、translog、query-then-fetch、深分页为什么贵.
10. 向量检索：HNSW、量化、混合检索 (RRF).
11. 前沿：OpenSearch fork, Lucene 10, 对象存储上的无状态搜索, Tantivy / Quickwit, 学习稀疏检索 (ELSER / SPLADE).
12. 出问题先问三件事.

Labs (central: L2):
- L1 Build the index: a few dozen short documents in both languages; term dictionary, postings with real
  delta + bit-packed block encoding, bytes used. Crosscheck: block encoding against Lucene's documented format
  examples.
- L2 BM25 + block-max WAND: score a three-term query; see which blocks are skipped and how many documents were
  never scored; sliders for k1 and b. Crosscheck: scores against the formula in `BM25Similarity`.
- L3 Segments and merges: index, refresh, delete, and watch `TieredMergePolicy` pick merges; search cost
  against segment count.

Must link: `redis-zset-skiplist` (skip lists), `pagerank`, `tokens-bpe`, `hashing`, `binary-search`,
`pg-nbtree-lehman-yao`, `quorum-replication`, `redis-vector-sets-frontier` (HNSW), `block-scaled-formats`
(quantisation), `information-entropy`, `git-packfile-delta` (delta encoding).

Owns: `+lucene-inverted-index-analysis`, `+lucene-fst-term-dictionary`, `+lucene-postings-block-compression`,
`+lucene-bm25-scoring`, `+lucene-block-max-wand`, `+lucene-segments-merge-nrt`, `+elasticsearch-frontier`
(shards and query-then-fetch live in ch9 without a concept, or replace `+lucene-fst-term-dictionary` if the
writer judges the distributed half more searched).

### T8 · `how-ffmpeg-plays-a-video`

**FFmpeg 怎么把一个视频文件变成画面 / How FFmpeg Turns a Video File into Pictures.**

Why: inside nearly every player, browser, short-video app and transcoding farm; H.264 is still the most
decoded format on earth and its transform is small integer arithmetic a page can run exactly.

One question: 一个 100 MB 的 MP4 里装着几十 GB 的画面，播放器是怎么一帧一帧把它们还原出来的？

Sources: FFmpeg/FFmpeg at the pinned tag (7.x / 8.x): `libavformat/mov.c`, `libavcodec/h264*.c`
(`h264_ps.c`, `h264_slice.c`, `h264_cavlc.c`, `h264_cabac.c`, `h264idct_template.c`, `h264_mb.c`),
`libavcodec/decode.c` (send / receive API), `libavfilter/avfiltergraph.c`, `libswscale/`,
`fftools/ffmpeg_sched.c`, `doc/` (ffmpeg.texi, filters.texi); ITU-T H.264 (free PDF) §8.5 transform and §9
entropy coding; ISO BMFF box layout via Apple's QuickTime File Format spec; Richardson, "The H.264 Advanced
Video Compression Standard"; Malvar et al. 2003 (integer transform); x264 docs for the encoder side.

Chapters:
1. 容器不是编码：MP4 的 box 树、`moov` / `mdat`、sample table.
2. 解复用：`AVPacket`、时间基、PTS 与 DTS 为什么不同.
3. 一帧的层次：NAL 单元、SPS / PPS、slice、宏块.
4. 预测一：帧内预测，用邻居猜这一块.
5. 预测二：运动补偿，I / P / B 帧与 GOP，四分之一像素插值.
6. 残差：4×4 整数变换与量化，QP 每加 6 步长翻倍.
7. 熵编码：Exp-Golomb、CAVLC、CABAC (link the arithmetic-coding concept).
8. 去块滤波与参考帧管理 (DPB).
9. 解出来之后：YUV 4:2:0、色彩矩阵、libswscale、音画同步.
10. 滤镜图与一条 `ffmpeg -i` 命令的调度；硬件解码 (VideoToolbox / VAAPI / NVDEC) 接在哪.
11. 编码器那一侧一句话：码率控制与 CRF (x264 owns it; not a teardown here).
12. 前沿：HEVC / AV1 / VVC 多了什么, FFmpeg 8 的变化, 手写汇编的争论, AI 编码 (某方声称).
13. 出问题先问三件事 (花屏 / 音画不同步 / 转码慢).

Labs (central: L2):
- L1 MP4 box explorer: a tiny embedded sample file's bytes parsed into the box tree; click a sample and follow
  `stco` / `stsz` / `stts` to its byte range. Crosscheck: against `ffprobe -show_packets` output captured for
  the same file.
- L2 One 4×4 block, exactly: residual → the standard's integer transform → quantise at a chosen QP →
  dequantise → inverse transform (`ff_h264_idct_add` arithmetic), with the error and the bit cost shown.
  Crosscheck: the standard's matrices and the QP table; round trip at QP 0.
- L3 Motion compensation: block-match a moving pattern between two small frames; residual energy with and
  without prediction; I / P / B decode order against display order.

Must link: `source-coding-huffman-arithmetic`, `predictive-compression-entropy`, `compression-is-prediction`,
`information-entropy`, `quantization`, `fourier`, `sampling`, `chromaticity-diagram-colour-space`, `dsc-chroma`,
`tearing-vsync`, `motion-blur`, `cone-response-trichromacy`, `pixel-clock`.

Owns: `+ffmpeg-container-demux-timestamps`, `+h264-nal-slice-macroblock`, `+h264-intra-inter-prediction`,
`+h264-integer-transform-quantisation`, `+h264-cabac-cavlc`, `+ffmpeg-filter-graph-pipeline`,
`+video-codec-frontier`.

### T9 · `how-figma-syncs-a-canvas`

**多人同时改一张画布为什么不会乱：Figma 与 CRDT / How Many People Edit One Canvas at Once: Figma and CRDTs.**

Why: real-time collaboration is now expected of every tool (Figma, 飞书 / 腾讯文档, Notion); the algorithms are
elegant and simulate well. Figma is closed source, so rule §2.5 applies: Figma's design is described only from
its own engineering posts, and the runnable models follow open-source Yjs and Automerge.

One question: 两个人同一毫秒改了同一个图层，离线的第三个人一小时后才连上，最后三个人屏幕上为什么一模一样？

Sources: Figma engineering blog: Wallace "How Figma's multiplayer technology works" (2019), "Realtime editing
of ordered sequences" (2017, fractional indexing), "Building a professional design tool on the web" (2015),
"WebAssembly cut Figma's load time by 3x" (2017), "Rust in production at Figma" (2018), the multiplayer
reliability / journal posts (2020s), "Figma rendering: powered by WebGPU" (2025); yjs/yjs at a pinned tag
(`src/structs/Item.js`, `src/utils/StructStore.js`, update encoding) and Jahns's YATA paper (Nicolaescu et al.
2016); automerge/automerge and Kleppmann et al. "Local-first software" (2019), Kleppmann & Beresford 2017;
Shapiro et al. 2011 (CRDTs); Ellis & Gibbs 1989 and the Jupiter paper for OT; Gentle's "5000x faster CRDTs"
(2021) and the Eg-walker paper (2024).

Chapters:
1. 问题：延迟、离线、同时编辑，为什么"加锁"和"后到覆盖整份文件"都不行.
2. OT：变换操作 (Google Docs 的路线) 与它为什么需要中心服务器.
3. CRDT：让合并满足交换、结合、幂等；最后写入者胜出寄存器、计数器、集合.
4. Figma 的选择：文档是对象树，每个 (对象, 属性) 一个由服务器定序的 LWW；它明说自己不是纯 CRDT.
5. 树上的难题：重新挂父节点与环；兄弟顺序用 fractional indexing.
6. 文本更难：序列 CRDT (YATA / RGA)，交错问题，墓碑.
7. 让它变快：Yjs 的 struct 合并与二进制更新格式.
8. 服务器那一侧：每个文档一个进程、WebSocket、快照 + 日志 (as Figma has published).
9. 画布渲染：C++ → WASM、自写 WebGL / WebGPU 渲染器、为什么不用 DOM (as published; link the three.js essay).
10. 撤销、光标与在场 (presence).
11. 前沿：local-first, Eg-walker, Automerge 3 的内存下降, 协同编辑里的 AI agent.
12. 出问题先问三件事.

Labs (central: L1):
- L1 Three replicas, one tree: property edits, moves and reorders with a network the reader can delay and cut;
  per-property LWW with server ordering exactly as the 2019 post specifies, fractional indices as the 2017 post
  specifies; convergence checked on reconnect.
- L2 Text CRDT: two users type at the same position; Yjs's YATA integration rule (`Item.integrate`) decides the
  order; interleaving shown with a naive scheme for contrast. Crosscheck: the same edit scripts run through the
  real `yjs` package in `tools/crosscheck.cjs` (dev-time only; nothing shipped).
- L3 OT vs CRDT on one conflict: the same two operations resolved by a transform function and by a CRDT.

Must link: `git-three-way-merge`, `git-commit-dag`, `quorum-replication`, `react-key-reconciliation`,
`v8-eventloop-microtasks`, `chromium-renderingng-pipeline`, `hashing`, `gps-pseudorange-clock-bias`; the
three.js essay's WebGL chapters by page link.

Owns: `+ot-operation-transform`, `+crdt-convergence-lww`, `+figma-multiplayer-property-lww`,
`+fractional-indexing-order`, `+yjs-yata-sequence-crdt`, `+figma-wasm-canvas-renderer`, `+collab-frontier`.
(`crdt-*` and `ot-*` are the one place this series takes near-generic ids; angle 2 has first claim. If it
takes them, rename to `yjs-*` / `figma-*`.)

### T10 · `how-a-chat-app-delivers-a-message`

**一条聊天消息怎么送到对方手机：从微信开源组件看移动 IM / How a Chat Message Reaches the Other Phone: Mobile IM through WeChat's Open-Source Components.**

Why: the software Chinese readers use most. WeChat itself is closed, but Tencent has open-sourced the three
client components that matter (Mars for networking, MMKV for key-value storage, WCDB for the message database)
and its engineers have published on the rest; Signal and Matrix give fully open comparisons. Scope is fixed by
rule §2.5: nothing about WeChat's servers or protocol beyond what Tencent published.

One question: 手机在电梯里断网三十秒，出来以后消息既不丢、不重，也不乱序，客户端到底做了哪些事？

Sources: Tencent/mars at a pinned tag (`mars/stn` long-link and short-link, `longlink_connect_monitor`,
`smart_heartbeat`, `mars/sdt`, `mars/xlog`) and its wiki; Tencent/MMKV (`MMKV.cpp`, `MiniPBCoder`, wiki "design"
page); Tencent/wcdb (repair kit, FTS) and Tencent/sqlcipher; 微信客户端团队 / WeMobileDev public articles
(Mars, smart heartbeat, MMKV, WCDB, the SQLite corruption-repair series; each dated); Signal: signalapp
libsignal and the Double Ratchet / X3DH specifications; Matrix spec (sync API); Android docs on Doze and FCM;
RFC 6455; QUIC RFC 9000 for the frontier.

Chapters:
1. 手机网络的三件难事：NAT 会忘记你、电量、网络说断就断.
2. 长连接与短连接：Mars STN 的两条通道、复合连接 (多 IP 竞速).
3. 心跳：NAT 超时与智能心跳怎样探出最大间隔.
4. 推送：进程被杀之后靠谁叫醒 (FCM / 厂商通道 / APNs)，国内 Android 的特殊处.
5. 消息同步：序列号、拉取与通知结合、去重与乱序 (as published; contrast Matrix `/sync` tokens).
6. 弱网：超时计算、重试、连接状态机.
7. MMKV：mmap + protobuf 追加写，为什么比 SharedPreferences 快，重整与 CRC.
8. 消息库：SQLite + SQLCipher、WAL、全文检索、损坏修复 (link T1 in plain text).
9. xlog：mmap 日志为什么不丢最后几行.
10. 端到端加密长什么样：Signal 的 X3DH 与双棘轮 (WeChat does not offer it; stated as a design contrast).
11. 前沿：QUIC / HTTP/3 长连接, 鸿蒙与 KMP 跨端, RCS, MLS (RFC 9420) 群聊加密.
12. 出问题先问三件事.

Labs (central: L1):
- L1 Heartbeat against a NAT: a NAT table with an idle timeout the reader hides; the Mars smart-heartbeat
  probing (step up on success, back off on failure, per `smart_heartbeat.cc`) finds it; readouts are wake-ups
  per hour and time spent disconnected.
- L2 MMKV file: set, overwrite and delete keys; watch the append-only protobuf bytes in the mmap region, the
  size field, the full rewrite when the file fills. Crosscheck: bytes against a file written by the real
  library (captured once, checked in as a fixture).
- L3 Sync after a gap: messages arrive out of order and duplicated across a reconnect; a sequence-number
  cursor restores the order; the reader chooses where the connection drops.

Must link: `tcp-congestion-control`, `container-veth-bridge-nat`, `fork-copy-on-write` (mmap), `page-faults`,
`io-stack`, `hybrid-encrypted-container`, `one-way-function-discrete-log`, the `a-secret-in-public` page,
`redis-bgsave-cow-aof` (append-only + rewrite), `nginx-c10k-architecture`.

Owns: `+im-long-connection-nat`, `+mars-smart-heartbeat`, `+im-push-wakeup`, `+im-message-sync-sequence`,
`+mmkv-mmap-protobuf`, `+wcdb-sqlite-repair`, `+mobile-im-frontier`.

Risk: highest of the ten for sourcing. If the pinned Mars source and the dated team articles do not support a
chapter (5 is the weakest), it is rewritten around Matrix's open spec or cut.

## 4. Ownership between the teardowns

| Topic | Owner | Others |
|---|---|---|
| Raft, linearizable reads, membership change | T6 | T2 (KRaft), T3 (etcd): one sentence, plain text |
| SQLite pager, WAL, B-tree pages | T1 | T10 ch8 links; T6 names bbolt only |
| Page cache + zero copy as a design choice | T2 (`kafka-page-cache-zero-copy`) | T7 mentions mmap'd segments, links |
| Segment files, merge / compaction | T7 for Lucene merges, T2 for log compaction; different things, each links the other |
| cgroups, namespaces, images | live containers essay | T3, T4 link |
| Scheduling a CPU | T4 | T3's scheduler places pods; one sentence distinguishing them |
| HNSW vector search | `redis-vector-sets-frontier` (live) | T7 ch10 links, no concept |
| Entropy coding theory, DCT / Fourier | live information and signal lessons | T8 applies |
| Piece tree, LSP | T5 | T9 mentions editor buffers in one sentence |
| Generic OS / networking / database / data-structure terms | angle 2 | all teardowns link (§2.3, §2.4) |

## 5. Production

As `specs/child-development-series.md` §5 (writer → independent reviewer → serial registrar; Opus writes both
languages; concept cap 6 + frontier), with these differences: the claims table is keyed by source location
(file, function, tag or URL + date) instead of study type; the reviewer re-opens the source at the pinned tag
and re-derives two or three numbers per lab; where the real binary is installable on the build host the
writer's `tools/crosscheck.cjs` must run against it.

| Wave | Essays | Why |
|---|---|---|
| 1 | **T1 SQLite, T2 Kafka, T3 Kubernetes** | Highest reader interest, the best documented sources of the ten, and no shared mechanism, so three writers do not collide. T1 can be verified against the `sqlite3` binary on the build host. |
| 2 | T4 Linux scheduler, T5 VS Code, T6 etcd Raft | T6 after T3 so the Kubernetes essay's plain-text mention converts to a link; T4 after angle 2's OS essays if they are close. |
| 3 | T7 Lucene / Elasticsearch, T8 FFmpeg | Measure the atlas index first. |
| 4 | T9 Figma / CRDT, T10 mobile IM | The two with the most blog-sourced material; write last, review hardest. |
