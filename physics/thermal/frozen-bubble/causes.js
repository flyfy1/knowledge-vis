'use strict';
// Two small experiments on the causes: surface pull along a warm spot, and latent heat warming the film
// (first written for the Claude Code edition by claude-opus-5-5, 2026-11-09; rebuilt here by claude-opus-5-6, 2026-12-24).
(function () {
  const BASE = -12, TM = -6.5, W = 0.22, DG = -0.15, MU = 0.9, START = [-0.75, -0.5, -0.3, -0.12, 0.05, 0.22, 0.4, 0.62, 0.8];
  const pull = T => 75.6 + DG * T; // water, mN/m
  const flow = (x, x0, d) => -MU * DG * d * (x - x0) / (W * W) * Math.exp(-((x - x0) ** 2) / (2 * W * W)); // toward the stronger pull
  function drift(x, x0, d, t) { const n = Math.round(t / 0.02); for (let i = 0; i < n; i++) { const k = flow(x, x0, d); x = Math.max(-0.97, Math.min(0.97, x + 0.02 * flow(x + 0.01 * k, x0, d))); } return x; }
  const stall = a => 4.18 * (TM - a) / 334, temp = (a, f) => Math.min(TM, a + f * 334 / 4.18);
  const API = { BASE, TM, START, pull, flow, drift, stall, temp };
  if (typeof module !== 'undefined' && module.exports) { module.exports = API; return; }
  const $ = id => document.getElementById(id), en = () => document.documentElement.lang.startsWith('en'), tr = (k, o) => { let s = STR[en() ? 'en' : 'zh'][k]; for (const p in o || {}) s = s.split('{' + p + '}').join(o[p]); return s; }, sg = v => String(v).replace('-', '−');
  function fit(id, h) { const c = $(id), r = Math.min(3, devicePixelRatio || 1), w = Math.max(230, c.clientWidth || 300); c.style.height = h + 'px'; c.width = Math.round(w * r); c.height = Math.round(h * r); const x = c.getContext('2d'); x.setTransform(r, 0, 0, r, 0, 0); x.fillStyle = '#0d1a22'; x.fillRect(0, 0, w, h); return [x, w, h]; }
  const say = (x, s, a, b, col, al) => { x.fillStyle = col; x.font = '12px system-ui,sans-serif'; x.textAlign = al || 'left'; x.fillText(s, a, b); };
  function strip() {
    const d = +$('mr-d').value, x0 = +$('mr-x').value, tm = +$('mr-t').value, [x, w, h] = fit('mr', 190), X = v => 10 + (v + 1) / 2 * (w - 20);
    $('mrDv').textContent = d + ' °C'; $('mrTv').textContent = tm.toFixed(1);
    x.fillStyle = '#16303c'; x.fillRect(10, 30, w - 20, 150);
    if (d) { const g = x.createLinearGradient(X(x0 - 0.55), 0, X(x0 + 0.55), 0); g.addColorStop(0, 'rgba(255,122,147,0)'); g.addColorStop(0.5, 'rgba(255,122,147,' + d * 0.12 + ')'); g.addColorStop(1, 'rgba(255,122,147,0)'); x.save(); x.beginPath(); x.rect(10, 30, w - 20, 150); x.clip(); x.fillStyle = g; x.fillRect(X(x0 - 0.55), 30, X(x0 + 0.55) - X(x0 - 0.55), 150); x.restore(); say(x, tr('mrSpot'), X(x0), 20, '#ff9db0', 'center'); }
    x.strokeStyle = x.fillStyle = '#ffb454'; x.lineWidth = 2;
    for (let i = 0; i < 12; i++) { const p = -0.92 + i * 0.167, u = flow(p, x0, d), len = Math.abs(u) * 14, s = Math.sign(u); if (len < 2) continue; const a = X(p) - s * len / 2, b = X(p) + s * len / 2; x.beginPath(); x.moveTo(a, 46); x.lineTo(b, 46); x.stroke(); x.beginPath(); x.moveTo(b + s * 3, 46); x.lineTo(b - s * 4, 42); x.lineTo(b - s * 4, 50); x.fill(); }
    let n = 0; START.forEach((p, i) => { const q = drift(p, x0, d, tm), y = 70 + i * 12; if (Math.abs(q - p) > 0.02) n++; x.strokeStyle = 'rgba(110,231,255,.6)'; x.beginPath(); x.moveTo(X(p), y); x.lineTo(X(q), y); x.stroke(); x.fillStyle = '#e6f7ff'; x.beginPath(); x.arc(X(q), y, 4.5, 0, 7); x.fill(); });
    $('mr-readout').textContent = d ? tr('mrRo', { t: sg(BASE + d), a: pull(BASE + d).toFixed(1), b: pull(BASE).toFixed(1), n }) : tr('mrRo0');
  }
  function heat() {
    const a = +$('lh-a').value, f = +$('lh-f').value / 100, [x, w, h] = fit('lh', 230), L = 42, R = w - 12, T = 34, B = h - 40, X = v => L + v / 0.4 * (R - L), Y = v => B - (v + 26) / 26 * (B - T), p = stall(a), now = temp(a, f);
    $('lhAv').textContent = sg(a) + ' °C'; $('lhFv').textContent = Math.round(f * 100) + '%'; say(x, tr('lhY'), 8, 18, '#cfe0e8'); say(x, tr('lhX'), R, h - 6, '#9fb4bf', 'right');
    [-25, -20, -15, -10, -5, 0].forEach(v => { x.strokeStyle = '#24404c'; x.lineWidth = 1; x.beginPath(); x.moveTo(L, Y(v)); x.lineTo(R, Y(v)); x.stroke(); say(x, sg(v), L - 6, Y(v) + 4, '#9fb4bf', 'right'); }); [0, 10, 20, 30, 40].forEach(v => say(x, v, X(v / 100), B + 16, '#9fb4bf', v === 40 ? 'right' : 'center'));
    x.setLineDash([5, 4]); x.strokeStyle = '#ffb454'; x.beginPath(); x.moveTo(L, Y(TM)); x.lineTo(R, Y(TM)); x.stroke(); x.setLineDash([]); say(x, tr('stopTm'), R, Y(TM) - 7, '#ffb454', 'right');
    x.strokeStyle = '#6ee7ff'; x.lineWidth = 2.6; x.beginPath(); x.moveTo(X(0), Y(a)); x.lineTo(X(p), Y(TM)); x.lineTo(X(0.4), Y(TM)); x.stroke(); x.fillStyle = '#ff7a93'; x.beginPath(); x.arc(X(f), Y(now), 6, 0, 7); x.fill();
    $('lh-readout').textContent = tr('lhRo', { a: sg(a), f: Math.round(f * 100), t: sg(now.toFixed(1)), s: tr(f < p ? 'lhUp' : 'lhFlat', { p: (p * 100).toFixed(1) }) });
  }
  const draw = () => { strip(); heat(); }; let run = 0;
  const stop = () => { cancelAnimationFrame(run); run = 0; };
  document.addEventListener('DOMContentLoaded', () => {
    ['mr-d', 'mr-x'].forEach(i => $(i).addEventListener('input', strip)); $('mr-t').addEventListener('input', () => { stop(); strip(); }); ['lh-a', 'lh-f'].forEach(i => $(i).addEventListener('input', heat));
    $('mr-go').addEventListener('click', () => { stop(); if (matchMedia('(prefers-reduced-motion: reduce)').matches) { $('mr-t').value = 6; strip(); return; } const t0 = performance.now(), f = now => { const v = Math.min(6, (now - t0) / 700); $('mr-t').value = v; strip(); run = v < 6 ? requestAnimationFrame(f) : 0; }; run = requestAnimationFrame(f); });
    new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] }); addEventListener('resize', draw); document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); }); draw();
  });
})();
