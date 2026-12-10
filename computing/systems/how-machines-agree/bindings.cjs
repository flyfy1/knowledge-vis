// Prose numbers computed from models.js at build time ({=name} in content.*.md).
// Language-neutral strings; tests/models.cjs re-derives every value from the models.
module.exports = M => {
  const b = {};
  const f = (x, d) => M.fmt(x, d);
  const p = (x, d) => f(x * 100, d) + '%';

  /* ch3: quorums */
  const qDown = n => 1 - M.quorumUp(n, M.majority(n), M.QUORUM.p);
  b['ch3.p'] = p(M.QUORUM.p, 0);
  b['ch3.d1'] = p(qDown(1), 0);
  b['ch3.d3'] = p(qDown(3), 2);
  b['ch3.d4'] = p(qDown(4), 2);
  b['ch3.d5'] = p(qDown(5), 2);
  b['ch3.d7'] = p(qDown(7), 3);
  b['ch3.r35'] = String(Math.round(qDown(3) / qDown(5)));

  /* ch4: split votes & election trials */
  const TRIALS = 400;
  b['ch4.trials'] = String(TRIALS);
  b['ch4.f150'] = p(M.contestProb(4, 150, 10), 1);
  b['ch4.f25'] = p(M.contestProb(4, 25, 10), 1);
  b['ch4.f300'] = p(M.contestProb(4, 300, 10), 1);
  const e150 = M.electionTrials({ n: 5, T: 150, R: 150, d: 10, trials: TRIALS, seed: 1 });
  const e25 = M.electionTrials({ n: 5, T: 150, R: 25, d: 10, trials: TRIALS, seed: 1 });
  const e5 = M.electionTrials({ n: 5, T: 150, R: 5, d: 10, trials: TRIALS, seed: 1 });
  const e300 = M.electionTrials({ n: 5, T: 150, R: 300, d: 10, trials: TRIALS, seed: 1 });
  b['ch4.s150c'] = p(e150.contested, 1);
  b['ch4.s150x'] = p(e150.failed, 1);
  b['ch4.t150'] = f(e150.mean, 0);
  b['ch4.t25'] = f(e25.mean, 0);
  b['ch4.t5'] = f(e5.mean, 0);
  b['ch4.t300'] = f(e300.mean, 0);

  /* ch5: Raft chaos & figure 8 */
  const RUNS = 40;
  let safeViol = 0, unsafeRand = 0;
  for (let s = 1; s <= RUNS; s++) {
    const r1 = M.chaos(s, { ms: 7000, settle: 2500, drop: 0.15 });
    safeViol += r1.sim.violations.length;
    const r2 = M.chaos(s, { ms: 7000, settle: 2500, drop: 0.15, unsafeCommit: true });
    if (r2.sim.violations.length > 0) unsafeRand++;
  }
  const f8bad = M.fig8(true);
  b['ch5.runs'] = String(RUNS);
  b['ch5.viol'] = String(safeViol);
  b['ch5.uviol'] = String(new Set(f8bad.violations.map(v => v.kind)).size);
  b['ch5.urand'] = String(unsafeRand);

  /* ch6: linearizability */
  b['ch6.okc'] = String(M.linearizable(M.HIST.ok).count);

  /* ch7: CAP & PACELC */
  const cp = M.capRaft();
  b['ch7.aT'] = String(cp.per[0].tried);
  b['ch7.bR'] = String(cp.per[1].refused);
  b['ch7.bA'] = String(cp.per[1].acked);
  const ap = M.capLww({ skew: 0 });
  b['ch7.tot'] = String(ap.total);
  b['ch7.lww'] = String(ap.lww);
  b['ch7.crdt'] = String(ap.crdt);
  b['ch7.geo'] = String(M.commitLatency(M.GEO));
  b['ch7.geo2'] = String(M.commitLatency([70, 90, 150, Infinity]));

  /* ch8: Lamport clocks & leases */
  const lam = M.lamport(M.LAMPORT);
  b['ch8.l1'] = String(lam[6].ts);
  b['ch8.l3a'] = String(lam[3].ts);
  b['ch8.l3b'] = String(lam[5].ts);
  const ls = M.lease(M.LEASE);
  b['ch8.end'] = f(ls.leaseEnd, 1);
  b['ch8.nw'] = f(ls.newLeader, 1);
  b['ch8.ans'] = f(ls.answerBy, 1);
  b['ch8.gap'] = f(ls.overlap, 1);
  b['ch8.safe'] = f(M.safeLease(M.LEASE.E, M.LEASE.rho, M.LEASE.d), 0);

  return b;
};
