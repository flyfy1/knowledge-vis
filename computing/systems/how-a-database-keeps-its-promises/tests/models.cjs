'use strict';
// Model, binding, content and registry tests for "What a Database Transaction Actually Guarantees".
// Run: node computing/systems/how-a-database-keeps-its-promises/tests/models.cjs
// Numbers are re-derived here by independent counting (merges of two op lists, brute force over serial
// orders, closed forms), not copied from the model.
const path = require('path'), fs = require('fs');
const DIR = path.join(__dirname, '..');
const ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);

let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error('FAIL ' + name + (info != null ? ': ' + info : '')); } };
const eq = (name, got, want) => ok(name, got === want, `got ${JSON.stringify(got)}, expected ${JSON.stringify(want)}`);
const fmt = x => M.fmt(x, 0, 'en');
// every merge of two sequences that keeps each one's order, as arrays of 0/1
function merges(a, b) { if (!a) return [Array(b).fill(1)]; if (!b) return [Array(a).fill(0)]; return merges(a - 1, b).map(m => [0].concat(m)).concat(merges(a, b - 1).map(m => [1].concat(m))); }

/* 1. interleaving counts by listing merges */
{
  eq('3+3 merges', merges(3, 3).length, 20);
  eq('binding a.lostInter', B['a.lostInter'], fmt(merges(3, 3).length));
  eq('binding a.skewInter', B['a.skewInter'], fmt(merges(4, 4).length));
  eq('model interleavings(4,4)', M.interleavings(4, 4), merges(4, 4).length);
}

/* 2. the anomaly table (Berenson et al. 1995, with SI's phantom read-only and predicate write skew split) */
const ALLOWED = {
  ru: ['dirty', 'nrr', 'phantom', 'lost', 'skew', 'booking'],
  rc: ['nrr', 'phantom', 'lost', 'skew', 'booking'],
  rr: ['phantom', 'booking'],
  si: ['skew', 'booking'],
  ser: [],
  ssi: []
};
const mx = M.matrix();
{
  let allowed = 0;
  for (const lv of M.LEVELS) for (const sid of M.SCENARIO_IDS) {
    const c = mx[lv][sid];
    eq(`${lv}/${sid} allows the anomaly`, c.bad > 0, ALLOWED[lv].includes(sid));
    if (c.bad) allowed++;
  }
  eq('binding a.cells', B['a.cells'], fmt(36));
  eq('binding a.allowed', B['a.allowed'], fmt(allowed));
  eq('allowed cells by the table', allowed, Object.values(ALLOWED).reduce((s, a) => s + a.length, 0));
}

/* 3. every execution: the named-anomaly detector agrees with an independent serial-order check;
      serializable levels are always serializable and always let somebody commit */
for (const lv of M.LEVELS.concat(['sifu'])) for (const sid of M.SCENARIO_IDS) {
  const ex = M.enumerate(sid, lv);
  ok(`${lv}/${sid}: some execution exists`, ex.length > 0);
  let mism = 0, noCommit = 0, nonSer = 0;
  for (const e of ex) {
    if (e.anomaly === e.serial) mism++;
    if (!e.serial) nonSer++;
    const fates = e.st.tx.map(T => T.fate);
    ok(`${lv}/${sid}: every execution finishes`, fates.every(f => f === 'c' || f === 'a'));
    if (sid !== 'dirty' && !fates.includes('c')) noCommit++;
  }
  eq(`${lv}/${sid}: anomaly iff not serializable`, mism, 0);
  if (lv === 'ser' || lv === 'ssi' || (lv === 'sifu' && sid !== 'booking')) eq(`${lv}/${sid}: never non-serializable`, nonSer, 0);
  // locking the rows you read cannot help when the check is on rows that do not exist yet (chapter 5)
  if (lv === 'sifu' && sid === 'booking') ok('sifu/booking: double booking still possible', nonSer > 0);
  eq(`${lv}/${sid}: at least one transaction commits`, noCommit, 0);
  // the two serial orders never go wrong and never abort (except the scripted abort)
  for (const first of [0, 1]) {
    const len = M.SCENARIOS[sid].T.map(p => p.length);
    const st = M.newEngine(sid, lv);
    for (const t of [first, 1 - first]) for (let i = 0; i < len[t]; i++) M.step(st, t);
    ok(`${lv}/${sid}: serial order ${first + 1} is correct`, !M.anomalyOf(st));
    ok(`${lv}/${sid}: serial order ${first + 1} has no forced abort`, st.tx.every(T => T.fate === 'c' || (sid === 'dirty' && T === st.tx[0])));
  }
}

