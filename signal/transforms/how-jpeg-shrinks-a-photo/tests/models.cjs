'use strict';
// Checks the page's own JPEG coder against the formulas of the standard, a worked example published by Wallace, and node's zlib;
// then pins every number and every lab sentence. No packages needed. Run: node signal/transforms/how-jpeg-shrinks-a-photo/tests/models.cjs
// (tests/reference.cjs compares with jpeg-js and ffmpeg, tests/browser.cjs with Chromium.)
const path = require('path'), fs = require('fs'), vm = require('vm'), zlib = require('zlib');
const DIR = path.join(__dirname, '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const eq = (key, want) => ok('binding ' + key, B[key] === want, `${B[key]}, expected ${want}`);
let seed = 7; const rnd = () => (seed = (seed * 48271) % 2147483647) / 2147483647;

/* the transform against the double sum of T.81 A.3.3, written out here on its own */
const direct = b => { const o = []; for (let v = 0; v < 8; v++) for (let u = 0; u < 8; u++) { let s = 0; for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) s += b[y * 8 + x] * Math.cos((2 * x + 1) * u * Math.PI / 16) * Math.cos((2 * y + 1) * v * Math.PI / 16); o.push(s / 4 * (u ? 1 : Math.SQRT1_2) * (v ? 1 : Math.SQRT1_2)); } return o; };
for (let k = 0; k < 40; k++) { const b = Float64Array.from({ length: 64 }, () => Math.floor(rnd() * 256) - 128), a = M.fdct(b), d = direct(b), r = M.idct(a); near(`transform ${k}`, Math.max(...d.map((v, i) => Math.abs(v - a[i]))), 0, 2e-6); near(`there and back ${k}`, Math.max(...Array.from(r, (v, i) => Math.abs(v - b[i]))), 0, 1e-5); }
{ const f = M.fdct(new Float64Array(64).fill(37)); ok('a flat block leaves one number', near2(f[0], 296) && Array.from(f).slice(1).every(v => Math.abs(v) < 1e-5)); } function near2(a, b) { return Math.abs(a - b) < 1e-5; }

/* the tables: the standard's first row and corner, their sums, and the quality rule of libjpeg */
ok('table K.1', M.K1.slice(0, 8).join() === '16,11,10,16,24,40,51,61' && M.K1[63] === 99 && Math.max(...M.K1) === 121 && M.K1.length === 64); ok('table K.2', M.K2.slice(0, 4).join() === '17,18,24,47' && M.K2[63] === 99);
ok('quality 50 is the table itself', M.scaled(M.K1, 50).join() === M.K1.join()); ok('quality 75 halves it', M.scaled(M.K1, 75).every((v, i) => Math.abs(v - M.K1[i] / 2) <= 0.5)); ok('quality 100 is all ones', M.scaled(M.K1, 100).every(v => v === 1));
{ let v = 0, u = 0, up = true; const z = []; while (z.length < 64) { z.push(v * 8 + u); if (up) { if (u === 7) { v++; up = false; } else if (v === 0) { u++; up = false; } else { v--; u++; } } else { if (v === 7) { u++; up = true; } else if (u === 0) { v++; up = true; } else { v++; u--; } } } ok('zigzag walked step by step', z.join() === M.ZZ.join(), M.ZZ.join()); }

/* the codes: prefix-free, and Wallace's worked example (1991, section 7.3), bit for bit */
for (const [name, t] of Object.entries(M.CODE)) { const s = Object.values(t).map(c => M.bin(c.code, c.len)); ok(name + ' prefix-free', s.every((a, i) => s.every((b, j) => i === j || !b.startsWith(a)))); ok(name + ' size', s.length === (name.startsWith('dc') ? 12 : 162), s.length); }
{ const N = new Array(64).fill(0); N[0] = 15; [[2, -2], [3, -1], [4, -1], [5, -1], [8, -1]].forEach(([k, v]) => { N[M.ZZ[k]] = v; }); const s = M.symbols(N, 12, 'Y'); ok("Wallace's 31 bits", s.map(p => M.bin(p.code, p.len) + (p.n ? M.bin(M.extra(p.v, p.n), p.n) : '')).join('') === '0111111011010000000001110001010' && M.bitsOf(s) === 31, s.map(p => M.bin(p.code, p.len)).join(' ')); }

