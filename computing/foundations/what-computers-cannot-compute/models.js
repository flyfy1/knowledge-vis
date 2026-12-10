/* Pure models for "What Computing Is, and What Can Never Be Computed" (computing from first principles, rung 7).
   UMD: window.ComputeModels in the browser, require('./models.js') in Node. No dependencies. Every number the prose
   states is computed by these functions (bindings.cjs) and re-derived by tests/models.cjs.
   Contents: a Turing machine (sparse tape, one step at a time) with presets; a fast runner for two-symbol machines in
   the standard busy-beaver notation; an exhaustive census of all two- and three-state machines in tree normal form
   with two non-halting detectors (exact cycles, translated cycles); a halting table over a pool of small machines;
   the diagonal row; a SUBLEQ one-instruction computer; the Collatz map. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.ComputeModels = factory();
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* ───────── formatting ───────── */
  function fmt(x, d) {
    if (!isFinite(x)) return '—';
    const s = Math.abs(x).toFixed(d == null ? 0 : d);
    const [i, f] = s.split('.');
    const g = i.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (x < 0 && Number(s) !== 0 ? '−' : '') + g + (f ? '.' + f : '');
  }

  /* ───────── Turing machines ─────────
     A machine: { blank, start, rules: { state: { symbol: [write, move, next] } } }, move 'L' | 'R' | 'N', next 'H' halts.
     A transition into H counts as a step (the busy-beaver convention). A missing rule also stops the machine
     ("stuck"); the presets never get stuck. */
  const LETTERS = 'ABCDEFGHIJ';

  // Standard notation for two-symbol machines: "1RB1LB_1LA1RH", one group of two transitions per state (symbol 0,
  // then 1), "---" for an undefined transition, H or Z for halt.
  function parseStd(s) {
    const groups = s.split('_'), rules = {};
    groups.forEach((g, i) => {
      const st = LETTERS[i]; rules[st] = {};
      for (let b = 0; b < 2; b++) {
        const t = g.slice(3 * b, 3 * b + 3);
        if (t === '---') continue;
        rules[st][String(b)] = [t[0], t[1], t[2] === 'Z' ? 'H' : t[2]];
      }
    });
    return { blank: '0', start: 'A', rules, states: groups.length, std: s };
  }

  function init(m, input, head) {
    const tape = new Map();
    const s = input || '';
    for (let i = 0; i < s.length; i++) if (s[i] !== m.blank) tape.set(i, s[i]);
    const h = head == null ? 0 : head;
    return { m, tape, head: h, state: m.start, steps: 0, halted: false, stuck: false, lo: Math.min(0, h), hi: Math.max(s.length - 1, h), last: null };
  }
  function read(c, p) { const v = c.tape.get(p); return v == null ? c.m.blank : v; }
  function step(c) {
    if (c.halted || c.stuck) return false;
    const sym = read(c, c.head), r = c.m.rules[c.state] && c.m.rules[c.state][sym];
    if (!r) { c.stuck = true; c.last = null; return false; }
    const [w, mv, nx] = r;
    if (w === c.m.blank) c.tape.delete(c.head); else c.tape.set(c.head, w);
    c.last = { state: c.state, sym, write: w, move: mv, next: nx, at: c.head };
    c.head += mv === 'L' ? -1 : mv === 'R' ? 1 : 0;
    c.state = nx; c.steps++;
    if (c.head < c.lo) c.lo = c.head;
    if (c.head > c.hi) c.hi = c.head;
    if (nx === 'H') c.halted = true;
    return true;
  }
  function tapeStr(c, lo, hi) {
    let s = '';
    for (let i = lo; i <= hi; i++) s += read(c, i);
    return s;
  }
  function count(c, sym) { let n = 0; for (const v of c.tape.values()) if (v === sym) n++; return n; }
  // Trimmed tape: the written part without blanks at either end.
  function written(c) {
    const keys = [...c.tape.keys()];
    if (!keys.length) return '';
    return tapeStr(c, Math.min(...keys), Math.max(...keys));
  }
  function run(m, input, head, max) {
    const c = init(m, input, head), lim = max || 1e6;
    while (!c.halted && !c.stuck && c.steps < lim) step(c);
    return { halted: c.halted, stuck: c.stuck, steps: c.steps, ones: count(c, '1'), out: written(c), cells: c.hi - c.lo + 1, c };
  }

  // Presets for the stepper. Hand-written machines use '_' as the blank.
  const r3 = (w, mv, nx) => [w, mv, nx];
  const PRESETS = [
    { id: 'inc', input: '1011', head: 0, m: { blank: '_', start: 'R', rules: {
      R: { 0: r3('0', 'R', 'R'), 1: r3('1', 'R', 'R'), _: r3('_', 'L', 'C') },
      C: { 1: r3('0', 'L', 'C'), 0: r3('1', 'L', 'H'), _: r3('1', 'L', 'H') } } } },
    { id: 'add', input: '111+11', head: 0, m: { blank: '_', start: 'A', rules: {
      A: { 1: r3('1', 'R', 'A'), '+': r3('1', 'R', 'B') },
      B: { 1: r3('1', 'R', 'B'), _: r3('_', 'L', 'C') },
      C: { 1: r3('_', 'L', 'H') } } } },
    // Brackets: find the first ')', cross it out, walk back to its '(' and cross that out; at the end no '(' may be
    // left. Writes Y (balanced) or N (not) and halts.
    { id: 'paren', input: '(()())', head: 0, m: { blank: '_', start: 'R', rules: {
      R: { '(': r3('(', 'R', 'R'), ')': r3('X', 'L', 'L'), X: r3('X', 'R', 'R'), _: r3('_', 'L', 'C') },
      L: { '(': r3('X', 'R', 'R'), X: r3('X', 'L', 'L'), _: r3('N', 'N', 'H') },
      C: { '(': r3('N', 'N', 'H'), X: r3('X', 'L', 'C'), _: r3('Y', 'N', 'H') } } } },
    { id: 'bb2', std: '1RB1LB_1LA1RH' },
    { id: 'bb3', std: '1RB1RH_1LB0RC_1LC1LA' },
    { id: 'bb3s', std: '1RB1RH_0RC1RB_1LC1LA' },
    { id: 'bb4', std: '1RB1LB_1LA0LC_1RH1LD_1RD0RA' },
    { id: 'loop', std: '1RB1LA_1LA1RB' },
  ];
  function preset(id) {
    const p = PRESETS.find(x => x.id === id);
    if (p.std) return { id, m: parseStd(p.std), input: '', head: 0 };
    return { id, m: p.m, input: p.input, head: p.head };
  }

  // Fast runner for two-symbol machines in standard notation (busy-beaver champions up to five states).
  function runFast(std, maxSteps) {
    const g = std.split('_'), n = g.length;
    const W = new Uint8Array(2 * n), D = new Int8Array(2 * n), N = new Int8Array(2 * n);
    for (let i = 0; i < n; i++) for (let b = 0; b < 2; b++) {
      const t = g[i].slice(3 * b, 3 * b + 3), k = 2 * i + b;
      if (t === '---') { N[k] = -2; continue; }
      W[k] = Number(t[0]); D[k] = t[1] === 'L' ? -1 : 1; N[k] = (t[2] === 'H' || t[2] === 'Z') ? -1 : LETTERS.indexOf(t[2]);
    }
    const SIZE = 1 << 16, tape = new Uint8Array(SIZE);
    let head = SIZE >> 1, st = 0, steps = 0, lo = head, hi = head, halted = false;
    const lim = maxSteps || 1e8;
    while (steps < lim) {
      const k = 2 * st + tape[head];
      if (N[k] === -2) break;
      tape[head] = W[k]; head += D[k]; steps++;
      if (head < lo) lo = head; if (head > hi) hi = head;
      if (N[k] === -1) { halted = true; break; }
      st = N[k];
      if (head <= 0 || head >= SIZE - 1) break;
    }
    let ones = 0;
    for (let i = lo; i <= hi; i++) ones += tape[i];
    return { halted, steps, ones, cells: hi - lo + 1 };
  }

  // The record holders the literature reports (S = most steps, Σ = most ones; dates and sources in BRIEF.md). The
  // page runs each champion machine itself; the claim that no machine of that size does better is the literature's.
  const CHAMPIONS = [
    { n: 1, std: '1RH---' },
    { n: 2, std: '1RB1LB_1LA1RH' },
    { n: 3, std: '1RB1RH_1LB0RC_1LC1LA', sigma: '1RB1RH_0RC1RB_1LC1LA' },
    { n: 4, std: '1RB1LB_1LA0LC_1RH1LD_1RD0RA' },
    { n: 5, std: '1RB1LC_1RC1RB_1RD0LE_1LA1LD_1RH0LA' },
  ];

  /* ───────── simulation with non-halting detectors ─────────
     Two-symbol machines as flat arrays (index 2·state + symbol): w, d (−1/+1), nx (state, −1 halt, −2 undefined).
     The input is j ones at cells 0..j−1, head on cell 0. Returns how the run ended within `cap` steps:
       halt  (steps, ones), undef (reached an undefined transition: state, symbol, steps, ones),
       cycle (a whole configuration repeated: proof it never halts; `at` = step where the repeat was seen),
       tcycle (translated cycle: the machine repeats itself shifted along fresh tape; `at` likewise),
       cap   (no verdict within cap steps). */
  function simulate(T, n, j, cap) {
    const R = cap + j + 4, SIZE = 2 * R + 1, tape = new Uint8Array(SIZE);
    let head = R, st = 0, steps = 0;
    for (let i = 0; i < j; i++) tape[R + i] = 1;
    let ones = j;
    const seen = new Map();
    let lo = R, hi = R + Math.max(0, j - 1); // non-blank or visited extent
    const inLo = R, inHi = R + j - 1;
    let maxP = Math.max(head, inHi), minP = Math.min(head, inLo);
    const recR = [], recL = [], hist = [head];
    const key = () => {
      let a = lo, b = hi;
      while (a <= b && tape[a] === 0) a++;
      while (b >= a && tape[b] === 0) b--;
      let s = st + '|' + (head - R) + '|' + (a - R) + '|';
      for (let i = a; i <= b; i++) s += tape[i];
      return s;
    };
    seen.set(key(), 0);
    while (steps < cap) {
      const k = 2 * st + tape[head];
      if (T.nx[k] === -2) return { end: 'undef', state: st, sym: tape[head], steps, ones };
      ones += T.w[k] - tape[head];
      tape[head] = T.w[k]; head += T.d[k]; steps++;
      if (head < lo) lo = head; if (head > hi) hi = head;
      hist.push(head);
      if (T.nx[k] === -1) return { end: 'halt', steps, ones };
      st = T.nx[k];
      if (head <= 0 || head >= SIZE - 1) return { end: 'cap', steps, ones };
      const ky = key();
      if (seen.has(ky)) return { end: 'cycle', at: steps, from: seen.get(ky), ones };
      seen.set(ky, steps);
      // translated cycles: compare with earlier records in the same state on the same side
      for (const side of [1, -1]) {
        const isRec = side === 1 ? head > maxP : head < minP;
        if (!isRec) continue;
        if (side === 1) maxP = head; else minP = head;
        const list = side === 1 ? recR : recL;
        for (const r of list) {
          if (r.st !== st) continue;
          // the furthest the head went back between the two records
          let back = head;
          for (let t = r.t; t <= steps; t++) back = side === 1 ? Math.min(back, hist[t]) : Math.max(back, hist[t]);
          const dlt = head - r.p;
          let same = true;
          if (side === 1) { for (let x = back; x <= r.p; x++) if (r.tape[x] !== tape[x + dlt]) { same = false; break; } }
          else { for (let x = r.p; x <= back; x++) if (r.tape[x] !== tape[x + dlt]) { same = false; break; } }
          if (same) return { end: 'tcycle', at: steps, from: r.t, ones };
        }
        list.push({ st, p: head, t: steps, tape: tape.slice() });
      }
    }
    return { end: 'cap', steps, ones };
  }
  function compile(std) {
    const g = std.split('_'), n = g.length, w = new Uint8Array(2 * n), d = new Int8Array(2 * n), nx = new Int8Array(2 * n);
    for (let i = 0; i < n; i++) for (let b = 0; b < 2; b++) {
      const t = g[i].slice(3 * b, 3 * b + 3), k = 2 * i + b;
      if (t === '---') { nx[k] = -2; continue; }
      w[k] = Number(t[0]); d[k] = t[1] === 'L' ? -1 : 1; nx[k] = (t[2] === 'H' || t[2] === 'Z') ? -1 : LETTERS.indexOf(t[2]);
    }
    return { w, d, nx, n };
  }
  function toStd(T) {
    const out = [];
    for (let i = 0; i < T.n; i++) {
      let g = '';
      for (let b = 0; b < 2; b++) { const k = 2 * i + b; g += T.nx[k] === -2 ? '---' : T.w[k] + (T.d[k] < 0 ? 'L' : 'R') + (T.nx[k] === -1 ? 'H' : LETTERS[T.nx[k]]); }
      out.push(g);
    }
    return out.join('_');
  }

  /* ───────── census: every n-state, two-symbol machine in tree normal form ─────────
     Start with nothing defined and run from a blank tape. When the run reaches an undefined transition, branch: make
     it the halting transition (write 1, move right, halt), or define it every other way (write 0/1, move L/R, go to any
     state already used or the next new one). Transitions never reached stay undefined, so each leaf stands for every
     machine that agrees with it where it matters. Leaves: machines that halt (steps, ones), machines a detector proves
     never halt (and the step at which it does), and machines without a verdict within `cap` steps. */
  const censusCache = {};
  function census(n, cap) {
    const ck = n + ':' + cap;
    if (censusCache[ck]) return censusCache[ck];
    const out = [];
    const T = { w: new Uint8Array(2 * n), d: new Int8Array(2 * n), nx: new Int8Array(2 * n).fill(-2), n };
    function used() { let m = 0; for (let k = 0; k < 2 * n; k++) if (T.nx[k] >= 0) m = Math.max(m, T.nx[k]); return m; }
    function rec() {
      const r = simulate(T, n, 0, cap);
      if (r.end !== 'undef') { out.push({ std: toStd(T), kind: r.end === 'cap' ? 'unknown' : r.end, at: r.at, steps: r.steps }); return; }
      const k = 2 * r.state + r.sym;
      // the halting choice
      T.w[k] = 1; T.d[k] = 1; T.nx[k] = -1;
      out.push({ std: toStd(T), kind: 'halt', steps: r.steps + 1, ones: r.ones + 1 - r.sym });
      const top = Math.min(n - 1, used() + 1);
      for (let nx = 0; nx <= top; nx++) for (let w = 0; w < 2; w++) for (const d of [1, -1]) {
        T.w[k] = w; T.d[k] = d; T.nx[k] = nx; rec();
      }
      T.w[k] = 0; T.d[k] = 0; T.nx[k] = -2;
    }
    rec();
    const halt = out.filter(x => x.kind === 'halt');
    const res = {
      n, cap, machines: out, total: out.length,
      halting: halt.length,
      cycle: out.filter(x => x.kind === 'cycle').length,
      tcycle: out.filter(x => x.kind === 'tcycle').length,
      unknown: out.filter(x => x.kind === 'unknown').length,
      maxSteps: Math.max(...halt.map(x => x.steps)),
      maxOnes: Math.max(...halt.map(x => x.ones)),
    };
    res.stepsChamp = halt.filter(x => x.steps === res.maxSteps).map(x => x.std);
    res.onesChamp = halt.filter(x => x.ones === res.maxOnes).map(x => x.std);
    censusCache[ck] = res;
    return res;
  }

  // A halting "decider" strategy scored against the census. Truth: halt; or never, proved by a detector, or (for the
  // machines without a verdict) known from the published value of BB(n): no 2- or 3-state machine that runs past 6 or
  // 21 steps ever halts, and every census machine ran `cap` steps.
  //   'count': run N steps; if not halted, answer "never halts". Never says "don't know"; wrong on late halters.
  //   'cycle': answer "never" only after seeing a whole configuration repeat; "don't know" if nothing within N.
  //   'both' : as 'cycle', plus translated cycles.
  function judge(n, strat, N, cap) {
    const C = census(n, cap || 200);
    let right = 0, wrong = 0, dunno = 0, lateHalt = 0;
    for (const x of C.machines) {
      const truthHalts = x.kind === 'halt';
      if (truthHalts && x.steps <= N) { right++; continue; }
      if (truthHalts) lateHalt++;
      if (strat === 'count') { if (truthHalts) wrong++; else right++; continue; }
      const caught = !truthHalts && x.kind !== 'unknown' && x.at <= N && (x.kind === 'cycle' || strat === 'both');
      if (caught) right++; else dunno++;
    }
    return { right, wrong, dunno, lateHalt, total: C.total };
  }
  // Smallest N at which the counting strategy makes no mistakes: the longest run of any halting machine.
  function safeCount(n, cap) { return census(n, cap || 200).maxSteps; }

  /* ───────── the halting table and its diagonal ───────── */
  // A pool of small machines, each run on input j (j ones on the tape). Fully specified, so "stuck" never happens.
  const POOL = [
    { id: 'always', std: '1RH1RA' },               // walks over the ones, halts on the first blank
    { id: 'never', std: '1RA1RA' },                // walks right for ever
    { id: 'zero', std: '1RH1RB_0RB1RB' },          // halts only on the empty input
    { id: 'nonzero', std: '0RA1RB_1RH1RB' },       // halts only when there is at least one 1
    { id: 'even', std: '1RH1RB_0RB1RA' },          // halts iff j is even
    { id: 'odd', std: '0RA1RB_1RH1RA' },           // halts iff j is odd
    { id: 'three', std: '1RH1RB_0RB1RC_0RC1RA' },  // halts iff j is a multiple of 3
    { id: 'bb2', std: '1RB1LB_1LA1RH' },           // the two-state champion
    { id: 'small', std: '1RH1RB_1RH1RC_0RC1RC' },  // halts iff j < 2
  ];
  function haltsOn(std, j, cap) {
    const r = simulate(compile(std), std.split('_').length, j, cap || 400);
    if (r.end === 'halt' || r.end === 'undef') return { v: 1, steps: r.steps, how: r.end };
    if (r.end === 'cycle' || r.end === 'tcycle') return { v: 0, at: r.at, how: r.end };
    return { v: null, how: 'cap' };
  }
  // Rows of a table: row i lists, for inputs 0..k−1, 1 if machine i halts on that input, 0 if not.
  function haltTable(ids, k) {
    return ids.map(id => { const p = POOL.find(x => x.id === id); return Array.from({ length: k }, (_, j) => haltsOn(p.std, j).v); });
  }
  // The diagonal row: flip entry i of row i. It differs from every row in at least one place.
  function diagonal(rows) { return rows.map((r, i) => (r[i] == null ? null : 1 - r[i])); }
  function matchesAny(rows, d) { return rows.findIndex(r => r.every((v, j) => v === d[j])); }
  // For an editable 0/1 grid: how many distinct rows of length k exist, and how many a k-row table can list.
  const rowsPossible = k => Math.pow(2, k);

  /* ───────── SUBLEQ: a computer with one instruction ─────────
     Memory of integers; each instruction is three words a b c: mem[b] −= mem[a]; if mem[b] ≤ 0 jump to c, else go on
     to the next instruction. A jump to a negative address halts. */
  function subleqProgram(id, A, B) {
    if (id === 'add') {
      // 0: Z −= A (Z = −A) · 3: B −= Z (B = A + B) · 6: Z −= Z (Z = 0) and halt
      const a = 9, b = 10, z = 11;
      return { mem: [a, z, 3, z, b, 6, z, z, -1, A, B, 0], names: { 9: 'A', 10: 'B', 11: 'Z' }, out: 10, code: 9 };
    }
    if (id === 'mul') {
      // P = A × B by adding A to P, B times. 0: Z −= A · 3: P −= Z · 6: Z −= Z · 9: B −= 1, if B ≤ 0 go to 15 ·
      // 12: Z −= Z, go to 0 · 15: halt.
      const a = 18, b = 19, p = 20, z = 21, one = 22;
      return { mem: [a, z, 3, z, p, 6, z, z, 9, one, b, 15, z, z, 0, z, z, -1, A, B, 0, 0, 1], names: { 18: 'A', 19: 'B', 20: 'P', 21: 'Z', 22: '1' }, out: 20, code: 18 };
    }
    // loop: Z −= Z, go to 0, for ever
    return { mem: [3, 3, 0, 0], names: { 3: 'Z' }, out: 3, code: 3 };
  }
  function subleqInit(id, A, B) { const p = subleqProgram(id, A, B); return { ...p, mem: p.mem.slice(), ip: 0, steps: 0, halted: false, last: null }; }
  function subleqStep(s) {
    if (s.halted) return false;
    const a = s.mem[s.ip], b = s.mem[s.ip + 1], c = s.mem[s.ip + 2];
    s.mem[b] -= s.mem[a];
    const jump = s.mem[b] <= 0;
    s.last = { ip: s.ip, a, b, c, val: s.mem[b], jump };
    s.ip = jump ? c : s.ip + 3; s.steps++;
    if (s.ip < 0) s.halted = true;
    return true;
  }
  function subleqRun(id, A, B, max) {
    const s = subleqInit(id, A, B), lim = max || 100000;
    while (!s.halted && s.steps < lim) subleqStep(s);
    return { halted: s.halted, steps: s.steps, out: s.mem[s.out], s };
  }

  /* ───────── Collatz: halve if even, 3n + 1 if odd ───────── */
  function collatz(n, max) {
    const path = [n], lim = max || 100000;
    let x = n, peak = n, steps = 0;
    while (x !== 1 && steps < lim) { x = x % 2 === 0 ? x / 2 : 3 * x + 1; steps++; path.push(x); if (x > peak) peak = x; }
    return { steps, peak, path, reached: x === 1 };
  }
  // Same map in BigInt, for starts typed in by the reader (peaks can pass 2^53). Path values come back as Numbers
  // (only used for a log-scale plot); steps and peak are exact.
  function collatzBig(n0, max) {
    let x = BigInt(n0), peak = x, steps = 0;
    const path = [Number(x)], lim = max || 100000;
    while (x !== 1n && steps < lim) { x = x % 2n === 0n ? x / 2n : 3n * x + 1n; steps++; path.push(Number(x)); if (x > peak) peak = x; }
    return { steps, peak, path, reached: x === 1n };
  }
  // The start below `limit` with the most steps (first such start if tied).
  function collatzRecord(limit) {
    let best = 1, bs = 0;
    for (let n = 1; n < limit; n++) { const s = collatz(n).steps; if (s > bs) { bs = s; best = n; } }
    return { n: best, steps: bs };
  }

  return {
    fmt, LETTERS,
    parseStd, init, step, read, tapeStr, count, written, run, PRESETS, preset, runFast, CHAMPIONS,
    compile, toStd, simulate, census, judge, safeCount,
    POOL, haltsOn, haltTable, diagonal, matchesAny, rowsPossible,
    subleqProgram, subleqInit, subleqStep, subleqRun,
    collatz, collatzBig, collatzRecord,
  };
}));