/* 4. selected counts derived by hand from merges */
{
  // read uncommitted, dirty read: no read locks, so every merge runs; bad iff T2's read falls between T1's write and abort
  const d = merges(2, 2).filter(m => { const w = m.indexOf(0), a = m.lastIndexOf(0), r = m.indexOf(1); return r > w && r < a; }).length;
  eq('ru dirty runs = all merges', mx.ru.dirty.runs, merges(2, 2).length);
  eq('ru dirty bad by hand', mx.ru.dirty.bad, d);
  eq('binding a.ruDirtyBad', B['a.ruDirtyBad'], fmt(d));
  eq('binding a.ruDirtyRuns', B['a.ruDirtyRuns'], fmt(merges(2, 2).length));
  // snapshot isolation never waits, so every merge runs; write skew iff the two overlap (only 2 serial merges are safe)
  const overlap8 = merges(4, 4).filter(m => m.join('') !== '00001111' && m.join('') !== '11110000').length;
  eq('si skew runs', mx.si.skew.runs, merges(4, 4).length);
  eq('si skew bad = overlapping merges', mx.si.skew.bad, overlap8);
  eq('binding s.siSkewBad', B['s.siSkewBad'], fmt(overlap8));
  eq('binding s.siSkewRuns', B['s.siSkewRuns'], fmt(merges(4, 4).length));
  // SI lost update: every overlapping merge ends with first-committer-wins aborting one
  const overlap6 = merges(3, 3).filter(m => m.join('') !== '000111' && m.join('') !== '111000').length;
  eq('si lost aborts = overlapping merges', mx.si.lost.aborts, overlap6);
  eq('binding s.siLostAborts', B['s.siLostAborts'], fmt(overlap6));
  // SSI write skew: same overlapping merges, each paid for with one abort
  eq('ssi skew aborts = overlapping merges', mx.ssi.skew.aborts, overlap8);
  eq('binding s.ssiSkewAborts', B['s.ssiSkewAborts'], fmt(overlap8));
  // read committed lost update: lost iff both reads happen before the first commit; derived by replaying merges
  // with the rule "a write waits while the other transaction holds x and has not committed"
  let rcBad = 0; const rcRuns = mx.rc.lost.runs;
  eq('binding a.rcLostRuns', B['a.rcLostRuns'], fmt(rcRuns));
  for (const e of M.enumerate('lost', 'rc')) { const rs = e.st.log.filter(l => l.op === 'r'); if (rs.every(r => r.v === 10) && rs.length === 2) rcBad++; }
  eq('rc lost: bad iff both read the initial 10', mx.rc.lost.bad, rcBad);
  eq('binding a.rcLostBad', B['a.rcLostBad'], fmt(rcBad));
  // two-phase locking: deadlock rollbacks are the only aborts in write skew; bindings
  const rrSkew = M.enumerate('skew', 'rr');
  eq('rr skew aborts are all deadlocks', rrSkew.filter(e => e.st.log.some(l => l.why === 'deadlock')).length, mx.rr.skew.aborts);
  eq('binding l.rrSkewRuns', B['l.rrSkewRuns'], fmt(rrSkew.length));
  eq('binding l.rrSkewAborts', B['l.rrSkewAborts'], fmt(mx.rr.skew.aborts));
  eq('binding l.rrBookBad', B['l.rrBookBad'], fmt(mx.rr.booking.bad));
  eq('binding l.rrBookRuns', B['l.rrBookRuns'], fmt(mx.rr.booking.runs));
  eq('binding l.serLostAborts', B['l.serLostAborts'], fmt(M.enumerate('lost', 'ser').filter(e => e.st.log.some(l => l.why === 'deadlock')).length));
  eq('binding l.serLostRuns', B['l.serLostRuns'], fmt(mx.ser.lost.runs));
  // repeatable read (locks) phantoms: T1 counts twice; bad iff T2's insert commits between the counts
  const ph = M.enumerate('phantom', 'rr').filter(e => { const L = e.st.log; const c = L.map((l, i) => (l.op === 'count' ? i : -1)).filter(i => i >= 0); const ci = L.findIndex(l => l.t === 1 && l.op === 'c'); return ci > c[0] && ci < c[1]; }).length;
  eq('rr phantom: bad iff the insert commits between the two counts', mx.rr.phantom.bad, ph);
}