/* colour: grey stays grey, and there and back within a rounding */
for (let k = 0; k < 300; k++) { const c = [rnd(), rnd(), rnd()].map(v => Math.floor(v * 256)), y = M.toYCC(...c), r = M.toRGB(...y); ok('colour there and back', r.every((v, i) => Math.abs(v - c[i]) <= 2), c + ' ' + r); } ok('grey has no colour', M.toYCC(90, 90, 90).slice(1).every(v => Math.abs(v - 128) < 1e-6));

/* PNG: chunk, filter, zlib, all here; the page's constants must match what this makes (zlib versions may differ by a few bytes) */
const pngSize = p => { const w = p.w, st = w * 3, px = p.d, paeth = (a, b, c) => { const q = a + b - c, x = Math.abs(q - a), y = Math.abs(q - b), z = Math.abs(q - c); return x <= y && x <= z ? a : y <= z ? b : c; }; let best = Infinity;
  for (let mode = 0; mode < 6; mode++) { const rows = []; for (let y = 0; y < p.h; y++) { const at = (x, r) => x < 0 || r < 0 ? 0 : px[r * st + x], f = [0, 1, 2, 3, 4].map(t => Buffer.from(Array.from({ length: st }, (_, x) => { const v = at(x, y), a = at(x - 3, y), b = at(x, y - 1), c = at(x < 3 ? -1 : x - 3, y - 1); return (v - (t === 0 ? 0 : t === 1 ? a : t === 2 ? b : t === 3 ? a + b >> 1 : paeth(a, b, c))) & 255; }))); let t = mode; if (mode === 5) { const cost = f.map(r => r.reduce((s, v) => s + (v < 128 ? v : 256 - v), 0)); t = cost.indexOf(Math.min(...cost)); } rows.push(Buffer.from([t]), f[t]); } best = Math.min(best, 57 + 12 - 12 + zlib.deflateSync(Buffer.concat(rows), { level: 9 }).length); } return best; };
for (const k of ['photo', 'drawing', 'text']) { const s = pngSize(M.picture(k)); ok(`PNG of ${k}`, Math.abs(s - M.PNG[k]) <= Math.max(12, M.PNG[k] * 0.01), `${s} / ${M.PNG[k]}`); }

