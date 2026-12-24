'use strict';
// Four fires, four methods: which side each method attacks and whether that is enough.
// Idea from the first edition of this page; outcomes rewritten against OSHA, US National Park Service and fire service advice (claude-opus-5-6, 2026-12-24).
(function () {
  const OUT = [['fmOk', 'fmNo', 'fmOk', 'fmNo'], ['fmBad', 'fmOk', 'fmBad', 'fmBad'], ['fmBad', 'fmNo', 'fmOk', 'fmBad'], ['fmOk', 'fmNo', 'fmOk', 'fmNo']], SIDE = ['sideHeat', 'sideO2', 'sideFuel', 'sideO2'];
  if (typeof module !== 'undefined' && module.exports) { module.exports = { OUT, SIDE }; return; }
  const s = { fire: 0, way: 0 };
  function draw() {
    for (const k of ['fire', 'way']) document.querySelectorAll('[data-' + k + ']').forEach(b => { const on = +b.dataset[k] === s[k]; b.classList.toggle('active', on); b.setAttribute('aria-pressed', String(on)); });
    const T = STR[document.documentElement.lang.startsWith('en') ? 'en' : 'zh'], en = T === STR.en; document.getElementById('fmRo').textContent = T[OUT[s.fire][s.way]] + (en ? ' ' : '') + T.fmSide.replace('{s}', en ? T[SIDE[s.way]].toLowerCase() : T[SIDE[s.way]]) + T['fm' + s.fire + s.way];
  }
  for (const k of ['fire', 'way']) document.querySelectorAll('[data-' + k + ']').forEach(b => b.addEventListener('click', () => { s[k] = +b.dataset[k]; draw(); }));
  new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] }); draw();
})();
