// Prose numbers computed from models.js ({=name} in content.*.md). Language-neutral.
module.exports = M => {
  const at = a => M.odds(a), gap = r => { const h = M.habit(0.9, r); return M.fmt((h.pDo - h.pNot) * 100, 0); };
  return {
    'ch4.one50': M.group(at(0.5).one), 'ch4.both50': M.group(at(0.5).both), 'ch4.one60': M.group(at(0.6).one), 'ch4.both60': M.group(at(0.6).both),
    'ch4.one99': M.group(at(0.99).one), 'ch4.both99': M.group(at(0.99).both), 'ch4.even': M.fmt(at(0.5).even * 100, 2), 'ch6.gap50': gap(0.5), 'ch6.gap100': gap(1)
  };
};