/* numbers in the prose */
eq('ch1.nums', '36,000,000'); eq('ch1.mb', '36'); eq('ch1.lo', '2.25'); eq('ch1.hi', '3'); ok('halved colour is 18 MB', M.raw(2) === 18e6); eq('ch1.raw', '36,864'); eq('ch1.jpg', '3,022'); eq('ch1.times', '12'); eq('ch1.png', '23,898');
eq('ch2.p4', '6.7'); eq('ch2.p8', '5.2'); eq('ch2.p16', '5.1'); eq('ch2.d8', '7.7'); eq('ch2.d32', '15.2');
eq('ch4.sky', '3'); eq('ch4.boat', '18'); eq('ch4.letter', '43'); eq('ch4.skym', '2.9'); ok('average brightness in steps of 2 levels', M.K1[0] / 8 === 2);
{ const d = M.divide('boat', 1); ok('figure 4', Math.round(d.S[1]) === 100 && d.Q[1] === 11 && d.N[1] * 11 === 99 && Math.round(d.S[5]) === 18 && d.Q[5] === 40 && d.N[5] === 0, `${d.S[1]} ${d.S[5]}`); }
eq('ch5.full', '3,812'); eq('ch5.col', '3,022'); eq('ch5.colp', '21'); eq('ch5.le1', '3.1'); eq('ch5.le2', '6.8'); eq('ch5.mm', '0.4'); near('stripe width by the small-angle rule', M.stripe(300), 300 * Math.PI / 180 / 12, 0.001);
ok('halving brightness saves more', M.encode(M.picture('photo'), { q: 75, ys: 2 }).size < M.encode(M.picture('photo'), { q: 75, cs: 2 }).size);
eq('ch6.sky', '23'); eq('ch6.boat', '111'); eq('ch6.letter', '228'); eq('ch6.x', '22');
{ const s = M.symbols(M.divide('sky', 1).N, 0, 'Y'); ok('figure 7', s.map(p => `${p.kind},${p.run},${p.v}`).join(' ') === 'dc,0,4 ac,1,-1 ac,5,1 eob,55,0', s.map(p => `${p.kind},${p.run},${p.v}`).join(' ')); }
{ const R = require(path.join(DIR, 'tools/diagrams.cjs')).RING.out; ok('figure 8', R.join() === '193,212,225,205,155,97,54,35', R.join()); const zh = Z['dg.ring.aria'], en = E['dg.ring.aria']; ok('figure 8 in words', R.every(v => zh.includes(v) && en.includes(v))); }
eq('ch8.m1', '7.4'); eq('ch8.o2', '8.0'); eq('ch8.e30', '16.8'); eq('ch8.c1', '6.8'); eq('ch8.c30', '7.2'); eq('ch8.ce30', '15.1'); eq('ch8.t1', '8.6'); eq('ch8.t30', '10.7'); eq('ch8.tn', '11'); eq('ch8.s1', '4.8'); eq('ch8.s30', '10.0'); eq('ch8.j1', '5.2'); eq('ch8.j30', '11.6');
eq('ch9.pj', '3,022'); eq('ch9.dp', '619'); eq('ch9.dj', '2,962'); eq('ch9.tp', '714'); eq('ch9.tj', '4,810'); eq('ch9.px', '8'); eq('ch9.dx', '4.8'); eq('ch9.tx', '6.7');
for (const k of ['photo', 'drawing', 'text']) { const e = M.encode(M.picture(k), { q: 75, cs: 2 }); ok('about 600 bytes of header and tables', e.head > 580 && e.head < 640, e.head); ok('file begins and ends as it must', e.bytes[0] === 255 && e.bytes[1] === 216 && e.bytes[e.size - 2] === 255 && e.bytes[e.size - 1] === 217); }

