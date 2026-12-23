/* Models for "Why Concurrent Programs Break". Pure functions, no DOM. Works in the page and in node.
   Everything here is exact: schedules are counted, states are searched exhaustively, probabilities are iterated. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.ConcurrencyModels = factory();
})(typeof self !== 'undefined' ? self : this, () => {
'use strict';

function fmt(x, d) {
  if (!isFinite(x)) return '∞';
  let s = Number(x).toFixed(d == null ? 0 : d);
  if (/^-0(\.0+)?$/.test(s)) s = s.slice(1);
  const [a, b] = s.split('.');
  return a.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (b ? '.' + b : '');
}
function choose(n, k) { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); }

/* Generic breadth-first search over a finite state space.
   next(s) -> [{ s, label }]; key(s) -> string. Returns every reachable state with its shortest path. */
function explore(init, next, key) {
  const nodes = new Map([[key(init), { s: init, from: null, label: null, depth: 0, out: [] }]]);
  const queue = [key(init)];
  for (let q = 0; q < queue.length; q++) {
    const k = queue[q], n = nodes.get(k);
    for (const e of next(n.s)) {
      const ek = key(e.s);
      n.out.push(ek);
      if (!nodes.has(ek)) { nodes.set(ek, { s: e.s, from: k, label: e.label, depth: n.depth + 1, out: [] }); queue.push(ek); }
    }
  }
  return nodes;
}
function pathTo(nodes, k) {
  const p = [];
  for (let n = nodes.get(k); n.from !== null; n = nodes.get(n.from)) p.unshift({ label: n.label, s: n.s });
  return p;
}
function firstWhere(nodes, pred) { for (const [k, n] of nodes) if (pred(n.s, n)) return k; return null; }
/* the states from which some state satisfying pred can still be reached */
function canReach(nodes, pred) {
  const back = new Map(), good = new Set(), st = [];
  for (const [k, n] of nodes) { for (const o of n.out) { if (!back.has(o)) back.set(o, []); back.get(o).push(k); } if (pred(n.s, n)) { good.add(k); st.push(k); } }
  while (st.length) for (const p of back.get(st.pop()) || []) if (!good.has(p)) { good.add(p); st.push(p); }
  return good;
}

/* ───────── ch1: two loop-free threads, every order counted ─────────
   A program is a list of steps {op, …}. State: pc per thread, shared memory, private registers, lock owners. */
const SCEN = {
  /* each thread adds 1 to a shared counter k times */
  counter: k => ({ mem: { x: 0 }, prog: [0, 1].map(() => rep(k, ['read', 'add', 'write'])), bad: s => s.mem.x !== 2 * k }),
  lock: k => ({ mem: { x: 0 }, prog: [0, 1].map(() => rep(k, ['lock1', 'read', 'add', 'write', 'unlock1'])), bad: s => s.mem.x !== 2 * k }),
  /* two appliers of numbered plans: "is mine newer than what is in place?", then write. A holds plan 1, B plan 2. */
  stale: () => ({ mem: { x: 0 }, prog: [['check', 'put'], ['check', 'put']], bad: s => s.mem.x !== 2 }),
  /* one ticket, two customers: "is one left?", then sell (ch7; not in the lab). mem.x counts tickets sold. */
  ticket: () => ({ mem: { x: 0 }, prog: [['see', 'sell'], ['see', 'sell']], bad: s => s.mem.x > 1 }),
  /* two locks in opposite order */
  cross: () => ({ mem: { x: 0 }, prog: [['lock1', 'lock2', 'work', 'unlock2', 'unlock1'], ['lock2', 'lock1', 'work', 'unlock1', 'unlock2']], bad: () => false })
};
function rep(k, a) { let r = []; for (let i = 0; i < k; i++) r = r.concat(a); return r; }
function initS() { return { pc: [0, 0], mem: { x: 0 }, reg: [null, null], own: [null, null, null] }; }
/* one step of thread t; null if it is finished or blocked on a lock */
function stepT(sc, s, t) {
  const op = sc.prog[t][s.pc[t]];
  if (!op) return null;
  const n = { pc: s.pc.slice(), mem: { x: s.mem.x }, reg: s.reg.slice(), own: s.own.slice() };
  const m = /^(lock|unlock)(\d)$/.exec(op);
  if (m) {
    const i = Number(m[2]);
    if (m[1] === 'lock') { if (s.own[i] !== null) return null; n.own[i] = t; } else n.own[i] = null;
  } else if (op === 'read') n.reg[t] = s.mem.x;
  else if (op === 'add') n.reg[t] = s.reg[t] + 1;
  else if (op === 'write') n.mem.x = s.reg[t];
  else if (op === 'check') n.reg[t] = (t + 1 > s.mem.x) ? 1 : 0;
  else if (op === 'put') { if (s.reg[t]) n.mem.x = t + 1; }
  else if (op === 'see') n.reg[t] = s.mem.x < 1 ? 1 : 0;
  else if (op === 'sell') { if (s.reg[t]) n.mem.x = s.mem.x + 1; }
  n.pc[t]++;
  return n;
}
const keyS = s => s.pc.join() + '|' + s.mem.x + '|' + s.reg.join() + '|' + s.own.join();
const doneS = (sc, s) => s.pc[0] >= sc.prog[0].length && s.pc[1] >= sc.prog[1].length;

