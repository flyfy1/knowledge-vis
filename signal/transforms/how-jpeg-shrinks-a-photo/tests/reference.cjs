'use strict';
// The page's encoder against programs that share no code with it. Needs the npm package jpeg-js (a separate JavaScript encoder and decoder); uses ffmpeg too when it is installed.
// Run: NODE_PATH=~/fast/integ-life/integ-games/node_modules node signal/transforms/how-jpeg-shrinks-a-photo/tests/reference.cjs
// (tests/browser.cjs repeats the decoding with Chromium, a third decoder.)
const path = require('path'), fs = require('fs'), os = require('os'), cp = require('child_process');
const M = require(path.join(__dirname, '..', 'models.js'));
let jpeg; try { jpeg = require('jpeg-js'); } catch (e) { console.log('SKIPPED: jpeg-js is not on NODE_PATH'); process.exit(0); }
let n = 0, fails = 0; const ok = (name, c, info) => { n++; if (!c) { fails++; console.error('FAIL ' + name + (info != null ? ': ' + info : '')); } };
const rgba = p => { const d = Buffer.alloc(p.w * p.h * 4, 255); for (let i = 0; i < p.w * p.h; i++) for (let j = 0; j < 3; j++) d[i * 4 + j] = p.d[i * 3 + j]; return { width: p.w, height: p.h, data: d }; };
const rgb = q => { const d = new Uint8Array(q.width * q.height * 3); for (let i = 0; i < q.width * q.height; i++) for (let j = 0; j < 3; j++) d[i * 3 + j] = q.data[i * 4 + j]; return { w: q.width, h: q.height, d }; };
const scan = b => { let i = 2; while (b[i + 1] !== 0xDA) i += 2 + b[i + 2] * 256 + b[i + 3]; return b.subarray(i + 2 + b[i + 2] * 256 + b[i + 3]); };
const odd = M.crop(M.picture('photo'), 0, 0, 101, 67), grey = p => { const d = new Uint8Array(p.d.length), y = M.luma(p); for (let i = 0; i < y.length; i++) d.fill(y[i], i * 3, i * 3 + 3); return { w: p.w, h: p.h, d }; };
const pics = [['photo', M.picture('photo')], ['drawing', M.picture('drawing')], ['text', M.picture('text')], ['photo cut to 101 x 67', odd]];

/* 1  decoding our files with jpeg-js: the same dots as our own reconstruction */
let worst = 0, sum = 0, files = 0;
for (const [name, p] of pics) for (const q of [10, 50, 75, 95]) for (const [ys, cs] of [[1, 1], [1, 2], [1, 4], [2, 1], [4, 1]]) {
  if (p.w % 32 && (ys > 1 || cs > 2)) continue; // the page uses 4 only on 128 x 96
  const e = M.encode(p, { q, ys, cs }), d = rgb(jpeg.decode(e.bytes, { useTArray: true, formatAsRGBA: true })), c = M.compare(M.rebuild(e.an), d); files++; worst = Math.max(worst, c.max); sum += c.mean;
  ok(`${name} q${q} ${ys}:${cs} size`, d.w === p.w && d.h === p.h); ok(`${name} q${q} ${ys}:${cs} dots`, c.max <= 4 && c.mean < 0.65, `${c.mean} / ${c.max}`);
}
console.log(`jpeg-js decodes ${files} of our files; difference from our own reconstruction: mean ${(sum / files).toFixed(3)}, largest ${worst} of 255 (jpeg-js cuts off the fraction where we round to the nearest)`);

