/* Pure deterministic models for "How Kubernetes Keeps a Cluster the Way You Declared It".
   UMD module: window.K8sModels in the browser, require('./models.js') in Node. No dependencies, no clock,
   no Math.random: every run of a model with the same inputs gives the same output.
   Constants are the defaults as the writer knows them for Kubernetes v1.34 (written from knowledge, not
   re-opened at the tag; BRIEF.md lists each one for the reviewer). Timings marked MODEL are the toy's own
   assumptions, not Kubernetes defaults. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.K8sModels = factory();
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const CONST = {
    VERSION: 'v1.34',
    BURST_REPLICAS: 500,            // pkg/controller/replicaset: BurstReplicas
    SLOW_START_BATCH: 1,            // pkg/controller: SlowStartInitialBatchSize (batches 1, 2, 4, ...)
    NODE_GRACE_S: 40,               // kube-controller-manager --node-monitor-grace-period, long-standing default
    TOLERATION_S: 300,              // DefaultTolerationSeconds admission plugin: not-ready / unreachable, NoExecute
    WQ_BASE_MS: 5,                  // client-go/util/workqueue DefaultControllerRateLimiter: per-item exponential base
    WQ_MAX_MS: 1000 * 1000,         //   ... cap 1000 s
    WQ_QPS: 10,                     //   ... overall token bucket 10 qps
    WQ_BURST: 100,                  //   ... burst 100
    CRASH_BACKOFF_INIT_S: 10,       // pkg/kubelet: container restart back-off, initial
    CRASH_BACKOFF_MAX_S: 300,       //   ... cap (5 min)
    CRASH_BACKOFF_RESET_S: 600,     //   ... reset after a container runs this long
    MAX_NODE_SCORE: 100,            // pkg/scheduler/framework: MaxNodeScore
    NONZERO_MILLICPU: 100,          // pkg/scheduler/util: default non-zero CPU request used only for scoring
    NONZERO_MEM_MIB: 200,           //   ... and memory (200 MB)
    SURGE_DEFAULT_PCT: 25,          // apps/v1 Deployment defaults: maxSurge 25%
    UNAVAIL_DEFAULT_PCT: 25,        //   ... maxUnavailable 25%
    PROGRESS_DEADLINE_S: 600,       //   ... progressDeadlineSeconds
    TERMINATION_GRACE_S: 30,        // terminationGracePeriodSeconds default
    MAX_ENDPOINTS_PER_SLICE: 100,   // kube-controller-manager --max-endpoints-per-slice default
    COMPACTION_MIN: 5,              // kube-apiserver --etcd-compaction-interval default
    LARGE: { nodes: 5000, pods: 150000, containers: 300000, podsPerNode: 110 }, // "Considerations for large clusters"
    OOM_GUARANTEED: -997, OOM_BESTEFFORT: 1000, // pkg/kubelet/qos policy
    /* MODEL assumptions (not Kubernetes defaults) */
    L1_STARTUP_S: 5,                // container start to Ready in the toy (image already on the node)
    L1_ACTION_T: 20,                // the reader's action happens at t = 20 s
    L1_PAUSE: [10, 70],             // "controller-manager down" window
    L1_HORIZON: 420
  };

  function fmt(x, d, locale) {
    if (!isFinite(x)) return '∞';
    const dec = d == null ? 0 : d;
    return Number(x).toLocaleString(locale === 'zh' ? 'zh-CN' : 'en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });
  }
  function rng(seed) { // mulberry32
    let a = seed >>> 0;
    return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }

  /* ═════════ L1 (ch3): a miniature cluster, the ReplicaSet diff, the node lifecycle controller ═════════
     Actors run once per simulated second in a fixed order; each acts only on what it can see in the store.
     action: 'del1' | 'del2' | 'crash' | 'node' | 'scale5' | 'scale1'; pause: controller-manager down 10–70 s. */
  function clusterSim(opts) {
    const o = Object.assign({ replicas: 3, action: 'del1', pause: false, horizon: CONST.L1_HORIZON }, opts || {});
    const NODES = ['node-a', 'node-b', 'node-c'];
    const nodes = NODES.map(n => ({ name: n, up: true, ready: true, beat: 0, taintAt: null }));
    let rv = 1000, seq = 0, replicas = o.replicas;
    const pods = [], log = [], frames = [];
    const ev = (t, type, kind, name, what) => { rv += 1; log.push({ t, type, kind, name, rv, what }); };
    const mk = t => { seq += 1; const name = 'web-' + String.fromCharCode(96 + ((seq - 1) % 26) + 1) + (seq > 26 ? seq : ''); const p = { name, node: null, created: t, bound: null, started: null, ready: false, readyAt: null, deleting: null, restarts: 0, crashedAt: null }; pods.push(p); ev(t, 'ADDED', 'Pod', name, 'create'); return p; };
    // steady state at t = 0: one pod per node, already Ready
    for (let i = 0; i < o.replicas; i++) { const p = mk(-60); p.node = NODES[i % 3]; p.bound = -59; p.started = -58; p.ready = true; p.readyAt = -53; }
    log.length = 0; rv = 1000;
    const paused = t => o.pause && t >= CONST.L1_PAUSE[0] && t < CONST.L1_PAUSE[1];
    const active = () => pods.filter(p => !p.deleting && !p.gone);
    let created = 0, firstCreate = null;
    for (let t = 0; t <= o.horizon; t++) {
      /* the reader's action */
      if (t === CONST.L1_ACTION_T) {
        const live = active().filter(p => p.ready);
        if (o.action === 'del1' || o.action === 'del2') {
          for (const p of live.slice(0, o.action === 'del1' ? 1 : 2)) { p.deleting = t; p.ready = false; ev(t, 'MODIFIED', 'Pod', p.name, 'deletionTimestamp'); }
        } else if (o.action === 'crash') {
          const p = live[0]; p.ready = false; p.crashedAt = t; ev(t, 'MODIFIED', 'Pod', p.name, 'containerExited');
        } else if (o.action === 'node') {
          nodes[2].up = false;
        } else if (o.action === 'scale5' || o.action === 'scale1') {
          replicas = o.action === 'scale5' ? 5 : 1; ev(t, 'MODIFIED', 'ReplicaSet', 'web', 'spec.replicas=' + replicas);
        }
      }
      /* kubelets: heartbeat (Lease), finish deletions, restart crashed containers, start bound pods, readiness */
      for (const n of nodes) if (n.up) n.beat = t;
      for (const p of pods) {
        if (p.gone) continue;
        const n = p.node && nodes.find(x => x.name === p.node);
        if (!n || !n.up) continue;
        if (p.deleting != null && t >= p.deleting + 1) { p.gone = true; ev(t, 'DELETED', 'Pod', p.name, 'removed'); continue; }
        if (p.deleting != null) continue;
        if (p.crashedAt != null && t >= p.crashedAt + 1) { p.restarts += 1; p.started = t; p.crashedAt = null; ev(t, 'MODIFIED', 'Pod', p.name, 'restartCount=' + p.restarts); }
        if (p.bound != null && p.started == null && t >= p.bound + 1) { p.started = t; ev(t, 'MODIFIED', 'Pod', p.name, 'phase=Running'); }
        if (p.started != null && !p.ready && p.crashedAt == null && t >= p.started + CONST.L1_STARTUP_S) { p.ready = true; p.readyAt = t; ev(t, 'MODIFIED', 'Pod', p.name, 'Ready=True'); }
      }
      if (!paused(t)) {
        /* node lifecycle controller: grace period, NotReady, NoExecute taint, eviction after the toleration */
        for (const n of nodes) {
          if (n.ready && t - n.beat > CONST.NODE_GRACE_S) {
            n.ready = false; n.taintAt = t; ev(t, 'MODIFIED', 'Node', n.name, 'Ready=Unknown');
            for (const p of pods) if (p.node === n.name && !p.gone && p.ready) { p.ready = false; ev(t, 'MODIFIED', 'Pod', p.name, 'Ready=False'); }
          }
          if (!n.ready && n.taintAt != null && t >= n.taintAt + CONST.TOLERATION_S) {
            for (const p of pods) if (p.node === n.name && !p.gone && p.deleting == null) { p.deleting = t; ev(t, 'MODIFIED', 'Pod', p.name, 'deletionTimestamp'); }
          }
        }
        /* ReplicaSet controller: manageReplicas, diff = active pods - spec.replicas */
        const act = active();
        const diff = act.length - replicas;
        if (diff < 0) {
          const want = Math.min(-diff, CONST.BURST_REPLICAS);
          for (let i = 0; i < want; i++) { mk(t); created += 1; if (firstCreate == null) firstCreate = t; }
        } else if (diff > 0) {
          for (const p of podsToDelete(act, diff)) { p.deleting = t; p.ready = false; ev(t, 'MODIFIED', 'Pod', p.name, 'deletionTimestamp'); }
        }
      }
      /* scheduler: bind pending pods to Ready nodes with the fewest pods (ties: name order) */
      for (const p of pods) {
        if (p.gone || p.node || p.deleting != null || p.created >= t) continue;
        const ok = nodes.filter(n => n.ready);
        if (!ok.length) continue;
        const load = n => pods.filter(q => q.node === n.name && !q.gone && q.deleting == null).length;
        ok.sort((a, b) => load(a) - load(b) || a.name.localeCompare(b.name));
        p.node = ok[0].name; p.bound = t; ev(t, 'MODIFIED', 'Pod', p.name, 'nodeName=' + p.node);
      }
      frames.push({
        t,
        ready: pods.filter(p => !p.gone && p.ready && p.deleting == null).length,
        active: pods.filter(p => !p.gone && p.deleting == null).length,
        pods: pods.filter(p => !p.gone).map(p => ({ name: p.name, node: p.node, ready: p.ready, deleting: p.deleting != null, restarts: p.restarts, nodeUp: p.node ? nodes.find(n => n.name === p.node).up : true })),
        nodes: nodes.map(n => ({ name: n.name, up: n.up, ready: n.ready })),
        rv
      });
    }
    const want = replicas;
    const tDrop = frames.findIndex(f => f.t >= CONST.L1_ACTION_T && f.ready < Math.min(o.replicas, want));
    let tConv = null;
    const good = f => f.ready === want && f.active === want;
    for (let i = frames.length - 1; i >= 0; i--) { if (!good(frames[i])) { tConv = i + 1 < frames.length ? frames[i + 1].t : null; break; } }
    if (tConv == null && frames.every(good)) tConv = 0;
    return { frames, log, created, firstCreate, replicas: want, tDrop: tDrop < 0 ? null : frames[tDrop].t, tConv, restarts: pods.reduce((s, p) => s + p.restarts, 0) };
  }
  // getPodsToDelete ranking, simplified: unscheduled < not running < not ready < more pods on the same node < newer
  function podsToDelete(act, n) {
    const onNode = p => act.filter(q => q.node && q.node === p.node).length;
    const rank = p => [p.node ? 1 : 0, p.started != null ? 1 : 0, p.ready ? 1 : 0, -onNode(p), -p.created];
    return act.slice().sort((a, b) => { const ra = rank(a), rb = rank(b); for (let i = 0; i < ra.length; i++) if (ra[i] !== rb[i]) return ra[i] - rb[i]; return a.name < b.name ? 1 : -1; }).slice(0, n);
  }
  function frameAt(sim, t) { return sim.frames[Math.max(0, Math.min(sim.frames.length - 1, Math.round(t)))]; }

  /* ═════════ L2 (ch4): informer handler -> workqueue -> workers, with the default rate limiter ═════════
     Queue semantics follow client-go workqueue: a dirty set dedupes, a processing set keeps one key on one worker. */
  function itemBackoffMs(failures) { return Math.min(CONST.WQ_BASE_MS * Math.pow(2, failures), CONST.WQ_MAX_MS); }
  function failuresToCap() { let k = 0; while (itemBackoffMs(k) < CONST.WQ_MAX_MS) k++; return k + 1; } // the (k+1)-th failure waits the cap
  function workqueueSim(opts) {
    const o = Object.assign({ burst: 20, spanMs: 100, workMs: 40, failures: 3, workers: 1 }, opts || {});
    const arrivals = [];
    for (let i = 0; i < o.burst; i++) arrivals.push({ t: o.burst === 1 ? 0 : Math.round(i * o.spanMs / (o.burst - 1)), key: 'web' });
    arrivals.push({ t: 30, key: 'api' }, { t: 60, key: 'db' });
    arrivals.sort((a, b) => a.t - b.t || (a.key < b.key ? -1 : 1));
    const queue = [], dirty = new Set(), processing = new Set(), fails = {};
    let tokens = CONST.WQ_BURST, tokT = 0;
    const timers = []; // delayed adds {t, key}
    const runs = [], waits = [], depth = [];
    const workers = Array.from({ length: o.workers }, () => ({ busyUntil: 0, key: null, start: 0 }));
    let failLeft = o.failures, maxDepth = 0;
    const add = key => { if (dirty.has(key)) return false; dirty.add(key); if (!processing.has(key)) queue.push(key); return true; };
    const when = (key, now) => {
      const f = fails[key] || 0; fails[key] = f + 1;
      const item = itemBackoffMs(f);
      tokens = Math.min(CONST.WQ_BURST, tokens + (now - tokT) * CONST.WQ_QPS / 1000); tokT = now; // token bucket
      let bucket = 0; tokens -= 1; if (tokens < 0) bucket = -tokens * 1000 / CONST.WQ_QPS;
      return Math.max(item, bucket);
    };
    let ai = 0, now = 0, dedup = 0, guard = 0;
    while (guard++ < 100000) {
      // next event time: arrival, timer, or worker done
      const cands = [];
      if (ai < arrivals.length) cands.push(arrivals[ai].t);
      for (const tm of timers) cands.push(tm.t);
      for (const w of workers) if (w.key) cands.push(w.busyUntil);
      if (!cands.length && !queue.length) break;
      if (cands.length) now = Math.max(now, Math.min(...cands));
      // completions first
      for (const w of workers) if (w.key && w.busyUntil <= now) {
        const key = w.key, failed = key === 'web' && failLeft > 0;
        runs.push({ key, start: w.start, end: w.busyUntil, worker: workers.indexOf(w), ok: !failed });
        processing.delete(key); w.key = null;
        if (dirty.has(key)) queue.push(key);
        if (failed) { failLeft -= 1; const d = when(key, now); timers.push({ t: now + d, key }); waits.push({ key, from: now, to: now + d }); }
        else delete fails[key];
      }
      for (let i = timers.length - 1; i >= 0; i--) if (timers[i].t <= now) { add(timers[i].key); timers.splice(i, 1); }
      while (ai < arrivals.length && arrivals[ai].t <= now) { if (!add(arrivals[ai].key)) dedup += 1; ai++; }
      for (const w of workers) if (!w.key && queue.length) {
        const key = queue.shift(); processing.add(key); dirty.delete(key);
        w.key = key; w.start = now; w.busyUntil = now + o.workMs;
      }
      maxDepth = Math.max(maxDepth, queue.length);
      depth.push([now, queue.length]);
      if (ai >= arrivals.length && !timers.length && !queue.length && workers.every(w => !w.key)) break;
    }
    const webRuns = runs.filter(r => r.key === 'web');
    return { arrivals, runs, waits, depth, events: arrivals.length, reconciles: runs.length, webRuns: webRuns.length, dedup, maxDepth, end: runs.length ? Math.max(...runs.map(r => r.end)) : 0, webDone: webRuns.length ? webRuns[webRuns.length - 1].end : 0 };
  }

  /* ═════════ L3 (ch5): Filter and Score over four nodes (NodeResourcesFit, BalancedAllocation, taints) ═════════ */
  const SCHED_NODES = [
    { name: 'node-a', cpu: 4000, mem: 16384, cpuUsed: 1500, memUsed: 6144, taint: null },
    { name: 'node-b', cpu: 4000, mem: 16384, cpuUsed: 500, memUsed: 2048, taint: null },
    { name: 'node-c', cpu: 8000, mem: 32768, cpuUsed: 0, memUsed: 0, taint: 'dedicated=batch:NoSchedule' },
    { name: 'node-d', cpu: 4000, mem: 8192, cpuUsed: 2500, memUsed: 4096, taint: null }
  ];
  function scoreNode(n, pod, strategy) {
    // scoring uses non-zero defaults for a container that requests nothing
    const pc = pod.cpu || CONST.NONZERO_MILLICPU, pm = pod.mem || CONST.NONZERO_MEM_MIB;
    const rc = n.cpuScore + pc, rm = n.memScore + pm;
    const part = (req, cap) => strategy === 'most'
      ? (req > cap ? 0 : Math.floor(req * CONST.MAX_NODE_SCORE / cap))
      : (req > cap ? 0 : Math.floor((cap - req) * CONST.MAX_NODE_SCORE / cap));
    const fit = Math.floor((part(rc, n.cpu) + part(rm, n.mem)) / 2);
    const fc = Math.min(rc / n.cpu, 1), fm = Math.min(rm / n.mem, 1);
    const std = Math.abs(fc - fm) / 2; // standard deviation of two fractions
    const bal = Math.floor((1 - std) * CONST.MAX_NODE_SCORE);
    return { fit, bal, total: fit + bal };
  }
  function filterNode(n, pod, tolerate) {
    if (n.taint && !tolerate) return 'taint';
    if (n.cpuUsed + pod.cpu > n.cpu) return 'cpu';
    if (n.memUsed + pod.mem > n.mem) return 'mem';
    return null;
  }
  function schedule(opts) {
    const o = Object.assign({ cpu: 500, mem: 1024, count: 4, strategy: 'least', tolerate: false, noRequests: false }, opts || {});
    const pod = o.noRequests ? { cpu: 0, mem: 0 } : { cpu: o.cpu, mem: o.mem };
    const nodes = SCHED_NODES.map(n => Object.assign({}, n, { cpuScore: n.cpuUsed, memScore: n.memUsed, placed: 0 }));
    const placements = [];
    let table = null;
    for (let k = 0; k <= o.count; k++) {
      const rows = nodes.map(n => { const why = filterNode(n, pod, o.tolerate); return Object.assign({ name: n.name, why }, why ? { fit: null, bal: null, total: null } : scoreNode(n, pod, o.strategy)); });
      const feas = rows.filter(r => !r.why);
      let pick = null;
      for (const r of feas) if (!pick || r.total > pick.total) pick = r; // ties: first by name (kube-scheduler picks one at random)
      if (k === o.count) { table = { rows, pick: pick && pick.name }; break; }
      if (!pick) { placements.push(null); continue; }
      const n = nodes.find(x => x.name === pick.name);
      n.cpuUsed += pod.cpu; n.memUsed += pod.mem; n.cpuScore += pod.cpu || CONST.NONZERO_MILLICPU; n.memScore += pod.mem || CONST.NONZERO_MEM_MIB; n.placed += 1;
      placements.push(pick.name);
    }
    const distinct = new Set(placements.filter(Boolean)).size;
    return { nodes, placements, table, distinct, unplaced: placements.filter(p => !p).length, pod };
  }

  /* ═════════ L4 (ch7): rolling update, following pkg/controller/deployment/rolling.go ═════════ */
  function resolveFenceposts(replicas, surgePct, unavailPct) {
    let surge = Math.ceil(replicas * surgePct / 100);       // maxSurge rounds up
    let unav = Math.floor(replicas * unavailPct / 100);     // maxUnavailable rounds down
    const bothZero = surge === 0 && unav === 0;
    if (bothZero) unav = 1;                                  // never 0 and 0
    return { surge, unav, bothZero, apiRejects: surgePct === 0 && unavailPct === 0 };
  }
  function rollingSim(opts) {
    const o = Object.assign({ replicas: 10, surgePct: 25, unavailPct: 25, readyS: 10, broken: false, horizon: 400 }, opts || {});
    const fp = resolveFenceposts(o.replicas, o.surgePct, o.unavailPct);
    const R = o.replicas;
    let oldSpec = R, newSpec = 0;
    let oldPods = R; // old pods are all available
    const newPods = []; // creation times
    const frames = [];
    let peak = R, minAvail = R, done = null, syncs = 0;
    const newAvail = t => o.broken ? 0 : newPods.filter(c => t >= c + o.readyS).length;
    for (let t = 0; t <= o.horizon; t++) {
      // ReplicaSet controllers converge pods to spec instantly (old pods leave availability at once)
      oldPods = oldSpec;
      while (newPods.length < newSpec) newPods.push(t);
      while (newPods.length > newSpec) newPods.pop();
      const nA = newAvail(t);
      const avail = oldPods + nA;
      // one Deployment sync per second: reconcileNewReplicaSet, and only if it did nothing, reconcileOldReplicaSets
      let acted = false;
      if (newSpec < R) {
        const maxTotal = R + fp.surge, cur = oldSpec + newSpec;
        if (cur < maxTotal) { const up = Math.min(maxTotal - cur, R - newSpec); if (up > 0) { newSpec += up; acted = true; } }
      }
      if (!acted && oldSpec > 0) {
        const all = oldSpec + newSpec, minA = R - fp.unav, newUnavail = newSpec - nA;
        const maxScaledDown = all - minA - newUnavail;
        if (maxScaledDown > 0) {
          const down = Math.min(oldSpec, Math.max(0, avail - minA), maxScaledDown);
          if (down > 0) { oldSpec -= down; acted = true; }
        }
      }
      if (acted) syncs += 1;
      // apply this tick's spec change to pods immediately for the frame
      oldPods = oldSpec; while (newPods.length < newSpec) newPods.push(t);
      const nA2 = newAvail(t);
      const total = oldPods + newPods.length;
      peak = Math.max(peak, total);
      minAvail = Math.min(minAvail, oldPods + nA2);
      frames.push({ t, oldSpec, newSpec, oldAvail: oldPods, newAvail: nA2, newPending: newPods.length - nA2, total, avail: oldPods + nA2 });
      if (done == null && oldSpec === 0 && newSpec === R && nA2 === R) { done = t; }
      if (done != null && t > done + 5) break;
    }
    const last = frames[frames.length - 1];
    return { fp, frames, peak, minAvail, done, stuck: done == null, steps: syncs, last };
  }

  /* ═════════ L5 (ch8): how kube-proxy spreads connections over a Service's endpoints ═════════ */
  function iptablesChain(n) { // rule i matches with probability 1/(n-i); the last rule has no match
    return Array.from({ length: n }, (_, i) => (i === n - 1 ? 1 : 1 / (n - i)));
  }
  function chainShares(n) { // probability that a new connection ends at endpoint i
    const p = iptablesChain(n); let rest = 1;
    return p.map(q => { const s = rest * q; rest *= (1 - q); return s; });
  }
  function serviceSim(opts) {
    const o = Object.assign({ pods: 3, notReady: false, mode: 'iptables', conn: 'short', requests: 12000, longConns: 4, seed: 7 }, opts || {});
    const all = Array.from({ length: o.pods }, (_, i) => 'pod-' + (i + 1));
    const eps = all.filter((p, i) => !(o.notReady && i === Math.min(2, o.pods - 1) && o.pods > 1));
    const r = rng(o.seed);
    const counts = Object.fromEntries(all.map(p => [p, 0]));
    const chain = iptablesChain(eps.length);
    let rr = 0;
    const pick = () => {
      if (o.mode === 'ipvs') { const e = eps[rr % eps.length]; rr += 1; return e; }
      if (o.mode === 'nftables') return eps[Math.floor(r() * eps.length)]; // numgen random mod n
      for (let i = 0; i < chain.length; i++) if (i === chain.length - 1 || r() < chain[i]) return eps[i];
    };
    if (o.conn === 'short') { for (let k = 0; k < o.requests; k++) counts[pick()] += 1; }
    else {
      const conns = Array.from({ length: o.longConns }, pick);
      for (let k = 0; k < o.requests; k++) counts[conns[k % conns.length]] += 1;
    }
    const vals = eps.map(e => counts[e]);
    const max = Math.max(...vals), min = Math.min(...vals);
    return { all, eps, counts, chain, max, min, ideal: o.requests / eps.length, maxShare: max / o.requests, ratio: min ? max / min : Infinity };
  }

  /* ═════════ small exact helpers the prose quotes ═════════ */
  function crashBackoff(n) { // waits before the 1st..n-th restart after repeated crashes (the first is 10 s in this account)
    const out = []; let d = CONST.CRASH_BACKOFF_INIT_S;
    for (let i = 0; i < n; i++) { out.push(d); d = Math.min(d * 2, CONST.CRASH_BACKOFF_MAX_S); }
    return out;
  }
  function burstableOomAdj(memReqMiB, nodeMemMiB) { // pkg/kubelet/qos: 1000 - 1000*request/capacity, kept in [2, 999]
    const v = 1000 - Math.floor(1000 * memReqMiB / nodeMemMiB);
    return Math.min(999, Math.max(2, v));
  }
  function slowStartBatches(n) { const out = []; let b = CONST.SLOW_START_BATCH, left = n; while (left > 0) { const s = Math.min(b, left); out.push(s); left -= s; b *= 2; } return out; }

  return { CONST, fmt, rng, clusterSim, frameAt, podsToDelete, itemBackoffMs, failuresToCap, workqueueSim, SCHED_NODES, schedule, scoreNode, resolveFenceposts, rollingSim, iptablesChain, chainShares, serviceSim, crashBackoff, burstableOomAdj, slowStartBatches };
}));