/* 5. the on-call lab (same engine, a preferred order) */
{
  const order = o => { const ev = []; for (let i = 0; i < 4; i++) ev.push([i, 0]); for (let i = 0; i < 4; i++) ev.push([o + i, 1]); ev.sort((a, b) => a[0] - b[0] || a[1] - b[1]); return ev.map(e => e[1]); };
  for (let o = 0; o <= 3; o++) {
    const si = M.finalState(M.runOrder('skew', 'si', order(o)));
    eq(`on-call SI offset ${o}: nobody left iff overlapping`, si.x + si.y === 0, o < 3);
    for (const lv of ['sifu', 'ssi', 'ser']) { const f = M.finalState(M.runOrder('skew', lv, order(o))); ok(`on-call ${lv} offset ${o}: someone on call`, f.x + f.y >= 1); }
    const ssi = M.runOrder('skew', 'ssi', order(o));
    eq(`on-call SSI offset ${o}: one rollback iff overlapping`, ssi.tx.filter(T => T.fate === 'a').length, o < 3 ? 1 : 0);
  }
}

/* 6. conflict graph against brute force */
{
  let seed = 7; const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
  const scheds = Object.values(M.SCHEDULES);
  for (let k = 0; k < 400; k++) {
    const len = 3 + Math.floor(rnd() * 5), s = [];
    for (let i = 0; i < len; i++) s.push({ t: 1 + Math.floor(rnd() * 3), a: rnd() < 0.5 ? 'r' : 'w', k: 'xyz'[Math.floor(rnd() * 3)] });
    scheds.push(s);
  }
  let agree = 0, cyclic = 0;
  for (const s of scheds) {
    const V = M.txnsOf(s), perms = M.permutations(V);
    const brute = perms.some(p => M.conflictEquivalent(s, p));
    // conflictEquivalent itself re-derived: every conflicting pair keeps its order in the permutation
    const brute2 = perms.some(p => { const pos = {}; p.forEach((t, i) => { pos[t] = i; }); for (let i = 0; i < s.length; i++) for (let j = i + 1; j < s.length; j++) if (s[i].t !== s[j].t && s[i].k === s[j].k && (s[i].a === 'w' || s[j].a === 'w') && pos[s[i].t] > pos[s[j].t]) return false; return true; });
    const topo = M.topoOrder(s), cyc = M.findCycle(s);
    if (brute === brute2 && (topo != null) === brute && (cyc == null) === brute && (!topo || M.conflictEquivalent(s, topo))) agree++;
    if (!brute) cyclic++;
  }
  eq('graph acyclic iff some serial order is conflict-equivalent', agree, scheds.length);
  ok('the random sample contains cyclic schedules', cyclic > 20, cyclic);
  ok('preset lost has a cycle', M.findCycle(M.SCHEDULES.lost) != null);
  eq('preset three: cycle length 3', (M.findCycle(M.SCHEDULES.three) || []).length, 4);
  ok('preset ok is acyclic', M.topoOrder(M.SCHEDULES.ok) != null);
  ok('preset blind is not conflict serializable', M.findCycle(M.SCHEDULES.blind) != null);
  const bl = M.SCHEDULES.blind; eq('blind: last write of x is T3', bl.filter(o => o.a === 'w').slice(-1)[0].t, 3);
  const moved = M.moveOp(M.SCHEDULES.lost, 1, 1);
  ok('moving r2(x) right past w1(x) removes the cycle', M.findCycle(moved) == null);
  eq('moveOp refuses to swap two ops of one transaction', M.moveOp([{ t: 1, a: 'r', k: 'x' }, { t: 1, a: 'w', k: 'x' }], 0, 1)[0].a, 'r');
}

