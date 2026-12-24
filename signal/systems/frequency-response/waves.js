'use strict';
// Two waveform views: what unequal delay does on its own (step 4), and what the chosen filter does to a wave (step 6).
// The idea of the first comes from the former Claude Code edition (claude-opus-5-5); written here by claude-opus-5-6, 2026-12-24.
(function () {
  const TAU = 2 * Math.PI, FC = 1000;
  const lag = f => Math.atan(f / FC) / (TAU * f), gain = f => 1 / Math.hypot(1, f / FC);
  // share of the output (root mean square) by which it differs from "both sines equally late"
  function twoTone(f1) {
    const a = gain(f1), b = gain(3 * f1) / 3, d1 = lag(f1), d3 = lag(3 * f1), at = (u, equal) => a * Math.sin(TAU * f1 * (u - d1)) + b * Math.sin(TAU * 3 * f1 * (u - (equal ? d1 : d3)));
    return { d1, d3, input: u => Math.sin(TAU * f1 * u) + Math.sin(TAU * 3 * f1 * u) / 3, real: u => at(u, false), equal: u => at(u, true), miss: 2 * b * Math.abs(Math.sin(TAU * 3 * f1 * (d1 - d3) / 2)) / Math.hypot(a, b) };
  }
  // amplitude and phase of a filter of the design bench at frequency f
  function answer(tool, prm, f) {
    if (tool !== 'ma') { const n = { rc1: 1, rc2: 2, rc4: 4 }[tool]; return [Math.pow(1 / Math.hypot(1, f / prm.fc), n), -n * Math.atan(f / prm.fc)]; }
    let re = 0, im = 0; for (let k = 0; k < prm.M; k++) { re += Math.cos(TAU * f * k / 4000) / prm.M; im -= Math.sin(TAU * f * k / 4000) / prm.M; } return [Math.hypot(re, im), Math.atan2(im, re)];
  }
  if (typeof module !== 'undefined' && module.exports) { module.exports = { twoTone, answer, lag, gain }; return; }
  const curve = (P, T, fn, col, w, dash) => { const p = []; for (let i = 0; i <= 400; i++) p.push([P.X(T * i / 400), P.Y(fn(T * i / 400))]); clipTo(P.ctx, P.R, () => drawCurve(P.ctx, p, col, w, dash)); };
  function phase() {
    const f = Math.round(Math.pow(10, +$('s4p-f').value)), r = twoTone(f), T = 2 / f, ms = s => fmtS(s * 1000, 3);
    $('s4p-v').textContent = f + ' Hz';
    const P = plotFrame($('s4p-wave'), { xLo: 0, xHi: T, yLo: -1.15, yHi: 1.15, xTicks: [0, 1, 2, 3, 4].map(k => [T * k / 4, k ? fmtS(T * k / 4 * 1000, T < 0.008 ? 2 : 1) + (k === 4 ? ' ms' : '') : '0']), yTicks: [[-1, '−1'], [0, '0'], [1, '1']], legend: [[t('cv4In'), '#9aa7b8'], [t('cv4pRef'), '#7ee2a8'], [t('cv4pOut'), '#ffb454']] });
    curve(P, T, r.input, 'rgba(154,167,184,0.6)', 1.3); curve(P, T, r.real, '#ffb454', 2.4); curve(P, T, r.equal, '#7ee2a8', 1.8, [5, 4]);
    $('s4p-ro').textContent = t('s4pro', { f, a: ms(r.d1), b: ms(r.d3), m: r.miss < 0.001 ? '<0.1%' : fmtS(r.miss * 100, 1) + '%' });
  }
  function bench() {
    const prm = s6prm(), A = answer(s6.tool, prm, 50), B = answer(s6.tool, prm, 500), T = 0.02;
    const P = plotFrame($('s6-wave'), { xLo: 0, xHi: T, yLo: -1.6, yHi: 1.6, xTicks: [[0, '0'], [0.005, '5'], [0.01, '10'], [0.015, '15'], [T, '20 ms']], yTicks: [[-1, '−1'], [0, '0'], [1, '1']], legend: [[t('cv6in'), '#9aa7b8'], [t('cv6out'), '#6ee7ff']] });
    curve(P, T, u => Math.sin(TAU * 50 * u) + 0.5 * Math.sin(TAU * 500 * u), 'rgba(154,167,184,0.7)', 1.3);
    curve(P, T, u => A[0] * Math.sin(TAU * 50 * u + A[1]) + 0.5 * B[0] * Math.sin(TAU * 500 * u + B[1]), '#6ee7ff', 2.3);
  }
  window.drawBenchWave = bench;
  document.addEventListener('DOMContentLoaded', () => { ctxOf('s4p-wave'); ctxOf('s6-wave'); $('s4p-f').addEventListener('input', phase); phase(); bench(); onLangRefresh(phase); onRefit(phase); });
})();
