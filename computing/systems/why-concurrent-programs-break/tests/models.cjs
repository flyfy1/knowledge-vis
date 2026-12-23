'use strict';
// Re-derives the page's results by independent means (brute-force permutations, separately written simulators, closed
// forms) and pins every bound prose number. Run: node computing/systems/why-concurrent-programs-break/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error('FAIL ' + name + (info != null ? ': ' + info : '')); } };
const eq = (name, a, b) => ok(name, a === b, `got ${a}, expected ${b}`);
const near = (name, a, b, tol) => ok(name, Math.abs(a - b) <= tol, `got ${a}, expected ${b}`);

/* ── ch1: a second implementation. Every string of n0 A's and n1 B's is generated and executed. ── */
function strings(a, b) { if (!a && !b) return ['']; const r = []; if (a) for (const s of strings(a - 1, b)) r.push('A' + s); if (b) for (const s of strings(a, b - 1)) r.push('B' + s); return r; }
const ONE = {
  counter(ord, k) { let x = 0; const reg = { A: 0, B: 0 }, pc = { A: 0, B: 0 }; for (const c of ord) { const o = pc[c]++ % 3; if (o === 0) reg[c] = x; else if (o === 1) reg[c]++; else x = reg[c]; } return x === 2 * k; },
  stale(ord) { let live = 0; const go = {}, pc = { A: 0, B: 0 }, plan = { A: 1, B: 2 }; for (const c of ord) { if (pc[c]++ === 0) go[c] = plan[c] > live; else if (go[c]) live = plan[c]; } return live === 2; },
};
for (const k of [1, 2, 3]) {
  const all = strings(3 * k, 3 * k), bad = all.filter(s => !ONE.counter(s, k)).length, r = M.interleave('counter', k);
  eq(`counter k=${k} total`, r.total, all.length); eq(`counter k=${k} bad`, r.bad, bad); eq(`counter k=${k} C(2n,n)`, M.choose(6 * k, 3 * k), all.length);
}
{
  const all = strings(2, 2), bad = all.filter(s => !ONE.stale(s)).length, r = M.interleave('stale', 1);
  eq('stale total', r.total, all.length); eq('stale bad', r.bad, bad);
}
{ /* ch7: one ticket, two customers; the check and the subtraction are separated by an await */
  let bad = 0; const all = strings(2, 2);
  for (const o of all) { let left = 1; const saw = {}, pc = { A: 0, B: 0 }; for (const c of o) { if (pc[c]++ === 0) saw[c] = left > 0; else if (saw[c]) left--; } if (left < 0) bad++; }
  const r = M.interleave('ticket', 1); eq('ticket', `${r.total}/${r.bad}`, `${all.length}/${bad}`); eq('ch7.t', `${B['ch7.t.total']}/${B['ch7.t.bad']}`, '6/4');
}
/* locks: generate strings and keep the ones a separate lock table allows; a jam is a prefix nobody can extend */
function lockRuns(progs) {
  let done = 0, jam = 0;
  (function go(pc, own) {
    let moved = false;
    for (const t of [0, 1]) {
      const op = progs[t][pc[t]]; if (op === undefined) continue;
      if (op > 0 && own[op] !== undefined) continue;
      moved = true;
      const o = { ...own }; if (op > 0) o[op] = t; if (op < 0) delete o[-op];
      go(t ? [pc[0], pc[1] + 1] : [pc[0] + 1, pc[1]], o);
    }
    if (!moved) { if (progs.every((p, t) => pc[t] === p.length)) done++; else jam++; }
  })([0, 0], {});
  return { done, jam };
}
for (const k of [1, 2, 3]) {
  const p = [].concat(...Array(k).fill([1, 0, 0, 0, -1])), q = lockRuns([p, p]), r = M.interleave('lock', k);
  eq(`lock k=${k}`, `${r.total}/${r.bad}`, `${q.done}/${q.jam}`); eq(`lock k=${k} = C(2k,k)`, r.total, M.choose(2 * k, k));
}
{
  const q = lockRuns([[1, 2, 0, -2, -1], [2, 1, 0, -1, -2]]), r = M.interleave('cross', 1);
  eq('opposite locks', `${r.total}/${r.jam}`, `${q.done + q.jam}/${q.jam}`);
  const same = lockRuns([[1, 2, 0, -2, -1], [1, 2, 0, -2, -1]]); eq('same order never jams', same.jam, 0);
  const st = [...M.interleave('cross', 1).cells.values()].filter(c => c.jam); eq('one jam cell at (1,1)', st.map(c => c.i + ',' + c.j).join(), '1,1');
}
/* the lattice: schedules through the final cell are all schedules; bad counts are consistent */
for (const [s, k] of [['counter', 2], ['lock', 2], ['stale', 1]]) { const r = M.interleave(s, k), e = r.cells.get(`${r.n0},${r.n1}`), z = r.cells.get('0,0'); eq(`${s} lattice start`, `${z.through}/${z.bad}`, `${r.total}/${r.bad}`); eq(`${s} lattice end`, `${e.through}/${e.bad}`, `${r.total}/${r.bad}`); }
/* probability: closed form for k = 1 (right only if the first thread is never interrupted in its 3 steps), and brute force */
for (const p of [1e-6, 0.01, 0.3]) near(`failProb k=1 p=${p}`, M.failProb('counter', 1, p), 1 - (1 - p) ** 2, 1e-12);
{
  const p = 0.2, k = 2; let q = 0;
  for (const s of strings(6, 6)) { let pr = 0.5; const left = { A: 6, B: 6 }; left[s[0]]--; for (let i = 1; i < s.length; i++) { const c = s[i], l = s[i - 1], other = l === 'A' ? 'B' : 'A'; if (left[l] && left[other]) pr *= c === l ? 1 - p : p; left[c]--; } if (!ONE.counter(s, k)) q += pr; }
  near('failProb k=2 against all 924 strings', M.failProb('counter', 2, p), q, 1e-12);
  /* bad: A checks, B checks and writes (s(1−s)), or B checks, A checks, B writes (s²); each start has chance 1/2 */
  near('stale closed form s/2', M.failProb('stale', 1, 0.3), 0.5 * 0.3 * 0.7 + 0.5 * 0.3 * 0.3, 1e-12);
}
{
  const q = 1 - (1 - 1e-6) ** 2, N = M.runsFor95(q); ok('runs for 95%', 1 - Math.exp(N * Math.log1p(-q)) >= 0.95 && 1 - Math.exp((N - 1) * Math.log1p(-q)) < 0.95, N);
  eq('ch1.runs', B['ch1.runs'], '1,500,000'); near('a hundred million runs a day fail about 200 times', 1e8 * q, 200, 1);
  eq('ch1.ppm', B['ch1.ppm'], String(Math.round(q * 1e6)));
}
for (const [s, max] of [['counter', 2], ['stale', 2], ['cross', 2]]) { const f = M.failingOrder(s, 1); ok(`${s}: fails with one or two switches`, f.switches >= 1 && f.switches <= max); ok(`${s}: that order does fail`, M.runOrder(s, 1, f.order).bad); }
eq('lock has no failing order', M.failingOrder('lock', 2), null);

