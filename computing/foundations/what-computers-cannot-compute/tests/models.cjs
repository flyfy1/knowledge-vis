'use strict';
// Model tests for "What Computing Is, and What Can Never Be Computed".
// Usage: node computing/foundations/what-computers-cannot-compute/tests/models.cjs
// Every number the prose states (bindings.cjs) is re-derived here, mostly with an independent Turing-machine runner
// written below rather than the page's own, and by exhaustive checks over all inputs in a range.
const path = require('path');
const M = require(path.join(__dirname, '..', 'models.js'));
const B = require(path.join(__dirname, '..', 'bindings.cjs'))(M);
let n = 0; const fails = [];
const ok = (c, m) => { n++; if (!c) fails.push(m); };
const eq = (a, b, m) => ok(a === b, `${m}: got ${JSON.stringify(a)}, want ${JSON.stringify(b)}`);
const f = x => M.fmt(x);

/* ── an independent runner for two-symbol machines in standard notation ── */
function indep(std, maxSteps, input) {
  const g = std.split('_'), tape = new Map();
  (input || []).forEach((v, i) => { if (v) tape.set(i, 1); });
  let st = 0, head = 0, steps = 0;
  while (steps < maxSteps) {
    const sym = tape.get(head) || 0, tr = g[st].substr(3 * sym, 3);
    if (tr === '---') return { halted: true, stuck: true, steps, ones: [...tape.values()].length };
    if (tr[0] === '1') tape.set(head, 1); else tape.delete(head);
    head += tr[1] === 'L' ? -1 : 1; steps++;
    if (tr[2] === 'H' || tr[2] === 'Z') return { halted: true, steps, ones: [...tape.values()].length };
    st = tr.charCodeAt(2) - 65;
  }
  return { halted: false, steps, ones: [...tape.values()].length };
}
// fast typed-array version of the same, for the five-state champion
function indepFast(std) {
  const g = std.split('_'), tape = new Uint8Array(1 << 15); let head = 1 << 14, st = 0, steps = 0;
  for (;;) {
    const tr = g[st].substr(3 * tape[head], 3);
    tape[head] = tr[0] === '1' ? 1 : 0; head += tr[1] === 'L' ? -1 : 1; steps++;
    if (tr[2] === 'H') break; st = tr.charCodeAt(2) - 65;
  }
  let ones = 0; for (const v of tape) ones += v;
  return { steps, ones };
}

/* ── ch2: hand-written machines, checked on every input in a range ── */
{
  const inc = M.preset('inc');
  for (let v = 0; v < 256; v++) {
    const s = v.toString(2), r = M.run(inc.m, s, 0, 1e5);
    ok(r.halted && parseInt(r.out, 2) === v + 1, `inc ${s} -> ${r.out}`);
  }
  const add = M.preset('add');
  for (let a = 1; a <= 7; a++) for (let b = 1; b <= 7; b++) {
    const r = M.run(add.m, '1'.repeat(a) + '+' + '1'.repeat(b), 0, 1e5);
    ok(r.halted && r.out === '1'.repeat(a + b), `add ${a}+${b} -> ${r.out}`);
  }
  const par = M.preset('paren');
  const balanced = s => { let d = 0; for (const ch of s) { d += ch === '(' ? 1 : -1; if (d < 0) return false; } return d === 0; };
  let tried = 0;
  for (let len = 0; len <= 10; len++) for (let m = 0; m < (1 << len); m++) {
    let s = ''; for (let i = 0; i < len; i++) s += (m >> i) & 1 ? ')' : '(';
    const r = M.run(par.m, s, 0, 1e6); tried++;
    const verdict = /Y/.test(r.out) ? 'Y' : /N/.test(r.out) ? 'N' : '?';
    ok(r.halted && /^[^YN]*[YN][^YN]*$/.test(r.out) && verdict === (balanced(s) ? 'Y' : 'N'), `paren "${s}" -> ${r.out}`);
  }
  ok(tried === 2047, 'paren: every bracket string up to length 10');
  // the bound numbers
  eq(B['ch2.incSteps'], String(M.run(inc.m, '1011', 0).steps), 'ch2.incSteps');
  eq(B['ch2.incOut'], (11 + 1).toString(2), 'ch2.incOut is twelve in binary');
  eq(B['ch2.addSteps'], String(M.run(add.m, '111+11', 0).steps), 'ch2.addSteps');
  eq(B['ch2.parenSteps'], String(M.run(par.m, '(()())', 0).steps), 'ch2.parenSteps');
  // the stepper agrees with the independent runner on the champions
  for (const [id, steps, ones] of [['bb2', 6, 4], ['bb3', 21, 5], ['bb3s', 14, 6], ['bb4', 107, 13]]) {
    const p = M.PRESETS.find(x => x.id === id), r = indep(p.std, 1e4), s = M.run(M.preset(id).m, '', 0, 1e4);
    eq(r.steps, steps, `${id} steps (independent runner, literature value)`);
    eq(r.ones, ones, `${id} ones (independent runner)`);
    ok(s.steps === r.steps && s.ones === r.ones && s.halted, `${id}: stepper agrees`);
    eq(B[`ch2.${id}Steps`], String(r.steps), `ch2.${id}Steps`);
    eq(B[`ch2.${id}Ones`], String(r.ones), `ch2.${id}Ones`);
  }
  const lp = M.preset('loop'), r = M.run(lp.m, '', 0, 5000);
  ok(!r.halted && !r.stuck && r.steps === 5000, 'loop preset runs 5000 steps without halting');
  ok(M.haltsOn(M.PRESETS.find(x => x.id === 'loop').std, 0).v === null, 'loop preset is a bouncer: neither detector catches it');
}