/* 2  encoding the same grey picture with jpeg-js: the same scan, byte for byte */
// a small Huffman reader for one-scan files, used only here, to look into the files that jpeg-js writes
function read(sc, blocks) {
  let i = 0, buf = 0, n = 0; const bit = () => { if (!n) { buf = sc[i++]; if (buf === 255) i++; n = 8; } return buf >> --n & 1; }, inv = {}; for (const k in M.CODE) inv[k] = new Map(Object.entries(M.CODE[k]).map(([s, c]) => [c.len + ':' + c.code, +s]));
  const sym = k => { let c = 0; for (let l = 1; l < 17; l++) { c = c << 1 | bit(); const s = inv[k].get(l + ':' + c); if (s != null) return s; } throw new Error('bad code'); }, val = k => { if (!k) return 0; let v = 0; for (let j = 0; j < k; j++) v = v << 1 | bit(); return v < 1 << (k - 1) ? v - (1 << k) + 1 : v; };
  const pred = [0, 0, 0], out = [[], [], []]; for (let b = 0; b < blocks; b++) for (let j = 0; j < 3; j++) { const T = j ? 'C' : 'Y', N = new Array(64).fill(0); pred[j] += val(sym('dc' + T)); N[0] = pred[j]; for (let k = 1; k < 64; k++) { const s = sym('ac' + T); if (!s) break; k += s >> 4; if (s & 15) N[M.ZZ[k]] = val(s & 15); } out[j].push(N); } return out;
}
let same = 0, tot = 0, close = [], nums = 0, half = 0, other = 0;
for (const [name, p] of pics.slice(0, 3)) for (const q of [10, 25, 50, 75, 90]) {
  const a = Buffer.from(scan(Buffer.from(M.encode(grey(p), { q }).bytes))), b = Buffer.from(scan(jpeg.encode(rgba(grey(p)), q).data)); tot++; if (a.equals(b)) same++; const g = grey(p), an = M.analyse(g, { q }).comps[0], N = read(b, an.blocks.length)[0];
  an.blocks.forEach((B, i) => { const S = M.fdct(M.blockAt(g, i % an.bw, Math.floor(i / an.bw))); B.forEach((v, k) => { nums++; if (v !== N[i][k]) { const f = Math.abs(S[k] / an.Q[k]) % 1; if (Math.abs(f - 0.5) < 1e-5 && Math.abs(v - N[i][k]) === 1) half++; else other++; } }); });
  const c = M.encode(p, { q }), d = jpeg.encode(rgba(p), q).data; close.push(Math.abs(c.data - scan(d).length - 14) / c.data); // 14 bytes: our data count includes the header of the scan
}
ok('grey pictures: the same numbers, but for exact halves', other === 0 && half < nums / 200, `${half} / ${other} of ${nums}`); ok('colour scans within 2%', Math.max(...close) < 0.02, Math.max(...close));
console.log(`grey pictures: ${nums} quantised numbers compared with jpeg-js, ${half} differ, all of them exact halves rounded the other way, ${other} otherwise; ${same} of ${tot} scans identical byte for byte; colour pictures: length within ${(Math.max(...close) * 100).toFixed(1)}% (jpeg-js rounds its colour conversion differently)`);

/* 3  the layers themselves, decoded by ffmpeg without going through RGB */
if (cp.spawnSync('ffmpeg', ['-version']).status === 0) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'kgjpeg-')); let w3 = 0, k = 0;
  for (const [name, p] of pics.slice(0, 3)) for (const q of [25, 50, 90]) for (const cs of [1, 2]) {
    const f = path.join(dir, 'a.jpg'), g = path.join(dir, 'a.yuv'), e = M.encode(p, { q, cs }); fs.writeFileSync(f, e.bytes); const r = cp.spawnSync('ffmpeg', ['-v', 'error', '-y', '-idct', 'faani', '-i', f, '-f', 'rawvideo', '-pix_fmt', cs === 2 ? 'yuvj420p' : 'yuvj444p', g]); if (r.status) { ok('ffmpeg ' + name, false, String(r.stderr)); continue; }
    const y = fs.readFileSync(g); let off = 0, m = 0; e.an.comps.forEach(c => { c.blocks.forEach((N, i) => { const s = M.idct(M.dequantise(N, c.Q)), u = i % c.bw, v = Math.floor(i / c.bw); for (let a = 0; a < 64; a++) { const got = y[off + (v * 8 + (a >> 3)) * c.cw + u * 8 + (a & 7)], want = Math.min(255, Math.max(0, Math.round(s[a] + 128))); m = Math.max(m, Math.abs(got - want)); } }); off += c.cw * c.ch; });
    ok(`ffmpeg ${name} q${q} cs${cs}`, m <= 1 && off === y.length, m); w3 = Math.max(w3, m); k++;
  }
  fs.rmSync(dir, { recursive: true }); console.log(`ffmpeg decodes ${k} of our files; brightness and colour layers differ by at most ${w3} of 255`);
}