/* Counts every maximal schedule: how many finish right, finish wrong, or jam (nobody can move, not finished). */
function interleave(name, k) {
  const sc = SCEN[name](k || 1), memo = new Map(), init = initS();
  function count(s) {
    const id = keyS(s);
    if (memo.has(id)) return memo.get(id);
    let r = { total: 0, wrong: 0, jam: 0 };
    const nx = [stepT(sc, s, 0), stepT(sc, s, 1)];
    if (!nx[0] && !nx[1]) {
      const d = doneS(sc, s);
      r = { total: 1, wrong: d && sc.bad(s) ? 1 : 0, jam: d ? 0 : 1 };
    } else for (const n of nx) if (n) { const c = count(n); r.total += c.total; r.wrong += c.wrong; r.jam += c.jam; }
    memo.set(id, r);
    return r;
  }
  const all = count(init);
  /* lattice: for each (i, j), the schedules through it and how many of those fail */
  const fwd = new Map([[keyS(init), 1]]), layer = [new Map([[keyS(init), init]])];
  const cells = new Map();
  for (let d = 0; layer[d] && layer[d].size; d++) {
    const nxL = new Map();
    for (const [id, s] of layer[d]) {
      const f = fwd.get(id), c = memo.get(id), cell = s.pc.join();
      const o = cells.get(cell) || { i: s.pc[0], j: s.pc[1], through: 0, bad: 0, jam: false };
      o.through += f * c.total; o.bad += f * (c.wrong + c.jam);
      const moves = [stepT(sc, s, 0), stepT(sc, s, 1)];
      if (!moves[0] && !moves[1] && !doneS(sc, s)) o.jam = true;
      cells.set(cell, o);
      for (const n of moves) if (n) { const ni = keyS(n); fwd.set(ni, (fwd.get(ni) || 0) + f); nxL.set(ni, n); }
    }
    layer.push(nxL);
  }
  const n0 = sc.prog[0].length, n1 = sc.prog[1].length;
  return { sc, n0, n1, free: choose(n0 + n1, n0), total: all.total, wrong: all.wrong, jam: all.jam, bad: all.wrong + all.jam, cells, memo };
}
/* Run a given order (string of 'A'/'B'); returns the states and the outcome. Moves that are not possible stop the run. */
function runOrder(name, k, order) {
  const sc = SCEN[name](k || 1), trace = [];
  let s = initS();
  for (const ch of order) {
    const t = ch === 'A' ? 0 : 1, n = stepT(sc, s, t);
    if (!n) break;
    trace.push({ t, op: sc.prog[t][s.pc[t]], s: n, before: s });
    s = n;
  }
  const can = [!!stepT(sc, s, 0), !!stepT(sc, s, 1)];
  const done = doneS(sc, s), jam = !done && !can[0] && !can[1];
  return { sc, trace, s, can, done, jam, bad: jam || (done && sc.bad(s)), blocked: [0, 1].map(t => !can[t] && s.pc[t] < sc.prog[t].length) };
}
/* an order that fails, with as few switches as possible (then the first found); null if none */
function failingOrder(name, k) {
  const sc = SCEN[name](k || 1);
  for (let sw = 0; sw <= 12; sw++) {
    const seen = new Set();
    const go = (s, cur, left, ord) => {
      const nx = [stepT(sc, s, 0), stepT(sc, s, 1)];
      if (!nx[0] && !nx[1]) return (doneS(sc, s) ? sc.bad(s) : true) ? ord : null;
      const id = keyS(s) + '/' + cur + '/' + left;
      if (seen.has(id)) return null;
      seen.add(id);
      for (const t of cur === null ? [0, 1] : [cur, 1 - cur]) {
        if (!nx[t]) continue;
        const cost = cur === null || t === cur ? 0 : 1;
        if (cost > left) continue;
        const r = go(nx[t], t, left - cost, ord + 'AB'[t]);
        if (r) return r;
      }
      return null;
    };
    const r = go(initS(), null, sw, '');
    if (r) return { order: r, switches: sw };
  }
  return null;
}
/* A tuned scheduler: a fair coin picks who starts; after each step the CPU changes hands with probability p
   (and always when the running thread is finished or blocked). Exact probability that the run fails. */
