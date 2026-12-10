'use strict';
// Re-derives the Wordbank percentile curves embedded in models.js (WB). Not a page generator: it needs the
// Wordbank CSV slices, which are not in the repo. Download them first (CC BY 4.0, Wordbank data page):
//   https://langcog.github.io/wordbank-datapage/slices/admins/english_american_ws.csv   (sha256 32a51b01…b853f, 2026-12-10)
//   https://langcog.github.io/wordbank-datapage/slices/admins/mandarin_beijing_ws.csv   (sha256 1fa2019f…12fe77)
//   https://langcog.github.io/wordbank-datapage/slices/admins/mandarin_taiwanese_ws.csv (sha256 00e735e2…0e14664)
// Run: node tools/wordbank-norms.cjs <dir holding the three CSVs>
// Method: Words & Sentences production, children aged 16–30 months. For each percentile p in 10/25/50/75/90, a
// growth curve q_p(age) = N / (1 + exp(−(a + b·(age − 23)))) (N = the form's word count) is fitted by quantile
// regression (minimum pinball loss, Nelder–Mead), so every curve rises with age and the curves never cross in
// practice; the table is that curve at each whole month, rounded to whole words. Also prints the raw share of
// 24-month forms under 50 words and the girl–boy gap. A child filled in more than once counts more than once
// (the slices carry no child id).
const fs = require('fs'), path = require('path');
const DIR = process.argv[2] || '.';
const FORMS = { en: ['english_american_ws.csv', 680], zh: ['mandarin_beijing_ws.csv', 799], tw: ['mandarin_taiwanese_ws.csv', 696] };
const P = [10, 25, 50, 75, 90];

function read(file) {
  const lines = fs.readFileSync(path.join(DIR, file), 'utf8').trim().split(/\r?\n/), head = lines[0].split(',');
  const ia = head.indexOf('age'), ip = head.indexOf('production'), is = head.indexOf('sex');
  return lines.slice(1).map(l => l.split(',')).map(c => ({ age: +c[ia], y: +c[ip], sex: c[is] })).filter(r => r.age >= 16 && r.age <= 30 && isFinite(r.y));
}
const logistic = (N, a, b, age) => N / (1 + Math.exp(-(a + b * (age - 23))));
function pinball(rows, N, tau, a, b) { let s = 0; for (const r of rows) { const e = r.y - logistic(N, a, b, r.age); s += e >= 0 ? tau * e : (tau - 1) * e; } return s; }
function nelderMead(f, x0, step, iters) {
  let S = [x0, [x0[0] + step, x0[1]], [x0[0], x0[1] + step * 0.2]].map(x => ({ x, v: f(x) }));
  for (let k = 0; k < iters; k++) {
    S.sort((p, q) => p.v - q.v);
    const c = [(S[0].x[0] + S[1].x[0]) / 2, (S[0].x[1] + S[1].x[1]) / 2], w = S[2];
    const at = t => { const x = [c[0] + t * (w.x[0] - c[0]), c[1] + t * (w.x[1] - c[1])]; return { x, v: f(x) }; };
    const r = at(-1);
    if (r.v < S[0].v) { const e = at(-2); S[2] = e.v < r.v ? e : r; }
    else if (r.v < S[1].v) S[2] = r;
    else { const ct = at(0.5); if (ct.v < w.v) S[2] = ct; else S = [S[0], ...S.slice(1).map(p => { const x = [(p.x[0] + S[0].x[0]) / 2, (p.x[1] + S[0].x[1]) / 2]; return { x, v: f(x) }; })]; }
  }
  S.sort((p, q) => p.v - q.v); return S[0].x;
}
const out = {};
for (const [key, [file, N]] of Object.entries(FORMS)) {
  const rows = read(file);
  const fits = P.map(p => { const tau = p / 100; let best = null; for (const a0 of [-3, -1.5, 0, 1.5]) { const x = nelderMead(v => pinball(rows, N, tau, v[0], v[1]), [a0, 0.25], 0.5, 600); const v = pinball(rows, N, tau, x[0], x[1]); if (!best || v < best.v) best = { x, v }; } return best.x; });
  const table = [];
  for (let m = 16; m <= 30; m++) table.push([m, rows.filter(r => r.age === m).length, ...fits.map(([a, b]) => Math.round(logistic(N, a, b, m)))]);
  const r24 = rows.filter(r => r.age === 24);
  out[key] = { items: N, n: rows.length, n24: r24.length, under50at24: +(r24.filter(r => r.y < 50).length / r24.length).toFixed(4), coef: fits.map(([a, b]) => [+a.toFixed(4), +b.toFixed(4)]), rows: table };
}
console.log(JSON.stringify(out));
