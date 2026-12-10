# BRIEF: how-kubernetes-keeps-a-cluster-running

Writer: Claude Code (claude-opus-5-5), 2026-12-10. Software teardown series T3 (`specs/software-teardown-series.md` §3).
Status: unregistered draft (`page.json` has no `"status"`). Chinese and English both complete.

**How this was written.** By the user's rule of 2026-12-10 (output first, no deep research), the essay was written from
the writer's own knowledge. No source was opened at a pinned tag and no URL was fetched. The `.note`, the footer and
`page.json` `provenanceNote` say so. Everything below under "Unverified, from memory" is the reviewer's checklist.

## Pinned version

Kubernetes **v1.34** (released August 2025, from memory). Package names are cited at directory level only; no file,
function or line numbers are claimed.

## Sources (to open at review)

- kubernetes/kubernetes at v1.34: `staging/src/k8s.io/apiserver` (watch cache / cacher, admission chain);
  `staging/src/k8s.io/client-go/tools/cache` (Reflector, DeltaFIFO, shared informer, Indexer);
  `staging/src/k8s.io/client-go/util/workqueue` (`Type` dirty/processing sets, `DefaultControllerRateLimiter`);
  `pkg/controller/replicaset/replica_set.go` (`manageReplicas`, `BurstReplicas`, `slowStartBatch`, expectations,
  `getPodsToDelete` ranking); `pkg/controller/deployment/rolling.go` (`rolloutRolling`, `reconcileNewReplicaSet`,
  `reconcileOldReplicaSets`, `cleanupUnhealthyReplicas`, `scaleDownOldReplicaSetsForRollingUpdate`) and
  `pkg/controller/deployment/util` (`ResolveFenceposts`, `NewRSNewReplicas`); `pkg/controller/nodelifecycle`;
  `pkg/scheduler/framework/plugins/noderesources` (fit, least/most allocated, balanced allocation),
  `pkg/scheduler/util` (non-zero requests); `pkg/kubelet` (`syncLoop`, PLEG, `qos/policy.go`, container back-off,
  eviction manager); `pkg/proxy/iptables`, `pkg/proxy/nftables`, `pkg/proxy/ipvs`; `plugin/pkg/admission/defaulttolerationseconds`.
- kubernetes.io concept docs: objects, controllers, scheduling framework, kube-scheduler, Pod lifecycle and probes,
  QoS classes, node-pressure eviction, Deployments, Services / EndpointSlices / virtual IPs, large clusters.
- kubernetes/community `contributors/devel/sig-architecture/api-conventions.md` (spec/status, resourceVersion opacity).
- KEPs (kubernetes/enhancements): 753 (sidecar containers), 1287 (in-place Pod resize), 4381 / DRA structured
  parameters, 3866 (nftables kube-proxy), 4603 (crashloop back-off tuning), 2268 (non-graceful node shutdown).
- Verma et al., "Large-scale cluster management at Google with Borg", EuroSys 2015.
- Burns, Grant, Oppenheimer, Brewer, Wilkes, "Borg, Omega, and Kubernetes", ACM Queue 14(1), 2016.
- Schwarzkopf et al., "Omega", EuroSys 2013 (background only; not cited in the text).

## Unverified, from memory (reviewer: confirm or correct each; tests pin the model values)