/* 4  saving again with jpeg-js doing every step (its own encoder and decoder, full colour). It cuts fractions off instead of rounding, so it never settles: the page says that settling needs careful rounding. */
{
  const saver = (p, o) => rgb(jpeg.decode(jpeg.encode(rgba(p), o.q).data, { useTArray: true, formatAsRGBA: true })), g = m => M.chain(M.picture('photo'), m, 30, 1, saver), s = g('same'), o = g('once'), e = g('each'), t = g('turn'), x = g('sixteen');
  const show = r => [1, 2, 3, 5, 10, 20, 30].map(i => r[i - 1].mean.toFixed(2)).join(' '); console.log('jpeg-js saving again, mean error after 1 2 3 5 10 20 30 saves:'); [['same', s], ['once', o], ['each', e], ['sixteen', x], ['turn', t]].forEach(([k, r]) => console.log('  ' + k.padEnd(8) + show(r)));
  ok('same: keeps drifting in this program', s[29].mean > 2 * s[0].mean && s[29].changed > 0.05, s[29].changed); ok('once: a step', o[1].mean > s[1].mean + 0.5); M.OUTSIDE.jpegjs.same.forEach((v, i) => ok('jpeg-js number quoted in chapter 8', Math.abs(s[[0, 9, 29][i]].mean - v) < 0.02, s[[0, 9, 29][i]].mean)); ok('each: keeps growing', e[29].mean > e[9].mean + 1 && e[9].mean > e[4].mean + 0.3 && e[29].mean > 2 * s[0].mean); ok('sixteen is like same', Math.abs(x[29].mean - s[29].mean) < 0.3);
}
/* 5  why jpeg-js drifts: the same layers, with the colours converted by rounding, settle at the second save */
{
  const cl = v => Math.min(255, Math.max(0, v)), saver = f => p => { const r = jpeg.decode(jpeg.encode(rgba(p), 75).data, { useTArray: true, colorTransform: false, formatAsRGBA: false }).data, d = new Uint8Array(p.w * p.h * 3); for (let i = 0; i < p.w * p.h; i++) { const [y, b, c] = [r[i * 3], r[i * 3 + 1] - 128, r[i * 3 + 2] - 128]; [y + 1.402 * c, y - 0.3441363 * b - 0.71413636 * c, y + 1.772 * b].forEach((v, k) => { d[i * 3 + k] = cl(f(v)); }); } return { w: p.w, h: p.h, d }; };
  const cut = M.chain(M.picture('photo'), 'same', 30, 1, saver(Math.floor)), round = M.chain(M.picture('photo'), 'same', 30, 1, saver(Math.round)); ok('cutting off by hand gives the same drift', Math.abs(cut[29].mean - M.OUTSIDE.jpegjs.same[2]) < 0.05, cut[29].mean); ok('with rounding it settles at once', round.slice(1).every(r => r.changed === 0), round[29].changed);
  console.log(`jpeg-js after 30 saves: ${cut[29].mean.toFixed(2)} with the fraction cut off, ${round[29].mean.toFixed(2)} with rounding (${round[0].mean.toFixed(2)} after the first save)`);
}

/* 6  sips, the converter of macOS, over PNG files; only on a Mac with ffmpeg. Measured on macOS 27.2.1; another version may give other numbers, and then the text needs them too. */
if (process.platform === 'darwin' && cp.spawnSync('ffmpeg', ['-version']).status === 0) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'kgsips-')), at = f => path.join(dir, f), run = (c, a) => { const r = cp.spawnSync(c, a); if (r.status) throw new Error(c + ' ' + r.stderr); };
  const saver = p => { fs.writeFileSync(at('a.rgb'), p.d); run('ffmpeg', ['-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', `${p.w}x${p.h}`, '-i', at('a.rgb'), at('a.png')]); run('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '75', at('a.png'), '--out', at('b.jpg')]); run('sips', ['-s', 'format', 'png', at('b.jpg'), '--out', at('b.png')]); run('ffmpeg', ['-v', 'error', '-y', '-i', at('b.png'), '-f', 'rawvideo', '-pix_fmt', 'rgb24', at('b.rgb')]); return { w: p.w, h: p.h, d: new Uint8Array(fs.readFileSync(at('b.rgb'))) }; };
  const s = M.chain(M.picture('photo'), 'same', 30, 1, saver); fs.rmSync(dir, { recursive: true }); ok('sips: still changing dots at the thirtieth save', s[29].changed > 0.02 && s[29].mean > 1.3 * s[0].mean, s[29].changed); M.OUTSIDE.sips.same.forEach((v, i) => ok('sips number quoted in chapter 8', Math.abs(s[[0, 9, 29][i]].mean - v) < 0.15, s[[0, 9, 29][i]].mean));
  console.log(`sips saving again, mean error after 1, 10, 30 saves: ${[1, 10, 30].map(g => s[g - 1].mean.toFixed(2)).join(' ')} (quoted: ${M.OUTSIDE.sips.same.join(' ')}); ${(s[29].changed * 100).toFixed(0)}% of the dots changed at the last save`);
}
console.log(`${n - fails}/${n} reference checks passed`); process.exit(fails ? 1 : 0);