/* 7. version chain: closed form */
{
  for (let N = 1; N <= 12; N++) for (let s = 0; s <= N; s++) {
    const r = M.versionChain({ n: N, s });
    eq(`chain n=${N} s=${s}: reader sees 100+10s`, r.readerSees.v, 100 + 10 * s);
    eq(`chain n=${N} s=${s}: kept = n-s+1`, r.kept, N - s + 1);
    eq(`chain n=${N} s=${s}: reclaimable = s`, r.reclaimable, s);
    eq(`chain n=${N} s=${s} closed: only the latest kept`, M.versionChain({ n: N, s, open: false }).kept, 1);
  }
  eq('binding s.vcSees', B['s.vcSees'], fmt(100 + 10 * 3));
  eq('binding s.vcLatest', B['s.vcLatest'], fmt(100 + 10 * 12));
  eq('binding s.vcKept', B['s.vcKept'], fmt(12 - 3 + 1));
  eq('binding s.vcFree', B['s.vcFree'], fmt(3));
}

/* 8. write-ahead log: the invariant at every crash point, and every crash during recovery */
{
  const K = M.WAL_SCRIPT.length;
  eq('binding w.points', B['w.points'], fmt(K + 1));
  for (let k = 0; k <= K; k++) {
    const base = M.walCheck(k, {});
    ok(`WAL on, crash at ${k}: committed present, uncommitted absent`, base.ok, JSON.stringify([base.rec.pages, base.exp]));
    for (let d = 0; d <= 3; d++) {
      const r = M.walCheck(k, {}, d);
      ok(`crash at ${k}, again after ${d} undo steps: converges`, r.ok && JSON.stringify(r.rec.pages) === JSON.stringify(base.rec.pages));
    }
    // redo is idempotent: recovering the recovered disk with its own log changes nothing
    const again = M.recover({ disk: Object.fromEntries(Object.keys(base.rec.pages).map(p => [p, { v: base.rec.pages[p], lsn: Infinity }])), durableLog: base.rec.log });
    eq(`crash at ${k}: recovering twice is a no-op`, JSON.stringify(again.pages), JSON.stringify(base.rec.pages));
    // CLRs: one per undone update of a loser that reached the log
    const losers = base.rec.trace[0].losers, logged = base.run.durableLog.filter(r => r.type === 'upd' && losers.includes(r.t)).length;
    eq(`crash at ${k}: one CLR per loser update`, base.rec.log.filter(r => r.type === 'clr').length, logged);
  }
  // classify the failures without the rules, from first principles
  const sweepNoWal = M.walSweep({ wal: false }), sweepNoForce = M.walSweep({ force: false }), sweepLies = M.walSweep({ lies: true });
  const firstStealIdx = M.WAL_SCRIPT.findIndex(e => e.e === 'flush');
  const t1Commit = M.WAL_SCRIPT.findIndex(e => e.e === 'commit' && e.t === 1);
  eq('no WAL rule: exactly the crash points between the first steal and the next log force fail',
    sweepNoWal.map((x, k) => (x.ok ? '' : k)).filter(String).join(','), String(firstStealIdx + 1));
  ok('no WAL rule: the failure keeps an uncommitted change', sweepNoWal.filter(x => !x.ok).every(x => x.bad.every(p => x.rec.pages[p] !== M.WAL_INIT[p] || x.exp[p] !== M.WAL_INIT[p])));
  ok('no force: every failure is after T1 commits', sweepNoForce.every((x, k) => x.ok || k > t1Commit));
  ok('no force: every failure loses a confirmed commit', sweepNoForce.filter(x => !x.ok).every(x => x.run.acked.length > 0));
  ok('lying disk breaks recovery somewhere', sweepLies.some(x => !x.ok));
  eq('binding w.badNoWal', B['w.badNoWal'], fmt(sweepNoWal.filter(x => !x.ok).length));
  eq('binding w.badNoForce', B['w.badNoForce'], fmt(sweepNoForce.filter(x => !x.ok).length));
  eq('binding w.badLies', B['w.badLies'], fmt(sweepLies.filter(x => !x.ok).length));
}