/* ── ch2: a second Peterson written from the 1981 note (TURN := own number; wait until not Q2 or TURN = 2) ── */
function peterson81(swap) {
  const seen = new Set(), st = [[0, 0, 0, 0, 0]]; let both = 0; // pcA, pcB, QA, QB, TURN (whose number)
  seen.add(st[0].join());
  while (st.length) {
    const s = st.pop(); if (s[0] === 4 && s[1] === 4) both++;
    for (const t of [0, 1]) {
      const r = s.slice(), o = 1 - t, pc = s[t];
      const setQ = () => { r[2 + t] = 1; }, setT = () => { r[4] = t; };
      if (pc === 0) { (swap ? setT : setQ)(); r[t] = 1; } else if (pc === 1) { (swap ? setQ : setT)(); r[t] = 2; }
      else if (pc === 2) r[t] = s[2 + o] ? 3 : 4; else if (pc === 3) r[t] = s[4] === o ? 4 : 2; else { r[2 + t] = 0; r[t] = 0; }
      if (!seen.has(r.join())) { seen.add(r.join()); st.push(r); }
    }
  }
  return { states: seen.size, both };
}
{
  const a = peterson81(false), b = peterson81(true), P = v => M.protocol(v);
  eq('peterson states', P('peterson').states, a.states); eq('peterson never both', P('peterson').nBoth, a.both); eq('peterson both = 0', a.both, 0);
  eq('swapped states', P('swapped').states, b.states); eq('swapped both', P('swapped').nBoth, b.both); ok('swapped violates', b.both > 0);
  eq('verdicts', M.PROTO.map(v => v[0] + +P(v).mutex + +P(v).progress + +P(v).alone).join(' '), 'f101 t110 p111 s011 b011 f111');
  for (const v of M.PROTO) if (P(v).kind === 'both') { const z = P(v).trace; eq(`${v}: trace ends with both inside`, z[z.length - 1].s.pc.join(), '4,4'); }
  eq('bypass bound', M.petersonBypass(), 1);
}