/* lab 1: every state of the presets */
for (const k of ['slope', 'edge', 'boat']) { const S = M.startOf(k); let last = 1e9; for (const m of [1, 3, 6, 10, 20, 40, 64]) { const b = M.build(S, m); ok(`${k} ${m} not clipped`, !b.clip); ok(`${k} ${m} taken apart again`, b.back < 5, b.back); last = b.miss; } ok(k + ' complete', last === 0); }
{ const S = new Array(64).fill(0); S[1] = 600; S[8] = 600; ok('too much is clipped and does not come back', M.build(S).clip && M.build(S).back > 5); ok('empty is mid-grey', M.build(new Array(64).fill(0)).dots.every(v => v === 128)); ok('slope: the first pattern alone is not in use', M.build(M.startOf('slope'), 1).used === 0); }
/* lab 2: the sentences at every setting */
{ const seen = new Set(); for (const k of Object.keys(M.BLOCKS)) { let last = 65, err = -1; for (const f of [0.25, 0.5, 1, 2, 4, 8, 16]) { const d = M.divide(k, f); ok(`${k} ${f}: no more numbers than before`, d.left <= last); last = d.left; ok(`${k} ${f}: error`, d.mean >= err * 0.9, `${d.mean} ${err}`); err = d.mean; seen.add(!d.left ? 'zero' : d.left === 1 && d.N[0] ? 'one' : d.left <= 12 ? 'few' : d.left <= 32 ? 'some' : 'many'); if (d.left === 1 && d.N[0]) ok('one flat shade', new Set(d.r).size === 1); } } console.log('lab 2 sentences seen:', [...seen].join(' ')); }
/* lab 3: colour alone leaves brightness alone (within 0.4 of a level), and coarser is never bigger */
for (const k of ['photo', 'drawing', 'text']) { const p = M.picture(k), S = (ys, cs) => { const e = M.encode(p, { q: 75, ys, cs }); return [e.size, M.lumaError(p, M.rebuild(e.an))]; }, base = S(1, 1); for (const c of [2, 4]) { const [s, l] = S(1, c), [s2, l2] = S(c, 1); ok(`${k} colour ${c}`, s < base[0] && Math.abs(l - base[1]) < 0.4, l - base[1]); ok(`${k} brightness ${c}`, s2 < base[0] && l2 > base[1] * 2, l2); } }
/* lab 4: the pieces cover all 64 numbers and give them back */
for (const k of Object.keys(M.BLOCKS)) { const N = M.divide(k, 1).N, s = M.symbols(N, 0, 'Y'), a = [s[0].v]; for (const p of s.slice(1)) { if (p.kind === 'zrl') a.push(...new Array(16).fill(0)); else if (p.kind === 'eob') { ok(`${k} end counts the rest`, a.length + p.run === 64); while (a.length < 64) a.push(0); } else { a.push(...new Array(p.run).fill(0), p.v); ok(`${k} place`, a.length - 1 === p.k); } } ok(`${k} read back`, a.length === 64 && a.every((v, i) => v === N[M.ZZ[i]])); ok(`${k} 512`, M.bitsOf(s) < 512); }
/* lab 5: what the sentences claim, at every one of the thirty saves */
{
  const C = Object.fromEntries(['same', 'sixteen', 'once', 'each', 'turn'].map(m => [m, M.chain(M.picture('photo'), m)])), m = k => C[k].map(r => r.mean);
  ok('nothing changed: settles', C.same.slice(5).every(r => r.changed === 0) && Math.max(...m('same')) - m('same')[0] < 0.05); ok('sixteen: nearly free', C.sixteen[1].changed < 0.01 && C.sixteen.slice(5).every(r => r.changed === 0));
  ok('once: one step', m('once')[1] - m('once')[0] > 0.4 && Math.max(...m('once')) - m('once')[1] < 0.05 && C.once.slice(10).every(r => r.changed === 0)); ok('almost: small and shrinking', ['same', 'sixteen', 'once'].every(k => C[k].slice(2).every(r => r.changed < 0.02)));
  ok('each: keeps growing', C.each.every((r, i) => i < 5 || r.mean > C.each[i - 5].mean) && C.each.slice(1).every(r => r.changed > 0.9 && r.mean > m('each')[0])); ok('turn: always worse than the first', C.turn.slice(1).every(r => r.mean > m('turn')[0]) && C.turn.some((r, i) => i > 1 && r.mean < C.turn[i - 1].mean));
}
/* the text picture, saved again with nothing changed: it loses more before it settles, and the cutting off at 0 and 255 is why (the same loop without it, written out here) */
{
  const t = M.again('text'), l = M.again('photo'); ok('text: loses more, then settles', t.mean > t.first * 1.2 && t.stop > 5 && t.stop < 20, JSON.stringify(t)); ok('lake: settles almost at once', l.mean - l.first < 0.05 && l.stop <= 5, JSON.stringify(l));
  const p = M.picture('text'), W = p.w, H = p.h, r = Math.round, Q = [M.scaled(M.K1, 75), M.scaled(M.K2, 75)];
  const free = d => { const L = [new Float64Array(W * H), new Float64Array(W * H), new Float64Array(W * H)]; for (let i = 0; i < W * H; i++) { const [a, b, c] = [d[i * 3], d[i * 3 + 1], d[i * 3 + 2]]; L[0][i] = r(0.299 * a + 0.587 * b + 0.114 * c); L[1][i] = r(-0.1687 * a - 0.3313 * b + 0.5 * c + 128); L[2][i] = r(0.5 * a - 0.4187 * b - 0.0813 * c + 128); }
    const O = L.map((P, j) => { const f = j ? 2 : 1, w = W / f, h = H / f, S = new Float64Array(w * h), R = new Float64Array(w * h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let s = 0; for (let m = 0; m < f; m++) for (let k = 0; k < f; k++) s += P[(y * f + m) * W + x * f + k]; S[y * w + x] = r(s / (f * f)) - 128; } for (let v = 0; v < h; v += 8) for (let u = 0; u < w; u += 8) { const b = new Float64Array(64); for (let k = 0; k < 64; k++) b[k] = S[(v + (k >> 3)) * w + u + (k & 7)]; const o = M.idct(M.dequantise(M.quantise(M.fdct(b), Q[j ? 1 : 0]), Q[j ? 1 : 0])); for (let k = 0; k < 64; k++) R[(v + (k >> 3)) * w + u + (k & 7)] = r(o[k] + 128); } return (x, y) => R[Math.floor(y / f) * w + Math.floor(x / f)]; });
    const o = new Float64Array(W * H * 3); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const [a, b, c] = O.map(g => g(x, y)), i = (y * W + x) * 3; o[i] = r(a + 1.402 * (c - 128)); o[i + 1] = r(a - 0.34414 * (b - 128) - 0.71414 * (c - 128)); o[i + 2] = r(a + 1.772 * (b - 128)); } return o; };
  let cur = free(p.d), moved = 0; for (let g = 2; g <= 10; g++) { const nx = free(cur); if (nx.some((v, i) => v !== cur[i])) moved++; cur = nx; } ok('text without cutting off: nothing changes from the second save on', moved === 0, moved);
}
/* lab 6: which file is smaller, at every quality */
for (const [k, win] of [['photo', true], ['drawing', false], ['text', false]]) for (let q = 10; q <= 95; q += 5) ok(`${k} ${q}`, (M.encode(M.picture(k), { q, cs: 2 }).size < M.PNG[k]) === win);

