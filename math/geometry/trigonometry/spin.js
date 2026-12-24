'use strict';
// One point drawing three curves, and a piston against a cosine
// (ideas from the first edition of this page; written by claude-opus-5-6, 2026-12-24; the piston's longer stay is at the bottom, not at the top as that edition said).
(function () {
  const D = Math.PI / 180, piston = (a, L) => Math.cos(a) + Math.sqrt(L * L - Math.sin(a) ** 2) - L;
  const lowShare = L => 1 - Math.acos(1 / (2 * L)) / Math.PI; // in the middle cos a + √(L² − sin²a) = L, so cos a = 1/(2L);
  if (typeof module !== 'undefined' && module.exports) { module.exports = { piston, lowShare }; return; }
  const M = window.TRIG_MODEL, $ = id => document.getElementById(id), t = (...a) => window.t(...a), C = { cyan: '#67d7f9', orange: '#ffb454', green: '#7ee2a8', pink: '#ff7a93', muted: '#9aaabd', grid: '#22303f', axis: '#4a5f78', bg: '#0d1621' };
  const num = (v, d = 3) => { if (Math.abs(v) < 0.5 * 10 ** -d) v = 0; return v.toFixed(d).replace('-', '−'); };
  function fit(id) { const c = $(id), r = Math.min(3, devicePixelRatio || 1), w = Math.max(230, c.clientWidth || 600); if (!c.dataset.h) c.dataset.h = c.getAttribute('height'); const h = w < 560 ? +c.dataset.hn : +c.dataset.h; c.style.height = h + 'px'; c.width = Math.round(w * r); c.height = Math.round(h * r); const x = c.getContext('2d'); x.setTransform(r, 0, 0, r, 0, 0); x.fillStyle = C.bg; x.fillRect(0, 0, w, h); return [x, w, h]; }
  const ln = (x, a, b, c, d, col, lw, dash) => { x.strokeStyle = col; x.lineWidth = lw || 1; x.setLineDash(dash || []); x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); x.stroke(); x.setLineDash([]); };
  const say = (x, s, a, b, col, al) => { x.fillStyle = col || C.muted; x.font = '12px system-ui,sans-serif'; x.textAlign = al || 'left'; x.fillText(s, a, b); };
  const dot = (x, a, b, r, col) => { x.fillStyle = col; x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); };
  const path = (x, fn, a, b, n, X, Y, lim, col, dash) => { x.strokeStyle = col; x.lineWidth = 2.4; x.setLineDash(dash || []); x.beginPath(); let up = false; for (let i = 0; i <= n; i++) { const v = a + (b - a) * i / n, y = fn(v); if (Math.abs(y) > lim) { up = false; continue; } x[up ? 'lineTo' : 'moveTo'](X(v), Y(y)); up = true; } x.stroke(); x.setLineDash([]); };
  function three() {
    const d = +$('tqd').value, [x, w, h] = fit('tq'), side = w >= 560, R = side ? Math.min(120, w * 0.15) : 66, cx = side ? R + 34 : w / 2, cy = side ? h / 2 : R + 14, a = d * D;
    x.strokeStyle = C.axis; x.lineWidth = 1.5; x.beginPath(); x.arc(cx, cy, R, 0, 7); x.stroke(); ln(x, cx - R - 10, cy, cx + R + 10, cy, C.grid); ln(x, cx, cy - R - 10, cx, cy + R + 10, C.grid); const px = cx + R * Math.cos(a), py = cy - R * Math.sin(a);
    ln(x, cx, cy, px, py, C.muted, 2); ln(x, cx, cy, px, cy, C.cyan, 3); ln(x, px, cy, px, py, C.orange, 3); dot(x, px, py, 6, '#fff');
    const L = side ? cx + R + 62 : 42, W = w - 14, top = side ? 14 : 2 * R + 36, rows = [['sin θ', v => M.sinDeg(v), 1.1, C.orange], ['cos θ', v => M.cosDeg(v), 1.1, C.cyan], ['tan θ', v => { const q = M.tanDeg(v); return q == null ? Infinity : q; }, 3, C.green]], rh = (h - top - 24) / 3, X = v => L + v / 360 * (W - L);
    rows.forEach(([name, fn, lim, col], i) => { const y0 = top + rh * i, m = y0 + rh / 2, k = (rh / 2 - 7) / lim, Y = v => m - v * k; ln(x, L, m, W, m, C.axis); if (i < 2) [1, -1].forEach(v => ln(x, L, Y(v), W, Y(v), C.grid)); else { [1, -1].forEach(v => ln(x, L, Y(v), W, Y(v), C.grid)); [90, 270].forEach(v => ln(x, X(v), y0 + 4, X(v), y0 + rh - 4, C.pink, 1, [3, 4])); } [1, -1].forEach(v => (i < 2 ? say(x, num(v, 0), L - 6, Y(v) + 4, C.muted, 'right') : say(x, num(v, 0), L + 3, Y(v) + (v > 0 ? -3 : 12)))); say(x, name, L - 6, m + 4, col, 'right'); path(x, fn, 0, d, Math.max(1, d * 2), X, Y, lim, col); const v = fn(d); if (Math.abs(v) <= lim) dot(x, X(d), Y(v), 5, col); });
    [0, 90, 180, 270, 360].forEach(v => say(x, v + '°', X(v), h - 6, C.muted, v === 360 ? 'right' : 'center')); $('tqv').textContent = d + '°'; const k = M.tanDeg(d);
    $('tqr').textContent = t('tqRo', { t: d + '°', s: num(M.sinDeg(d)), c: num(M.cosDeg(d)), k: k == null ? t('tqUn') : num(k, Math.abs(k) > 10 ? 2 : 3) });
  }
  function rod() {
    const d = +$('pst').value, L = +$('psl').value, a = d * D, [x, w, h] = fit('ps'), side = w >= 560, H = side ? h : 190, u = (H - 34) / (L + 2.7), R = u, cx = side ? 90 : w / 2, base = H - 12 - R, p = piston(a, L), yP = base - (Math.cos(a) + Math.sqrt(L * L - Math.sin(a) ** 2)) * u, xC = cx + R * Math.sin(a), yC = base - R * Math.cos(a), pw = Math.max(13, R * 0.75);
    x.strokeStyle = C.axis; x.lineWidth = 1.5; x.beginPath(); x.arc(cx, base, R, 0, 7); x.stroke(); ln(x, cx - pw - 3, base - (L + 1) * u - 14, cx - pw - 3, base - (L - 1) * u + 14, C.axis, 2); ln(x, cx + pw + 3, base - (L + 1) * u - 14, cx + pw + 3, base - (L - 1) * u + 14, C.axis, 2); ln(x, cx - pw - 14, base - L * u, cx + pw + 14, base - L * u, C.grid, 1.2, [4, 4]);
    ln(x, cx, base, xC, yC, C.cyan, 4); ln(x, xC, yC, cx, yP, C.muted, 4); x.fillStyle = C.orange; x.fillRect(cx - pw, yP - 9, 2 * pw, 18); dot(x, xC, yC, 5, '#fff'); dot(x, cx, base, 4, C.cyan);
    const l = side ? 210 : 34, r = w - 14, T = side ? 36 : H + 30, B = h - 26, X = v => l + v / 360 * (r - l), Y = v => (T + B) / 2 - v * (B - T) / 2.3; say(x, t('psY'), l, T - 10, '#e8edf4');
    [1, 0, -1].forEach(v => { ln(x, l, Y(v), r, Y(v), v ? C.grid : C.axis); say(x, num(v, 0), l - 6, Y(v) + 4, C.muted, 'right'); }); [0, 90, 180, 270, 360].forEach(v => say(x, v + '°', X(v), h - 8, C.muted, v === 360 ? 'right' : 'center'));
    path(x, v => piston(v * D, L), 0, 360, 180, X, Y, 9, C.orange); path(x, v => Math.cos(v * D), 0, 360, 180, X, Y, 9, C.muted, [5, 4]); ln(x, X(d), Y(p), X(d), Y(Math.cos(a)), C.pink, 3); dot(x, X(d), Y(p), 6, C.orange);
    $('pstv').textContent = d + '°'; $('pslv').textContent = L; $('psr').textContent = t('psRo', { p: num(p), c: num(Math.cos(a)), d: num(Math.abs(p - Math.cos(a))), m: num(L - Math.sqrt(L * L - 1)), u: num(lowShare(L) * 100, 1) });
  }
  const all = () => { three(); rod(); }; let raf = 0; const stop = () => { cancelAnimationFrame(raf); raf = 0; };
  $('tqd').addEventListener('input', () => { stop(); three(); }); ['pst', 'psl'].forEach(i => $(i).addEventListener('input', rod));
  $('tqgo').addEventListener('click', () => { stop(); const go = v => { $('tqd').value = Math.round(v); three(); }; if (matchMedia('(prefers-reduced-motion: reduce)').matches) { go(360); return; } const t0 = performance.now(), f = n => { const v = Math.min(360, (n - t0) / 6000 * 360); go(v); raf = v < 360 && !document.hidden ? requestAnimationFrame(f) : 0; }; raf = requestAnimationFrame(f); });
  new MutationObserver(all).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] }); addEventListener('resize', all); all();
})();
