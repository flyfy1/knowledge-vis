/* How machines that may fail give one answer: the page's models as pure functions (UMD: page + node tests).
   No visible text here; every label lives in content.<lang>.md.
   Every input is a round number chosen for the model (timeouts in ms, failure probabilities), not a measurement of
   any real system (see BRIEF.md). Time is in milliseconds. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.AgreeModels = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* number formatting shared by page and bindings: thousands separators, fixed decimals, true minus sign */
  function fmt(x, d) {
    d = d == null ? 0 : d;
    if (!isFinite(x)) return String(x);
    const s = Math.abs(x).toFixed(d), parts = s.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    const out = parts.join('.');
    return (x < 0 && Number(s) !== 0 ? '−' : '') + out;
  }

  /* seeded RNG (mulberry32) so every run of a model is repeatable */
  function rng(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* ───────── ch3: quorums ───────── */
  const majority = n => Math.floor(n / 2) + 1;
  /* the smallest possible overlap of two sets of sizes q1 and q2 drawn from n members */
  const overlap = (n, q1, q2) => Math.max(0, q1 + q2 - n);
  function binom(n, k) { if (k < 0 || k > n) return 0; let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; }
  /* probability that at least q of n members are up when each is down independently with probability p */
  function quorumUp(n, q, p) { let s = 0; for (let k = q; k <= n; k++) s += binom(n, k) * Math.pow(1 - p, k) * Math.pow(p, n - k); return s; }
  const QUORUM = { p: 0.05 };

  /* ───────── ch4: split votes ───────── */
  /* m live followers whose timers were reset together and fire uniformly in [T, T + R]; the first candidate's
     RequestVote needs d ms to arrive. Chance that a second timer fires before it does (a contested round). */
  function contestProb(m, R, d) { if (m < 2) return 0; if (R <= 0 || d >= R) return 1; return 1 - Math.pow(1 - d / R, m); }

  /* ───────── ch5: Raft (Ongaro & Ousterhout 2014, figure 2), a tick simulator ───────── */
  const RAFT = { n: 5, hb: 50, eMin: 150, eMax: 300, dMin: 8, dMax: 20, drop: 0, batch: 8 };

  function raftNew(opt) {
    const o = Object.assign({}, RAFT, opt || {});
    const r = rng(o.seed == null ? 1 : o.seed);
    const sim = { t: 0, o, r, nodes: [], msgs: [], link: [], events: [], auto: o.auto !== false,
      leaders: {}, committed: [], appliedAt: {}, violations: [], sent: 0, dropped: 0, seq: 0 };
    for (let i = 0; i < o.n; i++) {
      sim.nodes.push({ id: i, up: true, term: 0, votedFor: null, log: [], role: 'F', leader: null, commit: 0, applied: 0,
        votes: [], next: [], match: [], deadline: 0, hbDue: 0, apl: [] });
      sim.link.push(new Array(o.n).fill(true));
    }
    sim.nodes.forEach(nd => resetTimer(sim, nd));
    return sim;
  }
  const lastIndex = nd => nd.log.length;
  const lastTerm = nd => nd.log.length ? nd.log[nd.log.length - 1].term : 0;
  function ev(sim, type, node, extra) { sim.events.push(Object.assign({ t: sim.t, type, node }, extra || {})); if (sim.events.length > 400) sim.events.shift(); }
  function violate(sim, kind, info) { sim.violations.push(Object.assign({ t: sim.t, kind }, info || {})); ev(sim, 'violation', info && info.node != null ? info.node : -1, { kind }); }
  function resetTimer(sim, nd) { const o = sim.o; nd.deadline = sim.t + o.eMin + Math.floor(sim.r() * (o.eMax - o.eMin + 1)); }
  function send(sim, from, to, m) {
    const o = sim.o; sim.sent++;
    const delay = o.dMin + Math.floor(sim.r() * (o.dMax - o.dMin + 1));
    const lost = !sim.link[from][to] || (o.drop > 0 && sim.r() < o.drop);
    if (lost) { sim.dropped++; return; }
    sim.msgs.push({ at: sim.t + delay, sent: sim.t, from, to, m, id: sim.seq++ });
  }
  function stepDown(sim, nd, term) {
    if (term > nd.term) { nd.term = term; nd.votedFor = null; }
    if (nd.role !== 'F') { nd.role = 'F'; resetTimer(sim, nd); }
    nd.votes = [];
  }
  function startElection(sim, nd) {
    nd.term++; nd.role = 'C'; nd.votedFor = nd.id; nd.votes = [nd.id]; nd.leader = null;
    resetTimer(sim, nd); ev(sim, 'cand', nd.id, { term: nd.term });
    if (sim.o.n === 1) return becomeLeader(sim, nd);
    for (const j of sim.nodes) if (j.id !== nd.id) send(sim, nd.id, j.id, { k: 'RV', term: nd.term, cand: nd.id, li: lastIndex(nd), lt: lastTerm(nd) });
  }
  function becomeLeader(sim, nd) {
    nd.role = 'L'; nd.leader = nd.id;
    const prev = sim.leaders[nd.term];
    if (prev != null && prev !== nd.id) violate(sim, 'election', { node: nd.id, term: nd.term });
    sim.leaders[nd.term] = nd.id;
    // leader completeness: every entry committed so far must be in the new leader's log
    for (const c of sim.committed) { const e = nd.log[c.i - 1]; if (!e || e.term !== c.term || e.cmd !== c.cmd) { violate(sim, 'completeness', { node: nd.id, i: c.i }); break; } }
    nd.next = sim.nodes.map(() => lastIndex(nd) + 1); nd.match = sim.nodes.map(() => 0); nd.match[nd.id] = lastIndex(nd);
    ev(sim, 'leader', nd.id, { term: nd.term });
    broadcastAppend(sim, nd); nd.hbDue = sim.t + sim.o.hb;
  }
  function sendAppend(sim, L, j) {
    const prev = L.next[j] - 1;
    const entries = L.log.slice(prev, prev + sim.o.batch).map(e => ({ term: e.term, cmd: e.cmd }));
    send(sim, L.id, j, { k: 'AE', term: L.term, leader: L.id, pi: prev, pt: prev > 0 ? L.log[prev - 1].term : 0, es: entries, lc: L.commit });
  }
  function broadcastAppend(sim, L) { for (const j of sim.nodes) if (j.id !== L.id) sendAppend(sim, L, j.id); }
  const upToDate = (lt, li, nd) => lt > lastTerm(nd) || (lt === lastTerm(nd) && li >= lastIndex(nd));
  function advanceCommit(sim, L) {
    const half = sim.o.n / 2;
    for (let N = lastIndex(L); N > L.commit; N--) {
      if (!sim.o.unsafeCommit && L.log[N - 1].term !== L.term) continue;
      let c = 0; for (let j = 0; j < sim.o.n; j++) if ((j === L.id ? lastIndex(L) : L.match[j]) >= N) c++;
      if (c > half) { setCommit(sim, L, N); break; }
    }
  }
  function setCommit(sim, nd, N) {
    if (N <= nd.commit) return;
    nd.commit = N;
    if (nd.role === 'L') {
      for (let i = 1; i <= N; i++) { const e = nd.log[i - 1]; if (!sim.committed[i - 1]) { sim.committed[i - 1] = { i, term: e.term, cmd: e.cmd }; ev(sim, 'commit', nd.id, { i, term: e.term }); } }
    }
  }
  function apply(sim, nd) {
    while (nd.applied < nd.commit) {
      nd.applied++;
      const e = nd.log[nd.applied - 1], key = e.term + ':' + e.cmd, was = sim.appliedAt[nd.applied];
      if (was != null && was !== key) violate(sim, 'statemachine', { node: nd.id, i: nd.applied });
      else sim.appliedAt[nd.applied] = key;
      nd.apl.push(e.cmd);
    }
  }
  function handle(sim, nd, msg) {
    const m = msg.m, from = msg.from;
    if (m.term > nd.term) stepDown(sim, nd, m.term);
    if (m.k === 'RV') {
      const grant = m.term === nd.term && (nd.votedFor == null || nd.votedFor === m.cand) && upToDate(m.lt, m.li, nd);
      if (grant) { nd.votedFor = m.cand; resetTimer(sim, nd); }
      send(sim, nd.id, from, { k: 'RVR', term: nd.term, ok: grant });
    } else if (m.k === 'RVR') {
      if (nd.role === 'C' && m.term === nd.term && m.ok && !nd.votes.includes(from)) {
        nd.votes.push(from);
        if (nd.votes.length > sim.o.n / 2) becomeLeader(sim, nd);
      }
    } else if (m.k === 'AE') {
      if (m.term < nd.term) { send(sim, nd.id, from, { k: 'AER', term: nd.term, ok: false, mi: 0, hint: lastIndex(nd) }); return; }
      if (nd.role !== 'F') { nd.role = 'F'; nd.votes = []; }
      nd.leader = m.leader; resetTimer(sim, nd);
      if (m.pi > lastIndex(nd) || (m.pi > 0 && nd.log[m.pi - 1].term !== m.pt)) {
        send(sim, nd.id, from, { k: 'AER', term: nd.term, ok: false, mi: 0, hint: Math.min(lastIndex(nd), m.pi - 1) }); return;
      }
      for (let k = 0; k < m.es.length; k++) {
        const idx = m.pi + 1 + k, e = m.es[k];
        if (idx <= lastIndex(nd)) {
          if (nd.log[idx - 1].term === e.term) continue;            // same entry: a stale or duplicated message must not shorten the log
          if (idx <= nd.commit) violate(sim, 'overwrite', { node: nd.id, i: idx });
          nd.log.length = idx - 1;
        }
        nd.log.push({ term: e.term, cmd: e.cmd });
      }
      const lastNew = m.pi + m.es.length;
      if (m.lc > nd.commit) setCommit(sim, nd, Math.min(m.lc, lastNew));
      send(sim, nd.id, from, { k: 'AER', term: nd.term, ok: true, mi: lastNew });
    } else if (m.k === 'AER') {
      if (nd.role !== 'L' || m.term !== nd.term) return;
      if (m.ok) {
        if (m.mi > nd.match[from]) nd.match[from] = m.mi;
        nd.next[from] = Math.max(nd.next[from], nd.match[from] + 1);
        advanceCommit(sim, nd);
        if (nd.next[from] <= lastIndex(nd)) sendAppend(sim, nd, from);
      } else {
        nd.next[from] = Math.max(1, Math.min(nd.next[from] - 1, m.hint + 1));
        sendAppend(sim, nd, from);
      }
    }
  }
  /* advance the simulation by one millisecond: deliver due messages, then fire timers, then apply */
  function tick(sim) {
    sim.t++;
    const due = [], keep = [];
    for (const x of sim.msgs) (x.at <= sim.t ? due : keep).push(x);
    sim.msgs = keep;
    for (const x of due) { const nd = sim.nodes[x.to]; if (nd.up) handle(sim, nd, x); }
    for (const nd of sim.nodes) {
      if (!nd.up) continue;
      if (nd.role === 'L') { if (sim.t >= nd.hbDue) { broadcastAppend(sim, nd); nd.hbDue = sim.t + sim.o.hb; } }
      else if (sim.auto && sim.t >= nd.deadline) startElection(sim, nd);
    }
    for (const nd of sim.nodes) if (nd.up) apply(sim, nd);
  }
  function run(sim, ms) { for (let i = 0; i < ms; i++) tick(sim); return sim; }
  function crash(sim, i) {
    const nd = sim.nodes[i]; if (!nd.up) return;
    nd.up = false; nd.role = 'F'; nd.votes = []; nd.leader = null; nd.next = []; nd.match = [];
    nd.commit = nd.applied;   // the state machine is treated as a durable snapshot; commitIndex is relearned from the leader
    ev(sim, 'crash', i);
  }
  function restart(sim, i) { const nd = sim.nodes[i]; if (nd.up) return; nd.up = true; nd.role = 'F'; resetTimer(sim, nd); ev(sim, 'restart', i); }
  function setGroups(sim, groups) {
    const g = new Array(sim.o.n).fill(-1); groups.forEach((s, k) => s.forEach(i => { g[i] = k; }));
    for (let i = 0; i < sim.o.n; i++) for (let j = 0; j < sim.o.n; j++) sim.link[i][j] = i === j || (g[i] >= 0 && g[i] === g[j]);
    ev(sim, groups.length > 1 ? 'part' : 'heal', -1);
  }
  const heal = sim => setGroups(sim, [sim.nodes.map(n => n.id)]);
  /* the leader a client finds: an up node that believes it leads, highest term first; restricted to `reach` if given */
  function leaderOf(sim, reach) {
    let best = null;
    for (const nd of sim.nodes) if (nd.up && nd.role === 'L' && (!reach || reach.includes(nd.id)) && (!best || nd.term > best.term)) best = nd;
    return best;
  }
  function submit(sim, cmd, reach) {
    const L = leaderOf(sim, reach); if (!L) return -1;
    L.log.push({ term: L.term, cmd }); L.match[L.id] = lastIndex(L);
    ev(sim, 'write', L.id, { cmd, i: lastIndex(L), term: L.term });
    return L.id;
  }
  function elect(sim, i) { const nd = sim.nodes[i]; if (nd.up && nd.role !== 'L') startElection(sim, nd); }

  /* log matching: if two logs hold an entry with the same index and term, all earlier entries are identical */
  function logMatching(sim) {
    const N = sim.nodes;
    for (let a = 0; a < N.length; a++) for (let b = a + 1; b < N.length; b++) {
      const A = N[a].log, B = N[b].log, m = Math.min(A.length, B.length);
      let last = 0; for (let i = m; i >= 1; i--) if (A[i - 1].term === B[i - 1].term) { last = i; break; }
      for (let i = 1; i <= last; i++) if (A[i - 1].term !== B[i - 1].term || A[i - 1].cmd !== B[i - 1].cmd) return false;
    }
    return true;
  }

  /* random chaos for the tests: crashes, restarts, partitions, drops and client writes, then heal */
  function chaos(seed, opt) {
    const o = Object.assign({ ms: 4000, settle: 2500, drop: 0.1 }, opt || {});
    const sim = raftNew({ seed, drop: o.drop, unsafeCommit: !!o.unsafeCommit, dMin: o.dMin || RAFT.dMin, dMax: o.dMax || RAFT.dMax });
    const r = rng(seed * 7919 + 13); let w = 0;
    for (let t = 0; t < o.ms; t += 10) {
      const x = r();
      if (x < 0.012) { const i = Math.floor(r() * 5); if (sim.nodes.filter(n => !n.up).length < 2) crash(sim, i); }
      else if (x < 0.03) restart(sim, Math.floor(r() * 5));
      else if (x < 0.036) { const ids = [0, 1, 2, 3, 4].sort(() => r() - 0.5), k = 1 + Math.floor(r() * 2); setGroups(sim, [ids.slice(0, k), ids.slice(k)]); }
      else if (x < 0.045) heal(sim);
      else if (x < 0.15) submit(sim, 'w' + (++w));
      run(sim, 10);
    }
    heal(sim); sim.o.drop = 0; for (let i = 0; i < 5; i++) restart(sim, i);
    run(sim, o.settle);
    const tag = 'final' + seed; const L = submit(sim, tag); run(sim, 600);
    const live = L >= 0 && sim.nodes.every(n => n.commit >= n.log.length && n.log.some(e => e.cmd === tag) && n.applied === n.commit);
    return { sim, live, writes: w };
  }

  /* figure 8 of the Raft paper as a script of steps on a 5-node cluster with automatic timers off.
     Returns the list of steps; each step is a function of the simulation. S1…S5 are nodes 0…4. */
  const FIG8 = [
    sim => { elect(sim, 4); run(sim, 60); submit(sim, 'a'); run(sim, 80); elect(sim, 0); run(sim, 60); },
    sim => { setGroups(sim, [[0, 1], [2, 3, 4]]); submit(sim, 'b'); run(sim, 60); },
    sim => { crash(sim, 0); setGroups(sim, [[1], [2, 3, 4]]); elect(sim, 4); run(sim, 60); setGroups(sim, [[1, 2, 3], [4]]); submit(sim, 'c'); run(sim, 30); },
    sim => { crash(sim, 4); restart(sim, 0); setGroups(sim, [[0, 1, 2], [3]]); elect(sim, 0); run(sim, 60); if (!leaderOf(sim)) { elect(sim, 0); run(sim, 60); } run(sim, 120);
      setGroups(sim, [[0], [1, 2, 3]]); submit(sim, 'd'); run(sim, 10); },
    sim => { crash(sim, 0); restart(sim, 4); setGroups(sim, [[1, 2, 3, 4]]); elect(sim, 4); run(sim, 60); if (!leaderOf(sim)) { elect(sim, 4); run(sim, 60); }
      run(sim, 120); submit(sim, 'e'); run(sim, 150); }
  ];
  function fig8(unsafeCommit, upto) {
    const sim = raftNew({ seed: 8, auto: false, unsafeCommit: !!unsafeCommit, dMin: 10, dMax: 10 });
    const n = upto == null ? FIG8.length : upto;
    for (let k = 0; k < n; k++) FIG8[k](sim);
    return sim;
  }

  /* elections after a leader crash, measured on the simulator: m = n − 1 live followers, timers in [T, T + R],
     fixed one-way delay d. Returns the share of first rounds with two or more candidates, the share that
     elected nobody in the first term, and the mean time from the crash to a new leader. */
  function electionTrials(o) {
    const P = Object.assign({ n: 5, T: 150, R: 150, d: 10, trials: 400, seed: 1 }, o);
    let contested = 0, failed = 0, tot = 0, done = 0;
    for (let k = 0; k < P.trials; k++) {
      const sim = raftNew({ n: P.n, eMin: P.T, eMax: P.T + P.R, dMin: P.d, dMax: P.d, seed: P.seed * 100003 + k, auto: false });
      elect(sim, 0); run(sim, 3 * P.d + 5);
      // let the leader's heartbeat reset every follower at the same moment, then crash the leader
      sim.nodes[0].hbDue = sim.t; run(sim, P.d + 1); crash(sim, 0);
      sim.auto = true; const t0 = sim.t, term0 = sim.nodes[1].term;
      let firstTermCands = new Set();
      for (let s = 0; s < 20000; s++) {
        tick(sim);
        for (const e of sim.events) if (e.type === 'cand' && e.t === sim.t && e.term === term0 + 1) firstTermCands.add(e.node);
        if (leaderOf(sim)) break;
      }
      const L = leaderOf(sim);
      if (firstTermCands.size > 1) contested++;
      if (!L || L.term !== term0 + 1) failed++;
      if (L) { tot += sim.t - t0; done++; }
    }
    return { contested: contested / P.trials, failed: failed / P.trials, mean: done ? tot / done : Infinity };
  }

  /* ───────── ch6: linearizability on a single register (initial value 0) ───────── */
  /* an op: { c: client, k: 'w'|'r', v: value written or returned, s: start, e: end } */
  const HIST = {
    ok: [ { c: 0, k: 'w', v: 1, s: 0, e: 6 }, { c: 1, k: 'r', v: 0, s: 1, e: 3 }, { c: 2, k: 'r', v: 1, s: 4, e: 8 }, { c: 1, k: 'r', v: 1, s: 7, e: 9 } ],
    stale: [ { c: 0, k: 'w', v: 1, s: 0, e: 3 }, { c: 1, k: 'r', v: 0, s: 5, e: 7 } ],
    invert: [ { c: 0, k: 'w', v: 1, s: 0, e: 9 }, { c: 1, k: 'r', v: 1, s: 1, e: 3 }, { c: 2, k: 'r', v: 0, s: 5, e: 7 } ]
  };
  /* every total order of the ops that respects `before` and register semantics; returns the count and one witness */
  function orders(h, realTime) {
    const n = h.length, used = new Array(n).fill(false), seq = [], found = [];
    let count = 0;
    const mustPrecede = (a, b) => realTime ? h[a].e < h[b].s : (h[a].c === h[b].c && h[a].e < h[b].s);
    (function dfs(val) {
      if (seq.length === n) { count++; if (!found.length) found.push(seq.slice()); return; }
      for (let i = 0; i < n; i++) {
        if (used[i]) continue;
        let blocked = false; for (let j = 0; j < n; j++) if (!used[j] && j !== i && mustPrecede(j, i)) { blocked = true; break; }
        if (blocked) continue;
        const op = h[i];
        if (op.k === 'r' && op.v !== val) continue;
        used[i] = true; seq.push(i); dfs(op.k === 'w' ? op.v : val); seq.pop(); used[i] = false;
      }
    })(0);
    return { count, witness: found[0] || null };
  }
  const linearizable = h => orders(h, true);
  const sequential = h => orders(h, false);

  /* ───────── ch7: a partition, the Raft cluster against a last-writer-wins store ───────── */
  const CAP = { part: 1200, after: 1200, every: 100, side: [[0, 1], [2, 3, 4]], seed: 5 };
  /* CP: the Raft model; S1 leads before the cut and ends up on the minority side. Clients on each side write every
     `every` ms to whichever leader they can reach. Returns writes acknowledged (committed) and lost per side. */
  function capRaft(o) {
    const P = Object.assign({}, CAP, o || {});
    const sim = raftNew({ seed: P.seed, auto: false });
    elect(sim, 0); run(sim, 80); sim.auto = true;
    setGroups(sim, P.side);
    const out = [[], []];
    for (let t = 0; t < P.part; t += P.every) {
      for (let s = 0; s < 2; s++) { const cmd = (s ? 'B' : 'A') + (t / P.every + 1), L = submit(sim, cmd, P.side[s]); out[s].push({ cmd, L, t }); }
      run(sim, P.every);
    }
    const midLeaders = P.side.map(g => { const L = leaderOf(sim, g); return L ? L.id : -1; });
    heal(sim); run(sim, P.after);
    const ref = sim.nodes.reduce((a, b) => (b.commit > a.commit ? b : a)), kept = new Set(ref.log.slice(0, ref.commit).map(e => e.cmd));
    const per = out.map(list => ({ tried: list.length, refused: list.filter(x => x.L < 0).length, acked: list.filter(x => kept.has(x.cmd)).length,
      lost: list.filter(x => x.L >= 0 && !kept.has(x.cmd)).length }));
    return { per, midLeaders, sim, violations: sim.violations.length };
  }
  /* AP: each side accepts every write at once. The data is a counter that clients bump by read-modify-write
     (read n, write n + 1); every write is stamped with its side's clock, and side B's clock reads `skew` ms off
     real time. On healing, last-writer-wins keeps the value with the larger stamp; the same counter kept as a CRDT
     (one slot per side, merged by taking each slot's maximum, read as the sum) keeps every increment.
     Side A writes at t = 0, every, 2·every…; side B half a period later. */
  function capLww(o) {
    const P = Object.assign({ skew: 0, part: CAP.part, every: CAP.every }, o || {});
    const writes = [], local = [0, 0];
    for (let t = 0; t < P.part; t += P.every) {
      writes.push({ side: 0, real: t, stamp: t, v: ++local[0] });
      writes.push({ side: 1, real: t + P.every / 2, stamp: t + P.every / 2 + P.skew, v: ++local[1] });
    }
    const lastOf = s => writes.filter(w => w.side === s).reduce((a, b) => (b.real > a.real ? b : a));
    const a = lastOf(0), b = lastOf(1);
    const winner = b.stamp > a.stamp || (b.stamp === a.stamp && b.side > a.side) ? b : a;   // ties broken by side id
    const trulyLast = b.real > a.real ? b : a;
    const crdt = [Math.max(0, local[0]), Math.max(0, local[1])].reduce((x, y) => x + y, 0);
    return { writes, winner, trulyLast, wrong: winner !== trulyLast, lww: winner.v, crdt, total: writes.length, lost: writes.length - winner.v };
  }
  /* PACELC: with no partition, a write to a leader waits for the (majority − 1)-th fastest follower round trip */
  function commitLatency(rtts) { const s = rtts.slice().sort((x, y) => x - y), need = majority(rtts.length + 1) - 1; return need <= 0 ? 0 : s[need - 1]; }
  const GEO = [2, 70, 90, 150];   // round trips from the leader to four followers, ms (one nearby, three far away; toy numbers)

  /* ───────── ch8: leases and drifting clocks ───────── */
  /* The old leader's lease starts at real time 0 (when it sent the heartbeat a majority acknowledged) and lasts L ms
     on its own clock; with drift rho its clock may run slow, so the lease really ends at L / (1 − rho). It checks the
     lease, then its process may stall for `pause` ms before the answer leaves. Followers heard that heartbeat at
     real time d, refuse to vote for anyone else for E ms on their own clocks (which may run fast: E / (1 + rho)),
     and a new leader then needs one more RequestVote round trip, 2d. Positive overlap = a stale read is possible. */
  function lease(o) {
    const P = Object.assign({ L: 150, E: 150, rho: 0, pause: 0, d: 10 }, o || {});
    const leaseEnd = P.L / (1 - P.rho), answerBy = leaseEnd + P.pause, newLeader = P.d + P.E / (1 + P.rho) + 2 * P.d;
    return { leaseEnd, answerBy, newLeader, overlap: answerBy - newLeader, safe: answerBy <= newLeader };
  }
  /* the longest lease that stays safe with drift bound rho and no pause */
  const safeLease = (E, rho, d) => (1 - rho) * (3 * d + E / (1 + rho));
  const LEASE = { L: 150, E: 150, rho: 0.01, pause: 50, d: 10 };

  /* Lamport clocks on a small fixed run of three processes (ch8 diagram and prose) */
  const LAMPORT = [ ['P1', 'send', 'P2'], ['P2', 'recv', 'P1'], ['P2', 'local'], ['P3', 'local'], ['P2', 'send', 'P3'], ['P3', 'recv', 'P2'], ['P1', 'local'] ];
  function lamport(run) {
    const c = {}, inbox = {}, out = [];
    for (const [p, k, q] of run) {
      c[p] = c[p] || 0;
      if (k === 'recv') { const ts = inbox[q + '>' + p].shift(); c[p] = Math.max(c[p], ts) + 1; }
      else { c[p]++; if (k === 'send') { (inbox[p + '>' + q] = inbox[p + '>' + q] || []).push(c[p]); } }
      out.push({ p, k, ts: c[p] });
    }
    return out;
  }

  return {
    fmt, rng, majority, overlap, binom, quorumUp, QUORUM, contestProb,
    RAFT, raftNew, tick, run, crash, restart, setGroups, heal, submit, elect, leaderOf, logMatching, chaos, FIG8, fig8, electionTrials,
    lastIndex, lastTerm, HIST, orders, linearizable, sequential,
    CAP, capRaft, capLww, commitLatency, GEO, lease, safeLease, LEASE, LAMPORT, lamport
  };
});