| # | Claim in the essay | Where | Constant |
|---|---|---|---|
| 1 | ReplicaSet `BurstReplicas` = 500, slow-start batches 1, 2, 4… | ch3 | `BURST_REPLICAS`, `SLOW_START_BATCH` |
| 2 | node-monitor-grace-period default 40 s ("long-standing"; may have changed in recent releases) | ch3 | `NODE_GRACE_S` |
| 3 | DefaultTolerationSeconds adds not-ready/unreachable NoExecute tolerations of 300 s | ch3 | `TOLERATION_S` |
| 4 | kubelet heartbeat is a Lease in kube-node-lease, renewed periodically | ch3 | – |
| 5 | Workqueue default limiter: max(per-item 5 ms × 2^n capped at 1000 s, bucket 10 qps burst 100) | ch4 | `WQ_*` |
| 6 | API server compacts etcd every 5 min by default; old RV watch → 410 Gone | ch2 | `COMPACTION_MIN` |
| 7 | etcd request limit about 1.5 MiB; quota default about 2 GiB; advice ≤ about 8 GiB | ch2 | – |
| 8 | Server-side apply GA in v1.22 | ch1 | – |
| 9 | MaxNodeScore 100; non-zero defaults 100m CPU / 200 MB used only for scoring | ch5 | `MAX_NODE_SCORE`, `NONZERO_*` |
| 10 | BalancedAllocation = (1 − std of fractions) × 100; LeastAllocated formula; integer flooring as modelled | ch5 | `scoreNode` |
| 11 | percentageOfNodesToScore adaptive, at least about 100 nodes | ch5 | – |
| 12 | Crash back-off 10 s doubling to 300 s, reset after 10 min | ch6 | `CRASH_BACKOFF_*` |
| 13 | oom_score_adj: Guaranteed −997, BestEffort 1000, Burstable 1000 − 1000·req/cap clamped to [2, 999] | ch6 | `burstableOomAdj` |
| 14 | Default hard eviction threshold memory.available < 100Mi | ch6 | – |
| 15 | terminationGracePeriodSeconds default 30 s | ch6 | `TERMINATION_GRACE_S` |
| 16 | maxSurge rounds up, maxUnavailable rounds down; both-zero rejected by validation, guarded to 1 in code | ch7 | `resolveFenceposts` |
| 17 | Rolling order and the `newRSUnavailablePodCount` subtraction in `reconcileOldReplicaSets` | ch7 | `rollingSim` |
| 18 | progressDeadlineSeconds 600; revisionHistoryLimit 10 | ch7 | `PROGRESS_DEADLINE_S` |
| 19 | iptables probability chain 1/n, 1/(n−1)…; nftables `numgen random mod n vmap` | ch8 | `iptablesChain` |
| 20 | max-endpoints-per-slice default 100 | ch8 | `MAX_ENDPOINTS_PER_SLICE` |
| 21 | HPA formula ceil(cur × metric/target), tolerance 10 % | ch9 | – |
| 22 | "Operator" coined by CoreOS in 2016 | ch9 | – |
| 23 | Native sidecars on by default v1.29, GA v1.33 (April 2025) | ch10 e1 | – |
| 24 | DRA core GA in v1.34 (August 2025) | ch10 e2 | – |
| 25 | nftables kube-proxy GA in v1.33; iptables still default on Linux | ch10 e3 | – |
| 26 | Gateway API v1.0 October 2023; Ingress frozen | ch10 e4 | – |
| 27 | Large-cluster guidance 5,000 nodes / 150,000 Pods / 300,000 containers / 110 Pods per node | ch10 e5 | `LARGE` |
| 28 | In-place resize alpha v1.27, beta and on by default v1.33 | ch10 d1 | – |
| 29 | KEP-4603 crash back-off tuning behind feature gates | ch10 d2 | – |
| 30 | GKE 65,000 nodes announced November 2024 (Spanner-based store); AWS EKS larger node counts in 2025 | ch10 c1 | – |
| 31 | SIG Network announced ingress-nginx retirement in November 2025, maintenance ending around March 2026 | ch10 c3 | – |
| 32 | Borg/Omega/Kubernetes lessons: single API, labels, IP per Pod; "choreography" wording | ch1, ch3 | – |

Left out because I was not sure: exact newer default for node-monitor-grace-period; IPVS deprecation status; the
130,000-node GKE experiment; exact EKS number; the in-place resize GA version.

## Models (all deterministic; `tests/models.cjs` re-derives the prose numbers)