/* ── ch3: random walks through a separately written bakery never leave the searched set, and find the bad endings ── */
{
  function walk(o, seed, steps) {
    let x = seed; const rnd = m => { x = (x * 1103515245 + 12345) % 2147483648; return Math.floor(x / 65536) % m; };
    let b = 0, bad = false, asleep = false; const w = Array(o.np + o.nc).fill('r');
    for (let i = 0; i < steps && !bad; i++) {
      const up = w.map((s, j) => j).filter(j => w[j] !== 's'); if (!up.length) { asleep = true; break; }
      const j = up[rnd(up.length)], baker = j < o.np, wait = baker ? b === o.cap : b === 0;
      if (wait && (w[j] === 'r' || o.recheck)) { w[j] = 's'; continue; }
      if (wait) { bad = true; break; }
      b += baker ? 1 : -1; w[j] = 'r';
      const sl = w.map((s, q) => q).filter(q => w[q] === 's' && (o.sig !== 'two' || (q < o.np) !== baker));
      if (o.sig === 'all') sl.forEach(q => { w[q] = 'w'; }); else if (sl.length) w[sl[rnd(sl.length)]] = 'w';
    }
    return { bad, asleep };
  }
  for (const recheck of [false, true]) for (const sig of ['one', 'two', 'all']) for (const [np, nc] of [[1, 1], [1, 2], [2, 3]]) for (const cap of [1, 2]) {
    const o = { np, nc, cap, recheck, sig }, r = M.buffer(o); let bad = false, asleep = false;
    for (let s = 1; s <= 3000 && !(bad === r.error && asleep === r.asleep); s++) { const q = walk(o, s * 7919, 600); bad = bad || q.bad; asleep = asleep || q.asleep; }
    ok(`buffer ${JSON.stringify(o)}`, bad === r.error && (asleep === r.asleep || (r.error && !asleep)), `walk ${bad}/${asleep}, search ${r.error}/${r.asleep}`);
  }
  for (const np of [1, 2]) for (const nc of [1, 2, 3]) for (const cap of [1, 2, 3]) for (const sig of ['two', 'all']) ok(`while + ${sig} is safe ${np}/${nc}/${cap}`, M.buffer({ np, nc, cap, sig, recheck: true }).kind === 'fine');
  eq('if, one customer looks right', M.buffer({ nc: 1 }).kind, 'fine'); ok('spurious wakeup breaks it', M.buffer({ nc: 1, spurious: true }).error);
  eq('while + one condvar', M.buffer({ recheck: true }).kind, 'asleep');
}

