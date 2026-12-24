'use strict';
// Numbers and models of "How QR codes work". Usage: node tech/devices/how-qr-codes-work/tests/models.cjs
const fs = require('fs'), path = require('path'), DIR = path.join(__dirname, '..'), M = require(path.join(DIR, 'models.js'));
const fails = []; let n = 0; const ok = (c, m) => { n++; if (!c) fails.push(m); }, eq = (a, b, m) => ok(JSON.stringify(a) === JSON.stringify(b), `${m}: ${JSON.stringify(a)} != ${JSON.stringify(b)}`), near = (a, b, d, m) => ok(Math.abs(a - b) <= d, `${m}: ${a} != ${b}`);

// 1. the standard's worked example (ISO/IEC 18004:2006, Annex I.2): bits, 26 codewords, pattern 010, format squares
const iso = '00010000 00100000 00001100 01010110 01100001 10000000 11101100 00010001 11101100 00010001 11101100 00010001 11101100 00010001 11101100 00010001 10100101 00100100 11010100 11000001 11101101 00110110 11000111 10000111 00101100 01010101';
const ex = M.encode('01234567', { level: 'M' }); eq([ex.version, ex.words.map(w => w.toString(2).padStart(8, '0')).join(' '), ex.mask], [1, iso, 2], 'Annex I example');
eq(M.formatBits('M', 2), 0b101111001111100, 'Annex I format'); eq(M.formatBits('M', 5), 0b100000011001110, 'section 6.9.1 format example'); eq(M.versionBits(7), 0b000111110010010100, 'version 7 information');

// 2. the block table against the number of squares really free, table 9 rows and table 8 shares
for (let v = 1; v <= 40; v++) for (const l of M.LEVELS) { const p = M.plan(v, l); eq(p.seq.length, M.totalCodewords(v), `blocks fill version ${v}${l}`); ok(new Set(p.seq.map(String)).size === p.seq.length, `each place once ${v}${l}`); }
eq([1, 2, 3, 4, 5, 6, 7, 18, 19, 20, 21, 22, 23].map(M.totalCodewords), [26, 44, 70, 100, 134, 172, 196, 901, 991, 1085, 1156, 1258, 1364], 'table 9 totals');
eq([1, 2, 3].map(v => M.LEVELS.map(l => M.promise(v, l))), [[2, 4, 6, 8], [4, 8, 11, 14], [7, 13, 9, 11]], 'table 9 repair capacity r'); eq([M.promise(6, 'H') * M.BLOCKS.H[5], M.totalCodewords(6)], [56, 172], 'version 6-H example');

// 3. every version, level and pattern: write, read back; and the fixed parts survive every pattern
const R = M.rng(3); for (let v = 1; v <= 40; v++) for (const level of M.LEVELS) { const mask = Math.floor(R() * 8), text = ['20261224', 'QR $%*+:', 'é中🙂'][v % 3], q = M.encode(text, { level, version: v, mask }); if (!q) { ok(false, `fits ${v}${level}`); continue; } const r = M.read(q.grid, v); eq([r.text, r.format.level, r.format.mask, r.format.off], [text, level, mask, 0], `round trip ${v}${level}`); }
ok(M.encode('9'.repeat(7089), { level: 'L' }).version === 40 && M.encode('9'.repeat(7090), { level: 'L' }) === null, '7089 digits is the most version 40-L holds');

// 4. repair: exactly the promised number of wrong codewords, anywhere, and no silent change just above it
for (const [v, l] of [[1, 'M'], [2, 'L'], [3, 'L'], [3, 'M'], [3, 'Q'], [3, 'H'], [7, 'Q']]) { const q = M.encode('REPAIR', { level: l, version: v }), b = q.blocks[0], t = M.promise(v, l), keep = M.KEEP[v + l] || 0;
  for (let k = 0; k < 40; k++) { const hit = (m) => { const c = b.slice(), at = new Set(); while (at.size < m) at.add(Math.floor(R() * c.length)); at.forEach(i => { c[i] ^= 1 + Math.floor(R() * 255); }); return c; }; const g = M.rsDecode(hit(t), q.plan.e, keep); ok(g.ok && g.fixed === t && g.data.join() === b.join(), `${v}${l}: ${t} wrong repaired`); const z = M.rsDecode(hit(t + 1), q.plan.e, keep); ok(!z.ok || M.syndromes(z.data, q.plan.e).every(x => !x), `${v}${l}: refusal or a valid word`); } }

