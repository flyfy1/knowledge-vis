'use strict';
// Two sources with a changeable distance and slightly different frequencies (Claude Code, claude-opus-5-6, 2026-12-24).
// Same units as the rest of the page: S1 has period 4 s and wavelength 2; both waves travel at the same speed, so S2 with
// frequency ratio q has wavenumber q·k. Swing size at a point: 2|cos(delta/2)|, delta = (q − 1)·w·t − (q·k·r2 − k·r1).
(function (root) {
  const T = 4, LAM = 2, W0 = 2 * Math.PI / T, K = 2 * Math.PI / LAM, P = [0, 3];
  const swing = (x, y, t, d, q) => 2 * Math.abs(Math.cos(((q - 1) * W0 * t - K * (q * Math.hypot(x - d / 2, y) - Math.hypot(x + d / 2, y))) / 2));
  const height = (x, y, t, d, q) => Math.sin(W0 * t - K * Math.hypot(x + d / 2, y)) + Math.sin(q * W0 * t - q * K * Math.hypot(x - d / 2, y));
  // Lines that cross the segment between the sources: |dr| < d there.
  const lines = d => { let l = 0, s = 0; for (let k = -20; k <= 20; k++) { if (Math.abs(k * LAM) < d - 1e-9) l++; if (Math.abs((k + 0.5) * LAM) < d - 1e-9) s++; } return { l, s }; };
  const beat = q => T / (q - 1);
  const api = { T, LAM, P, swing, height, lines, beat };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }
  const $ = id => document.getElementById(id), S = { t: 0, on: false, last: 0 }, NX = 128, NY = 72, off = document.createElement('canvas'); off.width = NX; off.height = NY;
  function fit(id) { const c = $(id), dpr = Math.min(3, devicePixelRatio || 1), w = Math.max(240, c.clientWidth || 300); if (!c.dataset.h) c.dataset.h = c.getAttribute('height'); const h = id === 'w7' ? Math.min(+c.dataset.h, Math.round(w * 0.5625)) : +c.dataset.h; c.style.height = h + 'px'; c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); const x = c.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0); x.fillStyle = '#0d1621'; x.fillRect(0, 0, w, h); return [x, w, h]; }
  function dot(c, x, y, r, col) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = col; c.fill(); c.strokeStyle = '#0d1621'; c.lineWidth = 1.5; c.stroke(); }
  function label(c, s, x, y) { c.font = '600 13px system-ui,sans-serif'; c.textAlign = 'left'; c.lineWidth = 4; c.strokeStyle = '#0d1621'; c.strokeText(s, x, y); c.fillStyle = '#fff'; c.fillText(s, x, y); }
  function draw() {
    const d = +$('d7').value, q = +$('q7').value; $('d7v').textContent = d; $('q7v').textContent = q.toFixed(2);
    let [c, w, h] = fit('w7'); const o = off.getContext('2d'), im = o.createImageData(NX, NY), a = [13, 22, 33], b = [110, 231, 255];
    for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const v = swing((i + 0.5) / NX * 16 - 8, 4.5 - (j + 0.5) / NY * 9, S.t, d, q) / 2, u = v * v * 0.8, p = (j * NX + i) * 4; for (let n = 0; n < 3; n++) im.data[p + n] = a[n] + (b[n] - a[n]) * u; im.data[p + 3] = 255; }
    o.putImageData(im, 0, 0); const mw = h * 16 / 9, ox = (w - mw) / 2, X = x => ox + (x + 8) / 16 * mw, Y = y => (4.5 - y) / 9 * h; c.imageSmoothingEnabled = true; c.drawImage(off, ox, 0, mw, h);
    dot(c, X(-d / 2), Y(0), 6, '#ffb454'); dot(c, X(d / 2), Y(0), 6, '#ffb454'); dot(c, X(P[0]), Y(P[1]), 6, '#ff7a93'); label(c, 'S₁', X(-d / 2) - 7, Y(0) + 23); label(c, 'S₂', X(d / 2) - 7, Y(0) + 23); label(c, 'Q', X(P[0]) + 10, Y(P[1]) + 5);
    [c, w, h] = fit('w7t'); const L = 34, U = s => L + s / 40 * (w - L - 10), V = y => 72 - y * 27; c.font = '11px system-ui,sans-serif'; c.lineWidth = 1;
    [-2, 0, 2].forEach(v => { c.strokeStyle = '#2b3547'; c.beginPath(); c.moveTo(L, V(v)); c.lineTo(w - 10, V(v)); c.stroke(); c.fillStyle = '#9aa7b8'; c.textAlign = 'right'; c.fillText(v ? (v < 0 ? '−2A' : '2A') : '0', L - 5, V(v) + 4); });
    [0, 10, 20, 30, 40].forEach(s => { c.textAlign = s === 40 ? 'right' : 'center'; c.fillStyle = '#9aa7b8'; c.fillText(s + ' s', U(s), h - 6); });
    c.strokeStyle = '#ff7a93'; c.lineWidth = 1.8; c.beginPath(); for (let i = 0; i <= 400; i++) c[i ? 'lineTo' : 'moveTo'](U(i / 10), V(height(P[0], P[1], i / 10, d, q))); c.stroke();
    c.strokeStyle = '#ffb454'; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(U(S.t), 14); c.lineTo(U(S.t), 130); c.stroke(); c.setLineDash([]);
    const n = lines(d), B = swing(P[0], P[1], S.t, d, q).toFixed(2); $('p7').setAttribute('aria-pressed', String(S.on));
    $('r7').textContent = t('r7d', { d, n: +(d / LAM).toFixed(2) }) + ' ' + (q === 1 ? t('r7a', { l: n.l, s: n.s }) + ' ' :  '') + (q === 1 ? t('r7s', { b: B }) : t('r7b', { p: Math.round((q - 1) * 100), t: Math.round(beat(q)), now: S.t.toFixed(0), b: B }));
  }
  function tick(ts) { if (!S.on) return; if (S.last) S.t = (S.t + Math.min(0.1, (ts - S.last) / 1000) * 2) % 40; S.last = ts; draw(); requestAnimationFrame(tick); }
  ['d7', 'q7'].forEach(id => $(id).addEventListener('input', draw));
  $('p7').addEventListener('click', () => { S.on = !S.on; S.last = 0; draw(); if (S.on) requestAnimationFrame(tick); });
  $('z7').addEventListener('click', () => { S.on = false; S.t = 0; draw(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { S.on = false; } });
  onLangRefresh(draw); let r = 0; addEventListener('resize', () => { cancelAnimationFrame(r); r = requestAnimationFrame(draw); }); draw();
})(this);