function failProb(name, k, p) {
  const sc = SCEN[name](k || 1), memo = new Map();
  const go = (s, cur) => {
    const id = keyS(s) + '/' + cur;
    if (memo.has(id)) return memo.get(id);
    const nx = [stepT(sc, s, 0), stepT(sc, s, 1)];
    let r;
    if (!nx[0] && !nx[1]) r = (doneS(sc, s) ? sc.bad(s) : true) ? 1 : 0;
    else if (!nx[cur]) r = go(nx[1 - cur], 1 - cur);
    else if (!nx[1 - cur]) r = go(nx[cur], cur);
    else r = (1 - p) * go(nx[cur], cur) + p * go(nx[1 - cur], 1 - cur);
    memo.set(id, r);
    return r;
  };
  /* the first step is taken by the thread the coin picks */
  const s0 = initS();
  return 0.5 * go(stepT(sc, s0, 0), 0) + 0.5 * go(stepT(sc, s0, 1), 1);
}
/* runs needed for a 95% chance of seeing at least one failure */
const runsFor95 = q => (q <= 0 ? Infinity : q >= 1 ? 1 : Math.ceil(Math.log(0.05) / Math.log1p(-q)));

/* ───────── ch2: entry protocols built from plain reads and writes ─────────
   pc: 0 outside, 1 second line, 2 test the flag, 3 test the turn, 4 inside. */