/* 9. two-phase commit */
{
  const E = M.TPC_EVENTS.length;
  let block = 0;
  for (let k = 0; k <= E; k++) for (const v2 of [true, false]) for (const coop of [true, false]) for (const recover of [true, false]) {
    const r = M.twoPC({ crash: k, v2, coop, recover });
    ok(`2PC k=${k} v2=${v2} coop=${coop} rec=${recover}: never mixed`, r.outcome !== 'mixed');
    if (r.outcome === 'commit') ok(`2PC k=${k}: commit only with two yes votes`, v2);
    if (recover) ok(`2PC k=${k}: a recovered coordinator never leaves anyone waiting`, r.outcome !== 'pending');
    // in doubt = voted yes (k > own vote) and nobody delivered a decision (k <= tell1) or, without cooperation, own tell not reached
    if (coop && !recover && v2) { const exp = k >= 3 && k <= 4; eq(`2PC k=${k}: blocked iff both voted and no decision delivered`, r.outcome === 'pending', exp); if (exp) block++; }
  }
  eq('binding t.points', B['t.points'], fmt(E + 1));
  eq('binding t.block', B['t.block'], fmt(block));
  eq('without cooperation, P2 waits after only P1 was told', M.twoPC({ crash: 5, coop: false }).P.join(), 'committed,prepared');
}