/* ── ch4: SUBLEQ ── */
{
  for (let a = 0; a <= 12; a++) for (let b = 1; b <= 12; b++) {
    const ad = M.subleqRun('add', a, b), mu = M.subleqRun('mul', a, b);
    ok(ad.halted && ad.out === a + b && ad.steps === 3, `subleq add ${a}+${b}`);
    ok(mu.halted && mu.out === a * b && mu.steps === 5 * b, `subleq mul ${a}×${b}: ${mu.out} in ${mu.steps}`);
  }
  ok(!M.subleqRun('loop', 0, 0, 10000).halted, 'subleq loop never halts');
  eq(B['ch4.mulSteps'], String(5 * 7), 'ch4.mulSteps = 5 per round × 7 rounds');
  eq(B['ch4.mulOut'], '42', 'ch4.mulOut');
}

/* ── ch5: the diagonal never matches a row ── */
{
  let seed = 7; const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
  for (let trial = 0; trial < 500; trial++) {
    const k = 3 + (trial % 6), rows = Array.from({ length: k }, () => Array.from({ length: k }, () => (rnd() < 0.5 ? 1 : 0)));
    const d = M.diagonal(rows);
    ok(M.matchesAny(rows, d) === -1 && rows.every((r, i) => r[i] !== d[i]), `diagonal trial ${trial}`);
  }
  // exhaustive for k = 3: every possible 3-row table
  for (let m = 0; m < 512; m++) {
    const rows = [0, 1, 2].map(i => [0, 1, 2].map(j => (m >> (3 * i + j)) & 1));
    ok(M.matchesAny(rows, M.diagonal(rows)) === -1, `diagonal 3×3 table ${m}`);
  }
  eq(B['ch5.all6'], '64', 'ch5.all6'); eq(B['ch5.all8'], '256', 'ch5.all8');
}

/* ── ch6: the halting table, checked against direct runs and the machines' intended rules ── */
{
  const rule = { always: () => 1, never: () => 0, zero: j => +(j === 0), nonzero: j => +(j > 0), even: j => +(j % 2 === 0), odd: j => j % 2, three: j => +(j % 3 === 0), small: j => +(j < 2) };
  for (const p of M.POOL) for (let j = 0; j < 10; j++) {
    const v = M.haltsOn(p.std, j).v, run = indep(p.std, 5000, Array(j).fill(1));
    ok(v !== null, `${p.id} on ${j}: decided`);
    ok(v === (run.halted ? 1 : 0), `${p.id} on ${j}: verdict ${v} vs a 5000-step run`);
    if (rule[p.id]) ok(v === rule[p.id](j), `${p.id} on ${j}: intended rule`);
  }
  const ids = ['always', 'never', 'even', 'odd', 'zero', 'three'], rows = M.haltTable(ids, 6);
  ok(M.matchesAny(rows, M.diagonal(rows)) === -1, 'ch6 default table: D matches no row');
}