/* copy: same keys, no leftover placeholders, literal keys exist */
const keys = o => Object.keys(o).filter(k => !k.startsWith('site.')).sort().join();
ok('same keys', keys(Z) === keys(E), Object.keys(Z).filter(k => !(k in E)).concat(Object.keys(E).filter(k => !(k in Z))).join());
for (const [l, T] of [['zh', Z], ['en', E]]) for (const [k, v] of Object.entries(T)) ok(`${l} ${k} bound`, !/\{=|NaN|undefined|Infinity/.test(v), v);
const holes = s => [...new Set(s.match(/\{\w+\}/g) || [])].sort().join(); for (const k of Object.keys(Z)) if (E[k] != null && !k.startsWith('site.')) ok('placeholders ' + k, holes(Z[k]) === holes(E[k]), holes(Z[k]) + ' / ' + holes(E[k]));
ok('no CJK in English', !Object.entries(E).some(([, v]) => /[\u3400-\u9fff]/.test(v)));
const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8'), html = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8'), R = fs.existsSync(path.join(DIR, 'REGISTRY.json')) ? JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')) : null;
for (const [, k] of app.matchAll(/\bt\('([\w.]+)'[,)]/g)) ok('key ' + k, Z[k] != null); for (const [, id] of app.matchAll(/(?:\$|put|putHTML)\('#(\w+)'/g)) ok('id ' + id, html.includes(`id="${id}"`));
ok('nothing is fetched or uploaded', !/fetch\(|XMLHttpRequest|type="file"|<img|new Image|sendBeacon|https?:/.test(app) && !/type="file"/.test(html));
if (R) { ok('title matches', R.title.zh === Z['doc.title'] && R.title.en === E['doc.title'], R.title.en); ok('description matches', R.desc.zh === Z['doc.desc'] && R.desc.en === E['doc.desc']); for (const c of R.concepts) ok('anchor ' + c.anchor, html.includes(`id="${c.anchor.slice(1)}"`)); } else ok('REGISTRY.json', false);
ok('English description length', E['doc.desc'].length <= 160, E['doc.desc'].length); ok('held pages are not linked', !/how-cancer-starts|why-teeth-decay|what-blood-pressure-means|why-food-goes-bad|how-kidneys-clean-blood|how-digestion-works/.test(html + JSON.stringify(R)));
ok('English ordinals fit the numbers', E['ch1.p3'] ? true : /12th of the size/.test(html + JSON.stringify(E)) && /22nd of that/.test(JSON.stringify(E)) && /an 8th of the size/.test(JSON.stringify(E)));
console.log(`${n - fails}/${n} checks passed`); process.exit(fails ? 1 : 0);