/* 10. content, registry, links */
{
  const zh = fs.readFileSync(path.join(DIR, 'content.zh.md'), 'utf8');
  const en = fs.readFileSync(path.join(DIR, 'content.en.md'), 'utf8');
  ok('content.zh.md is 26,000–32,000 characters', zh.length >= 26000 && zh.length <= 32000, zh.length);
  ok('no backticks in either content file', !/`/.test(zh) && !/`/.test(en));
  const R = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8'));
  for (const [l, md] of [['zh', zh], ['en', en]]) {
    eq(`REGISTRY title = ${l} hero`, R.title[l], (md.match(/^# (.+?) \{#hero\}$/m) || [])[1]);
    eq(`REGISTRY desc = ${l} front matter`, R.desc[l], (md.match(/^desc: (.+)$/m) || [])[1]);
  }
  const frontier = R.concepts.filter(c => /frontier/.test(c.id));
  ok('at most 5 concepts plus one frontier concept', R.concepts.length - frontier.length <= 5 && frontier.length === 1, R.concepts.length);
  for (const c of R.concepts) ok(`${c.id}: anchor exists in zh`, zh.includes('{' + c.anchor + '}'));
  const reg = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8'));
  const taken = new Map();
  const SLUG = path.basename(DIR), OWN_SOURCE = '"source":"../' + path.relative(ROOT, DIR) + '/';
  for (const [id, c] of Object.entries(reg.concepts)) {
    if (c.page === SLUG) continue;
    for (const l of ['zh', 'en']) for (const a of ((c.aliases || {})[l] || [])) taken.set(a.toLowerCase(), id);
    for (const l of ['zh', 'en']) if (c.title && c.title[l]) taken.set(c.title[l].toLowerCase(), id);
  }
  const atlasSrc = fs.readFileSync(path.join(ROOT, 'atlas', 'data.js'), 'utf8');
  for (const m of atlasSrc.matchAll(/\{"id":"([^"]+)"[^\n]*?"aliases":\{"zh":\[([^\]]*)\],"en":\[([^\]]*)\]/g)) {
    if (m[0].includes(OWN_SOURCE)) continue;
    try { for (const a of JSON.parse('[' + [m[2], m[3]].filter(Boolean).join(',') + ']')) taken.set(String(a).toLowerCase(), m[1]); } catch (e) { /* skip malformed */ }
  }
  // unregistered drafts in computing/ (other writers in this round)
  const drafts = [];
  (function walk(d) { for (const f of fs.readdirSync(d, { withFileTypes: true })) { if (f.isDirectory()) walk(path.join(d, f.name)); else if (f.name === 'REGISTRY.json' && path.join(d, f.name) !== path.join(DIR, 'REGISTRY.json')) drafts.push(path.join(d, f.name)); } })(path.join(ROOT, 'computing'));
  const draftIds = new Set();
  for (const f of drafts) { try { const D = JSON.parse(fs.readFileSync(f, 'utf8')); for (const c of D.concepts || []) { draftIds.add(c.id); for (const l of ['zh', 'en']) for (const a of ((c.aliases || {})[l] || [])) if (!taken.has(a.toLowerCase())) taken.set(a.toLowerCase(), c.id); } } catch (e) { /* ignore */ } }
  for (const c of R.concepts) {
    ok(`${c.id}: id is registered to this page and used by no other`, (reg.concepts[c.id] || {}).page === SLUG && !draftIds.has(c.id));
    for (const l of ['zh', 'en']) {
      ok(`${c.id}: ≤ 8 ${l} aliases`, c.aliases[l].length <= 8);
      for (const a of c.aliases[l]) ok(`${c.id}: alias "${a}" not taken`, !taken.has(a.toLowerCase()), taken.get(a.toLowerCase()));
    }
  }
  for (const id of ['pg-mvcc-snapshot', 'pg-wal-full-page-writes', 'pg-vacuum-xid-wraparound', 'redis-bgsave-cow-aof', 'lost-update-race', 'graph-algorithms', 'quorum-replication', 'double-spend-confirmation', 'io-stack', 'git-commit-dag'])
    ok(`must-link concept ${id} exists`, id in reg.concepts);
  // every must-link concept is linked at its page and anchor in both languages
  for (const id of ['pg-mvcc-snapshot', 'pg-wal-full-page-writes', 'pg-vacuum-xid-wraparound', 'redis-bgsave-cow-aof', 'lost-update-race', 'double-spend-confirmation', 'io-stack', 'git-commit-dag']) {
    const c = reg.concepts[id], target = c.page + '#' + c.anchor;
    for (const [l, md] of [['zh', zh], ['en', en]]) ok(`${l} links ${id} (${target})`, md.includes('[[' + target));
  }
  for (const [l, md] of [['zh', zh], ['en', en]]) {
    for (const m of md.matchAll(/\[\[([a-z0-9-]+)/g)) ok(`${l}: [[${m[1]}]] is a live page`, reg.pages[m[1]] && reg.pages[m[1]].status === 'live', m[1]);
    ok(`${l}: unregistered siblings are plain text`, !/\[\[(how-sqlite-fits|how-a-file-system-survives|how-machines-agree)/.test(md));
  }
}

console.log(`models: ${n - fails}/${n} passed`);
process.exit(fails ? 1 : 0);