/* ── ch4 ── */
{
  /* seats: count the reachable states by hand: every assignment of T/L/E in which no fork is held twice */
  for (const N of [2, 3, 5, 7]) {
    let c = 0; for (let m = 0; m < 3 ** N; m++) { const s = []; for (let i = 0, q = m; i < N; i++, q = Math.floor(q / 3)) s.push(q % 3); if (s.every((x, i) => !(x === 2 && s[(i + 1) % N] >= 1))) c++; }
    eq(`naive N=${N} states`, M.philo(N, 'naive').states, c); eq(`naive N=${N} one jam`, M.philo(N, 'naive').nDead, 1);
  }
  for (let N = 2; N <= 7; N++) for (const m of ['order', 'waiter']) eq(`${m} N=${N}: no jammed state`, M.philo(N, m).nDead, 0);
  /* N = 2, h = 1 by hand: states 0 (TT), 1 (one fork), eating, jam. P(jam by 2) = 1/2 */
  near('N=2 by step 2', M.philoCurve(2, 'naive', 1).at(2), 0.5, 1e-12);
  /* seeded simulation agrees with the exact curve */
  let x = 12345; const rnd = () => { x = (x * 16807) % 2147483647; return x / 2147483647; };
  let hit = 0; const T = 24, R = 40000;
  for (let r = 0; r < R; r++) { const s = [0, 0, 0, 0, 0]; for (let t = 0; t < T; t++) { const i = Math.floor(rnd() * 5), l = (i + 4) % 5, q = (i + 1) % 5; if (s[i] === 0) { if (s[l] !== 2) s[i] = 1; } else if (s[i] === 1) { if (s[q] === 0) s[i] = 2; } else s[i] = 0; } if (s.every(v => v === 1)) hit++; }
  near('N=5 simulated P(24)', hit / R, M.philoCurve(5, 'naive', 1).at(T), 0.01);
  /* the extrapolated tail equals direct iteration */
  near('tail against direct iteration', M.philoCurve(5, 'naive', 0.05).at(20000), M.philoCurve(5, 'naive', 0.05, 20000).at(20000), 1e-6);
  const c = M.philoCurve(5, 'naive', 1); ok('half', c.at(c.half) >= 0.5 && c.at(c.half - 1) < 0.5);
  const lo = M.philoCurve(5, 'naive', 0.05); near('halfLow is the median', lo.at(lo.half), 0.5, 1e-6);
  eq('ch4.halfLow', B['ch4.halfLow'], '217,000');
}

