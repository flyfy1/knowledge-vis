// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const p = k => M.fmt(M.only(k) * 100, 0), h = (k, i) => M.fmt(M.HALL[k][i], 0);
  return {
    'ch2.expect': M.fmt(100000 / M.FACE, 0), 'ch8.west': p('west'), 'ch8.east': p('east'), 'ch8.south': p('south'),
    'ch8.all1': h('all', 0), 'ch8.all2': h('all', 1), 'ch8.all3': h('all', 2), 'ch8.barn': h('barn', 1),
    'ch9.sourced': String(M.sourced), 'ch9.own': String(M.CELLS - M.sourced)
  };
};