const PROTO = ['flags', 'turn', 'peterson', 'swapped', 'buffer', 'fence'];
function protoNext(v) {
  const buf = v === 'buffer' || v === 'fence';
  return s => {
    const out = [];
    for (const t of [0, 1]) {
      const o = 1 - t, pc = s.pc[t];
      const mk = (f, label) => {
        const n = { pc: s.pc.slice(), flag: s.flag.slice(), turn: s.turn, q: [s.q[0].slice(), s.q[1].slice()] };
        f(n); out.push({ s: n, label: { t, op: label } });
      };
      const wr = (n, name, val) => { if (buf) n.q[t].push([name, val]); else if (name === 'turn') n.turn = val; else n.flag[t] = val; };
      const rdTurn = () => { for (let i = s.q[t].length - 1; i >= 0; i--) if (s.q[t][i][0] === 'turn') return s.q[t][i][1]; return s.turn; };
      if (buf && s.q[t].length) mk(n => { const [name, val] = n.q[t].shift(); if (name === 'turn') n.turn = val; else n.flag[t] = val; }, 'flush' + (s.q[t][0][0] === 'turn' ? 'T' : s.q[t][0][1] ? 'F1' : 'F0'));
      const full = buf && s.q[t].length >= 3;
      if (pc === 0) {
        if (v === 'turn') mk(n => { wr(n, 'turn', o); n.pc[t] = 3; }, 'setTurn');
        else if (v === 'swapped') mk(n => { wr(n, 'turn', o); n.pc[t] = 1; }, 'setTurn');
        else if (!full) mk(n => { wr(n, 'flag', 1); n.pc[t] = v === 'flags' ? 2 : 1; }, 'setFlag');
      } else if (pc === 1) {
        if (v === 'swapped') mk(n => { wr(n, 'flag', 1); n.pc[t] = 2; }, 'setFlag');
        else if (!full) mk(n => { wr(n, 'turn', o); n.pc[t] = 2; }, 'setTurn');
      } else if (pc === 2) {
        if (v === 'fence' && s.q[t].length) continue; /* the fence: wait until my own writes are visible */
        const f = s.flag[o];
        mk(n => { n.pc[t] = f ? (v === 'flags' ? 2 : 3) : 4; }, f ? 'seeFlag1' : 'seeFlag0');
      } else if (pc === 3) {
        const mine = rdTurn() === t;
        mk(n => { n.pc[t] = mine ? 4 : (v === 'turn' ? 3 : 2); }, mine ? 'turnMine' : 'turnOther');
      } else if (!full) {
        if (v === 'turn') mk(n => { n.pc[t] = 0; }, 'leave');
        else mk(n => { wr(n, 'flag', 0); n.pc[t] = 0; }, 'clearFlag');
      }
    }
    return out;
  };
}
const protoKey = s => s.pc.join() + '|' + s.flag.join() + '|' + s.turn + '|' + JSON.stringify(s.q);
const protoInit = () => ({ pc: [0, 0], flag: [0, 0], turn: 0, q: [[], []] });
const protoMemo = {};
function protocol(v) {
  if (protoMemo[v]) return protoMemo[v];
  const next = protoNext(v), nodes = explore(protoInit(), next, protoKey);
  const both = s => s.pc[0] === 4 && s.pc[1] === 4;
  let nBoth = 0;
  for (const n of nodes.values()) if (both(n.s)) nBoth++;
  const kBoth = firstWhere(nodes, both);
  /* stuck: someone is trying and nobody can ever get in again */
  const enter = canReach(nodes, s => s.pc[0] === 4 || s.pc[1] === 4);
  const trying = s => [1, 2, 3].includes(s.pc[0]) || [1, 2, 3].includes(s.pc[1]);
  let kStuck = null, nStuck = 0;
  for (const [k, n] of nodes) if (trying(n.s) && !enter.has(k)) { nStuck++; if (!kStuck) kStuck = k; }
  /* the other thread stays outside for good (its buffered writes still drain): can t get in alone? */
  let kAlone = null;
  for (const [k, n] of nodes) for (const t of [0, 1]) {
    if (kAlone || n.s.pc[1 - t] !== 0 || ![1, 2, 3].includes(n.s.pc[t])) continue;
    const solo = explore(n.s, s => next(s).filter(e => e.label.t === t || /^flush/.test(e.label.op)), protoKey);
    if (!firstWhere(solo, s => s.pc[t] === 4)) kAlone = k;
  }
  const pick = kBoth ? ['both', kBoth] : kStuck ? ['stuck', kStuck] : kAlone ? ['alone', kAlone] : ['fine', null];
  return (protoMemo[v] = { states: nodes.size, nBoth, nStuck, mutex: !kBoth, progress: !kStuck, alone: !kAlone, kind: pick[0], trace: pick[1] ? pathTo(nodes, pick[1]) : [] });
}
/* Peterson: after t has written both variables, how many times can the other thread get in before t does? */
function petersonBypass() {
  const next = protoNext('peterson'), nodes = explore(protoInit(), next, protoKey);
  let worst = 0;
  const go = (s, seen, c) => {
    if (c > worst) worst = c;
    if (c > 4) return;
    for (const e of next(s)) {
      if (e.s.pc[0] === 4) continue;
      const cc = c + (e.label.t === 1 && e.s.pc[1] === 4 && s.pc[1] !== 4 ? 1 : 0), id = protoKey(e.s) + '/' + cc;
      if (seen.has(id)) continue;
      seen.add(id); go(e.s, seen, cc);
    }
  };
  for (const n of nodes.values()) if (n.s.pc[0] === 2) go(n.s, new Set(), 0);
  return worst;
}

