'use strict';
// Unit tests for the six toy schedulers, the prose bindings and the copy tables.
// Run: node computing/systems/how-an-os-shares-a-cpu/tests/models.cjs
// Every number in the prose is a binding computed from models.js (bindings.cjs). The model behaviour behind them is
// checked here: from first principles where one exists (OSTEP's arithmetic, brute force, the inheritance bound, the
// M/M/1 formula, the zero-start streak), otherwise by recounting the model's own output (partitions, shares, utilisation).
// The bindings block at the end pins the key prose numbers against those independent derivations.
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');

let n = 0, fails = 0;
function check(name, got, want) { n++; if (got !== want) { fails++; console.error(`FAIL ${name}: got ${JSON.stringify(got)}, expected ${JSON.stringify(want)}`); } }
function ok(name, cond, info) { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info ? ': ' + info : ''}`); } }
const near = (a, b, e) => Math.abs(a - b) <= (e == null ? 1e-9 : e);

/* ── the Gantt segments are a partition of time: no overlaps, no gaps, one job at a time ── */
function partition(segs, end) { let t = 0; for (const s of segs) { if (s.start !== t || s.end <= s.start) return false; t = s.end; } return t === end; }

/* ── ch2: OSTEP ch. 7 worked examples, computed by hand ── */
{
  const W = M.WORKLOADS, mt = r => r.meanTurnaround, mr = r => r.meanResponse;
  // FIFO, three 10s: completions 10, 20, 30
  check('equal FIFO turnaround', mt(M.bench(W.equal, 'fifo')), (10 + 20 + 30) / 3);
  // A=100, B=C=10: FIFO completions 100, 110, 120; SJF 10, 20, 120
  check('convoy FIFO', mt(M.bench(W.convoy, 'fifo')), (100 + 110 + 120) / 3);
  check('convoy SJF', mt(M.bench(W.convoy, 'sjf')), (10 + 20 + 120) / 3);
  // B, C arrive at 10: SJF 100, 110-10, 120-10; STCF A 120, B 20-10, C 30-10
  ok('late SJF 103.33', near(mt(M.bench(W.late, 'sjf')), (100 + 100 + 110) / 3));
  check('late STCF', mt(M.bench(W.late, 'stcf')), (120 + 10 + 20) / 3);
  // three 5s, RR q=1: responses 0,1,2; completions 13,14,15
  const rr = M.bench(W.rr, 'rr', { q: 1 });
  check('RR response', mr(rr), 1);
  check('RR turnaround', mt(rr), 14);
  check('SJF response on three 5s', mr(M.bench(W.rr, 'sjf')), (0 + 5 + 10) / 3);
  check('SJF turnaround on three 5s', mt(M.bench(W.rr, 'sjf')), (5 + 10 + 15) / 3);
  // every run is a partition of time, and each job gets exactly its length
  for (const w of Object.keys(W)) for (const p of ['fifo', 'sjf', 'stcf', 'rr', 'mlfq']) {
    const r = M.bench(W[w], p, { q: p === 'mlfq' ? 10 : 2 });
    ok(`${w}/${p} partition`, partition(r.segs, r.end));
    for (const j of W[w]) { const got = r.segs.filter(s => s.id === j.id).reduce((a, s) => a + s.end - s.start, 0); check(`${w}/${p} ${j.id} gets its length`, got, j.len); }
    ok(`${w}/${p} nobody runs before arriving`, r.segs.every(s => s.id === '·' || W[w].find(j => j.id === s.id).arrive <= s.start));
  }
  // MLFQ never beats STCF on mean turnaround (STCF is optimal), never loses to FIFO on the convoy
  ok('MLFQ between SJF and FIFO on the convoy', mt(M.bench(W.convoy, 'mlfq', { q: 10 })) > mt(M.bench(W.convoy, 'sjf')) && mt(M.bench(W.convoy, 'mlfq', { q: 10 })) < mt(M.bench(W.convoy, 'fifo')));
  // I/O overlap: utilisation recounted from the segments; B's turnaround
  for (const p of ['fifo', 'stcf']) { const r = M.bench(W.io, p); const busy = r.segs.filter(s => s.id !== '·').reduce((a, s) => a + s.end - s.start, 0); check(`io ${p} utilisation recount`, r.util, busy / r.end); }
  ok('STCF keeps the CPU busy with an I/O job', M.bench(W.io, 'stcf').util === 1 && M.bench(W.io, 'fifo').util < 0.7);
}

/* ── ch2: SJF is optimal for simultaneous arrivals, by brute force over every order ── */
{
  let seed = 3; const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  for (let k = 0; k < 40; k++) {
    const lens = Array.from({ length: 2 + (k % 5) }, () => 1 + Math.floor(rnd() * 20));
    const all = M.permutations(lens).map(M.orderTurnaround);
    const best = Math.min(...all);
    const sjf = M.bench(lens.map((l, i) => ({ id: 'J' + i, arrive: 0, len: l })), 'sjf').meanTurnaround;
    ok(`SJF optimal on [${lens}]`, near(sjf, best), `${sjf} vs ${best}`);
  }
  const bo = M.bestOrder([7, 3, 12, 1, 5]);
  check('bf count 5!', bo.count, 120);
  check('bf best = sorted order', bo.order.join(), [1, 3, 5, 7, 12].join());
  check('bf best value', bo.best, (1 + 4 + 9 + 16 + 28) / 5);
  check('bf worst value', bo.worst, (12 + 19 + 24 + 27 + 28) / 5);
}

/* ── ch1: preemption ── */
{
  const P = M.PRE;
  const coopL = M.preempt({ mode: 'coop', loop: true });
  check('keystrokes in horizon', coopL.keys, Math.ceil((P.HORIZON - P.KEY_FIRST) / P.KEY_EVERY));
  // cooperative: the loop starts running the first time the CPU is free after LOOP_AT and never stops
  const firstLoop = coopL.segs.find(s => s.id === 'loop');
  ok('coop loop never yields', firstLoop && firstLoop.end === P.HORIZON);
  check('coop loop share recount', coopL.cpu.loop, P.HORIZON - firstLoop.start);
  check('coop loop unanswered = keys after it took over', coopL.unanswered, coopL.keys - coopL.served.length);
  // under the timer, nobody holds the CPU longer than q while someone waits; worst wait bounded by a full round
  for (const q of [1, 2, 4, 7, 10]) {
    const r = M.preempt({ mode: 'timer', q, loop: true });
    ok(`timer q=${q} partition`, partition(r.segs, P.HORIZON));
    ok(`timer q=${q} all but the last keys answered`, r.unanswered <= 2);
    ok(`timer q=${q} worst wait ≤ 2 rounds`, r.worstWait <= 2 * (2 * q) + P.KEY_WORK, String(r.worstWait));
  }
  ok('shorter tick, more switches', M.preempt({ mode: 'timer', q: 1, loop: true }).switches > M.preempt({ mode: 'timer', q: 10, loop: true }).switches);
  const coop = M.preempt({ mode: 'coop', loop: false });
  ok('coop worst wait < one build burst', coop.worstWait < P.BUILD_BURST && coop.worstWait > 10);
}

/* ── ch3: slice cost: the lost share of the batch-only case is the closed form (cs + warm/2)/(q + cs) ── */
{
  for (const q of [0.5, 1, 4, 10]) {
    const r = M.sliceCost({ q, n: 3, warm: 0.2, cs: 0.005 });
    // with the interactive job mostly absent, the loss per batch slice is cs + warm/2 over q + cs
    const closed = (0.005 + 0.1) / (q + 0.005);
    ok(`slice q=${q} loss near closed form`, Math.abs(r.lostShare - closed) < 0.15 * closed + 0.002, `${r.lostShare} vs ${closed}`);
  }
  check('per-switch loss', M.sliceCost({ q: 1 }).perSwitch, 0.005 + 0.2 / 2);
  const lat = [0.1, 1, 10, 100].map(q => M.sliceCost({ q }).meanLat);
  ok('latency grows with long slices', lat[2] > lat[1] && lat[3] > lat[2]);
  ok('very short slice is not faster than 1 ms', lat[0] >= lat[1]);
  ok('loss falls with slice length', M.sliceCost({ q: 0.1 }).lostShare > M.sliceCost({ q: 1 }).lostShare && M.sliceCost({ q: 1 }).lostShare > M.sliceCost({ q: 10 }).lostShare);
  ok('no warm-up, no cs: no loss', M.sliceCost({ q: 1, warm: 0, cs: 0 }).lostShare === 0);
}

/* ── ch4: MLFQ ── */
{
  const st0 = M.mlfq({ work: 'starve', rule: 'old', boost: 0 });
  check('starvation: A gets nothing after 100', st0.cpuAfter(100).A, 0);
  ok('boost rescues A', M.mlfq({ work: 'starve', rule: 'old', boost: 50 }).cpuAfter(100).A > 0);
  const gOld = M.mlfq({ work: 'game', rule: 'old' }), gNew = M.mlfq({ work: 'game', rule: 'strict' });
  ok('gaming works under the old rule', gOld.share.G > 0.5);
  ok('cumulative charging stops it', gNew.share.G < 0.5);
  // CPU accounting: shares sum to the busy fraction, recounted from segments
  for (const w of ['starve', 'game', 'mix']) {
    const r = M.mlfq({ work: w, rule: 'strict', boost: 50 });
    ok(`${w} partition`, partition(r.segs, r.horizon));
    const busy = r.segs.filter(s => s.id !== '·').reduce((a, s) => a + s.end - s.start, 0);
    ok(`${w} shares sum`, near(Object.values(r.share).reduce((a, b) => a + b, 0), busy / r.horizon));
  }
  const mix = M.mlfq({ work: 'mix', rule: 'strict' });
  ok('editor stays responsive', mix.maxWait <= 10);
  // the editor needs 1 ms per 10 ms from t=5: 40 bursts in 400 ms at most
  ok('editor share ≈ 1/10', Math.abs(mix.share.E - 0.1) < 0.01);
}

/* ── ch5: shares ── */
{
  for (const tk of [[3, 2, 1], [5, 1], [1, 1, 1, 1]]) {
    const r = M.share({ policy: 'stride', tickets: tk, steps: 1200 });
    ok(`stride error < 1 quantum for ${tk}`, r.maxErr < 1, String(r.maxErr));
    const T = tk.reduce((a, b) => a + b, 0);
    r.clients.forEach((c, i) => check(`stride exact share ${tk} ${c.id}`, c.wins, 1200 * tk[i] / T));
  }
  // lottery: relative error falls about as 1/sqrt(n) (factor sqrt(10) per decade, within sampling noise)
  const e = [100, 1000, 10000].map(k => M.lotteryError(k, 200));
  ok('lottery abs error grows', e[0].abs < e[1].abs && e[1].abs < e[2].abs);
  const r1 = e[0].rel / e[1].rel, r2 = e[1].rel / e[2].rel;
  ok('lottery rel error ~ 1/sqrt(n)', Math.abs(r1 - Math.sqrt(10)) < 0.6 && Math.abs(r2 - Math.sqrt(10)) < 0.6, `${r1} ${r2}`);
  // newcomer starting at pass 0 runs until its pass reaches the others' minimum pass at the join
  const z = M.share({ policy: 'stride', steps: 600, join: 'zero' });
  const before = M.share({ policy: 'stride', steps: M.SHARE.JOIN });
  const minPass = Math.min(...before.clients.map(c => c.wins * M.SHARE.BIG / c.tickets));
  const strideD = M.SHARE.BIG / 3;
  check('zero-start streak = ceil(minPass / strideD)', z.joinStreak, Math.ceil(minPass / strideD));
  check('min-start: no streak', M.share({ policy: 'stride', steps: 600, join: 'min' }).joinStreak <= 1, true);
}

/* ── ch6: inversion: H's blocking = rest of L's critical section (+ all of M without inheritance) ── */
{
  const I = M.INV;
  // L takes the lock at L_AT + 1 and has run (H_AT − L_AT − 1) of its section when H arrives; H blocks at H_AT + 1
  const rest = I.CS - (I.H_AT + 1 - (I.L_AT + 1) - 1);
  for (const m of [1, 5, 10, 25, 40]) {
    check(`raw block m=${m}`, M.inversion({ mLen: m }).hBlocked, rest + m);
    check(`inherit block m=${m}`, M.inversion({ mLen: m, inherit: true }).hBlocked, rest);
    check(`inherit H response m=${m}`, M.inversion({ mLen: m, inherit: true }).hResponse, 1 + rest + 1 + 1);
  }
}

/* ── ch8: M/M/1 ── */
check('mm1 0.5', M.mm1Wait(0.5), 1);
ok('mm1 0.9', near(M.mm1Wait(0.9), 9, 1e-9));
ok('mm1 0.95', near(M.mm1Wait(0.95), 19, 1e-9));

/* ── bindings: each prose number re-derived from the checks above ── */
{
  const W = M.WORKLOADS;
  check('b equalFifo', B['ch2.equalFifo'], '20');
  check('b convoyFifo', B['ch2.convoyFifo'], '110');
  check('b convoySjf', B['ch2.convoySjf'], '50');
  check('b lateSjf', B['ch2.lateSjf'], (310 / 3).toFixed(2));
  check('b lateStcf', B['ch2.lateStcf'], '50');
  check('b rrResp', B['ch3.rrResp'], '1'); check('b rrTurn', B['ch3.rrTurn'], '14');
  check('b sjfResp', B['ch3.sjfResp'], '5'); check('b sjfTurn', B['ch3.sjfTurn'], '10');
  check('b bfBest', B['ch2.bfBest'], '11.6'); check('b bfWorst', B['ch2.bfWorst'], '22');
  check('b ioStcfUtil', B['ch2.ioStcfUtil'], '100%');
  check('b ioFifoUtil', B['ch2.ioFifoUtil'], Math.round(100 * M.bench(W.io, 'fifo').util) + '%');
  check('b perSwitch µs', B['ch3.perSwitch'], String(Math.round((0.005 + 0.1) * 1000)));
  check('b starveA', B['ch4.starveA'], '0');
  // the cheat arrives at 50 ms and then runs 9 ms of every 10 under the old rule: 315 of the remaining 350 ms
  check('b gameAt', B['ch4.gameAt'], '50');
  check('b gameOldAfter = 9/10', B['ch4.gameOldAfter'], '90%');
  check('b gameOld = (350 × 0.9) / 400', B['ch4.gameOld'], Math.round(100 * 315 / 400) + '%');
  { const mq = M.bench(W.convoy, 'mlfq', { q: 10 }).meanTurnaround;
    ok('b convoy: MLFQ (q=10) lands between SJF and FIFO', mq > M.bench(W.convoy, 'sjf').meanTurnaround && mq < M.bench(W.convoy, 'fifo').meanTurnaround); }
  check('b strideMax', B['ch5.strideMax'], '0.5');
  check('b inh', B['ch6.inh'], String(M.INV.CS - 1));
  check('b raw10', B['ch6.raw10'], String(M.INV.CS - 1 + 10));
  check('b raw40', B['ch6.raw40'], String(M.INV.CS - 1 + 40));
  check('b w50/w90/w95', [B['ch8.w50'], B['ch8.w90'], B['ch8.w95']].join(), '1,9,19');
  check('b keys', B['ch1.keys'], '12');
  // the loop arrives at LOOP_AT but first runs when the build's 30 ms burst (started at 0) gives the CPU up and the
  // editor's pending keystroke has been answered
  ok('b loopStart after arrival and the first burst', +B['ch1.loopStart'] >= M.PRE.BUILD_BURST && +B['ch1.loopStart'] > M.PRE.LOOP_AT);
  check('b convoy A under FIFO = 100', B['ch8.convoyFifoA'], '100');
  check('b convoy A under SJF = 10 + 10 + 100', B['ch8.convoySjfA'], '120');
  const grid = [0.1, 0.2, 0.5, 1, 2, 4, 6, 10, 15, 20, 30, 50, 100].map(q => M.sliceCost({ q }));
  const minLat = Math.min(...grid.map(r => r.meanLat));
  check('b bestLat is the grid minimum', B['ch3.bestLat'], String(Math.round(minLat)));
  ok('b best slice wastes more than a 1 ms slice', grid.find(r => r.meanLat === minLat).lostShare > M.sliceCost({ q: 1 }).lostShare);
  ok('b late: RR and MLFQ beat non-preemptive SJF', M.bench(M.WORKLOADS.late, 'rr', { q: 1 }).meanTurnaround < M.bench(M.WORKLOADS.late, 'sjf').meanTurnaround && M.bench(M.WORKLOADS.late, 'mlfq', { q: 1 }).meanTurnaround < M.bench(M.WORKLOADS.late, 'sjf').meanTurnaround);
  ok('b STCF is the best of the five on every bench workload', Object.values(M.WORKLOADS).every(w => ['fifo', 'sjf', 'rr', 'mlfq'].every(p => M.bench(w, 'stcf').meanTurnaround <= M.bench(w, p, { q: p === 'mlfq' ? 10 : 1 }).meanTurnaround + 1e-9)));
  check('b coopLoopLeft', B['ch1.coopLoopLeft'], String(M.preempt({ mode: 'coop', loop: true }).unanswered));
}

/* ── copy tables: parity, dynamic keys, no CJK in English, no raw Markdown backticks ── */
{
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  check('same key set', zk.join('|'), ek.join('|'));
  const dyn = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8')).dynamicKeys;
  for (const [p, ks] of Object.entries(dyn)) for (const k of ks) ok(`dynamic ${p}.${k}`, Z[p + '.' + k] != null && E[p + '.' + k] != null);
  const CJK = /[　-〿㐀-鿿＀-￯]/;
  const bad = ek.filter(k => !/^site\./.test(k) && CJK.test(E[k]));
  ok('no CJK in English', !bad.length, bad.slice(0, 5).join(', '));
  const ticks = zk.filter(k => /`/.test(Z[k]) || /`/.test(E[k]));
  ok('no Markdown backticks', !ticks.length, ticks.join(', '));
  // the {v}-style placeholders each say sentence uses are the ones app.js fills
  const fills = { 'ch1.say': ['worst', 'left', 'q', 'share'], 'ch2.say': ['per', 'pol', 'turn', 'resp', 'util'], 'ch3.say': ['lost', 'lat', 'best', 'n'], 'ch4.say': ['a', 'aAfter', 'gap', 'g', 'wait', 'max'], 'ch5.say': ['max', 'streak'], 'ch6.say': ['blk', 'm', 'resp'] };
  for (const [p, ks] of Object.entries(dyn)) for (const k of ks) for (const L of [Z, E]) {
    const used = (L[p + '.' + k].match(/\{(\w+)\}/g) || []).map(s => s.slice(1, -1));
    ok(`${p}.${k} placeholders filled`, used.every(u => fills[p].includes(u)), used.join());
  }
}

console.log(`${n - fails}/${n} checks passed`);
if (fails) process.exit(1);
