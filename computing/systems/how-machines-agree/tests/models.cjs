'use strict';
// Unit tests for models.js, bindings.cjs, copy.*.js, index.html, and REGISTRY.json.
// Run: node computing/systems/how-machines-agree/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const { unprefill } = require(path.join(ROOT, 'scripts', 'lib', 'prefill.cjs'));
const load = l => {
  const ctx = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx);
  return ctx.window.ESSAY_COPY[l];
};
const Z = load('zh'), E = load('en');

let n = 0, fails = 0;
function check(name, got, want) { n++; if (got !== want) { fails++; console.error(`FAIL ${name}: got ${JSON.stringify(got)}, expected ${JSON.stringify(want)}`); } }
function ok(name, cond, info) { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info ? ': ' + info : ''}`); } }
const near = (a, b, e) => Math.abs(a - b) <= (e == null ? 1e-9 : e);

/* ── ch3: quorums vs brute-force 2^n enumeration ── */
{
  for (let N = 1; N <= 7; N++) {
    const q = M.majority(N);
    check(`majority(${N})`, q, Math.floor(N / 2) + 1);
    check(`overlap(${N},${q})`, M.overlap(N, q, q), Math.max(0, 2 * q - N));
    let brute = 0;
    const p = 0.05;
    for (let mask = 0; mask < (1 << N); mask++) {
      let up = 0;
      for (let i = 0; i < N; i++) if (mask & (1 << i)) up++;
      if (up >= q) brute += Math.pow(1 - p, up) * Math.pow(p, N - up);
    }
    ok(`quorumUp(${N},${q}) matches brute force`, near(M.quorumUp(N, q, p), brute, 1e-12));
  }
  ok('even n=4 has higher stall prob than n=3', (1 - M.quorumUp(4, 3, 0.05)) > (1 - M.quorumUp(3, 2, 0.05)));
}

/* ── ch4: split votes & election trials ── */
{
  ok('contestProb R=0 is 1', M.contestProb(4, 0, 10) === 1);
  ok('contestProb formula', near(M.contestProb(4, 150, 10), 1 - Math.pow(1 - 10 / 150, 4)));
  const zero = M.electionTrials({ n: 5, T: 150, R: 0, d: 10, trials: 30, seed: 1 });
  check('R=0 always fails term 1', zero.failed, 1);
  const tr = M.electionTrials({ n: 5, T: 150, R: 150, d: 10, trials: 400, seed: 1 });
  ok('R=150 contested < 0.35', tr.contested < 0.35, String(tr.contested));
  ok('R=150 failed < 0.08', tr.failed < 0.08, String(tr.failed));
  ok('R=150 mean in [150,300]', tr.mean >= 150 && tr.mean <= 300, String(tr.mean));
}

/* ── ch5: Raft Figure 8 & 40 random chaos runs ── */
{
  const f8good = M.fig8(false);
  check('fig8 safe violations', f8good.violations.length, 0);
  ok('fig8 safe logMatching', M.logMatching(f8good));
  const f8bad = M.fig8(true);
  ok('fig8 unsafe catches violations', f8bad.violations.length > 0);
  check('fig8 unsafe distinct violation kinds', new Set(f8bad.violations.map(v => v.kind)).size, 3);

  const RUNS = Number(B['ch5.runs']);
  let safeViol = 0;
  for (let s = 1; s <= RUNS; s++) {
    const r = M.chaos(s, { ms: 7000, settle: 2500, drop: 0.15 });
    safeViol += r.sim.violations.length;
    ok(`chaos seed=${s} logMatching`, M.logMatching(r.sim));
    ok(`chaos seed=${s} liveness after heal`, r.live);
  }
  check('total safe chaos violations', safeViol, 0);
  check('binding ch5.viol', B['ch5.viol'], '0');
}

/* ── ch6: linearizability vs sequential consistency ── */
{
  const okLin = M.linearizable(M.HIST.ok);
  check('HIST.ok linearizable count', okLin.count, 2);
  check('HIST.stale linearizable count', M.linearizable(M.HIST.stale).count, 0);
  ok('HIST.stale is sequentially consistent', M.sequential(M.HIST.stale).count > 0);
  check('HIST.invert linearizable count', M.linearizable(M.HIST.invert).count, 0);
  check('HIST.invert sequential count', M.sequential(M.HIST.invert).count, 1);
}

/* ── ch7: CAP & PACELC ── */
{
  const cp = M.capRaft();
  check('capRaft violations', cp.violations, 0);
  check('capRaft minority acked', cp.per[0].acked, 0);
  check('capRaft minority lost = tried', cp.per[0].lost, cp.per[0].tried);
  ok('capRaft majority acked > 0', cp.per[1].acked > 0);

  const ap0 = M.capLww({ skew: 0 });
  check('capLww skew=0 not wrong', ap0.wrong, false);
  check('capLww total', ap0.total, 24);
  check('capLww lww', ap0.lww, 12);
  check('capLww crdt', ap0.crdt, 24);

  const apSkew = M.capLww({ skew: -60 });
  check('capLww skew=-60 picks wrong side', apSkew.wrong, true);

  check('PACELC geo=70', M.commitLatency(M.GEO), 70);
  check('PACELC geo2=90', M.commitLatency([70, 90, 150, Infinity]), 90);
}

/* ── ch8: Lamport clocks & leases ── */
{
  const lam = M.lamport(M.LAMPORT);
  ok('Lamport send < recv (P1->P2)', lam[0].ts < lam[1].ts);
  ok('Lamport send < recv (P2->P3)', lam[4].ts < lam[5].ts);
  check('Lamport P3 before recv', lam[3].ts, 1);
  check('Lamport P3 after recv', lam[5].ts, 5);
  check('Lamport P1 final', lam[6].ts, 2);

  check('lease no pause is safe', M.lease({ L: 150, E: 150, rho: 0.01, pause: 0, d: 10 }).safe, true);
  check('lease with 50ms pause is unsafe', M.lease(M.LEASE).safe, false);
  const maxSafe = M.safeLease(M.LEASE.E, M.LEASE.rho, M.LEASE.d);
  ok('safeLease boundary', near(M.lease({ L: maxSafe, E: M.LEASE.E, rho: M.LEASE.rho, pause: 0, d: M.LEASE.d }).overlap, 0, 1e-9));
}

/* ── copy tables, bindings, index.html, REGISTRY.json ── */
{
  const zKeys = Object.keys(Z).sort(), eKeys = Object.keys(E).sort();
  check('zh/en copy key count', zKeys.length, eKeys.length);
  ok('zh/en copy keys identical', JSON.stringify(zKeys) === JSON.stringify(eKeys));
  const CJK = /[\u3000-\u303f\u3400-\u9fff\uff00-\uffef]/;
  for (const k of eKeys) {
    ok(`en copy ${k} has no CJK`, !CJK.test(E[k]), E[k].slice(0, 40));
    ok(`zh copy ${k} has no raw {=...}`, !/\{=[a-zA-Z0-9_.-]+\}/.test(Z[k]), k);
    ok(`en copy ${k} has no raw {=...}`, !/\{=[a-zA-Z0-9_.-]+\}/.test(E[k]), k);
  }
  const html = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  for (const file of ['index.html', 'app.js', 'models.js']) {
    let src = fs.readFileSync(path.join(DIR, file), 'utf8');
    if (file === 'index.html') {
      src = unprefill(src, Z)
        .replace(/<title>[^<]*<\/title>/, '')
        .replace(/<meta name="description" content="[^"]*">/, '')
        .replace(/<details class="page-provenance"[\s\S]*?<\/details>/, '');
    }
    src = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '').replace(/<!--[\s\S]*?-->/g, '');
    const others = (src.match(/[\u4e00-\u9fff]+/g) || []).filter(x => !(file === 'index.html' && x === '中'));
    ok(`no stray Chinese in ${file}`, others.length === 0, others.slice(0, 3).join(' '));
  }

  const reg = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8'));
  ok('REGISTRY concepts <= 6', reg.concepts.length <= 6);
  for (const c of reg.concepts) {
    const id = c.anchor.replace(/^#/, '');
    ok(`REGISTRY anchor ${c.anchor} exists in index.html`, html.includes(`id="${id}"`));
  }
}

if (fails) { console.error(`${fails}/${n} model checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
