'use strict';
// Q against K after repeated additions, and the balance measured at chosen temperatures
// (ideas from the former Claude Code edition by claude-opus-5-5; written for this page by claude-opus-5-6, 2026-12-24).
(function () {
  const PF = 0.02, PR = 0.03, K0 = PF / PR, RUN = 120;
  const step = s => { const f = PF * s.a, r = PR * s.b; return { a: s.a - f + r, b: s.b + f - r }; }, Q = s => s.b / s.a;
  const start = () => ({ a: 144, b: 96 });
  function push(s, who) { const q0 = Q(s); let v = who === 'A' ? { a: s.a + 30, b: s.b } : { a: s.a, b: s.b + 30 }; const q1 = Q(v), path = [q1]; for (let i = 0; i < RUN; i++) { v = step(v); path.push(Q(v)); } return { q0, q1, path, end: v }; }
  const fast = (E, T) => Math.exp(E * 1000 / 8.314 * (1 / 300 - 1 / T)), probs = T => [PF * fast(30, T), PR * fast(20, T)], KT = T => probs(T)[0] / probs(T)[1], share = T => KT(T) / (1 + KT(T));
  // one run of 240 particles; mean share of B over the frames after it has settled
  function measure(T) { const [pf, pr] = probs(T), n = 240, on = new Uint8Array(n); let h = 77 + T * 131, sum = 0, c = 0; const rnd = () => { h = (Math.imul(h ^ (h >>> 15), 2246822519) + 0x6D2B79F5) >>> 0; const v = Math.imul(h ^ (h >>> 13), 3266489917) >>> 0; return ((v ^ (v >>> 16)) >>> 0) / 4294967296; };
    for (let f = 0; f < 700; f++) { let b = 0; for (let i = 0; i < n; i++) { const u = rnd(); if (on[i]) { if (u < pr) on[i] = 0; } else if (u < pf) on[i] = 1; b += on[i]; } if (f >= 250) { sum += b / n; c++; } } return sum / c; }
  const API = { K0, push, start, Q, KT, share, measure };
  if (typeof module !== 'undefined' && module.exports) { module.exports = API; return; }
  const $ = id => document.getElementById(id), say = (x, s, a, b, col, al) => { x.fillStyle = col; x.font = '12px system-ui'; x.textAlign = al || 'left'; x.fillText(s, a, b); }, ln = (x, a, b, c, d, col, dash) => { x.strokeStyle = col; x.lineWidth = 1.2; x.setLineDash(dash || []); x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); x.stroke(); x.setLineDash([]); };
  const fit = id => { const c = $(id), r = Math.min(3, devicePixelRatio || 1), w = Math.max(1, c.clientWidth), h = Number(c.dataset.cssH || (c.dataset.cssH = c.getAttribute('height'))); c.style.height = h + 'px'; c.width = Math.round(w * r); c.height = Math.round(h * r); const x = c.getContext('2d'); x.setTransform(r, 0, 0, r, 0, 0); return [x, w, h]; };
  let s, trace, last, shown, raf = 0; const done = new Map();
  const zero = () => { cancelAnimationFrame(raf); s = start(); trace = Array(41).fill(K0); last = null; shown = trace.length; };
  function drawQ() {
    const [x, w, h] = fit('qx-canvas'), L = 40, R = w - 12, T = 34, B = h - 28, N = 400, from = Math.max(0, trace.length - 1 - N), X = i => L + (i - from) / N * (R - L), Y = v => B - (v - 0.4) / 0.6 * (B - T);
    say(x, t('qxT'), 8, 18, '#9cabbc'); [0.4, 0.6, 0.8, 1].forEach(v => { ln(x, L, Y(v), R, Y(v), '#2b394b'); say(x, v.toFixed(1), L - 6, Y(v) + 4, '#9cabbc', 'right'); });
    ln(x, L, Y(K0), R, Y(K0), '#ffb454', [5, 4]); x.strokeStyle = '#6ee7ff'; x.lineWidth = 2.5; x.beginPath(); for (let i = from; i < Math.min(shown, trace.length); i++) x[i === from ? 'moveTo' : 'lineTo'](X(i), Y(trace[i])); x.stroke();
    say(x, 'K = ' + K0.toFixed(2), R, Y(K0) + 16, '#ffb454', 'right');
    $('qx-ro').textContent = last ? t('qxRo', { w: last.who, q0: last.q0.toFixed(2), q1: last.q1.toFixed(2), s: t(last.q1 < K0 ? 'qxLo' : 'qxHi'), d: last.who === 'A' ? 'B' : 'A', q2: Q(s).toFixed(2), a: Math.round(s.a), b: Math.round(s.b) }) : t('qxRo0', { a: 144, b: 96, q: K0.toFixed(2) });
  }
  function add(who) { cancelAnimationFrame(raf); if (s.a + s.b > 1100) zero(); const p = push(s, who); last = { who, q0: p.q0, q1: p.q1 }; s = p.end; shown = trace.length; trace = trace.concat(p.path); if (matchMedia('(prefers-reduced-motion: reduce)').matches) { shown = trace.length; drawQ(); return; } const go = () => { shown += 2; drawQ(); if (shown < trace.length && !document.hidden) raf = requestAnimationFrame(go); else { shown = trace.length; drawQ(); } }; go(); }
  function drawM() {
    const T = +$('mt-t').value, [x, w, h] = fit('mt-canvas'), L = 40, R = w - 14, top = 34, B = h - 30, X = v => L + (v - 255) / 90 * (R - L), Y = v => B - (v - 0.2) / 0.4 * (B - top);
    say(x, t('mtT'), 8, 18, '#9cabbc'); [0.2, 0.3, 0.4, 0.5, 0.6].forEach(v => { ln(x, L, Y(v), R, Y(v), '#2b394b'); say(x, Math.round(v * 100), L - 6, Y(v) + 4, '#9cabbc', 'right'); }); [260, 280, 300, 320, 340].forEach(v => say(x, v + (v === 340 ? ' K' : ''), X(v), B + 18, '#9cabbc', 'center'));
    x.strokeStyle = '#6ee7ff'; x.lineWidth = 2; x.beginPath(); for (let v = 257; v <= 343; v++) x[v === 257 ? 'moveTo' : 'lineTo'](X(v), Y(share(v))); x.stroke(); ln(x, X(T), top, X(T), B, '#52667d', [4, 4]);
    done.forEach((m, v) => { x.fillStyle = '#ffb454'; x.beginPath(); x.arc(X(v), Y(m), v === T ? 7 : 5, 0, 7); x.fill(); });
    $('mt-val').textContent = T + ' K'; const o = { t: T, k: KT(T).toFixed(2), p: (share(T) * 100).toFixed(1) }; $('mt-ro').textContent = done.has(T) ? t('mtRo', { ...o, m: (done.get(T) * 100).toFixed(1) }) : t('mtRo0', o);
  }
  zero(); const all = () => { drawQ(); drawM(); };
  $('qx-a').addEventListener('click', () => add('A')); $('qx-b').addEventListener('click', () => add('B')); $('qx-reset').addEventListener('click', () => { zero(); drawQ(); });
  $('mt-t').addEventListener('input', drawM); $('mt-go').addEventListener('click', () => { const T = +$('mt-t').value; done.set(T, measure(T)); drawM(); }); $('mt-reset').addEventListener('click', () => { done.clear(); drawM(); });
  onLangRefresh(all); addEventListener('resize', all); all();
})();