// 5. chapter 2: the ratio through the centre at every angle, and the crosswise check
const s = M.encode(M.TEXT.dirt, { level: 'M', version: 3 }); for (let a = 0; a <= 180; a++) { const h = M.scan(s, 3.5, 3.5, a).hits.find(z => z.real); ok(h && [1, 1, 3, 1, 1].every((w, i) => Math.abs(h.w[i] - w) < 1e-6), `1:1:3:1:1 at ${a}`); near((h.b - h.a) / 7, 1 / Math.max(Math.abs(Math.cos(a * Math.PI / 180)), Math.abs(Math.sin(a * Math.PI / 180))), 1e-6, `length at ${a}`); }

{ let miss = 0; for (let a = 0; a <= 180; a += 5) for (let o = -4; o <= 30; o++) { const t = a * Math.PI / 180, x = 3.5 - Math.sin(t) * o, y = 3.5 + Math.cos(t) * o, side = [[-4, -4], [33, -4], [-4, 33], [33, 33]].map(([X, Y]) => (X - x) * Math.sin(t) - (Y - y) * Math.cos(t)), out = side.every(z => z > 1e-6) || side.every(z => z < -1e-6); if (side.some(z => Math.abs(z) < 1e-6)) continue; if (out) miss++; eq(M.scan(s, x, y, a).runs.length === 0, out, `line off the picture at ${a}/${o}`); } ok(miss > 0, 'some lines miss the picture'); }

// 6. chapter 3: four points undo any flat view; the bent code never folds over at the settings offered
for (let y = 0; y <= 50; y += 5) { const p = M.photo(s, { yaw: y }, 4); eq([p.wrong, p.ok], [0, true], `flat, ${y} degrees, four points`); ok(p.far < 1e-6, `grid exact at ${y}`); }
ok(!M.photo(s, { yaw: 40 }, 3).ok, 'three points fail at 40 degrees'); ok(M.photo(s, { bend: 60 }, 4).wrong > 0, 'four points miss on a bent code');
for (let y = 0; y <= 50; y += 5) for (let b = 0; b <= 60; b += 10) { const c = M.camera({ yaw: y, bend: b }); for (let i = -10; i < 10; i++) ok(c((i + 1) / 20, 0.5)[0] > c(i / 20, 0.5)[0], `visible ${y}/${b}`); }

// 7. chapter 5: every single mistake is found; two can fool it
const nums = [7, 3, 9, 4, 6, 2], [A, B] = M.balance(nums); eq([A, B], [31, 98], 'sums'); for (let i = 0; i < 6; i++) for (let d = 1; d <= 6; d++) { const x = nums.slice(); x[i] += d; const r = M.mend(x, A, B); eq([r.state, r.at, r.nums], ['fixed', i + 1, nums], `place ${i + 1} +${d}`); }
{ const x = nums.slice(); x[0]++; x[2]++; const r = M.mend(x, A, B); eq([r.state, r.at], ['fixed', 2], 'places 1 and 3 together look like place 2'); } eq([M.mend(nums, A + 1, B).state, M.mend(nums, A, B + 3).state], ['check', 'check'], 'a wrong spare');

