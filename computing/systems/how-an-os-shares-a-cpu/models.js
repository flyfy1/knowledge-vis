/* Pure deterministic models for "How One CPU Runs a Hundred Programs at Once".
   UMD module: window.SchedModels in the browser, require('./models.js') in Node. No dependencies.
   Every model is a toy scheduler on one CPU (lab 1 to 6), stepped in whole time units unless noted.
   Workloads marked "OSTEP" reproduce the worked examples of Arpaci-Dusseau & Arpaci-Dusseau,
   Operating Systems: Three Easy Pieces, ch. 7 (Scheduling: Introduction); the rest are tuned parameters. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.SchedModels = factory();
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function fmt(x, d) {
    if (!isFinite(x)) return '∞';
    const s = Number(x).toFixed(d == null ? 0 : d);
    const [i, f] = s.split('.');
    const g = i.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return f ? g + '.' + f : g;
  }
  const mean = a => a.reduce((s, x) => s + x, 0) / a.length;

  /* ───────── lab 1: cooperative vs timer preemption (1 ms ticks) ─────────
     Three programs share one CPU for HORIZON ms.
     editor: a keystroke arrives every 10 ms (t = 5, 15, …) and needs 1 ms of CPU to answer.
     build:  CPU-bound, bursts of 30 ms, then waits 5 ms for the disk, forever.
     loop:   (optional) arrives at t = 20 and never gives the CPU back.
     cooperative: a program keeps the CPU until it blocks on its own.
     timer:  a clock interrupt every q ms lets the kernel move the running program to the back of the queue. */
  const PRE = { HORIZON: 120, KEY_EVERY: 10, KEY_FIRST: 5, KEY_WORK: 1, BUILD_BURST: 30, BUILD_IO: 5, LOOP_AT: 20 };
  function preempt(o) {
    o = Object.assign({ mode: 'timer', q: 4, loop: true }, o || {});
    const H = PRE.HORIZON;
    const P = {
      editor: { id: 'editor', ready: false, left: 0, keys: [], served: [] },
      build: { id: 'build', ready: true, left: PRE.BUILD_BURST, wakeAt: -1 },
      loop: { id: 'loop', ready: false, left: Infinity },
    };
    const queue = ['build'];
    let cur = null, sliceUsed = 0, switches = 0;
    const segs = [], cpu = { editor: 0, build: 0, loop: 0, idle: 0 };
    const pending = []; // keystroke arrival times not yet answered
    function enqueue(id) { if (!queue.includes(id) && cur !== id) queue.push(id); }
    for (let t = 0; t < H; t++) {
      // arrivals at the start of tick t
      if (t >= PRE.KEY_FIRST && (t - PRE.KEY_FIRST) % PRE.KEY_EVERY === 0) {
        pending.push(t); P.editor.keys.push(t);
        if (!P.editor.ready) { P.editor.ready = true; P.editor.left = PRE.KEY_WORK; enqueue('editor'); }
      }
      if (P.build.wakeAt === t) { P.build.ready = true; P.build.left = PRE.BUILD_BURST; enqueue('build'); }
      if (o.loop && t === PRE.LOOP_AT) { P.loop.ready = true; enqueue('loop'); }
      // timer interrupt: at multiples of q, preempt if someone else is waiting
      if (o.mode === 'timer' && cur && t % o.q === 0 && sliceUsed > 0 && queue.length) {
        queue.push(cur); cur = null;
      }
      if (!cur && queue.length) { const nx = queue.shift(); if (segs.length && segs[segs.length - 1].id !== nx && segs[segs.length - 1].id !== 'idle') switches++; cur = nx; sliceUsed = 0; }
      const id = cur || 'idle';
      cpu[id]++;
      const last = segs[segs.length - 1];
      if (last && last.id === id && last.end === t) last.end = t + 1; else segs.push({ id, start: t, end: t + 1 });
      if (!cur) continue;
      sliceUsed++;
      const p = P[cur];
      p.left -= 1;
      if (p.left <= 0) {
        if (cur === 'editor') {
          const at = pending.shift(); P.editor.served.push({ at, done: t + 1, wait: t + 1 - at });
          if (pending.length) { p.left = PRE.KEY_WORK; } else { p.ready = false; cur = null; }
        } else if (cur === 'build') { p.ready = false; p.wakeAt = t + 1 + PRE.BUILD_IO; cur = null; }
      }
    }
    const waits = P.editor.served.map(s => s.wait);
    const unanswered = pending.length;
    // a keystroke still waiting at the end counts with its age so far
    const ages = pending.map(at => H - at);
    return {
      opts: o, segs, cpu, switches, horizon: H,
      keys: P.editor.keys.length, answered: waits.length, unanswered,
      worstWait: Math.max(0, ...waits, ...ages),
      meanWait: waits.length ? mean(waits) : Infinity,
      served: P.editor.served,
    };
  }

  /* ───────── lab 2: the scheduler bench ─────────
     jobs: [{id, arrive, len, burst?, io?}]; a job with burst/io runs `burst` units, then waits `io`, until `len` is done.
     policies: fifo, sjf (non-preemptive shortest job first), stcf (preemptive shortest time-to-completion), rr (slice q),
     mlfq (three levels, slice q at each level, allotment = slice, optional boost every S). Ties go to the earlier arrival,
     then to the order in the job list. RR: a job arriving at time t joins the queue before the job preempted at t. */
  const WORKLOADS = {
    equal: [{ id: 'A', arrive: 0, len: 10 }, { id: 'B', arrive: 0, len: 10 }, { id: 'C', arrive: 0, len: 10 }],
    convoy: [{ id: 'A', arrive: 0, len: 100 }, { id: 'B', arrive: 0, len: 10 }, { id: 'C', arrive: 0, len: 10 }],
    late: [{ id: 'A', arrive: 0, len: 100 }, { id: 'B', arrive: 10, len: 10 }, { id: 'C', arrive: 10, len: 10 }],
    rr: [{ id: 'A', arrive: 0, len: 5 }, { id: 'B', arrive: 0, len: 5 }, { id: 'C', arrive: 0, len: 5 }],
    io: [{ id: 'A', arrive: 0, len: 50 }, { id: 'B', arrive: 0, len: 10, burst: 1, io: 4 }],
  };
  function bench(jobsIn, policy, opt) {
    opt = Object.assign({ q: 1, boost: 0, levels: 3 }, opt || {});
    const jobs = jobsIn.map((j, i) => Object.assign({ idx: i, left: j.len, burstLeft: j.burst || Infinity, readyAt: j.arrive, first: null, done: null, level: opt.levels - 1, used: 0, arrived: false }, j));
    const segs = []; let t = 0, cur = null, slice = 0, switches = 0, busy = 0;
    const rq = []; // ready queue for fifo/rr; mlfq uses per-level queues
    const mq = Array.from({ length: opt.levels }, () => []);
    const isReady = j => j.done == null && j.readyAt <= t;
    const LIMIT = 100000;
    function admit() {
      for (const j of jobs) if (j.done == null && j.readyAt === t && !j.queued && j !== cur) {
        j.queued = true;
        if (policy === 'mlfq') { if (!j.arrived) j.level = opt.levels - 1; mq[j.level].push(j); } else rq.push(j);
        j.arrived = true;
      }
    }
    function pick() {
      if (policy === 'fifo' || policy === 'rr') return rq.shift() || null;
      if (policy === 'sjf' || policy === 'stcf') {
        if (!rq.length) return null;
        let b = 0;
        for (let i = 1; i < rq.length; i++) {
          const a = rq[i], c = rq[b];
          if (a.left < c.left || (a.left === c.left && (a.arrive < c.arrive || (a.arrive === c.arrive && a.idx < c.idx)))) b = i;
        }
        return rq.splice(b, 1)[0];
      }
      if (policy === 'mlfq') { for (let l = opt.levels - 1; l >= 0; l--) if (mq[l].length) return mq[l].shift(); return null; }
      return null;
    }
    while (jobs.some(j => j.done == null) && t < LIMIT) {
      admit();
      if (policy === 'mlfq' && opt.boost && t > 0 && t % opt.boost === 0) {
        for (const j of jobs) if (j.done == null) { j.used = 0; if (j.level !== opt.levels - 1) { const l = mq[j.level]; const k = l.indexOf(j); if (k >= 0) l.splice(k, 1); j.level = opt.levels - 1; if (k >= 0) mq[j.level].push(j); } }
      }
      // preemption decisions at the start of tick t
      if (cur) {
        if (policy === 'rr' && slice >= opt.q && rq.length) { cur.queued = true; rq.push(cur); cur = null; }
        else if (policy === 'rr' && slice >= opt.q) slice = 0;
        else if (policy === 'stcf' && rq.some(j => j.left < cur.left)) { cur.queued = true; rq.push(cur); cur = null; }
        else if (policy === 'mlfq') {
          if (cur.used >= opt.q) { // allotment used up at this level: demote
            cur.used = 0; if (cur.level > 0) cur.level--;
            cur.queued = true; mq[cur.level].push(cur); cur = null;
          } else if (mq.some((l, i) => i > cur.level && l.length)) { cur.queued = true; mq[cur.level].unshift(cur); cur = null; }
        }
      }
      if (!cur) { cur = pick(); if (cur) { cur.queued = false; slice = 0; const lastRun = segs.filter(s => s.id !== '·').pop(); if (lastRun && lastRun.id !== cur.id) switches++; } }
      const id = cur ? cur.id : '·';
      const last = segs[segs.length - 1];
      if (last && last.id === id && last.end === t) last.end = t + 1; else segs.push({ id, start: t, end: t + 1, level: cur ? cur.level : null });
      if (cur) {
        if (cur.first == null) cur.first = t;
        cur.left--; cur.burstLeft--; slice++; cur.used++; busy++;
        if (cur.left === 0) { cur.done = t + 1; cur = null; }
        else if (cur.burstLeft === 0) { cur.burstLeft = cur.burst; cur.readyAt = t + 1 + cur.io; if (opt.resetOnYield) cur.used = 0; cur = null; }
      }
      t++;
    }
    const per = jobs.map(j => ({ id: j.id, arrive: j.arrive, len: j.len, first: j.first, done: j.done, turnaround: j.done - j.arrive, response: j.first - j.arrive }));
    return {
      policy, opt, segs, per, end: t, switches, busy,
      meanTurnaround: mean(per.map(p => p.turnaround)),
      meanResponse: mean(per.map(p => p.response)),
      util: busy / t,
    };
  }
  // mean turnaround of one fixed run order (all jobs present at 0, no preemption)
  function orderTurnaround(lens) { let t = 0, s = 0; for (const l of lens) { t += l; s += t; } return s / lens.length; }
  function permutations(a) { if (a.length <= 1) return [a.slice()]; const out = []; a.forEach((x, i) => { for (const p of permutations(a.slice(0, i).concat(a.slice(i + 1)))) out.push([x].concat(p)); }); return out; }
  function bestOrder(lens) {
    let best = Infinity, worst = -Infinity, bo = null;
    for (const p of permutations(lens)) { const v = orderTurnaround(p); if (v < best) { best = v; bo = p; } if (v > worst) worst = v; }
    return { best, worst, order: bo, count: permutations(lens).length };
  }

  /* ───────── lab 3: how long should a time slice be? (continuous time, ms) ─────────
     n CPU-bound jobs plus one interactive job that wakes every PERIOD ms needing WORK ms of CPU, all in one round-robin queue.
     Every dispatch of a different job costs `cs` ms of pure overhead (save, choose, restore: the direct cost);
     then the first `warm` ms of the slice run at half speed while caches and the TLB refill (the indirect cost).
     cs and warm are tuned parameters, not measurements. */
  const SLICE = { PERIOD: 50, WORK: 1, HORIZON: 2000 };
  function sliceCost(o) {
    o = Object.assign({ q: 4, n: 4, cs: 0.005, warm: 0.2 }, o || {});
    const H = SLICE.HORIZON;
    let t = 0, useful = 0, overhead = 0, slow = 0, switches = 0;
    const queue = []; for (let i = 0; i < o.n; i++) queue.push({ id: 'b' + i, batch: true });
    const inter = { id: 'i', batch: false, need: 0, arrivedAt: null };
    let nextWake = 0; const lat = [];
    let last = null;
    // wall time needed to do `work` units of progress right after a switch (half speed during warm)
    const wallFor = work => (work <= o.warm / 2 ? work * 2 : o.warm + (work - o.warm / 2));
    const workIn = wall => (wall <= o.warm ? wall / 2 : o.warm / 2 + (wall - o.warm));
    while (t < H) {
      while (nextWake <= t) { if (inter.need <= 0) { inter.need = SLICE.WORK; inter.arrivedAt = nextWake; queue.push(inter); } nextWake += SLICE.PERIOD; }
      const j = queue.shift();
      if (last !== j) { t += o.cs; overhead += o.cs; switches++; }
      const cold = last !== j;
      last = j;
      let wall = o.q;
      if (!j.batch) wall = Math.min(o.q, cold ? wallFor(j.need) : j.need);
      // stop the slice early only for the interactive job finishing; batch jobs run their whole slice
      const done = cold ? workIn(wall) : wall;
      slow += wall - done;
      useful += done; t += wall;
      if (!j.batch) {
        j.need -= done;
        if (j.need <= 1e-9) { lat.push(t - j.arrivedAt); j.need = 0; } else queue.push(j);
      } else queue.push(j);
      if (o.n === 0 && queue.length === 0) { t = Math.max(t, nextWake); }
    }
    const lost = overhead + slow;
    return {
      opts: o, switches, perSecond: switches / (t / 1000), useful, overhead, slow,
      lostShare: lost / t, meanLat: lat.length ? mean(lat) : 0, maxLat: lat.length ? Math.max(...lat) : 0,
      perSwitch: o.cs + o.warm / 2,
    };
  }

  /* ───────── lab 4: the multilevel feedback queue (1 ms ticks) ─────────
     Three levels (2 = top). Slice and allotment per level: 10, 20, 40 ms. Rules after OSTEP ch. 8:
     1 higher level runs first; 2 round-robin within a level; 3 a new job starts at the top;
     4 strict: once a job has used its allotment at a level (however many times it gave up the CPU) it moves down;
       old:   a job that gives up the CPU before its slice ends keeps its level and its allotment starts over;
     5 boost: every S ms every job goes back to the top.
     Workloads: starve = a long job A from t=0, two interactive jobs B and C from t=100 (5 ms CPU, 5 ms I/O, offset);
                game = A plus a job G that runs 9 ms and then does 1 ms of I/O, just under the 10 ms slice;
                mix = A plus an editor E (1 ms CPU every 10 ms). */
  const MLFQ = { SLICES: [40, 20, 10], HORIZON: 400 }; // SLICES[level]: level 0 (bottom) 40 ms … level 2 (top) 10 ms
  const MLFQ_WORK = {
    starve: [{ id: 'A', arrive: 0, burst: Infinity, io: 0 }, { id: 'B', arrive: 100, burst: 5, io: 5 }, { id: 'C', arrive: 105, burst: 5, io: 5 }],
    game: [{ id: 'A', arrive: 0, burst: Infinity, io: 0 }, { id: 'G', arrive: 50, burst: 9, io: 1 }],
    mix: [{ id: 'A', arrive: 0, burst: Infinity, io: 0 }, { id: 'E', arrive: 5, burst: 1, io: 9 }],
  };
  function mlfq(o) {
    o = Object.assign({ work: 'starve', rule: 'strict', boost: 0 }, o || {});
    const L = MLFQ.SLICES.length, TOP = L - 1, H = MLFQ.HORIZON;
    const jobs = MLFQ_WORK[o.work].map(j => Object.assign({ level: TOP, used: 0, burstLeft: j.burst, readyAt: j.arrive, inQ: false, cpu: 0, wakes: [], firstRun: null }, j));
    const q = Array.from({ length: L }, () => []);
    let cur = null, sliceRun = 0;
    const segs = [];
    const lastRun = {}; jobs.forEach(j => { lastRun[j.id] = null; });
    let longestGapA = 0, gapStart = 0;
    const waits = [];
    for (let t = 0; t < H; t++) {
      if (o.boost && t > 0 && t % o.boost === 0) {
        for (const j of jobs) { j.used = 0; if (j.inQ) { const l = q[j.level]; l.splice(l.indexOf(j), 1); j.level = TOP; q[TOP].push(j); } else j.level = TOP; }
      }
      for (const j of jobs) if (!j.inQ && j !== cur && j.readyAt === t) { j.inQ = true; q[j.level].push(j); j.wokeAt = t; }
      if (cur) {
        const slice = MLFQ.SLICES[cur.level];
        if (cur.used >= slice) { cur.used = 0; if (cur.level > 0) cur.level--; cur.inQ = true; q[cur.level].push(cur); cur = null; }
        else if (sliceRun >= slice) { cur.inQ = true; q[cur.level].push(cur); cur = null; }
        else if (q.some((l, i) => i > cur.level && l.length)) { cur.inQ = true; q[cur.level].unshift(cur); cur = null; }
      }
      if (!cur) {
        for (let l = TOP; l >= 0; l--) if (q[l].length) { cur = q[l].shift(); cur.inQ = false; sliceRun = 0; break; }
        if (cur && cur.wokeAt != null) { waits.push({ id: cur.id, wait: t - cur.wokeAt }); cur.wokeAt = null; }
      }
      const id = cur ? cur.id : '·', lev = cur ? cur.level : null;
      const last = segs[segs.length - 1];
      if (last && last.id === id && last.level === lev && last.end === t) last.end = t + 1; else segs.push({ id, level: lev, start: t, end: t + 1 });
      if (id === 'A') { longestGapA = Math.max(longestGapA, t - gapStart); gapStart = t + 1; }
      if (!cur) continue;
      cur.cpu++; cur.used++; sliceRun++; cur.burstLeft--;
      if (cur.burstLeft <= 0) {
        cur.burstLeft = cur.burst; cur.readyAt = t + 1 + cur.io;
        if (o.rule === 'old') cur.used = 0;
        cur = null;
      }
    }
    longestGapA = Math.max(longestGapA, H - gapStart);
    const busy = jobs.reduce((s, j) => s + j.cpu, 0);
    const share = {}; jobs.forEach(j => { share[j.id] = j.cpu / H; });
    const after = from => { const c = {}; jobs.forEach(j => { c[j.id] = 0; }); for (const s of segs) if (s.id !== '·') c[s.id] += Math.max(0, s.end - Math.max(s.start, from)); return c; };
    const inter = waits.filter(w => w.id !== 'A').map(w => w.wait);
    return {
      opts: o, segs, jobs: jobs.map(j => ({ id: j.id, cpu: j.cpu, level: j.level })), share, busy, horizon: H,
      longestGapA, cpuAfter: after, meanWait: inter.length ? mean(inter) : 0, maxWait: inter.length ? Math.max(...inter) : 0,
    };
  }

  /* ───────── lab 5: proportional share: lottery against stride (= virtual runtime) ─────────
     Clients with tickets; one quantum per step. Lottery draws a ticket with a seeded PRNG.
     Stride: stride = BIG / tickets, run the client with the smallest pass, add its stride (ties to the earlier client).
     That is CFS's virtual runtime with weights in place of tickets and quanta in place of nanoseconds.
     join: at step JOIN a new client D (tickets 3) arrives, starting at pass 0 ("zero") or at the current minimum ("min"). */
  const SHARE = { BIG: 10000 * 3 * 4 * 5, JOIN: 200 };
  function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function share(o) {
    o = Object.assign({ policy: 'stride', tickets: [3, 2, 1], steps: 600, seed: 7, join: null }, o || {});
    const names = ['A', 'B', 'C', 'D'];
    const cl = o.tickets.map((tk, i) => ({ id: names[i], tickets: tk, pass: 0, wins: 0, since: 0, ideal: 0 }));
    const rnd = mulberry32(o.seed);
    const series = []; let maxErr = 0; const runs = [];
    let joinRun = 0, joinStreak = 0;
    for (let s = 0; s < o.steps; s++) {
      if (o.join && s === SHARE.JOIN) {
        const minPass = Math.min(...cl.map(c => c.pass));
        cl.push({ id: 'D', tickets: 3, pass: o.join === 'min' ? minPass : 0, wins: 0, since: s, ideal: 0 });
      }
      const T = cl.reduce((a, c) => a + c.tickets, 0);
      let w;
      if (o.policy === 'lottery') {
        let r = Math.floor(rnd() * T); w = cl[0];
        for (const c of cl) { if (r < c.tickets) { w = c; break; } r -= c.tickets; }
      } else {
        w = cl[0]; for (const c of cl) if (c.pass < w.pass) w = c;
        w.pass += SHARE.BIG / w.tickets;
      }
      w.wins++; runs.push(w.id);
      for (const c of cl) c.ideal += c.tickets / T;
      let e = 0; for (const c of cl) e = Math.max(e, Math.abs(c.wins - c.ideal));
      maxErr = Math.max(maxErr, e);
      series.push({ s: s + 1, err: cl.map(c => c.wins - c.ideal), ids: cl.map(c => c.id) });
      if (o.join && s >= SHARE.JOIN) { if (w.id === 'D') { joinRun++; } }
    }
    // longest unbroken run of D right after it joins
    if (o.join) { for (let s = SHARE.JOIN; s < runs.length && runs[s] === 'D'; s++) joinStreak++; }
    const fin = series[series.length - 1];
    return {
      opts: o, series, maxErr, finalErr: Math.max(...fin.err.map(Math.abs)),
      clients: cl.map(c => ({ id: c.id, tickets: c.tickets, wins: c.wins, ideal: c.ideal })), joinStreak, runs,
    };
  }
  // mean over seeds of the largest |wins − ideal| at the end of n lottery steps (3:2:1)
  function lotteryError(n, seeds) {
    let s = 0, r = 0;
    for (let k = 1; k <= seeds; k++) { const R = share({ policy: 'lottery', steps: n, seed: k }); s += R.finalErr; r += R.finalErr / n; }
    return { abs: s / seeds, rel: r / seeds };
  }

  /* ───────── lab 6: priority inversion (1 ms ticks) ─────────
     Fixed priorities H > M > L, one lock, one CPU, the highest ready task runs.
     L arrives at 0: 1 ms of work, then takes the lock for CS ms.
     H arrives at 2: 1 ms of work, then needs the lock for 1 ms, then 1 ms more.
     M arrives at 3: mLen ms of work, never touches the lock.
     inherit: while H waits for the lock, L runs at H's priority (priority inheritance). */
  const INV = { CS: 4, L_AT: 0, H_AT: 2, M_AT: 3 };
  function inversion(o) {
    o = Object.assign({ inherit: false, mLen: 10 }, o || {});
    o.mLen = Math.max(1, Math.round(o.mLen));
    const T = {
      L: { id: 'L', prio: 1, arrive: INV.L_AT, prog: [['run', 1], ['lock'], ['cs', INV.CS], ['unlock'], ['run', 1]] },
      H: { id: 'H', prio: 3, arrive: INV.H_AT, prog: [['run', 1], ['lock'], ['cs', 1], ['unlock'], ['run', 1]] },
      M: { id: 'M', prio: 2, arrive: INV.M_AT, prog: [['run', o.mLen]] },
    };
    for (const k in T) Object.assign(T[k], { pc: 0, left: null, done: null, blockedSince: null, blocked: 0, eff: T[k].prio });
    let owner = null; const segs = []; let hBlockedAt = null, hGot = null;
    const all = Object.values(T);
    for (let t = 0; t < 400 && all.some(x => x.done == null); t++) {
      // process zero-time steps (lock, unlock) for every task until each sits on a timed step or blocks
      for (let guard = 0; guard < 20; guard++) {
        let changed = false;
        for (const x of all) {
          if (x.done != null || x.arrive > t) continue;
          const st = x.prog[x.pc];
          if (!st) { if (x.done == null) { x.done = t; changed = true; } continue; }
          if (st[0] === 'lock') {
            if (owner == null) { owner = x.id; x.pc++; changed = true; if (x.id === 'H' && hBlockedAt != null) hGot = t; x.waiting = false; }
            else if (owner !== x.id) { if (!x.waiting) { x.waiting = true; if (x.id === 'H') hBlockedAt = t; } }
          } else if (st[0] === 'unlock') { owner = null; x.pc++; changed = true; }
        }
        if (!changed) break;
      }
      for (const x of all) x.eff = x.prio;
      if (o.inherit && owner && all.some(x => x.waiting && x.done == null)) {
        const top = Math.max(...all.filter(x => x.waiting && x.done == null).map(x => x.prio));
        T[owner].eff = Math.max(T[owner].prio, top);
      }
      const ready = all.filter(x => x.done == null && x.arrive <= t && !x.waiting && x.prog[x.pc]);
      if (!ready.length) { segs.push({ id: '·', start: t, end: t + 1 }); continue; }
      const r = ready.reduce((a, b) => (b.eff > a.eff ? b : a));
      const st = r.prog[r.pc];
      if (r.left == null) r.left = st[1];
      r.left--;
      const last = segs[segs.length - 1];
      const tag = st[0] === 'cs' ? 'cs' : 'run';
      const boosted = r.eff > r.prio;
      if (last && last.id === r.id && last.tag === tag && last.boosted === boosted && last.end === t) last.end = t + 1;
      else segs.push({ id: r.id, tag, boosted, start: t, end: t + 1 });
      if (r.left === 0) { r.left = null; r.pc++; if (!r.prog[r.pc]) r.done = t + 1; }
    }
    // finish zero-time tail steps
    for (const x of all) { while (x.prog[x.pc] && x.prog[x.pc][0] === 'unlock') x.pc++; }
    return {
      opts: o, segs, end: Math.max(...all.map(x => x.done)),
      hBlocked: hGot - hBlockedAt, hBlockedAt, hGot,
      hDone: T.H.done, hResponse: T.H.done - T.H.arrive, mDone: T.M.done, lDone: T.L.done,
    };
  }

  /* ch8: the textbook single-server queue (M/M/1): mean time waiting in line, in units of one mean service time.
     Poisson arrivals, exponential service, one server, utilisation rho < 1: Wq = rho / (1 − rho). */
  function mm1Wait(rho) { return rho >= 1 ? Infinity : rho / (1 - rho); }

  return {
    fmt, mean, mm1Wait,
    PRE, preempt,
    WORKLOADS, bench, orderTurnaround, permutations, bestOrder,
    SLICE, sliceCost,
    MLFQ, MLFQ_WORK, mlfq,
    SHARE, share, lotteryError,
    INV, inversion,
  };
}));