/* ── ch5: a second stack, with explicit retry loops, run on every schedule ── */
{
  function run(mode) {
    const memo = new Map();
    const go = s => {
      const id = JSON.stringify(s); if (memo.has(id)) return memo.get(id);
      const kids = [];
      const c = () => JSON.parse(id);
      const same = (z, p, g) => z.top === p && (mode !== 'tag' || z.ver === g);
      const hz = mode === 'hazard';
      if (s.p1 === 0) { const z = c(); z.a = z.top; z.ga = z.ver; z.p1 = hz ? 11 : 1; kids.push(z); }
      else if (s.p1 === 11) { const z = c(); z.watch = z.a; z.p1 = 12; kids.push(z); }
      else if (s.p1 === 12) { const z = c(); if (z.top === z.a) z.p1 = 1; else { z.watch = ''; z.p1 = 0; } kids.push(z); }
      else if (s.p1 === 1) { const z = c(); z.uaf = z.uaf || z.dead.includes(z.a); z.na = z.next[z.a]; z.p1 = 2; kids.push(z); }
      else if (s.p1 === 2) { const z = c(); if (same(z, z.a, z.ga)) { z.top = z.na; z.ver++; z.p1 = 3; } else z.p1 = 0; z.watch = ''; kids.push(z); }
      const pop = s.p2 < 6, q = s.p2 % 3;
      if (s.p2 < 9) {
        const z = c();
        if (pop && q === 0) { z.b = z.top; z.gb = z.ver; z.p2++; }
        else if (pop && q === 1) { z.nb = z.next[z.b]; z.p2++; }
        else if (pop) { if (same(z, z.b, z.gb)) { z.top = z.nb; z.ver++; if (z.watch !== z.b) z.dead.push(z.b); z.p2++; } else z.p2 -= 2; }
        else if (q === 0) { z.first = z.dead[0] || 'D'; z.dead = z.dead.filter(v => v !== z.first); z.b = z.top; z.gb = z.ver; z.next[z.first] = z.top; z.p2 = 8; }
        else if (same(z, z.b, z.gb)) { z.top = z.first; z.ver++; z.p2 = 9; }
        else { z.b = z.top; z.gb = z.ver; z.next[z.first] = z.top; }
        kids.push(z);
      }
      let r = [0, 0, 0];
      if (!kids.length) { let bad = 0; for (let p = s.top, i = 0; p !== '-' && i < 5; p = s.next[p], i++) if (s.dead.includes(p)) bad = 1; r = [1, bad, s.uaf ? 1 : 0]; }
      else for (const z of kids) go(z).forEach((v, i) => { r[i] += v; });
      memo.set(id, r); return r;
    };
    return go({ top: 'A', ver: 0, next: { A: 'B', B: 'C', C: '-', D: '-' }, dead: [], watch: '', p1: 0, p2: 0, uaf: false });
  }
  for (const m of ['plain', 'tag', 'hazard']) { const r = M.aba(m); eq(`stack ${m}`, [r.total, r.bad, r.uaf].join('/'), run(m).join('/')); }
  ok('plain breaks sometimes', M.aba('plain').bad > 0); eq('tag never breaks', M.aba('tag').bad, 0); ok('tag still reads freed memory', M.aba('tag').uaf > 0);
  const h = M.aba('hazard'); eq('hazard: neither', `${h.bad}/${h.uaf}`, '0/0');
  /* hazard pointers in finer steps: remove, look at the announcements, free, allocate, read top and link are all separate, and
     the allocator may return any free address or a new one. Safe as described; unsafe without the second look at top, and
     unsafe if the announcement can sit in a store buffer while the second look is taken (no fence). */
  function fine(v) {
    const ini = { top: 'A', next: { A: 'B', B: 'C', C: '-', D: '-' }, free: [], held: [], hz: '', buf: null, p1: 0, p2: 0, uaf: 0 };
    const seen = new Set([JSON.stringify(ini)]), st = [ini]; let uaf = 0, bad = 0, reuse = 0;
    while (st.length) {
      const s = st.pop(), id = JSON.stringify(s), r = s.p2;
      const c = f => { const z = JSON.parse(id); f(z); const k = JSON.stringify(z); if (!seen.has(k)) { seen.add(k); st.push(z); } };
      if (s.buf !== null) c(z => { z.hz = z.buf; z.buf = null; });
      if (s.p1 === 0) c(z => { z.a = z.top; z.p1 = 1; });
      else if (s.p1 === 1 && s.buf === null) c(z => { if (v === 'nofence') z.buf = z.a; else z.hz = z.a; z.p1 = v === 'norecheck' ? 3 : 2; });
      else if (s.p1 === 2) c(z => { z.p1 = z.top === z.a ? 3 : 0; });
      else if (s.p1 === 3) c(z => { if (z.free.includes(z.a)) z.uaf = 1; z.n = z.next[z.a]; z.p1 = 4; });
      else if (s.p1 === 4) c(z => { if (z.top === z.a) { z.top = z.n; z.held.push(z.a); z.p1 = 5; } else z.p1 = 0; });
      else if (s.p1 === 5 && s.buf === null) c(z => { z.hz = ''; z.p1 = 6; });
      if (r < 8 && r % 4 === 0) c(z => { z.b = z.top; z.p2++; });
      else if (r < 8 && r % 4 === 1) c(z => { z.m = z.next[z.b]; z.p2++; });
      else if (r < 8 && r % 4 === 2) c(z => { if (z.top === z.b) { z.top = z.m; z.p2++; } else z.p2 -= 2; });
      else if (r < 8) c(z => { (z.hz === z.b ? z.held : z.free).push(z.b); z.p2++; });
      else if (r === 8) for (const x of [...s.free, 'D']) { if (x !== 'D') reuse = 1; c(z => { z.free = z.free.filter(k => k !== x); z.y = x; z.p2 = 9; }); }
      else if (r === 9) c(z => { z.b = z.top; z.p2 = 10; });
      else if (r === 10) c(z => { z.next[z.y] = z.b; z.p2 = 11; });
      else if (r === 11) c(z => { if (z.top === z.b) { z.top = z.y; z.p2 = 12; } else z.p2 = 9; });
      const ch = []; for (let p = s.top; p !== '-' && ch.length < 6; p = s.next[p]) ch.push(p);
      if (s.uaf) uaf++; if (ch.some(x => s.free.includes(x) || s.held.includes(x)) || new Set(ch).size !== ch.length) bad++;
    }
    return { uaf, bad, reuse };
  }
  { const g = fine('hazard'); eq('fine hazard: no freed read, no corrupt stack, addresses do get reused', `${g.uaf}/${g.bad}/${g.reuse}`, '0/0/1'); }
  ok('fine hazard without the second look reads freed memory', fine('norecheck').uaf > 0); ok('fine hazard without a fence reads freed memory', fine('nofence').uaf > 0);
  eq('hazard demo: A is kept, the allocator returns B', M.aba('hazard').trace.filter(x => /cas(Keep|Free)|alloc/.test(x.label.op)).map(x => x.label.op + x.label.v).join(), 'casKeepA,casFreeB,allocOldB');
  const e = M.aba('plain').end; eq('demo ends on freed B', `${e.top}/${e.free.join()}`, 'B/B');
}

