// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const w = M.walk({ p: 3, q: 5 });
  return { 'ch2.pow': String(M.newRoom('many', 'pow', 2, 3)), 'ch4.cells': String(w.cells), 'ch4.pos': String(w.pos), 'ch4.far': String(M.walk({ p: 20, q: 19 }).pos), 'ch5.w': String(3 ** 5) };
};
