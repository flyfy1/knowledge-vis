// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const f = M.fmt, pc = x => f(x * 100, 0), even = M.rivalry({}), l70 = M.rivalry({ left: 0.7 }), R = M.readiness({}), I = M.ignition({});
  const paper = M.phiAll(M.FIG1).rows, ring = M.phi({ W: [[0, 1, 0], [0, 0, 1], [1, 0, 0]], k: 4, s: [1, 1, 1] }, [0, 1, 2]);
  return {
    'ch3.even': f(even.mean, 1), 'ch3.l70': f(l70.left, 1), 'ch3.r70': f(l70.right, 1),
    'ch5.on': f(R.onset, 1), 'ch5.nu': pc(R.notUp),
    'ch6.lit': pc(I.lit), 'ch6.mid': f(I.between * 100, 1),
    'ch7.ab': f(paper[3].phi23, 2), 'ch7.abc': f(paper[6].phi23, 2), 'ch7.c': f(paper[2].phi23, 2), 'ch7.ring23': f(ring.phi23, 2), 'ch7.ring26': f(ring.phi, 2)
  };
};
