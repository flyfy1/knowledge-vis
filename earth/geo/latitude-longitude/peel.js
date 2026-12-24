'use strict';
// Orange peel to rectangle, and any two cities on the flat map
// (both ideas from the first edition of this page; written by claude-opus-5-6, 2026-12-24).
(function () {
  const D = Math.PI / 180;
  // u = 0: sinusoidal map (every parallel keeps its length); u = 1: plate carrée
  const width = (lat, u) => (1 - u) * Math.cos(lat * D) + u, stretch = (lat, u) => width(lat, u) / Math.cos(lat * D);
  const flatKm = (M, a, b) => M.KM_PER_DEG * Math.hypot(a.lat - b.lat, a.lon - b.lon);
  if (typeof module !== 'undefined' && module.exports) { module.exports = { width, stretch, flatKm }; return; }
  const M = window.LATLON_MODEL, $ = id => document.getElementById(id), t = (...a) => window.t(...a), C = { sea: '#10243a', edge: '#3a587a', grid: '#27415c', land: '#2c5a4a', orange: '#ffb454', blue: '#67b7ff', dot: '#fff', bg: '#0d1621' };
  const LIST = ['beijing', 'newyork', 'london', 'madrid', 'harbin', 'tokyo', 'singapore', 'sydney', 'cairo', 'capetown', 'rio', 'reykjavik', 'honolulu'], name = k => t('c' + k[0].toUpperCase() + k.slice(1));
  const km = v => { const s = String(Math.round(v)); return document.documentElement.lang === 'en' && s.length > 4 ? s.replace(/\B(?=(\d{3})+$)/g, ',') : s; };
  function fit(id) { const c = $(id), r = Math.min(3, devicePixelRatio || 1), w = Math.max(230, c.clientWidth || 600), h = Math.round(Math.min(330, (w - 16) / 2 + 16)); c.style.height = h + 'px'; c.width = Math.round(w * r); c.height = Math.round(h * r); const x = c.getContext('2d'); x.setTransform(r, 0, 0, r, 0, 0); x.fillStyle = C.bg; x.fillRect(0, 0, w, h); const k = Math.min((w - 16) / 360, (h - 16) / 180); return [x, (lo, la, u) => [w / 2 + lo * width(la, u) * k, h / 2 - la * k]]; }
  function poly(x, pts, stroke, fill, lw, dash) { x.beginPath(); pts.forEach((p, i) => x[i ? 'lineTo' : 'moveTo'](p[0], p[1])); if (fill) { x.fillStyle = fill; x.fill(); } if (stroke) { x.strokeStyle = stroke; x.lineWidth = lw || 1; x.setLineDash(dash || []); x.stroke(); x.setLineDash([]); } }
  function world(x, P, u) {
    const side = s => Array.from({ length: 91 }, (_, i) => P(s * 180, s * (90 - 2 * i), u)); poly(x, side(1).concat(side(-1)), null, C.sea);
    M.LAND_DENSE.forEach(r => poly(x, r.map(q => P(q[0], q[1], u)), null, C.land));
    for (let la = -60; la <= 60; la += 30) poly(x, [P(-180, la, u), P(180, la, u)], la ? C.grid : C.edge); for (let lo = -150; lo <= 150; lo += 30) poly(x, side(1).map((_, i) => P(lo, 90 - 2 * i, u)), lo ? C.grid : C.edge); poly(x, side(1).concat(side(-1), [P(180, 90, u)]), C.edge, null, 1.5);
  }
  function peel() {
    const u = +$('plu').value / 100, la = +$('pll').value, [x, P] = fit('pl'); world(x, P, u);
    [-110, 0, 110].forEach(lo => poly(x, M.groundCircle(la, lo, 800).map(q => P(lo + M.wrapLon(q.lon - lo), q.lat, u)), C.orange, 'rgba(255,180,84,.25)', 2.5));
    const at = la ? t('fN', { v: la }) : t('fEq'); $('pluv').textContent = Math.round(u * 100) + '%'; $('pllv').textContent = at;
    $('plr').textContent = t('plRo', { u: Math.round(u * 100), a: at, k: stretch(la, u).toFixed(2), n: t(la === 0 ? 'plNe' : u === 0 ? 'plN0' : u === 1 ? 'plN2' : 'plN1') });
  }
  function cities() {
    const ka = $('cta').value, kb = $('ctb2').value, a = M.CITIES[ka], b = M.CITIES[kb], [x, P] = fit('ct'); world(x, P, 1); const p = P(a.lon, a.lat, 1), q = P(b.lon, b.lat, 1);
    if (ka !== kb) { poly(x, [p, q], C.orange, null, 2, [6, 5]); let run = [], last = null; const flush = () => { if (run.length > 1) poly(x, run, C.blue, null, 3); run = []; }; M.greatCirclePoints(a.lat, a.lon, b.lat, b.lon, 240).forEach(g => { if (last !== null && Math.abs(g.lon - last) > 180) flush(); run.push(P(g.lon, g.lat, 1)); last = g.lon; }); flush(); }
    [p, q].forEach(e => { x.fillStyle = C.dot; x.beginPath(); x.arc(e[0], e[1], 5, 0, 7); x.fill(); }); const g = M.distance(a.lat, a.lon, b.lat, b.lon), f = flatKm(M, a, b);
    $('ctr').textContent = ka === kb ? t('ctSame') : t(f / g < 1.005 ? 'ctRoSmall' : 'ctRo', { a: name(ka), b: name(kb), g: km(g), f: km(f), p: Math.round((f / g - 1) * 100) }) + (Math.abs(a.lon - b.lon) > 180 ? (document.documentElement.lang === 'en' ? ' ' : '') + t('ctWrap') : '');
  }
  function options() { [['cta', 'tokyo'], ['ctb2', 'madrid']].forEach(([id, first]) => { const s = $(id), keep = s.value || first; s.replaceChildren(...LIST.map(k => new Option(name(k), k))); s.value = keep; }); }
  const all = () => { options(); peel(); cities(); }; ['plu', 'pll'].forEach(i => $(i).addEventListener('input', peel)); ['cta', 'ctb2'].forEach(i => $(i).addEventListener('change', cities));
  new MutationObserver(all).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] }); addEventListener('resize', () => { peel(); cities(); }); all();
})();