/* ───────── ch3: a bounded buffer with condition variables (Mesa rules) ─────────
   One move = one thread takes the lock and runs until it releases it (by finishing or by waiting).
   'r' ready to start, 's' asleep, 'w' woken but not yet back inside. */
function buffer(o) {
  o = Object.assign({ np: 1, nc: 2, cap: 1, recheck: false, sig: 'one', spurious: false }, o);
  const N = o.np + o.nc, isP = i => i < o.np;
  const init = { b: 0, th: Array(N).fill('r'), err: 0 };
  const next = s => {
    if (s.err) return [];
    const out = [];
    for (let i = 0; i < N; i++) {
      if (s.th[i] === 's') {
        if (o.spurious) { const n = { b: s.b, th: s.th.slice(), err: 0 }; n.th[i] = 'w'; out.push({ s: n, label: { i, p: isP(i), op: 'spurious' } }); }
        continue;
      }
      const blocked = isP(i) ? s.b >= o.cap : s.b <= 0;
      if (blocked && (s.th[i] === 'r' || o.recheck)) {
        const n = { b: s.b, th: s.th.slice(), err: 0 }; n.th[i] = 's';
        out.push({ s: n, label: { i, p: isP(i), op: s.th[i] === 'w' ? 'resleep' : 'sleep' } });
        continue;
      }
      if (blocked) { const n = { b: s.b, th: s.th.slice(), err: 1 }; out.push({ s: n, label: { i, p: isP(i), op: 'error' } }); continue; }
      const b = s.b + (isP(i) ? 1 : -1), base = s.th.slice(); base[i] = 'r';
      /* who may be woken: 'one' = one condition variable for everybody, one signal; 'two' = signal the other side; 'all' = wake everybody */
      const sl = base.map((x, j) => j).filter(j => base[j] === 's' && (o.sig !== 'two' || isP(j) !== isP(i)));
      if (!sl.length) out.push({ s: { b, th: base, err: 0 }, label: { i, p: isP(i), op: 'do', wake: [] } });
      else if (o.sig === 'all') { const th = base.map(x => (x === 's' ? 'w' : x)); out.push({ s: { b, th, err: 0 }, label: { i, p: isP(i), op: 'do', wake: sl } }); }
      else for (const j of sl) { const th = base.slice(); th[j] = 'w'; out.push({ s: { b, th, err: 0 }, label: { i, p: isP(i), op: 'do', wake: [j] } }); }
    }
    return out;
  };
  const nodes = explore(init, next, s => s.b + s.th.join('') + s.err);
  const kErr = firstWhere(nodes, s => s.err === 1);
  const kSleep = firstWhere(nodes, s => !s.err && s.th.every(x => x === 's'));
  const pick = kErr ? ['error', kErr] : kSleep ? ['asleep', kSleep] : ['fine', null];
  return { o, states: nodes.size, error: !!kErr, asleep: !!kSleep, kind: pick[0], trace: pick[1] ? pathTo(nodes, pick[1]) : [] };
}

/* ───────── ch4: dining philosophers as a Markov chain ─────────
   Each tick one philosopher, chosen uniformly, gets a turn. Thinking: with probability h reaches for the first fork.
   Holding one: tries the second. Eating: puts both down. A busy fork wastes the turn. The scheduler is made up. */