/* ── ch6: the paper's verdicts (H1 yes, H2 no, H3 yes, H4 no), and a count over plain permutations ── */
{
  eq('verdicts', ['h1', 'h2', 'h3', 'h4'].map(h => M.linearize(M.HIST[h]).ok ? 'y' : 'n').join(''), 'ynyn');
  const perms = a => (a.length ? a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [x, ...p])) : [[]]);
  for (const id of ['h1', 'h2', 'h3', 'h4']) {
    const H = M.HIST[id], ends = H.map(o => (o.b === null ? Infinity : o.b)); let c = 0, tr = 0;
    for (let m = 0; m < 1 << H.length; m++) {
      const set = H.map((o, i) => i).filter(i => (m >> i) & 1); if (H.some((o, i) => ends[i] < Infinity && !set.includes(i))) continue;
      for (const p of perms(set)) { if (p.some((i, x) => p.slice(x + 1).some(j => ends[j] < H[i].a))) continue; tr++; const q = []; if (p.every(i => (H[i].k === 'E' ? q.push(H[i].v) : q.shift() === H[i].v))) c++; }
    }
    const r = M.linearize(H); eq(`${id} count`, `${r.found.length}/${r.tried}`, `${c}/${tr}`);
  }
  ok('H1 default points fail, moved left they work', !M.byPoints(M.HIST.h1, [25, 15, 53, 73, 94]).ok && M.byPoints(M.HIST.h1, [10, 20, 53, 73, 94]).ok);
}
/* ── ch8 ── */
eq('5% 16', B['ch8.a5n16'], (1 / (0.05 + 0.95 / 16)).toFixed(1)); eq('5% 64', B['ch8.a5n64'], (1 / (0.05 + 0.95 / 64)).toFixed(1)); eq('1% 64', B['ch8.a1n64'], (1 / (0.01 + 0.99 / 64)).toFixed(0));
ok('ceiling 20', M.amdahl(0.05, 1e9) < 20 && M.amdahl(0.05, 1e9) > 19.9);

/* ── copy tables, partials, registry ── */
{
  const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
  const Z = load('zh'), E = load('en'), zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  eq('same keys', zk.join('|'), ek.join('|'));
  const CJK = /[　-〿㐀-鿿＀-￯]/;
  eq('no CJK in English', ek.filter(k => !/^site\./.test(k) && CJK.test(E[k])).join(), '');
  const pj = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
  ok('draft or live', pj.status === undefined || pj.status === 'live');
  const ops = { 'ch2.op': new Set(), 'ch3.op': new Set(), 'ch5.op': new Set() };
  for (const v of M.PROTO) M.protocol(v).trace.forEach(x => ops['ch2.op'].add(x.label.op));
  for (const m of ['plain', 'tag', 'hazard']) M.aba(m).trace.forEach(x => ops['ch5.op'].add(x.label.op));
  for (const recheck of [false, true]) for (const sig of ['one', 'two', 'all']) for (const spurious of [false, true]) for (const np of [1, 2]) for (const nc of [1, 2, 3]) for (const cap of [1, 2, 3]) M.buffer({ np, nc, cap, recheck, sig, spurious }).trace.forEach(x => ops['ch3.op'].add(x.label.op === 'spurious' ? 'spurious' : x.label.op + (x.label.p ? 'P' : 'C')));
  for (const [p, s] of Object.entries(ops)) for (const o of s) ok(`${p}.${o} has text`, Z[`${p}.${o}`] && pj.dynamicKeys[p].includes(o));
  const reg = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), site = JSON.parse(fs.readFileSync(path.join(DIR, '..', '..', '..', 'site-registry.json'), 'utf8'));
  ok('at most 6 concepts and the frontier', reg.concepts.length <= 7);
  const sq = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-·'’]/g, ''), taken = new Map();
  for (const [id, c] of Object.entries(site.concepts)) { if (c.page === reg.slug) continue; for (const x of [id, ...Object.values(c.title || {}), ...Object.values(c.aliases || {}).flat()]) taken.set(sq(x), id); }
  const hit = reg.concepts.flatMap(c => [c.id, ...Object.values(c.title), ...c.aliases.zh, ...c.aliases.en].filter(x => taken.has(sq(x))).map(x => `${x} (${taken.get(sq(x))})`));
  eq('no id, title or alias owned by another page', hit.join('; '), '');
}
console.log(`${n - fails}/${n} model checks passed`);
if (fails) process.exit(1);
