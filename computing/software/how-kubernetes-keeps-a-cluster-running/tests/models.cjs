'use strict';
// Model tests: each check re-derives a number from first principles (or from a second, independent computation)
// and compares it with models.js and with the bound prose number in bindings.cjs.
// Run: node computing/software/how-kubernetes-keeps-a-cluster-running/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const K = M.CONST;

let n = 0, fails = 0;
function eq(name, got, want) { n++; if (got !== want) { fails++; console.error(`FAIL ${name}: got ${JSON.stringify(got)}, expected ${JSON.stringify(want)}`); } }
function ok(name, cond, info) { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info ? ': ' + info : ''}`); } }
const A = K.L1_ACTION_T;

/* ── ch3: the reconcile-loop cluster ── */
{
  const startPath = 1 /* bind next second */ + 1 /* kubelet starts next second */ + K.L1_STARTUP_S;
  const del1 = M.clusterSim({ action: 'del1' });
  eq('ch3 delete: replacement created in the same second', del1.firstCreate, A);
  eq('ch3 delete: recovery = bind + start + startup', del1.tConv - A, startPath);
  eq('ch3 binding del1Conv', B['ch3.del1Conv'], String(startPath));
  eq('ch3 delete creates exactly one Pod', del1.created, 1);
  const del2 = M.clusterSim({ action: 'del2' });
  eq('ch3 delete 2: one sync creates both', del2.created, 2);
  eq('ch3 delete 2: same recovery as delete 1 (one diff, not two events)', del2.tConv, del1.tConv);
  const crash = M.clusterSim({ action: 'crash' });
  eq('ch3 crash: no new Pod', crash.created, 0);
  eq('ch3 crash: one restart', crash.restarts, 1);
  eq('ch3 crash: PLEG 1 s + startup', crash.tConv - A, 1 + K.L1_STARTUP_S);
  eq('ch3 binding crashConv', B['ch3.crashConv'], String(1 + K.L1_STARTUP_S));
  const node = M.clusterSim({ action: 'node' });
  // last heartbeat at A-1; NotReady when now - beat > grace, i.e. at A-1+grace+1 = A+grace
  eq('ch3 node: ready drops after the grace period', node.tDrop - A, K.NODE_GRACE_S);
  eq('ch3 node: replacement after grace + toleration', node.firstCreate - A, K.NODE_GRACE_S + K.TOLERATION_S);
  eq('ch3 node: converged after grace + toleration + start path', node.tConv - A, K.NODE_GRACE_S + K.TOLERATION_S + startPath);
  eq('ch3 bindings node', [B['ch3.nodeDrop'], B['ch3.nodeNew'], B['ch3.nodeConv']].join(), [40, 340, 347].join());
  const p = M.clusterSim({ action: 'del2', pause: true });
  eq('ch3 pause: nothing created until the controllers return', p.firstCreate, K.L1_PAUSE[1]);
  eq('ch3 pause: level-triggered, both replaced in one sync', p.created, 2);
  eq('ch3 pause: recovery', p.tConv - A, K.L1_PAUSE[1] - A + startPath);
  eq('ch3 binding pauseConv', B['ch3.pauseConv'], String(K.L1_PAUSE[1] - A + startPath));
  const s5 = M.clusterSim({ action: 'scale5' }), s1 = M.clusterSim({ action: 'scale1' });
  eq('ch3 scale to 5 creates 2', s5.created, 2);
  eq('ch3 scale to 1 deletes 2, ends with 1 ready', M.frameAt(s1, 100).ready, 1);
  // resourceVersion strictly increases along the log
  ok('ch3 resourceVersion increases by one per write', node.log.every((e, i) => i === 0 || e.rv === node.log[i - 1].rv + 1));
  // getPodsToDelete ranking prefers unready, then crowded, then newer
  const act = [{ name: 'a', node: 'n1', started: 1, ready: true, created: 1 }, { name: 'b', node: 'n1', started: 1, ready: true, created: 2 }, { name: 'c', node: 'n2', started: 1, ready: false, created: 3 }, { name: 'd', node: 'n3', started: 1, ready: true, created: 4 }];
  eq('ch3 deletion ranking', M.podsToDelete(act, 2).map(x => x.name).join(), 'c,b');
  // slow-start batches double from 1 and sum to n
  const bt = M.slowStartBatches(10);
  eq('ch3 slow start for 10', bt.join(', '), B['ch3.batches']);
  eq('ch3 slow start sums to 10', bt.reduce((a, b) => a + b, 0), 10);
}

/* ── ch4: work queue ── */
{
  // independent back-off sequence: base * 2^k, capped
  const seq = []; for (let k = 0; k < 5; k++) seq.push(Math.min(5 * 2 ** k, 1e6));
  eq('ch4 back-off sequence', B['ch4.seq'], seq.join(', '));
  let k = 1; while (5 * 2 ** (k - 1) < 1e6) k++;
  eq('ch4 failure that first waits the cap', M.failuresToCap(), k);
  eq('ch4 binding capN', B['ch4.capN'], String(k));
  const w = M.workqueueSim({});
  eq('ch4 events = 20 web + api + db', w.events, 22);
  eq('ch4 web runs = failures + 1', w.webRuns, 3 + 1);
  eq('ch4 syncs = web runs + api + db', w.reconciles, w.webRuns + 2);
  eq('ch4 merged = events - first adds - re-adds that were dirty', B['ch4.dedup'], String(w.dedup));
  ok('ch4 no key ever on two workers at once', (() => {
    for (const workers of [1, 2, 3]) {
      const s = M.workqueueSim({ workers, failures: 2, burst: 30, workMs: 30 });
      for (const a of s.runs) for (const b of s.runs) if (a !== b && a.key === b.key && a.start < b.end && b.start < a.end) return false;
    }
    return true;
  })());
  const clean = M.workqueueSim({ failures: 0 });
  // with no failures, web syncs at most once per worker-busy window the burst overlaps, far fewer than its 20 events
  ok('ch4 no failures: web syncs <= ceil(100 ms burst / 40 ms) + 1, all successful', clean.webRuns <= Math.ceil(100 / 40) + 1 && clean.runs.every(r => r.ok));
  // the waits after web's failures follow the back-off sequence (token bucket never binds at this rate)
  const ws = M.workqueueSim({ failures: 4 }).waits.filter(x => x.key === 'web').map(x => x.to - x.from);
  eq('ch4 waits after failures', ws.join(), [5, 10, 20, 40].join());
}

/* ── ch5: scheduler ── */
{
  // independent LeastAllocated score for node-b with one 500m / 1 GiB Pod
  const nb = M.SCHED_NODES[1];
  const la = Math.floor((Math.floor((nb.cpu - (nb.cpuUsed + 500)) * 100 / nb.cpu) + Math.floor((nb.mem - (nb.memUsed + 1024)) * 100 / nb.mem)) / 2);
  const fc = (nb.cpuUsed + 500) / nb.cpu, fm = (nb.memUsed + 1024) / nb.mem;
  const bal = Math.floor((1 - Math.abs(fc - fm) / 2) * 100);
  const row = M.schedule({ count: 0 }).table.rows.find(r => r.name === 'node-b');
  eq('ch5 node-b LeastAllocated score', row.fit, la);
  eq('ch5 node-b balanced score', row.bal, bal);
  eq('ch5 tainted node filtered without toleration', M.schedule({ count: 0 }).table.rows.find(r => r.name === 'node-c').why, 'taint');
  eq('ch5 least placements', B['ch5.leastSeq'], 'node-b → node-b → node-a → node-b');
  eq('ch5 most placements', B['ch5.mostSeq'], 'node-d → node-d → node-d → node-a');
  // capacity check by hand: 8 Pods of 1000m; free CPU a 2500, b 3500, d 1500 -> 2 + 3 + 1 = 6 fit
  const freeFits = ['node-a', 'node-b', 'node-d'].map(nm => { const x = M.SCHED_NODES.find(s => s.name === nm); return Math.min(Math.floor((x.cpu - x.cpuUsed) / 1000), Math.floor((x.mem - x.memUsed) / 2048)); }).reduce((a, b) => a + b, 0);
  eq('ch5 8 big Pods: pending = 8 - capacity', B['ch5.bigPending'], String(8 - freeFits));
  eq('ch5 tolerating the taint opens node-c', M.schedule({ tolerate: true, count: 1 }).placements[0], 'node-c');
  eq('ch5 no requests: nothing is ever filtered for resources', M.schedule({ noRequests: true, count: 8 }).unplaced, 0);
}

/* ── ch6: kubelet numbers ── */
{
  eq('ch6 back-off doubles to the cap', B['ch6.backoff'], '10, 20, 40, 80, 160, 300, 300');
  eq('ch6 burstable oom_score_adj 1 GiB of 16 GiB', B['ch6.oomEx'], String(1000 - Math.floor(1000 * 1024 / 16384)));
  eq('ch6 burstable clamps to 2..999', [M.burstableOomAdj(16384, 16384), M.burstableOomAdj(1, 16384)].join(), '2,999');
}

/* ── ch7: rolling update ── */
{
  const fp = M.resolveFenceposts(10, 25, 25);
  eq('ch7 surge rounds up, unavailable rounds down', [fp.surge, fp.unav].join(), [Math.ceil(2.5), Math.floor(2.5)].join());
  const r = M.rollingSim({});
  eq('ch7 peak = replicas + surge', r.peak, 10 + fp.surge);
  eq('ch7 min available = replicas - unavailable', r.minAvail, 10 - fp.unav);
  ok('ch7 every frame within both limits', r.frames.every(f => f.total <= 10 + fp.surge && f.avail >= 10 - fp.unav));
  // hand-traced schedule: new pods created at t=0 (3), 2 (2), 11 (3), 13 (2); last batch ready at 13 + 10
  eq('ch7 done time', r.done, 13 + 10);
  eq('ch7 binding done', B['ch7.done'], String(13 + 10));
  const rb = M.rollingSim({ broken: true });
  ok('ch7 broken image stalls', rb.stuck);
  // stall: old = replicas - unav (8); new = replicas + surge - old (5)
  eq('ch7 broken: old', rb.last.oldSpec, 10 - fp.unav);
  eq('ch7 broken: new', rb.last.newSpec, 10 + fp.surge - (10 - fp.unav));
  eq('ch7 3 replicas -> 1 / 0', B['ch7.r3'], `${Math.ceil(0.75)} / ${Math.floor(0.75)}`);
  const z = M.resolveFenceposts(10, 0, 0);
  ok('ch7 both zero: API rejects, controller guards with 1', z.apiRejects && z.unav === 1);
  // the ch7 walk-through: new 3 (total 13), old down 2 (available 8), new +2 (new 5, total 13)
  const f = r.frames;
  eq('ch7 walk-through t0', [f[0].newSpec, f[0].total].join(), [fp.surge, 10 + fp.surge].join());
  eq('ch7 walk-through t1', [f[1].oldSpec, f[1].avail].join(), [10 - fp.unav, 10 - fp.unav].join());
  eq('ch7 walk-through t2', [f[2].newSpec, f[2].total].join(), [fp.surge + fp.unav, 10 + fp.surge].join());
  ok('ch7 surge 0 never exceeds replicas', M.rollingSim({ surgePct: 0, unavailPct: 25 }).peak === 10);
  ok('ch7 unavailable 0 never drops availability', M.rollingSim({ surgePct: 25, unavailPct: 0 }).minAvail === 10);
}

/* ── ch8: Service ── */
{
  for (const k of [1, 2, 3, 5, 8]) {
    const sh = M.chainShares(k);
    ok(`ch8 iptables chain gives each of ${k} endpoints 1/${k}`, sh.every(x => Math.abs(x - 1 / k) < 1e-12));
  }
  eq('ch8 chain for 3', B['ch8.chain3'], [1 / 3, 1 / 2].map(x => x.toFixed(5)).concat('1').join(', '));
  const ipvs = M.serviceSim({ mode: 'ipvs' });
  ok('ch8 IPVS rr splits 12,000 exactly', Object.values(ipvs.counts).every(v => v === 4000));
  const long = M.serviceSim({ conn: 'long' });
  // 4 connections over 3 pods: at least one pod holds 2 connections -> >= 50%
  ok('ch8 long connections: busiest >= 2/4', long.maxShare >= 0.5 - 1e-12);
  eq('ch8 binding longMax', B['ch8.longMax'], String(Math.round(long.maxShare * 100)));
  // the prose: with seed 7, nftables over 4 long connections leaves one Pod with nothing
  eq('ch8 nftables long connections: one Pod gets no requests', M.serviceSim({ mode: 'nftables', conn: 'long' }).min, 0);
  eq('ch8 not-ready pod removed from endpoints', M.serviceSim({ notReady: true }).eps.includes('pod-3'), false);
}

/* ── built copy: parity and every bound number present ── */
{
  const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
  const Z = load('zh'), E = load('en');
  eq('copy key sets match', Object.keys(Z).sort().join('|'), Object.keys(E).sort().join('|'));
  const CJK = /[㐀-鿿]/;
  const bad = Object.entries(E).filter(([k, v]) => CJK.test(v)).map(([k]) => k);
  eq('no CJK in English copy', bad.join(), '');
  const reg = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8'));
  ok('at most 6 concepts plus a frontier', reg.concepts.length <= 7 && reg.concepts.filter(c => /frontier/.test(c.id)).length === 1);
  ok('every concept id is product-prefixed', reg.concepts.every(c => /^k8s-/.test(c.id)));
  ok('at most 8 aliases per language', reg.concepts.every(c => c.aliases.zh.length <= 8 && c.aliases.en.length <= 8));
}

console.log(fails ? `${n - fails}/${n} model checks passed` : `${n}/${n} model checks passed`);
process.exit(fails ? 1 : 0);