const philoMemo = {};
function philo(N, mode) {
  const id = N + mode;
  if (philoMemo[id]) return philoMemo[id];
  const first = i => (mode === 'order' && i === N - 1 ? 0 : i), second = i => (mode === 'order' && i === N - 1 ? N - 1 : (i + 1) % N);
  const held = s => { const f = Array(N).fill(false); for (let i = 0; i < N; i++) { if (s[i] >= 1) f[first(i)] = true; if (s[i] === 2) f[second(i)] = true; } return f; };
  const move = (s, i) => {
    const f = held(s), n = s.slice();
    if (s[i] === 0) { if (f[first(i)] || (mode === 'waiter' && s.filter(x => x > 0).length >= N - 1)) return null; n[i] = 1; return n; }
    if (s[i] === 1) { if (f[second(i)]) return null; n[i] = 2; return n; }
    n[i] = 0; return n;
  };
  const init = Array(N).fill(0);
  const nodes = explore(init, s => { const r = []; for (let i = 0; i < N; i++) { const n = move(s, i); if (n) r.push({ s: n, label: i }); } return r; }, s => s.join(''));
  const keys = [...nodes.keys()], ix = new Map(keys.map((k, i) => [k, i]));
  const T = keys.map(k => { const s = nodes.get(k).s; return s.map((x, i) => { const n = move(s, i); return { hungry: x === 0, to: n ? ix.get(n.join('')) : -1 }; }); });
  const dead = keys.map(k => nodes.get(k).out.length === 0);
  return (philoMemo[id] = { N, mode, states: keys.length, dead, nDead: dead.filter(Boolean).length, T, keys });
}
/* P(jammed by tick t) for t = 0…tmax, exact; beyond that the hazard has settled and tail() extrapolates it */
function philoCurve(N, mode, h, tmax) {
  const G = philo(N, mode), n = G.states, P = [0];
  let v = new Float64Array(n); v[0] = 1;
  tmax = tmax || 3000;
  for (let t = 1; t <= tmax; t++) {
    const w = new Float64Array(n);
    for (let a = 0; a < n; a++) {
      const pa = v[a]; if (!pa) continue;
      if (G.dead[a]) { w[a] += pa; continue; }
      const q = pa / N;
      for (const m of G.T[a]) {
        if (m.to < 0) w[a] += q;
        else if (m.hungry) { w[m.to] += q * h; w[a] += q * (1 - h); } else w[m.to] += q;
      }
    }
    v = w;
    let d = 0; for (let a = 0; a < n; a++) if (G.dead[a]) d += v[a];
    P.push(d);
  }
  const live = 1 - P[tmax], rate = live > 1e-9 ? 1 - live / (1 - P[tmax - 1]) : 0;
  const at = t => (t <= tmax ? P[Math.round(t)] : 1 - live * Math.pow(1 - rate, t - tmax));
  let half = Infinity;
  if (G.nDead) { const i = P.findIndex(x => x >= 0.5); half = i > 0 ? i : rate > 0 ? tmax + Math.log(0.5 / live) / Math.log(1 - rate) : Infinity; }
  return { P, at, half, rate, states: n, nDead: G.nDead };
}

/* ───────── ch5: a stack popped with compare-and-swap ─────────
   Stack top → A → B → C. Thread 1 pops one node. Thread 2 pops a node and frees it, pops another and frees it, then asks the
   allocator for a node and pushes it. The allocator hands back the first freed address, or a new one (D) if
   nothing is free (assumption, stated on the page). Every step takes effect at once: no store buffers.
   mode: 'plain' | 'tag' (a counter travels with the top pointer) | 'hazard' (thread 1 announces the node it is looking at). */