// 8. chapters 6, 7 and 9: levels, and the reader agrees with the count of wrong codewords in each block at every setting tried
const code = {}; for (const l of M.LEVELS) code[l] = M.encode(M.TEXT.dirt, { level: l, version: 3 });
for (const l of M.LEVELS) for (const kind of ['dark', 'light', 'specks']) for (let i = 0; i < 150; i++) { const q = code[l], size = 1 + Math.floor(R() * (kind === 'specks' ? 90 : 16)), d = M.damage(q, { kind, x: R() * 29, y: R() * 29, size, seed: i }), r = M.read(d.grid, 3, { full: true }), w = M.wrongWords(q, d.grid), over = w.per.some(x => x > M.promise(3, l)); if (r.state === 'corner' || r.state === 'format') ok(r.text == null, 'no text'); else eq(r.text === q.text, !over, `${l} ${kind} size ${size}: read exactly when no block is over`); ok(r.text == null || r.text === q.text, 'never a wrong text'); }
for (const l of M.LEVELS) { const q = code[l], a = M.biggestLogo(q), one = z => M.read(M.damage(q, { kind: 'light', x: 14.5, y: 14.5, size: z }).grid, 3, { full: true }).text === q.text; ok(one(a) && !one(a + 2), `logo ${l}`); ok(a * a / 841 < 0.3, `logo ${l} well under 30%`); ok(M.biggestPatch(q) ** 2 / 841 < 0.25, `best placed patch ${l} well under 30%`); }
{ const d = M.damage(code.H, { kind: 'dark', x: 25.5, y: 3.5, size: 7 }); eq(M.read(d.grid, 3, { full: true }).state, 'corner', 'a hidden corner defeats level H'); }
for (const l of ['M', 'H']) { const a = M.speckLimit(code[l]) / 841, b = M.biggestPatch(code[l]) ** 2 / 841; ok(b / a > 2.7 && b / a < 3.1, `${l}: patch over specks ${b / a}`); }
{ const o = M.spots(); eq([o.patch.length, o.loose.length, o.b], [16, 16, 16], 'figure 7'); ok(o.a < 8, 'patch touches few'); }

// 9. chapter 8: masks undo themselves; the real corners always cost 720; the lowest is chosen
for (const t of [M.TEXT.mask, '0'.repeat(20), 'A'.repeat(16)]) { const q = M.encode(t, { level: 'L', version: 1 }); q.all.forEach((z, m) => { const c = z.grid.slice(); M.layout(1).path.forEach(p => { if (M.MASKS[m](Math.floor(p / 21), p % 21)) c[p] ^= 1; }); ok(M.layout(1).path.every(p => c[p] === q.raw[p]), 'pattern laid twice is no pattern'); ok(z.score.find >= 720, 'real corners cost 720'); eq(z.score.total, z.score.run + z.score.box + z.score.find + z.score.bal, 'sum'); }); ok(q.all.every(z => z.score.total >= q.all[q.best].score.total), 'lowest chosen'); }
{ const G = Array.from({ length: 49 }, () => 0); eq(M.penalty(G, 7).run, 14 * 5, 'rule 1: seven in line cost 5'); eq(M.penalty(G, 7).box, 36 * 3, 'rule 2'); eq(M.penalty(G, 7).bal, 100, 'rule 4'); }

// 10. the sources: harmless texts, nothing that sends or stores what is typed, and the literal numbers of the prose
Object.values(M.TEXT).forEach(t => ok(/^[A-Z ]+$/.test(t), 'plain words only')); for (const f of ['app.js', 'models.js']) { const src = fs.readFileSync(path.join(DIR, f), 'utf8'); ok(!/fetch\(|XMLHttpRequest|sendBeacon|WebSocket|new Image|indexedDB|sessionStorage|history\.|location|document\.cookie/.test(src), `${f} has no way to send or keep text`); if (f === 'app.js') eq((src.match(/localStorage\.setItem\([^)]*\)/g) || []).join(), 'localStorage.setItem(LS, v)', 'only the language is stored'); }
eq([M.sizeOf(2), M.sizeOf(3), M.sizeOf(40)], [25, 29, 177], 'sizes'); eq([M.payload('123', 'num')[0].bits.length, M.payload('AB', 'alnum')[0].bits.length, M.payload('a', 'byte')[0].bits.length, M.payload('中', 'byte')[0].bits.length, M.ALNUM.length], [10, 11, 8, 24, 45], 'bits per group'); eq([M.ECC.M[0], M.promise(1, 'M')], [10, 4], '1-M'); ok(M.alignCentres(6).length === 2 && M.alignCentres(7).length === 3, 'more small squares from version 7');
{ const seen = new Set(); for (let i = 1; i < 255; i++) seen.add(M.EXP[i]); eq(seen.size, 254, 'powers 1 to 254 all differ'); }

if (fails.length) { console.error(fails.slice(0, 20).map(f => 'FAIL ' + f).join('\n')); console.log(`${n - fails.length}/${n} model checks passed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
