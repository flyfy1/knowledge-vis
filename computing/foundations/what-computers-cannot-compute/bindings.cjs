// Numbers in the prose and on the diagrams, computed from models.js at build time ({=name} in content.*.md).
// Language-neutral: the same string goes into both languages.
module.exports = M => {
  const b = {};
  const f = (x, d) => M.fmt(x, d);
  const runPreset = id => { const p = M.preset(id); return M.run(p.m, p.input, p.head, 1e6); };

  /* ch2: the stepper's presets, each run to the end */
  const inc = runPreset('inc'), add = runPreset('add'), par = runPreset('paren');
  b['ch2.incSteps'] = String(inc.steps);
  b['ch2.incOut'] = inc.out;
  b['ch2.addSteps'] = String(add.steps);
  b['ch2.parenSteps'] = String(par.steps);
  for (const id of ['bb2', 'bb3', 'bb3s', 'bb4']) {
    const r = runPreset(id);
    b[`ch2.${id}Steps`] = String(r.steps);
    b[`ch2.${id}Ones`] = String(r.ones);
  }

  /* ch4: SUBLEQ multiply, default inputs 6 × 7 */
  const mul = M.subleqRun('mul', 6, 7);
  b['ch4.mulSteps'] = String(mul.steps);
  b['ch4.mulOut'] = String(mul.out);

  /* ch5: rows of length k */
  b['ch5.all6'] = f(M.rowsPossible(6));
  b['ch5.all8'] = f(M.rowsPossible(8));

  /* ch8: the census and the champions */
  const CAP = 200;
  const c2 = M.census(2, CAP), c3 = M.census(3, CAP);
  b['ch8.cap'] = String(CAP);
  b['ch8.total2'] = f(c2.total);
  b['ch8.total3'] = f(c3.total);
  b['ch8.safe2'] = String(M.safeCount(2, CAP));
  b['ch8.safe3'] = String(M.safeCount(3, CAP));
  b['ch8.n20'] = '20';
  b['ch8.wrong20'] = String(M.judge(3, 'count', 20, CAP).wrong);
  b['ch8.unk2'] = f(M.judge(2, 'both', CAP, CAP).dunno);
  b['ch8.unk3'] = f(M.judge(3, 'both', CAP, CAP).dunno);
  for (const c of M.CHAMPIONS) {
    const r = M.runFast(c.std);
    b[`ch8.s${c.n}`] = f(r.steps);
    b[`ch8.o${c.n}`] = f(r.ones);
  }
  b['ch8.o3'] = f(M.runFast(M.CHAMPIONS[2].sigma).ones); // Σ(3) comes from the other three-state machine

  /* ch9: Collatz and the size of a 1 KB machine's state space */
  const c27 = M.collatz(27), rec = M.collatzRecord(10000);
  b['ch9.s27'] = String(c27.steps);
  b['ch9.p27'] = f(c27.peak);
  b['ch9.recN'] = f(rec.n);
  b['ch9.recS'] = String(rec.steps);
  b['ch9.e1k'] = f(Math.floor(8192 * Math.log10(2)));
  return b;
};