function abaNext(mode) {
  return s => {
    const out = [];
    const mk = (f, t, op, extra) => { const n = { top: s.top, tag: s.tag, nx: Object.assign({}, s.nx), free: s.free.slice(), a: Object.assign({}, s.a), b: Object.assign({}, s.b), hz: s.hz, uaf: s.uaf }; f(n); out.push({ s: n, label: Object.assign({ t, op }, extra) }); };
    const a = s.a, b = s.b;
    /* thread 1 */
    if (a.pc === 0) mk(n => { n.a.p = s.top; n.a.g = s.tag; n.a.pc = mode === 'hazard' ? 1 : 3; }, 0, 'readTop', { v: s.top });
    else if (a.pc === 1) mk(n => { n.hz = a.p; n.a.pc = 2; }, 0, 'announce', { v: a.p });
    else if (a.pc === 2) { const ok = s.top === a.p; mk(n => { n.a.pc = ok ? 3 : 0; if (!ok) n.hz = null; }, 0, ok ? 'recheckOk' : 'recheckNo', { v: a.p }); }
    else if (a.pc === 3) { const u = s.free.includes(a.p); mk(n => { n.a.n = s.nx[a.p]; n.a.pc = 4; if (u) n.uaf = true; }, 0, u ? 'readFreed' : 'readNext', { v: a.p, w: s.nx[a.p] }); }
    else if (a.pc === 4) {
      const ok = s.top === a.p && (mode !== 'tag' || s.tag === a.g);
      mk(n => { if (ok) { n.top = a.n; n.tag++; n.a.pc = 5; n.a.got = a.p; } else n.a.pc = 0; n.hz = null; }, 0, ok ? 'casOk' : 'casNo', { v: a.p, w: a.n });
    }
    /* thread 2: rounds 0 and 1 pop and free, round 2 pushes */
    if (b.r < 2) {
      if (b.pc === 0) mk(n => { n.b.p = s.top; n.b.g = s.tag; n.b.pc = 1; }, 1, 'readTop', { v: s.top });
      else if (b.pc === 1) mk(n => { n.b.n = s.nx[b.p]; n.b.pc = 2; }, 1, 'readNext', { v: b.p, w: s.nx[b.p] });
      else {
        const ok = s.top === b.p && (mode !== 'tag' || s.tag === b.g), kept = mode === 'hazard' && s.hz === b.p;
        mk(n => { n.b.pc = 0; if (ok) { n.top = b.n; n.tag++; n.b.r++; if (!kept) n.free.push(b.p); } }, 1, ok ? (kept ? 'casKeep' : 'casFree') : 'casNo', { v: b.p, w: b.n });
      }
    } else if (b.r === 2) {
      if (b.pc === 0) { const x = s.free.length ? s.free[0] : 'D'; mk(n => { n.b.p = s.top; n.b.g = s.tag; n.b.y = x; n.nx[x] = s.top; n.free = n.free.filter(z => z !== x); n.b.pc = 1; }, 1, x === 'D' ? 'allocNew' : 'allocOld', { v: x, w: s.top }); }
      else { const ok = s.top === b.p && (mode !== 'tag' || s.tag === b.g); mk(n => { if (ok) { n.top = b.y; n.tag++; n.b.r = 3; } n.b.pc = 0; if (!ok) { n.b.pc = 1; n.b.p = s.top; n.b.g = s.tag; n.nx[b.y] = s.top; } }, 1, ok ? 'pushOk' : 'pushNo', { v: b.y, w: s.top }); }
    }
    return out;
  };
}
const abaInit = () => ({ top: 'A', tag: 0, nx: { A: 'B', B: 'C', C: '-', D: '-' }, free: [], a: { pc: 0 }, b: { r: 0, pc: 0 }, hz: null, uaf: false });
const chain = s => { const r = []; for (let p = s.top; p && p !== '-' && r.length < 6; p = s.nx[p]) r.push(p); return r; };
const abaBad = s => chain(s).some(x => s.free.includes(x));
function aba(mode) {
  const next = abaNext(mode), memo = new Map();
  const count = s => {
    const id = JSON.stringify(s);
    if (memo.has(id)) return memo.get(id);
    const e = next(s);
    let r = { total: 0, bad: 0, uaf: 0 };
    if (!e.length) r = { total: 1, bad: abaBad(s) ? 1 : 0, uaf: s.uaf ? 1 : 0 };
    else for (const x of e) { const c = count(x.s); r.total += c.total; r.bad += c.bad; r.uaf += c.uaf; }
    memo.set(id, r);
    return r;
  };
  const c = count(abaInit()), nodes = explore(abaInit(), next, s => JSON.stringify(s));
  /* the trace shown: the classic one, thread 1 stopped just before its compare-and-swap while thread 2 does everything */
  const n1 = mode === 'hazard' ? 4 : 2, trace = [];
  let s = abaInit();
  const take = t => { const e = next(s).find(x => x.label.t === t); if (!e) return false; trace.push({ label: e.label, s: e.s }); s = e.s; return true; };
  for (let i = 0; i < n1; i++) take(0);
  while (take(1));
  take(0);
  while (take(0));
  return { total: c.total, bad: c.bad, uaf: c.uaf, states: nodes.size, trace, end: s };
}