/* ── ch8: the census ── */
{
  const CAP = 200;
  const literature = { 2: { S: 6, Sigma: 4 }, 3: { S: 21, Sigma: 6 } };
  for (const k of [2, 3]) {
    const C = M.census(k, CAP);
    eq(C.maxSteps, literature[k].S, `census ${k}: longest halting run = BB(${k})`);
    eq(C.maxOnes, literature[k].Sigma, `census ${k}: most 1s = Σ(${k})`);
    eq(C.halting + C.cycle + C.tcycle + C.unknown, C.total, `census ${k}: classes add up`);
    let bad = 0;
    for (const x of C.machines) {
      const r = indep(x.std, x.kind === 'halt' ? 1000 : 3000);
      if (x.kind === 'halt' && !(r.halted && r.steps === x.steps)) bad++;
      if (x.kind !== 'halt' && r.halted) bad++;
    }
    eq(bad, 0, `census ${k}: every leaf re-run independently (halting steps match, the rest still running at 3000)`);
    // the counting strategy is exactly right from N = BB(k), and wrong just below
    eq(M.judge(k, 'count', literature[k].S, CAP).wrong, 0, `count strategy safe at N = BB(${k})`);
    ok(M.judge(k, 'count', literature[k].S - 1, CAP).wrong > 0, `count strategy wrong at N = BB(${k}) − 1`);
    for (const s of ['cycle', 'both']) for (const N of [1, 10, 30, 60, 200]) eq(M.judge(k, s, N, CAP).wrong, 0, `${s} strategy never wrong (k=${k}, N=${N})`);
    eq(B[`ch8.total${k}`], f(C.total), `ch8.total${k}`);
    eq(B[`ch8.safe${k}`], String(C.maxSteps), `ch8.safe${k}`);
    eq(B[`ch8.unk${k}`], f(C.unknown), `ch8.unk${k}: both checks at full budget leave exactly the undetected machines`);
  }
  // N = 20 on three states: only the two step champions are misjudged, and they are mirror images
  const C3 = M.census(3, CAP), late = C3.machines.filter(x => x.kind === 'halt' && x.steps > 20);
  eq(late.length, 2, 'three-state machines halting after step 20');
  const mirror = s => s.replace(/[LR]/g, c => (c === 'L' ? 'R' : 'L')).replace(/1[LR]H/g, '1RH'); // the halting move is irrelevant
  ok(late.length === 2 && mirror(late[0].std) === late[1].std, 'the two are mirror images');
  eq(B['ch8.wrong20'], String(late.length), 'ch8.wrong20');
  eq(B['ch8.cap'], String(CAP), 'ch8.cap');
  // champions, independent runner; values from the literature (Radó, Lin–Radó, Brady, Marxen–Buntrock / bbchallenge)
  const want = { 1: [1, 1], 2: [6, 4], 3: [21, 5], 4: [107, 13], 5: [47176870, 4098] };
  for (const c of M.CHAMPIONS) {
    const r = c.n === 5 ? indepFast(c.std) : indep(c.std, 1e4), q = M.runFast(c.std);
    eq(r.steps, want[c.n][0], `champion ${c.n}: steps`); eq(r.ones, want[c.n][1], `champion ${c.n}: ones`);
    ok(q.steps === r.steps && q.ones === r.ones, `champion ${c.n}: page runner agrees`);
    eq(B[`ch8.s${c.n}`], f(r.steps), `ch8.s${c.n}`);
    if (c.n !== 3) eq(B[`ch8.o${c.n}`], f(r.ones), `ch8.o${c.n}`);
  }
  eq(B['ch8.o3'], f(indep(M.CHAMPIONS[2].sigma, 1e4).ones), 'ch8.o3 = Σ(3) from the other three-state machine');
  eq(B['ch8.o3'], '6', 'Σ(3) = 6');
}

/* ── ch9: Collatz ── */
{
  const steps = x => { let s = 0; while (x !== 1) { x = x % 2 ? 3 * x + 1 : x / 2; s++; } return s; };
  let best = 1, bs = 0;
  for (let x = 1; x < 10000; x++) { const s = steps(x); if (s > bs) { bs = s; best = x; } }
  eq(B['ch9.recN'], f(best), 'ch9.recN'); eq(B['ch9.recS'], String(bs), 'ch9.recS');
  eq(B['ch9.s27'], String(steps(27)), 'ch9.s27'); eq(steps(27), 111, '27 takes 111 steps');
  let pk = 27, x = 27; while (x !== 1) { x = x % 2 ? 3 * x + 1 : x / 2; pk = Math.max(pk, x); }
  eq(B['ch9.p27'], f(pk), 'ch9.p27');
  for (let v = 1; v < 3000; v++) { const a = M.collatz(v), b = M.collatzBig(v); ok(a.steps === b.steps && BigInt(a.peak) === b.peak, `collatzBig agrees at ${v}`); }
  const big = M.collatzBig(989345275647); ok(big.reached && big.steps > 0, 'collatzBig handles a 12-digit start');
  eq(B['ch9.e1k'], f(Math.floor(8192 * Math.log10(2))), 'ch9.e1k: 2^8192 ≈ 10^2466');
}

console.log(`${n - fails.length}/${n} checks passed`);
if (fails.length) { fails.slice(0, 30).forEach(m => console.error('FAIL ' + m)); process.exit(1); }
