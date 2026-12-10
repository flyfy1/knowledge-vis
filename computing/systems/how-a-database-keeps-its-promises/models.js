/* Pure deterministic models for "What a Database Transaction Actually Guarantees".
   UMD module: window.TxnModels in the browser, require('./models.js') in Node. No dependencies.
   Engine-neutral toys: a two-transaction engine with six isolation levels (lock-based RU/RC/RR, strict 2PL
   with predicate locks, snapshot isolation, serializable snapshot isolation), a conflict-graph checker, a
   multi-version chain, a write-ahead-log recovery model and a two-phase-commit model. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.TxnModels = factory();
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function fmt(x, d, locale) {
    if (!isFinite(x)) return '∞';
    const dec = d == null ? 0 : d;
    return Number(x).toLocaleString(locale === 'zh' ? 'zh-CN' : 'en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });
  }
  const clone = o => JSON.parse(JSON.stringify(o));

  /* ═════════ 1. The two-transaction engine (chapters 2, 4, 5) ═════════
     A scenario is an initial state plus two programs. Ops:
       { op:'r', k }                      read row k into local k
       { op:'w', k, f }                   write row k; f names a pure function of the locals (FN below)
       { op:'count', v }                  predicate read: how many rows currently hold value v (saved as local 'n'+i)
       { op:'c' } / { op:'a' }            commit / abort
     Rows that do not exist hold null. The predicate is "value === v" over every row of the scenario. */
  const FN = {
    set50: () => 50,
    set20: () => 20,
    incX: L => L.x + 1,
    offX: L => (L.x + L.y >= 2 ? 0 : L.x),
    offY: L => (L.x + L.y >= 2 ? 0 : L.y),
    insA: () => 'A',
    book: L => (L.n0 === 0 ? 'A' : null)
  };
  const SCENARIOS = {
    dirty: { rows: { x: 10 }, pred: null,
      T: [[{ op: 'w', k: 'x', f: 'set50' }, { op: 'a' }], [{ op: 'r', k: 'x' }, { op: 'c' }]] },
    nrr: { rows: { x: 10 }, pred: null,
      T: [[{ op: 'r', k: 'x' }, { op: 'r', k: 'x' }, { op: 'c' }], [{ op: 'w', k: 'x', f: 'set20' }, { op: 'c' }]] },
    phantom: { rows: { r1: 'A', r2: 'A', r3: null }, pred: 'A',
      T: [[{ op: 'count', v: 'A' }, { op: 'count', v: 'A' }, { op: 'c' }], [{ op: 'w', k: 'r3', f: 'insA' }, { op: 'c' }]] },
    lost: { rows: { x: 10 }, pred: null,
      T: [[{ op: 'r', k: 'x' }, { op: 'w', k: 'x', f: 'incX' }, { op: 'c' }], [{ op: 'r', k: 'x' }, { op: 'w', k: 'x', f: 'incX' }, { op: 'c' }]] },
    skew: { rows: { x: 1, y: 1 }, pred: null,
      T: [[{ op: 'r', k: 'x' }, { op: 'r', k: 'y' }, { op: 'w', k: 'x', f: 'offX' }, { op: 'c' }],
          [{ op: 'r', k: 'x' }, { op: 'r', k: 'y' }, { op: 'w', k: 'y', f: 'offY' }, { op: 'c' }]] },
    booking: { rows: { b1: null, b2: null }, pred: 'A',
      T: [[{ op: 'count', v: 'A' }, { op: 'w', k: 'b1', f: 'book' }, { op: 'c' }], [{ op: 'count', v: 'A' }, { op: 'w', k: 'b2', f: 'book' }, { op: 'c' }]] }
  };
  const SCENARIO_IDS = ['dirty', 'nrr', 'phantom', 'lost', 'skew', 'booking'];
  const LEVELS = ['ru', 'rc', 'rr', 'si', 'ser', 'ssi'];
  const LOCKING = { ru: 1, rc: 1, rr: 1, ser: 1, sifu: 0 };
  const isMV = lv => lv === 'si' || lv === 'ssi' || lv === 'sifu';

  /* Anomaly detectors read only the history (values read, provenance, final committed state, fates). */
  const DETECT = {
    dirty: h => h.reads.some(r => r.t === 1 && r.dirty) && h.fate[1] === 'c',
    nrr: h => h.fate[0] === 'c' && h.reads.filter(r => r.t === 0).length === 2 && h.reads.filter(r => r.t === 0)[0].v !== h.reads.filter(r => r.t === 0)[1].v,
    phantom: h => h.fate[0] === 'c' && h.reads.filter(r => r.t === 0).length === 2 && h.reads.filter(r => r.t === 0)[0].v !== h.reads.filter(r => r.t === 0)[1].v,
    lost: h => h.final.x !== 10 + h.fate.filter(f => f === 'c').length,
    skew: h => h.final.x + h.final.y < 1,
    booking: h => Object.values(h.final).filter(v => v === 'A').length > 1
  };

  function newEngine(sid, level) {
    const S = SCENARIOS[sid];
    const keys = Object.keys(S.rows);
    const st = {
      sid, level, clock: 0,
      cur: clone(S.rows),                         // lock-based levels: current values, uncommitted writes in place
      writer: Object.fromEntries(keys.map(k => [k, -1])),   // who last wrote the current value (-1 = initial)
      ver: Object.fromEntries(keys.map(k => [k, [{ v: S.rows[k], ts: 0, by: -1 }]])),   // MVCC versions
      locks: {},                                   // key -> { S:[t], X:t|-1, W:[t] }
      tx: [0, 1].map(() => ({ pc: 0, L: {}, ws: {}, undo: [], snap: null, start: null, commitTs: null, wait: null, fate: null, held: [], sire: [], inE: [], outE: [], wrote: [] })),
      reads: [], log: [], nCount: [0, 0]
    };
    return st;
  }
  const done = (st, t) => st.tx[t].fate != null;
  function lockOf(st, k) { return st.locks[k] || (st.locks[k] = { S: [], X: -1, W: [] }); }
  function canLock(st, t, k, mode) {
    const l = st.locks[k]; if (!l) return true;
    const others = a => a.filter(u => u !== t).length > 0;
    if (mode === 'S') return l.X === -1 || l.X === t ? !others(l.W) : false;
    if (mode === 'W') return (l.X === -1 || l.X === t) && !others(l.S);
    return (l.X === -1 || l.X === t) && !others(l.S) && !others(l.W);   // X
  }
  function grant(st, t, k, mode, long) {
    const l = lockOf(st, k);
    if (mode === 'X') l.X = t; else if (!l[mode].includes(t)) l[mode].push(t);
    if (long && !st.tx[t].held.includes(k + ':' + mode)) st.tx[t].held.push(k + ':' + mode);
  }
  function release(st, t) {
    for (const k of Object.keys(st.locks)) { const l = st.locks[k]; if (l.X === t) l.X = -1; l.S = l.S.filter(u => u !== t); l.W = l.W.filter(u => u !== t); }
    st.tx[t].held = [];
  }
  const matches = (st, v) => Object.keys(SCENARIOS[st.sid].rows).filter(k => st.cur[k] === v);
  // Locks the next op needs at this level: [[key, mode, long]]
  function needs(st, t) {
    const T = st.tx[t], op = SCENARIOS[st.sid].T[t][T.pc], lv = st.level;
    if (!op || op.op === 'c' || op.op === 'a') return [];
    if (lv === 'sifu') return op.op === 'r' || op.op === 'w' ? [[op.k, 'X', true]] : [];
    if (!LOCKING[lv]) return [];
    if (op.op === 'w') {
      const out = [[op.k, 'X', true]];
      const pred = SCENARIOS[st.sid].pred;
      if (lv === 'ser' && pred != null) {
        const nv = FN[op.f](T.L);
        if (st.cur[op.k] === pred || nv === pred) out.push(['pred:' + pred, 'W', true]);
      }
      return out;
    }
    if (lv === 'ru') return [];
    const long = lv === 'rr' || lv === 'ser';
    if (op.op === 'r') return [[op.k, 'S', long]];
    // predicate read: S on each matching row (and on rows others are writing), plus a predicate lock under ser
    const ks = Object.keys(SCENARIOS[st.sid].rows).filter(k => st.cur[k] === op.v || (st.locks[k] && st.locks[k].X !== -1 && st.locks[k].X !== t));
    const out = ks.map(k => [k, 'S', long]);
    if (lv === 'ser') out.push(['pred:' + op.v, 'S', true]);
    return out;
  }
  function blocked(st, t) { return needs(st, t).some(([k, m]) => !canLock(st, t, k, m)); }
  function concurrent(st, a, b) {
    const A = st.tx[a], B = st.tx[b];
    if (A.start == null || B.start == null) return false;
    const aBeforeB = A.commitTs != null && A.commitTs <= B.snap;
    const bBeforeA = B.commitTs != null && B.commitTs <= A.snap;
    return !aBeforeB && !bBeforeA;
  }
  function addEdge(st, from, to) {   // rw-antidependency from -> to (SSI)
    if (from === to) return;
    if (!st.tx[from].outE.includes(to)) st.tx[from].outE.push(to);
    if (!st.tx[to].inE.includes(from)) st.tx[to].inE.push(from);
    if (!st.log.some(e => e.edge && e.from === from && e.to === to)) st.log.push({ t: from, edge: true, from, to });
  }
  function mvRead(st, t, k) {
    const T = st.tx[t];
    if (k in T.ws) return { v: T.ws[k], by: t };
    const vs = st.ver[k].filter(x => x.ts <= T.snap);
    return vs[vs.length - 1];
  }
  function finish(st, t, fate, why) {
    const T = st.tx[t];
    if (fate === 'a' && !isMV(st.level)) for (const u of T.undo.slice().reverse()) { st.cur[u.k] = u.v; st.writer[u.k] = u.by; }
    T.fate = fate; T.pc = SCENARIOS[st.sid].T[t].length; T.wait = null;
    release(st, t);
    st.log.push({ t, op: fate, why: why || null });
  }
  /* One step of transaction t. Returns 'ran' | 'wait' | 'abort' | 'deadlock' | 'noop'. */
  function step(st, t) {
    if (done(st, t)) return 'noop';
    const T = st.tx[t], prog = SCENARIOS[st.sid].T[t], op = prog[T.pc], lv = st.level;
    if (blocked(st, t)) {
      if (T.wait) return 'noop';
      T.wait = true;
      st.log.push({ t, op: 'wait', k: needs(st, t).filter(([k, m]) => !canLock(st, t, k, m)).map(x => x[0]).join(',') });
      const o = 1 - t;
      if (!done(st, o) && st.tx[o].wait && blocked(st, o)) { finish(st, t, 'a', 'deadlock'); return 'deadlock'; }
      return 'wait';
    }
    T.wait = null;
    if (T.start == null) { T.start = true; T.snap = st.clock; }
    for (const [k, m, long] of needs(st, t)) grant(st, t, k, m, long);
    const S = SCENARIOS[st.sid];
    if (op.op === 'r' || op.op === 'count') {
      let v, dirty = false, by = -1;
      if (op.op === 'r') {
        if (isMV(lv)) { const x = mvRead(st, t, op.k); v = x.v; by = x.by; }
        else { v = st.cur[op.k]; by = st.writer[op.k]; dirty = by !== -1 && by !== t && !done(st, by); }
        T.L[op.k] = v;
      } else {
        const ks = Object.keys(S.rows);
        v = isMV(lv) ? ks.filter(k => mvRead(st, t, k).v === op.v).length : ks.filter(k => st.cur[k] === op.v).length;
        T.L['n' + st.nCount[t]] = v; st.nCount[t]++;
      }
      if (lv === 'ssi') {
        const ks = op.op === 'r' ? [op.k] : ['pred:' + op.v];
        for (const k of ks) {
          if (!T.sire.includes(k)) T.sire.push(k);
          const o = 1 - t, O = st.tx[o];
          if (O.fate !== 'a' && O.wrote.includes(k) && concurrent(st, t, o)) addEdge(st, t, o);
        }
      }
      st.reads.push({ t, k: op.op === 'r' ? op.k : '#' + op.v, v, dirty });
      st.log.push({ t, op: op.op, k: op.op === 'r' ? op.k : op.v, v, dirty });
      // short read locks (read committed) are released at once
      if (lv === 'rc') { for (const k of Object.keys(st.locks)) { const l = st.locks[k]; if (!T.held.includes(k + ':S')) l.S = l.S.filter(u => u !== t); } }
      T.pc++;
      return 'ran';
    }
    if (op.op === 'w') {
      const nv = FN[op.f](T.L);
      if (isMV(lv)) {
        T.ws[op.k] = nv;
        const marks = [op.k];
        if (S.pred != null) { const old = mvRead(st, t, op.k); if (old.v === S.pred || nv === S.pred) marks.push('pred:' + S.pred); }
        for (const k of marks) if (!T.wrote.includes(k)) T.wrote.push(k);
        if (lv === 'ssi') {
          const o = 1 - t, O = st.tx[o];
          for (const k of marks) if (O.fate !== 'a' && O.sire.includes(k) && concurrent(st, o, t)) addEdge(st, o, t);
        }
      } else {
        T.undo.push({ k: op.k, v: st.cur[op.k], by: st.writer[op.k] });
        st.cur[op.k] = nv; st.writer[op.k] = t;
      }
      st.log.push({ t, op: 'w', k: op.k, v: nv });
      T.pc++;
      return 'ran';
    }
    if (op.op === 'a') { finish(st, t, 'a', 'user'); return 'abort'; }
    // commit
    if (isMV(lv)) {
      for (const k of Object.keys(T.ws)) if (st.ver[k].some(x => x.ts > T.snap && x.by !== t)) { finish(st, t, 'a', 'fcw'); return 'abort'; }
      if (lv === 'ssi') {
        const live = a => a.filter(u => st.tx[u].fate !== 'a');
        if (live(T.inE).length && live(T.outE).length) { finish(st, t, 'a', 'ssi'); return 'abort'; }
      }
      st.clock++; T.commitTs = st.clock;
      for (const [k, v] of Object.entries(T.ws)) st.ver[k].push({ v, ts: st.clock, by: t });
    } else { st.clock++; T.commitTs = st.clock; }
    finish(st, t, 'c');
    return 'ran';
  }
  function canPick(st, t) { return !done(st, t) && !(st.tx[t].wait && blocked(st, t)); }
  function finalState(st) {
    const keys = Object.keys(SCENARIOS[st.sid].rows), f = {};
    for (const k of keys) f[k] = isMV(st.level) ? st.ver[k][st.ver[k].length - 1].v : st.cur[k];
    return f;
  }
  function history(st) { return { reads: st.reads, fate: st.tx.map(T => T.fate), final: finalState(st) }; }
  function anomalyOf(st) { return DETECT[st.sid](history(st)); }

  /* Serial executions of the committed transactions: their reads and final state. */
  function serialResult(sid, order) {
    const S = SCENARIOS[sid], cur = clone(S.rows), reads = [];
    for (const t of order) {
      const L = {}; let n = 0;
      for (const op of S.T[t]) {
        if (op.op === 'r') { L[op.k] = cur[op.k]; reads.push(t + ':' + op.k + '=' + cur[op.k]); }
        else if (op.op === 'count') { const v = Object.keys(cur).filter(k => cur[k] === op.v).length; L['n' + n++] = v; reads.push(t + ':#=' + v); }
        else if (op.op === 'w') cur[op.k] = FN[op.f](L);
        else if (op.op === 'a') break;
      }
    }
    return { reads: reads.sort().join(';'), final: JSON.stringify(cur) };
  }
  function isSerializable(st) {
    const h = history(st), com = [0, 1].filter(t => h.fate[t] === 'c');
    const mine = { reads: h.reads.filter(r => h.fate[r.t] === 'c').map(r => r.t + ':' + (r.k[0] === '#' ? '#' : r.k) + '=' + r.v).sort().join(';'), final: JSON.stringify(h.final) };
    const orders = com.length === 2 ? [[0, 1], [1, 0]] : [com];
    return orders.some(o => { const s = serialResult(st.sid, o); return s.reads === mine.reads && s.final === mine.final; });
  }

  /* Every execution the engine allows, as pick sequences (blocked transactions cannot be picked). */
  function enumerate(sid, level) {
    const out = [];
    (function dfs(st, picks) {
      const opts = [0, 1].filter(t => canPick(st, t));
      if (!opts.length) { out.push({ picks, st, anomaly: anomalyOf(st), serial: isSerializable(st) }); return; }
      for (const t of opts) { const s2 = clone(st); step(s2, t); dfs(s2, picks.concat(t)); }
    })(newEngine(sid, level), []);
    return out;
  }
  function matrix(levels, scenarios) {
    const res = {};
    for (const lv of levels || LEVELS) {
      res[lv] = {};
      for (const sid of scenarios || SCENARIO_IDS) {
        const ex = enumerate(sid, lv);
        res[lv][sid] = { runs: ex.length, bad: ex.filter(e => e.anomaly).length, nonSer: ex.filter(e => !e.serial).length,
          aborts: ex.filter(e => e.st.tx.some(T => T.fate === 'a' && sid !== 'dirty')).length,
          allAbort: ex.filter(e => e.st.tx.every(T => T.fate === 'a')).length };
      }
    }
    return res;
  }
  /* Run a preferred pick order; a pick that would wait parks the transaction; then drain. */
  function runOrder(sid, level, order) {
    const st = newEngine(sid, level);
    for (const t of order) if (canPick(st, t)) step(st, t);
    let guard = 0;
    while ([0, 1].some(t => canPick(st, t)) && guard++ < 50) { const t = [0, 1].find(u => canPick(st, u)); step(st, t); }
    return st;
  }
  const interleavings = (a, b) => { const f = n => (n <= 1 ? 1 : n * f(n - 1)); return f(a + b) / (f(a) * f(b)); };

  /* ═════════ 2. Conflict graph (chapter 3) ═════════
     A schedule is [{t, a:'r'|'w', k}]. Two ops conflict if they are in different transactions, touch the same
     item, and at least one writes. Edge ti -> tj for each conflicting pair with ti's op first. */
  function conflictEdges(sched) {
    const E = [];
    for (let i = 0; i < sched.length; i++) for (let j = i + 1; j < sched.length; j++) {
      const p = sched[i], q = sched[j];
      if (p.t !== q.t && p.k === q.k && (p.a === 'w' || q.a === 'w')) {
        const ex = E.find(e => e.from === p.t && e.to === q.t);
        if (ex) { if (!ex.items.includes(p.k)) ex.items.push(p.k); ex.pairs.push([i, j]); }
        else E.push({ from: p.t, to: q.t, items: [p.k], pairs: [[i, j]] });
      }
    }
    return E;
  }
  function txnsOf(sched) { return [...new Set(sched.map(o => o.t))].sort((a, b) => a - b); }
  function topoOrder(sched) {     // Kahn; null if there is a cycle
    const V = txnsOf(sched), E = conflictEdges(sched), indeg = Object.fromEntries(V.map(v => [v, 0]));
    for (const e of E) indeg[e.to]++;
    const q = V.filter(v => indeg[v] === 0), out = [];
    while (q.length) { q.sort((a, b) => a - b); const v = q.shift(); out.push(v); for (const e of E) if (e.from === v && --indeg[e.to] === 0) q.push(e.to); }
    return out.length === V.length ? out : null;
  }
  function findCycle(sched) {
    const V = txnsOf(sched), E = conflictEdges(sched), col = {}, par = {};
    let cyc = null;
    const dfs = v => { col[v] = 1; for (const e of E.filter(e => e.from === v)) { if (cyc) return; if (col[e.to] === 1) { const c = [e.to]; let u = v; while (u !== e.to) { c.unshift(u); u = par[u]; } c.unshift(e.to); cyc = c.slice(1).concat(e.to); return; } if (!col[e.to]) { par[e.to] = v; dfs(e.to); } } col[v] = 2; };
    for (const v of V) if (!col[v] && !cyc) dfs(v);
    return cyc;
  }
  /* Brute force: is the schedule conflict-equivalent to running the transactions serially in this order? */
  function conflictEquivalent(sched, order) {
    const pos = Object.fromEntries(order.map((t, i) => [t, i]));
    return conflictEdges(sched).every(e => pos[e.from] < pos[e.to]);
  }
  function permutations(a) { if (a.length <= 1) return [a]; const out = []; a.forEach((x, i) => permutations(a.slice(0, i).concat(a.slice(i + 1))).forEach(p => out.push([x].concat(p)))); return out; }
  const SCHEDULES = {
    ok: [{ t: 1, a: 'r', k: 'x' }, { t: 2, a: 'r', k: 'y' }, { t: 1, a: 'w', k: 'x' }, { t: 2, a: 'w', k: 'y' }, { t: 3, a: 'r', k: 'x' }, { t: 3, a: 'r', k: 'y' }],
    lost: [{ t: 1, a: 'r', k: 'x' }, { t: 2, a: 'r', k: 'x' }, { t: 1, a: 'w', k: 'x' }, { t: 2, a: 'w', k: 'x' }],
    three: [{ t: 1, a: 'r', k: 'x' }, { t: 2, a: 'w', k: 'x' }, { t: 2, a: 'r', k: 'y' }, { t: 3, a: 'w', k: 'y' }, { t: 3, a: 'r', k: 'z' }, { t: 1, a: 'w', k: 'z' }],
    blind: [{ t: 1, a: 'r', k: 'x' }, { t: 2, a: 'w', k: 'x' }, { t: 1, a: 'w', k: 'x' }, { t: 3, a: 'w', k: 'x' }]
  };
  /* Does the schedule keep each transaction's own op order relative to the original? */
  function moveOp(sched, i, dir) {
    const j = i + dir;
    if (j < 0 || j >= sched.length) return sched;
    if (sched[i].t === sched[j].t) return sched;   // a transaction's own steps keep their order
    const s = sched.slice(); [s[i], s[j]] = [s[j], s[i]]; return s;
  }

  /* ═════════ 3. Version chain (chapter 5) ═════════
     Row x is updated by a committed writer every tick 1..N (value 100 + 10*tick). A long reader takes its snapshot
     at tick s and stays open; "now" is tick n. Visibility: the newest version with commit tick <= snapshot.
     A version can be reclaimed when a newer version is visible to every open snapshot (and to new ones). */
  function versionChain(o) {
    const N = o.n, s = o.s, open = o.open !== false;
    const vers = [{ ts: 0, v: 100 }];
    for (let k = 1; k <= N; k++) vers.push({ ts: k, v: 100 + 10 * k });
    const vis = snap => { let best = vers[0]; for (const x of vers) if (x.ts <= snap) best = x; return best; };
    const horizon = open && s <= N ? s : N;          // oldest snapshot anyone may still use
    const keepFrom = vis(horizon).ts;                // versions older than this one are invisible to everybody
    const kept = vers.filter(x => x.ts >= keepFrom).length;
    return { versions: vers, readerSees: open && s <= N ? vis(s) : null, latest: vis(N), kept, reclaimable: vers.length - kept, horizon };
  }

  /* ═════════ 4. Write-ahead log and crash recovery (chapters 6, 7) ═════════
     Three pages A, B, C on disk. A transfer T1 (A -30, B +30) commits; T2 (C +5, then C +5) does not commit before
     T3 (B +1) commits after it. The buffer pool steals (flushes uncommitted pages) and does not force pages at
     commit. Each event below may be the crash point. Options:
       wal: the WAL rule (flush the log up to a page's pageLSN before writing the page)
       force: force the log at commit
       lies: the drive acknowledges flushes but loses the last acknowledged log flush at power loss */
  const WAL_INIT = { A: 100, B: 200, C: 50 };
  const WAL_SCRIPT = [
    { e: 'begin', t: 1 },
    { e: 'upd', t: 1, p: 'A', d: -30 },
    { e: 'begin', t: 2 },
    { e: 'upd', t: 2, p: 'C', d: 5 },
    { e: 'upd', t: 1, p: 'B', d: 30 },
    { e: 'flush', p: 'C' },
    { e: 'commit', t: 1 },
    { e: 'flush', p: 'A' },
    { e: 'begin', t: 3 },
    { e: 'upd', t: 3, p: 'B', d: 1 },
    { e: 'upd', t: 2, p: 'C', d: 5 },
    { e: 'commit', t: 3 },
    { e: 'flush', p: 'B' },
    { e: 'flush', p: 'C' }
  ];
  function walRun(crashAt, o) {
    o = Object.assign({ wal: true, force: true, lies: false }, o || {});
    const disk = Object.fromEntries(Object.keys(WAL_INIT).map(p => [p, { v: WAL_INIT[p], lsn: 0 }]));
    const buf = clone(disk);
    const log = [];            // every record, in LSN order
    let flushed = 0;           // records 1..flushed are on disk
    const flushHist = [];      // each log flush: [from, to]
    const acked = [];          // transactions told "committed"
    const lastLsn = {};
    const flushLog = upto => { if (upto > flushed) { flushHist.push([flushed, upto]); flushed = upto; } };
    for (let i = 0; i < Math.min(crashAt, WAL_SCRIPT.length); i++) {
      const ev = WAL_SCRIPT[i];
      if (ev.e === 'begin') continue;
      if (ev.e === 'upd') {
        const before = buf[ev.p].v, after = before + ev.d, lsn = log.length + 1;
        log.push({ lsn, type: 'upd', t: ev.t, p: ev.p, before, after, prev: lastLsn[ev.t] || 0 });
        lastLsn[ev.t] = lsn;
        buf[ev.p] = { v: after, lsn };
      } else if (ev.e === 'flush') {
        if (o.wal) flushLog(buf[ev.p].lsn);
        disk[ev.p] = clone(buf[ev.p]);
      } else if (ev.e === 'commit') {
        const lsn = log.length + 1;
        log.push({ lsn, type: 'commit', t: ev.t, prev: lastLsn[ev.t] || 0 });
        lastLsn[ev.t] = lsn;
        if (o.force) flushLog(lsn);
        acked.push(ev.t);
      }
    }
    let durable = flushed;
    if (o.lies && flushHist.length) durable = flushHist[flushHist.length - 1][0];
    return { disk, log, durableLog: log.slice(0, durable), flushed, durable, acked, opts: o };
  }
  /* ARIES-style recovery over what survived: analysis, redo (repeat history), undo losers writing CLRs.
     crashDuring: crash again after that many undo steps, then recover once more from what is on disk. */
  function recover(run, crashDuring) {
    const disk = clone(run.disk), log = clone(run.durableLog);
    const trace = [];
    const pass = () => {
      // analysis
      const seen = new Set(), win = new Set(), lastOf = {};
      for (const r of log) { if (r.t) { seen.add(r.t); lastOf[r.t] = r.lsn; } if (r.type === 'commit' || r.type === 'end') win.add(r.t); }
      const losers = [...seen].filter(t => !win.has(t)).sort();
      // redo: repeat history for every update and CLR whose effect the page does not yet have
      let redone = 0;
      for (const r of log) if ((r.type === 'upd' || r.type === 'clr') && disk[r.p].lsn < r.lsn) { disk[r.p] = { v: r.after, lsn: r.lsn }; redone++; }
      return { losers, lastOf, redone };
    };
    let a = pass();
    trace.push({ phase: 'analysis', losers: a.losers.slice() }, { phase: 'redo', n: a.redone });
    // undo: walk each loser's chain backwards; a CLR's undoNext skips work already compensated
    const undo = (losers, lastOf, limit) => {
      let steps = 0;
      const next = {};
      for (const t of losers) next[t] = lastOf[t];
      for (;;) {
        const live = losers.filter(t => next[t] > 0);
        if (!live.length) break;
        const t = live.reduce((x, y) => (next[x] > next[y] ? x : y));
        const r = log[next[t] - 1];
        if (r.type === 'clr') { next[t] = r.undoNext; continue; }
        if (r.type === 'upd') {
          if (limit != null && steps >= limit) return false;
          const lsn = log.length + 1;
          log.push({ lsn, type: 'clr', t, p: r.p, after: r.before, undoNext: r.prev });
          disk[r.p] = { v: r.before, lsn };   // pages written through for the toy
          steps++;
          next[t] = r.prev;
        } else next[t] = r.prev;
      }
      for (const t of losers) log.push({ lsn: log.length + 1, type: 'end', t });
      return true;
    };
    let crashed = false;
    if (crashDuring != null) {
      crashed = !undo(a.losers, a.lastOf, crashDuring);
      if (crashed) { a = pass(); trace.push({ phase: 'crash-in-undo' }, { phase: 'analysis', losers: a.losers.slice() }, { phase: 'redo', n: a.redone }); }
    }
    if (crashDuring == null || crashed) undo(a.losers, a.lastOf, null);
    trace.push({ phase: 'undo', clrs: log.filter(r => r.type === 'clr').length });
    return { pages: Object.fromEntries(Object.keys(disk).map(p => [p, disk[p].v])), log, trace };
  }
  /* What the pages must hold: exactly the effects of the transactions the client was told committed. */
  function walExpected(acked) {
    const v = clone(WAL_INIT);
    for (const ev of WAL_SCRIPT) if (ev.e === 'upd' && acked.includes(ev.t)) v[ev.p] += ev.d;
    return v;
  }
  function walCheck(crashAt, o, crashDuring) {
    const run = walRun(crashAt, o), rec = recover(run, crashDuring), exp = walExpected(run.acked);
    const bad = Object.keys(exp).filter(p => rec.pages[p] !== exp[p]);
    return { run, rec, exp, ok: bad.length === 0, bad };
  }
  function walSweep(o) { const out = []; for (let k = 0; k <= WAL_SCRIPT.length; k++) out.push(walCheck(k, o)); return out; }

  /* ═════════ 5. Two-phase commit (chapter 8) ═════════
     Coordinator C, participants P1 and P2. Events in order; the coordinator may crash before event k.
       0 C sends PREPARE   1 P1 votes   2 P2 votes   3 C logs the decision   4 C tells P1   5 C tells P2   6 C logs END
     A participant that has not voted may abort on its own when the coordinator goes silent. One that voted yes
     is "in doubt": it must keep its locks until it learns the decision, from the coordinator or (cooperative
     termination) from a participant that knows it. A recovering coordinator with no decision in its log aborts. */
  const TPC_EVENTS = ['prepare', 'vote1', 'vote2', 'decide', 'tell1', 'tell2', 'end'];
  function twoPC(o) {
    const crash = o.crash == null ? TPC_EVENTS.length : o.crash;
    const votes = [o.v1 !== false, o.v2 !== false];
    const P = [{ st: 'working' }, { st: 'working' }];
    let prepared = false, decision = null, logged = null;
    const ev = [];
    for (let i = 0; i < TPC_EVENTS.length && i < crash; i++) {
      const e = TPC_EVENTS[i];
      if (e === 'prepare') prepared = true;
      else if (e === 'vote1' || e === 'vote2') {
        const p = e === 'vote1' ? 0 : 1;
        P[p].st = votes[p] ? 'prepared' : 'aborted';
      } else if (e === 'decide') { decision = votes[0] && votes[1] ? 'commit' : 'abort'; logged = decision; }
      else if (e === 'tell1' || e === 'tell2') { const p = e === 'tell1' ? 0 : 1; if (P[p].st === 'prepared') P[p].st = decision === 'commit' ? 'committed' : 'aborted'; }
      ev.push(e);
    }
    const crashed = crash < TPC_EVENTS.length;
    // after the crash: participants time out
    for (const p of P) if (p.st === 'working') p.st = 'aborted';
    if (crashed && o.coop !== false) {
      const known = P.find(p => p.st === 'committed' || p.st === 'aborted');
      // an in-doubt participant asks the other; a peer that aborted on its own (never voted yes) also settles it
      for (const p of P) if (p.st === 'prepared' && known) p.st = known.st === 'committed' ? 'committed' : 'aborted';
    }
    if (crashed && o.recover) {
      const d = logged || 'abort';
      for (const p of P) if (p.st === 'prepared') p.st = d === 'commit' ? 'committed' : 'aborted';
    }
    const blocked = P.map(p => p.st === 'prepared');
    const outcome = P.every(p => p.st === 'committed') ? 'commit' : P.every(p => p.st === 'aborted') ? 'abort' : P.some(p => p.st === 'prepared') ? 'pending' : 'mixed';
    return { P: P.map(p => p.st), blocked, outcome, decision: logged, ev, prepared, crashed };
  }

  return {
    fmt, FN, SCENARIOS, SCENARIO_IDS, LEVELS, DETECT,
    newEngine, step, canPick, blocked, history, anomalyOf, isSerializable, finalState, serialResult,
    enumerate, matrix, runOrder, interleavings,
    conflictEdges, topoOrder, findCycle, conflictEquivalent, permutations, SCHEDULES, moveOp, txnsOf,
    versionChain,
    WAL_INIT, WAL_SCRIPT, walRun, recover, walExpected, walCheck, walSweep,
    TPC_EVENTS, twoPC
  };
}));
