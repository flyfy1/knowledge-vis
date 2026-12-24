// Makes records.js (east–west, used by the page) and tests/records-ns.json (north–south, used only by the tests) from the two
// published files of Takai et al. (2016). Not a page generator: the raw files are not kept in the repository.
//   KTP: https://ndownloader.figshare.com/files/7101215   doi 10.6084/m9.figshare.c.3614981_D3.v1   CC BY 4.0
//   TVU: https://ndownloader.figshare.com/files/7101245   doi 10.6084/m9.figshare.c.3614981_D4.v1   CC BY 4.0
// Run: node tools/make-records.cjs <ktp.dat> <tvu.dat>
// Changes made to the data: mean of the first 3 s removed; response of the over-damped sensor divided out (h = 26, f0 = 3 Hz, as the
// authors give it); content below 0.02 Hz removed, full from 0.05 Hz; content above 20 Hz removed, full up to 15 Hz; 100 → 50 samples
// a second; rounded to 0.1 cm/s²; cut to the 80 s from 15 s to 95 s.
'use strict';
const fs = require('fs'), path = require('path'), DIR = path.join(__dirname, '..');
const N = 16384, dt = 0.01, w0 = 2 * Math.PI * 3, h = 26, T0 = 15, T1 = 95;
function fft(re, im, inv) {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) { let b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; } }
  for (let L = 2; L <= n; L <<= 1) for (let i = 0; i < n; i += L) for (let k = 0; k < L / 2; k++) {
    const a = 2 * Math.PI / L * (inv ? k : -k), c = Math.cos(a), s = Math.sin(a), p = i + k, q = p + L / 2, x = re[q] * c - im[q] * s, y = re[q] * s + im[q] * c;
    re[q] = re[p] - x; im[q] = im[p] - y; re[p] += x; im[p] += y;
  }
  if (inv) for (let i = 0; i < n; i++) { re[i] /= n; im[i] /= n; }
}
const ramp = (f, a, b) => (f <= a ? 0 : f >= b ? 1 : 0.5 - 0.5 * Math.cos(Math.PI * (f - a) / (b - a)));
function correct(a) {
  const re = new Float64Array(N), im = new Float64Array(N); a.forEach((x, i) => { re[i] = x; }); fft(re, im);
  for (let i = 0; i < N; i++) {
    const k = i <= N / 2 ? i : i - N, f = Math.abs(k) / (N * dt), w = 2 * Math.PI * k / (N * dt), g = ramp(f, 0.02, 0.05) * (1 - ramp(f, 15, 20));
    if (!k || !g) { re[i] = im[i] = 0; continue; }
    const y = (w * w - w0 * w0) / (2 * h * w0 * w), r = re[i], m = im[i]; re[i] = g * (r - m * y); im[i] = g * (m + r * y);
  }
  fft(re, im, true); return re;
}
function load(file) { return fs.readFileSync(file, 'utf8').split(/\r?\n/).map(l => l.trim().split(/[\s,]+/).map(Number)).filter(r => r.length >= 4 && r.every(isFinite)); }
const out = { ew: {}, ns: {} };
process.argv.slice(2, 4).forEach((file, s) => {
  const d = load(file);
  [['ns', 1], ['ew', 2]].forEach(([dir, j]) => {
    const m = d.slice(0, 300).reduce((q, r) => q + r[j], 0) / 300, a = correct(d.map(r => r[j] - m)), v = [];
    for (let i = Math.round(T0 / dt); i < Math.round(T1 / dt); i += 2) v.push(Math.round(a[i] * 10));
    out[dir][['ktp', 'tvu'][s]] = v;
  });
});
fs.writeFileSync(path.join(DIR, 'records.js'), `/* GENERATED once by tools/make-records.cjs from published data; do not edit.
   Ground acceleration, east–west, 25 April 2015 Gorkha (Nepal) earthquake, Mw 7.8, Kathmandu Valley: KTP on rock, TVU on lake sediment.
   Unit 0.1 cm/s², 50 samples a second, 80 s. Data: Takai N, Shigefuji M, Rajaure S, Bijukchhen S, Ichiyanagi M, Dhital MR, Sasatani T
   (2016), Earth Planets Space 68:10, doi 10.1186/s40623-016-0383-7, additional files 1 and 2, licence CC BY 4.0
   (https://creativecommons.org/licenses/by/4.0/). Changed: sensor response corrected, filtered, resampled, rounded and cut. */
(function (root, r) { if (typeof module === 'object' && module.exports) module.exports = r; else root.QuakeRecords = r; })(typeof self !== 'undefined' ? self : this,
${JSON.stringify({ dt: 0.02, unit: 0.001, ktp: out.ew.ktp, tvu: out.ew.tvu })});
`);
fs.writeFileSync(path.join(DIR, 'tests', 'records-ns.json'), JSON.stringify({ note: 'North–south parts of the same two records (Takai et al. 2016, CC BY 4.0), processed by tools/make-records.cjs; used only by tests/models.cjs.', dt: 0.02, unit: 0.001, ktp: out.ns.ktp, tvu: out.ns.tvu }) + '\n');
console.log('written', out.ew.ktp.length, 'samples per record');