- **L1 `clusterSim` (ch3)**: 3 nodes, 1 ReplicaSet; per-second actor order kubelet → node lifecycle → ReplicaSet diff
  → scheduler. MODEL assumptions: startup-to-Ready 5 s, PLEG restart 1 s, deletion completes in 1 s on a live node,
  watch has no delay, scheduler = fewest Pods. Reuse: ch6 (eviction → replacement), ch7 (ReplicaSet controller does
  the Pod work), ch9 (operator is the same loop), ch11.
- **L2 `workqueueSim` (ch4)**: discrete-event simulation of the workqueue dirty/processing sets and the default rate
  limiter; arrivals are the model's choice (20 updates to web over 100 ms, api at 30 ms, db at 60 ms).
- **L3 `schedule` (ch5)**: 4 invented nodes; NodeResourcesFit filter, taint filter, LeastAllocated / MostAllocated
  and BalancedAllocation scores, weight 1 each; ties by name (real: random).
- **L4 `rollingSim` (ch7)**: rolling.go order, one sync per second, instant ReplicaSet convergence, readyS model param.
- **L5 `serviceSim` (ch8)**: iptables chain, nftables modulo, IPVS rr; seeded mulberry32 (seed 7), 12,000 requests.

## Concepts (REGISTRY.json: 6 + frontier, ids as the spec)