/* ───────── ch6: histories of a FIFO queue ─────────
   op: {p, k:'E'|'D', v, a, b}; b = null means it had not returned when the record stops. */
const HIST = {
  h1: [{ p: 'A', k: 'E', v: 'x', a: 4, b: 26 }, { p: 'B', k: 'E', v: 'y', a: 14, b: 38 }, { p: 'B', k: 'D', v: 'x', a: 46, b: 60 }, { p: 'A', k: 'D', v: 'y', a: 66, b: 80 }, { p: 'A', k: 'E', v: 'z', a: 88, b: null }],
  h2: [{ p: 'A', k: 'E', v: 'x', a: 6, b: 24 }, { p: 'B', k: 'E', v: 'y', a: 34, b: 62 }, { p: 'A', k: 'D', v: 'y', a: 50, b: 82 }],
  h3: [{ p: 'A', k: 'E', v: 'x', a: 10, b: null }, { p: 'B', k: 'D', v: 'x', a: 40, b: 66 }],
  h4: [{ p: 'A', k: 'E', v: 'x', a: 4, b: 26 }, { p: 'B', k: 'E', v: 'y', a: 14, b: 38 }, { p: 'A', k: 'D', v: 'y', a: 50, b: 78 }, { p: 'C', k: 'D', v: 'y', a: 58, b: 88 }]
};
function queueLegal(seq) {
  const q = [];
  for (let i = 0; i < seq.length; i++) { if (seq[i].k === 'E') q.push(seq[i].v); else if (q[0] !== seq[i].v) return i; else q.shift(); }
  return -1;
}
/* every order that respects "finished before started" and is a legal run of one queue; a pending operation may be left out */
function linearize(H) {
  const found = [];
  let tried = 0;
  const pend = H.map((o, i) => i).filter(i => H[i].b === null);
  for (let m = 0; m < 1 << pend.length; m++) {
    const ops = H.map((o, i) => i).filter(i => H[i].b !== null || (m >> pend.indexOf(i)) & 1);
    const go = (seq, left) => {
      if (!left.length) { tried++; if (queueLegal(seq.map(i => H[i])) < 0) found.push(seq); return; }
      for (const i of left) if (!left.some(j => j !== i && H[j].b !== null && H[j].b < H[i].a)) go(seq.concat(i), left.filter(j => j !== i));
    };
    go([], ops);
  }
  return { ok: found.length > 0, found, tried };
}
/* the reader's points: the order they give, and the first operation (if any) that a single queue could not have answered so */
function byPoints(H, pts) {
  const seq = H.map((o, i) => i).sort((i, j) => pts[i] - pts[j] || i - j);
  const at = queueLegal(seq.map(i => H[i]));
  return { seq, ok: at < 0, at: at < 0 ? -1 : seq[at] };
}

/* ───────── ch8: the cost of a lock ───────── */
const amdahl = (c, n) => 1 / (c + (1 - c) / n);

return { fmt, choose, explore, SCEN, interleave, runOrder, failingOrder, failProb, runsFor95, PROTO, protocol, petersonBypass, buffer, philo, philoCurve, abaNext, abaInit, aba, abaBad, chain, HIST, queueLegal, linearize, byPoints, amdahl };
});
