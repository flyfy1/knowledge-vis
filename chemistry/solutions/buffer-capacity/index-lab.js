'use strict';
// Buffer index against pH, true pH against the ratio formula (Claude Code, claude-opus-5-6, 2026-12-24).
// C·r/(1 + r) mol/L of the sodium salt and C/(1 + r) of the acid in water at 25 °C; pH from the full charge balance.
(function () {
  const PKA = 4.8, KA = 10 ** -PKA, KW = 1e-14, LN = Math.LN10;
  const charge = (pH, C) => { const h = 10 ** -pH; return C * KA / (KA + h) + KW / h - h; }; // strong base minus strong acid needed to sit at this pH
  function truePH(r, C) { const na = C * r / (1 + r); let lo = 0, hi = 14; for (let i = 0; i < 70; i++) { const m = (lo + hi) / 2; if (charge(m, C) > na) hi = m; else lo = m; } return (lo + hi) / 2; }
  const beta = (pH, C) => { const h = 10 ** -pH; return LN * (C * KA * h / (KA + h) ** 2 + h + KW / h); };
  const state = (r, C) => { const pH = truePH(r, C); return { pH, hh: PKA + Math.log10(r), beta: beta(pH, C), top: beta(PKA, C), acid: charge(pH, C) - charge(pH - 1, C), base: charge(pH + 1, C) - charge(pH, C) }; };
  const API = { PKA, truePH, beta, state, charge };
  if (typeof module !== 'undefined' && module.exports) { module.exports = API; return; }
  const $ = id => document.getElementById(id), tr = (k, p) => window.BUFFER_I18N.t(k, p), sig = v => { const d = Math.max(0, 1 - Math.floor(Math.log10(v))); return v.toFixed(Math.min(6, d)); };
  function draw() {
    const r = 10 ** +$('bx-r').value, C = 10 ** +$('bx-c').value, s = state(r, C), c = $('bx-canvas'), H = 290, dpr = Math.min(2, devicePixelRatio || 1), W = Math.max(240, c.clientWidth || 600);
    c.style.height = H + 'px'; c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); const x = c.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0); x.fillStyle = '#111a25'; x.fillRect(0, 0, W, H);
    const L = 58, R = W - 14, T = 34, B = H - 34, lo = 2, hi = 8, top = s.top * 1.35, X = p => L + (p - lo) / (hi - lo) * (R - L), Y = b => B - Math.min(b, top) / top * (B - T);
    const text = (v, px, py, col, al) => { x.fillStyle = col; x.font = '12px system-ui,sans-serif'; x.textAlign = al || 'left'; x.fillText(v, px, py); };
    text(tr('bxT'), 10, 18, '#d5dfeb');
    [0, 0.5, 1].forEach(f => { const y = Y(s.top * f); x.strokeStyle = '#2c3b50'; x.lineWidth = 1; x.beginPath(); x.moveTo(L, y); x.lineTo(R, y); x.stroke(); text(f ? sig(s.top * f) : '0', L - 6, y + 4, '#9aaabd', 'right'); });
    for (let p = lo; p <= hi; p++) text((p === hi ? 'pH ' : '') + p, X(p), B + 18, '#9aaabd', p === hi ? 'right' : 'center');
    x.setLineDash([4, 4]); x.strokeStyle = '#7ee2a8'; x.beginPath(); x.moveTo(X(PKA), T); x.lineTo(X(PKA), B); x.stroke(); x.setLineDash([]); text(tr('bxP') + ' ' + PKA, X(PKA) + 5, T + 10, '#7ee2a8');
    x.save(); x.beginPath(); x.rect(L, T, R - L, B - T + 1); x.clip(); x.strokeStyle = '#67d7f9'; x.lineWidth = 2.5; x.beginPath(); for (let i = 0; i <= 240; i++) { const p = lo + i / 240 * (hi - lo); x[i ? 'lineTo' : 'moveTo'](X(p), B - beta(p, C) / top * (B - T)); } x.stroke(); x.restore();
    x.lineWidth = 2; x.strokeStyle = '#ffb454'; x.beginPath(); x.arc(X(s.hh), Y(beta(s.hh, C)), 7, 0, 7); x.stroke(); x.fillStyle = '#ffb454'; x.beginPath(); x.arc(X(s.pH), Y(s.beta), 5, 0, 7); x.fill();
    const rs = r >= 9.5 ? r.toFixed(0) : r >= 0.95 ? r.toFixed(1) : r.toFixed(r < 0.1 ? 3 : 2); $('bx-r-val').textContent = rs; $('bx-c-val').textContent = sig(C);
    $('bx-ro').textContent = tr('bxRo', { r: rs, c: sig(C), ph: s.pH.toFixed(2), hh: s.hh.toFixed(2), b: sig(s.beta), s: Math.round(s.beta / s.top * 100), a: sig(s.acid), k: sig(s.base) });
  }
  document.addEventListener('DOMContentLoaded', () => { ['bx-r', 'bx-c'].forEach(id => $(id).addEventListener('input', draw)); addEventListener('buffer-lang-change', draw); addEventListener('resize', draw); draw(); });
})();