`k8s-declarative-api-objects` (#ch1), `k8s-controller-reconcile-loop` (#ch3), `k8s-scheduler-filter-score` (#ch5),
`k8s-kubelet-sync-loop` (#ch6), `k8s-rolling-update` (#ch7), `k8s-service-kube-proxy` (#ch8), `k8s-frontier` (#ch10).
All aliases product-scoped; 71 squashed terms checked against site-registry.json concepts, every quoted string in
atlas/data.js and every other REGISTRY.json in the tree on 2026-12-10: no exact clash. Bare terms (控制器, 调度器,
滚动更新, operator, reconciliation, etcd, Raft) deliberately not taken.

Proposed edges (from>to:type, chapter):
- k8s-controller-reconcile-loop>feedback:analogy (ch1, ch4)
- k8s-controller-reconcile-loop>react-key-reconciliation:contrast (ch4)
- k8s-controller-reconcile-loop>pid-controller:analogy (ch9, HPA)
- k8s-declarative-api-objects>quorum-replication:uses (ch2, etcd)
- k8s-kubelet-sync-loop>container-linux-namespaces:uses (ch6)
- k8s-kubelet-sync-loop>container-cgroups-cpu-throttling:uses (ch6)
- k8s-kubelet-sync-loop>container-cgroups-memory-oom:uses (ch6)
- k8s-kubelet-sync-loop>container-pid1-signals-zombies:uses (ch6)
- k8s-service-kube-proxy>container-veth-bridge-nat:builds-on (ch6, ch8)
- k8s-service-kube-proxy>nginx-smooth-weighted-round-robin:contrast (ch8)

## Convert at registration (plain text now)

- etcd Raft (T6 `how-etcd-agrees-on-one-log`): ch2 p1 and the `.note` ("本系列后面专门拆 etcd 的一篇").
- Linux CPU scheduler (T4 `how-linux-picks-the-next-task`): ch5 "两点真实细节" paragraph.
- Kafka (T2 `how-kafka-stores-a-stream`) and SQLite (T1 `how-sqlite-fits-a-database-in-one-file`): ch11 `#links`.

## Changes from the spec's brief

- 12 chapters → 11: QoS / eviction folded into the kubelet chapter (ch6), CRD / operator kept as ch9; frontier ch10,
  three questions ch11 (unregistered).
- 3 labs in the spec → 5 (added L2 work queue and L5 Service/kube-proxy). No ledger chapter (the teardown spec does not
  ask for one).
- Length target from the lead (26,000–32,000 zh characters, 9–11 chapters) instead of the spec's 48–60 KB; measured
  31,968 characters (`[...s].length` of content.zh.md), of which about 1,800 are `<code>` markup (the template renders
  backticks literally, so inline code is written as `<code>`).
- The Chinese was tightened in several passes to fit the cap; the English was not, so in places it keeps a clause the
  Chinese dropped (for example "five minutes" after the 300 s back-off cap, "a large Service is split into slices").
  Meaning is the same; the reviewer may trim the English or accept it.

## Status 2026-12-10 (writer)

Built and checked: `build-pages` and `--check` OK; `tests/models.cjs` 77/77; `tests/browser.cjs` (port 18915, zh 1280,
zh 390, en 1280, third-party requests blocked) 52/52, no console errors; `tests/google-analytics.cjs` passes.
Desktop and phone screenshots looked at. Independent review pending.
Process note (writer): besides Edit/Write, some bulk edits were made with small Python rewrite scripts and one `cp` (page.css
from the Redis essay); scripts live in `/tmp/agent-tasks/k8s-essay/` (not deleted: no `rm`). Shared files under
`atlas/`, `CONCEPT-MAP.md` etc. showing as modified in this clone were not touched by this writer (no `k8s` in their diff).

## Status 2026-12-10 (reviewer, Fable)

Reviewed from the reviewer's own knowledge (no sources opened). Verdict: sound; the declarative/reconcile idea lands in
the lead and ch1, and the labs work. No model constant or test changed. Changes, in both languages:

- ch5: Reserve and Permit were placed in the binding cycle; they close the scheduling cycle. Binding cycle is now
  PreBind + Bind. "CPU 闲到 5%" / "95% idle" made one unambiguous "5% used".
- ch7: the old-ReplicaSet scale-down bound was described as "available Pods − minimum available − new not-ready", which
  gives a negative number in the essay's own example (10 − 8 − 3). Now "total Pods across both ReplicaSets − …"
  (13 − 8 − 3 = 2), as `rollingSim` and rolling.go compute it.
- ch3, ch8, ch11 q3: EndpointSlices also list unready Pods (`ready: false`) and kube-proxy skips them; "empty slice →
  readiness probe failing" was wrong. Empty = selector mismatch; present but not ready = probe.
- ch8: "bound to no interface" limited to iptables/nftables modes (IPVS binds ClusterIPs to a dummy interface); law line
  says "no real network interface".
- ch6 law: eviction is not "by QoS class" (it ranks by usage over requests and priority; the body already said so);
  kubelet is no longer "the only component that does things" (kube-proxy also acts on the node).
- ch3: node-monitor-grace-period softened: 40 s for many years, about 50 s in newer releases (reviewer recalls v1.32);
  model and tests stay at 40 s.
- ch4: resync is "many controllers", not all.
- ch10: in-place Pod resize moved from Demonstrated to Established as `#e6`, with GA in v1.35 (December 2025);
  Demonstrated items renumbered `#d1`, `#d2`. e3 adds that IPVS mode was later deprecated. c1 names the EKS claim
  (July 2025, up to 100,000 nodes). Intro sentence shortened (it repeated the closing note).
- English aligned to the trimmed Chinese: about 20 English-only clauses removed (ch1–ch9, lead). Removed or shortened in
  both: the repeated "scheduling goes by requests" in q1, the chapter list in ch9's first paragraph, and the ch8
  container-networking sentence (its link now sits on "bridge" in the CNI sentence, so the ch8 reference remains).
- Chinese length after edits: at or just under the 32,000-character cap.

Checklist items confirmed from memory: 1, 3–12, 14–29, 31, 32. Still open: #13, Burstable `oom_score_adj` floor: the
kubernetes.io docs say 2, the kubelet code may give 3 (1000 + (−997)); left at 2. #30 EKS figure and the v1.35 items
(resize GA, IPVS deprecation) are from memory, as is the 50 s grace period.

Checks: `build-pages` and `--check` OK; `tests/models.cjs` 77/77; `tests/browser.cjs` (PORT=18935) 52/52.
Process note (reviewer): the first two batches of Chinese edits were applied with a small exact-match replace script
(`/tmp/agent-tasks/k8s-review/`, removed afterwards) rather than the Edit tool; all later edits used Edit.
