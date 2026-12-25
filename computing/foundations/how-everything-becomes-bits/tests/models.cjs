'use strict';
// Model tests for "How Everything Becomes Zeros and Ones".
// Run: node computing/foundations/how-everything-becomes-bits/tests/models.cjs
// Each number the prose states (bindings.cjs) is re-derived here by an independent route (brute force, Node's own
// TextEncoder / zlib / Buffer, or plain arithmetic), never compared with a typed literal of the same number alone.
const path = require('path'), fs = require('fs'), vm = require('vm'), zlib = require('zlib');
const DIR = path.join(__dirname, '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');

let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info !== undefined ? ': ' + info : ''}`); } };
const eq = (name, got, want) => ok(name, got === want, `got ${JSON.stringify(got)}, expected ${JSON.stringify(want)}`);
const grp = s => s.replace(/\B(?=(\d{3})+(?!\d))/g, ',');

/* ── ch1: halving search; bits needed ── */
{
  let all = true;
  for (let bits = 1; bits <= 10; bits++) for (let s = 0; s < 2 ** bits; s++) {
    const g = M.guess(bits, s);
    if (g.found !== s || g.steps.length !== bits || g.bits !== s.toString(2).padStart(bits, '0')) { all = false; break; }
  }
  ok('ch1 every secret below 2^n (n ≤ 10) is found in n questions whose answers are its binary digits', all);
  const need = k => { let b = 0; while (2 ** b < k) b++; return b; };
  for (const k of [1, 2, 3, 6, 26, 52, 100, 128, 129, 3500, 6763, 0x110000]) eq(`ch1 bitsFor(${k})`, M.bitsFor(k), need(k));
  eq('ch1.b26', B['ch1.b26'], String(Math.ceil(Math.log2(26))));
  eq('ch1.b52', B['ch1.b52'], String(Math.ceil(Math.log2(52))));
  eq('ch1.b6763', B['ch1.b6763'], String(Math.ceil(Math.log2(6763))));
  eq('ch1.bUni', B['ch1.bUni'], String(Math.ceil(Math.log2(0x10FFFF + 1))));
  eq('ch1.uni = U+10FFFF + 1', B['ch1.uni'], grp(String(0x10FFFF + 1)));
  eq('ch1.bits = 700 in binary', B['ch1.bits'], (700).toString(2));
  eq('ch1.tb = 10^12 / 2^30', B['ch1.tb'], (1e12 / 1073741824).toFixed(1));
  ok('ch1 seven halvings suffice for 100', 2 ** 7 >= 100 && 2 ** 6 < 100);
}

/* ── ch2–3: integers ── */
{
  eq('ch2.b42', B['ch2.b42'], (42).toString(2));
  eq('ch2.b100', B['ch2.b100'], (100).toString(2));
  eq('ch2.o755', B['ch2.o755'], parseInt('755', 8).toString(2).replace(/(\d{3})(?=\d)/g, '$1 '));
  eq('ch2.e9dec', B['ch2.e9dec'], String(0xE9));
  eq('ch2 gold rgb', [B['ch2.r'], B['ch2.g'], B['ch2.b']].join(), [...Buffer.from('E9B949', 'hex')].join());
  eq('ch2.ovf (255 + 1 in 8 bits)', B['ch2.ovf'], ((255 + 1) & 0xFF).toString(2).padStart(8, '0').replace(/(\d{4})/, '$1 '));
  eq('ch2.u16', B['ch2.u16'], grp(String(2 ** 16 - 1)));
  eq('ch2.u32', B['ch2.u32'], grp(String(2 ** 32 - 1)));
  eq('ch3.m1 (−1 in 8 bits)', B['ch3.m1'], (-1 & 0xFF).toString(2).replace(/(\d{4})/, '$1 '));
  const b = Buffer.alloc(1); b.writeUInt8(128); eq('ch3.wrap (127 + 1 as int8)', B['ch3.wrap'], String(b.readInt8(0)).replace('-', '−'));
  eq('ch3.s32', B['ch3.s32'], grp(String(2 ** 31 - 1)));
  eq('ch3.q / qback', B['ch3.q'] + '/' + B['ch3.qback'], `${Math.round(25.6)}/${Math.round(25.6) / 256}`);
  // 2^31 − 1 seconds after the Unix epoch is in January 2038.
  eq('ch3 2038 date', new Date((2 ** 31 - 1) * 1000).toISOString().slice(0, 10), '2038-01-19');
  // encodeInt agrees with Buffer's two's complement for every 8- and 16-bit value, including out-of-range wraps
  let agree = true;
  for (let v = -70000; v <= 70000; v += 7) {
    const e8 = M.encodeInt(String(v), 8), e16 = M.encodeInt(String(v), 16);
    const b8 = Buffer.alloc(1), b16 = Buffer.alloc(2); b8.writeUInt8(((v % 256) + 256) % 256); b16.writeUInt16BE(((v % 65536) + 65536) % 65536);
    if (Number(e8.signed) !== b8.readInt8(0) || Number(e16.signed) !== b16.readInt16BE(0) || Number(e16.unsigned) !== b16.readUInt16BE(0)) { agree = false; break; }
  }
  ok('ch2 encodeInt matches Buffer int8/int16 for −70000…70000', agree);
  eq('ch2 parse forms', ['42', '0x2A', '0b101010', '−5', '-0x5'].map(s => String(M.parseInt2(s))).join(), '42,42,42,-5,-5');
  ok('ch2 parse rejects junk', M.parseInt2('4.2') === null && M.parseInt2('abc') === null && !M.encodeInt('x', 8).ok);
}

/* ── ch4–5: text ── */
{
  // Hand-written UTF-8 equals TextEncoder for every scalar value; surrogates are rejected.
  const te = new TextEncoder();
  let same = true, bad = null;
  for (let cp = 0; cp <= 0x10FFFF; cp++) {
    if (cp >= 0xD800 && cp <= 0xDFFF) { if (M.utf8Of(cp) !== null) { same = false; bad = cp; break; } continue; }
    const a = M.utf8Of(cp), b = te.encode(String.fromCodePoint(cp));
    if (a.length !== b.length || a.some((x, i) => x !== b[i])) { same = false; bad = cp; break; }
  }
  ok('ch5 utf8Of = TextEncoder for all 1,112,064 scalar values; surrogates rejected', same, bad);
  // Marker bits: role classification matches the number of bytes.
  let roles = true;
  for (const cp of [0x41, 0xE9, 0x4F60, 0x1F44D]) {
    const u = M.utf8Of(cp), r0 = M.utf8Role(u[0]);
    if ((u.length === 1 ? 'ascii' : 'lead' + u.length) !== r0.role || u.slice(1).some(x => M.utf8Role(x).role !== 'cont')) roles = false;
  }
  ok('ch5 utf8Role: lead byte announces the length, continuations start 10', roles);
  // UTF-16 by hand equals JS strings
  let u16ok = true;
  for (const cp of [0x41, 0xFFFF, 0x10000, 0x1F44D, 0x10FFFF]) { const s = String.fromCodePoint(cp); const u = M.utf16Of(cp); if (u.length !== s.length || u.some((x, i) => x !== s.charCodeAt(i))) u16ok = false; }
  ok('ch5 utf16Of = JS UTF-16', u16ok);
  eq('ch5.ni', B['ch5.ni'], Buffer.from('你').toString('hex').toUpperCase().match(/../g).join(' '));
  const fam = '\u{1F468}‍\u{1F469}‍\u{1F467}';
  eq('ch5.famCp', B['ch5.famCp'], String([...fam].length));
  eq('ch5.famU8', B['ch5.famU8'], String(Buffer.byteLength(fam)));
  eq('ch5.famU16', B['ch5.famU16'], String(fam.length));
  eq('ch5 family is one grapheme', M.inspect(fam).graphemes, 1);
  eq('ch5 e + combining acute: 2 code points, 1 grapheme', [M.inspect('é').codePoints, M.inspect('é').graphemes].join(), '2,1');
  eq('ch5.rare (U+20000)', B['ch5.rare'] + '/' + B['ch5.rareU16'], `${Buffer.byteLength('\u{20000}')}/${'\u{20000}'.length}`);
  ok('ch5 U+20000 is not in GBK', M.encode('\u{20000}', 'gbk').lost === 1);
  // GBK writer: every character it can write decodes back to itself (round trip over the whole table).
  let rt = true, cnt = 0;
  const dec = new TextDecoder('gbk');
  for (const [cp, pair] of M.gbkTable()) { cnt++; if (dec.decode(new Uint8Array(pair)) !== String.fromCodePoint(cp)) { rt = false; break; } }
  ok('ch4 GBK writer round-trips every table entry', rt && cnt > 20000, cnt);
  eq('ch4.gbk (GBK of 你好 via the decoder table)', B['ch4.gbk'], '你好'.split('').map(c => M.hexBytes(M.gbkTable().get(c.codePointAt(0)))).join(' '));
  ok('ch4 GB2312 bytes are both above 0xA0', M.encode('你好', 'gbk').bytes.every(x => x > 0xA0));
  eq('ch4.u8', B['ch4.u8'], Buffer.from('你好').toString('hex').toUpperCase().match(/../g).join(' '));
  // Mojibake strings stated in the prose, derived by the platform decoders
  const misU8asGbk = dec.decode(Buffer.from('你好'));
  eq('ch4 UTF-8 你好 read as GBK', M.misread('你好', 'utf8', 'gbk').text, misU8asGbk);
  eq('ch4 …and it is 浣犲ソ', misU8asGbk, '浣犲ソ');
  const lat = new TextDecoder('windows-1252').decode(Buffer.from('你好'));
  eq('ch4 UTF-8 你好 read as Windows-1252', M.misread('你好', 'utf8', 'w1252').text, lat);
  eq('ch4 …is ä½ å¥½ with a no-break space (byte A0)', lat, 'ä½ å¥½');
  eq('ch4 two U+FFFD saved as UTF-8 then read as GBK', dec.decode(Buffer.from('��')), '锟斤拷');
  const k = M.kunJinKao('乱码');
  eq('ch4.nrep', B['ch4.nrep'], String([...new TextDecoder('utf-8').decode(Buffer.from(M.encode('乱码', 'gbk').bytes))].filter(c => c === '�').length));
  eq('ch4.nsaved', B['ch4.nsaved'], String(3 * Number(B['ch4.nrep'])));
  eq('ch4 乱码 chain ends in 锟斤拷锟斤拷', k.asGbk, '锟斤拷'.repeat(2));
  eq('ch4.ksaved', B['ch4.ksaved'], Array(Number(B['ch4.nrep'])).fill('EF BF BD').join(' '));
  eq('ch4 0xCCCC / 0xCDCD in GBK', dec.decode(new Uint8Array([0xCC, 0xCC, 0xCD, 0xCD])), '烫屯');
  eq('ch4 谢谢 GBK bytes read as UTF-8', B['ch4.xxu'], new TextDecoder('utf-8', { fatal: true }).decode(new Uint8Array(M.encode('谢谢', 'gbk').bytes)));
  eq('ch4.xx', B['ch4.xx'], M.hexBytes(M.encode('谢谢', 'gbk').bytes));
  eq('ch11 的文件 UTF-8 read as GBK starts 鐨勬枃浠', dec.decode(Buffer.from('的文件')).slice(0, 4), '鐨勬枃浠');
  eq('ch3 byte 0xFF in Latin-1 is ÿ', new TextDecoder('windows-1252').decode(new Uint8Array([0xFF])), 'ÿ');
  eq('ch4 0xE9 is é in 1252 and й in 1251', new TextDecoder('windows-1252').decode(new Uint8Array([0xE9])) + new TextDecoder('windows-1251').decode(new Uint8Array([0xE9])), 'éй');
  ok('ch5 щ and ü are two-byte UTF-8 (dg-utf8 row 2)', Buffer.byteLength('щ') === 2 && Buffer.byteLength('ü') === 2);
  eq('ch4 ASCII A/a differ only in bit 5', 0x41 ^ 0x61, 32);
}

/* ── ch6: bitmaps ── */
{
  eq('ch6.c24', B['ch6.c24'], grp(String(256 ** 3)));
  eq('ch6.photo', B['ch6.photo'], grp(String(4000 * 3000 * 3)));
  eq('ch6.uhd', B['ch6.uhd'], grp(String(3840 * 2160 * 3)));
  eq('ch6.uhd60', B['ch6.uhd60'], grp(String(3840 * 2160 * 3 * 60)));
  // distinct colours, counted independently with direct quantisation
  const distinct = bits => { const L = 2 ** bits - 1, s = new Set(); for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) s.add(M.scene(x, y).map(v => Math.round(v * L / 255)).join()); return s.size; };
  for (const bt of [1, 4, 8]) eq(`ch6.used${bt}`, B[`ch6.used${bt}`], String(distinct(bt)));
  ok('ch6 fewer bits never adds colours', [8, 7, 6, 5, 4, 3, 2, 1].map(x => M.sceneStats(x).distinct).every((v, i, a) => i === 0 || v <= a[i - 1]));
  ok('ch6 requant keeps 0 and 255 at every depth', [1, 2, 3, 4, 5, 6, 7, 8].every(bt => M.requant(0, bt) === 0 && M.requant(255, bt) === 255));
}

/* ── ch7: sound ── */
{
  eq('ch7.cdbr', B['ch7.cdbr'], grp(String(44100 * 16 * 2)));
  eq('ch7.cdmin', B['ch7.cdmin'], grp(String(44100 * 2 * 2 * 60)));
  eq('ch7.tel', B['ch7.tel'], grp(String(8000 * 8)));
  eq('ch7.vid', B['ch7.vid'], grp(String(1920 * 1080 * 24 * 30)));
  eq('ch7.lv16', B['ch7.lv16'], grp(String(65536)));
  for (const bt of [8, 16]) {
    const m = M.measuredSnr(bt), th = 6.02 * bt + 1.76;
    ok(`ch7 measured SNR at ${bt} bits within 0.5 dB of 6.02n + 1.76`, Math.abs(m - th) < 0.5, m);
    eq(`ch7.snr${bt}t`, B[`ch7.snr${bt}t`], th.toFixed(1));
  }
  ok('ch7 quantiser error never exceeds half a step', [1, 3, 8, 16].every(bt => { const st = 2 / 2 ** bt; for (let i = 0; i <= 2000; i++) { const x = -0.9999 + 1.9998 * i / 2000; if (Math.abs(M.quantise(x, bt) - x) > st / 2 + 1e-12) return false; } return true; }));
  ok('ch7 the test tone stays inside ±1', (() => { for (let i = 0; i < 10000; i++) if (Math.abs(M.tone(i / 441000)) >= 1) return false; return true; })());
  eq('ch11.song', B['ch11.song'], grp(String(44100 * 2 * 2 * 180)));
  eq('ch11.mp3', B['ch11.mp3'], grp(String(128000 / 8 * 180)));
}

/* ── ch8: readings and files ── */
{
  const buf = Buffer.from('BITS', 'ascii');
  eq('ch8.be', B['ch8.be'], grp(String(buf.readUInt32BE(0))));
  eq('ch8.le', B['ch8.le'], grp(String(buf.readUInt32LE(0))));
  eq('ch8.f', B['ch8.f'], buf.readFloatBE(0).toFixed(4));
  const png = Buffer.from(M.makePNG(M.TINY));
  eq('ch8.png', B['ch8.png'], String(png.length));
  eq('ch8 PNG signature', png.slice(0, 8).toString('hex'), '89504e470d0a1a0a');
  // walk chunks with Node's zlib.crc32 and inflate the IDAT with zlib
  let i = 8, idat = [], crcs = true;
  while (i < png.length) {
    const len = png.readUInt32BE(i), type = png.slice(i + 4, i + 8);
    if (zlib.crc32 && zlib.crc32(png.slice(i + 4, i + 8 + len)) !== png.readUInt32BE(i + 8 + len)) crcs = false;
    if (type.toString() === 'IDAT') idat.push(png.slice(i + 8, i + 8 + len));
    i += 12 + len;
  }
  ok('ch8 PNG chunk CRCs check with zlib.crc32', crcs);
  const raw = zlib.inflateSync(Buffer.concat(idat));
  eq('ch8 PNG IDAT inflates to filter byte + RGB rows', raw.toString('hex'), M.TINY.map(r => '00' + r.map(p => Buffer.from(p).toString('hex')).join('')).join(''));
  eq('ch8 parsePNG round trip', JSON.stringify(M.parsePNG([...png]).px), JSON.stringify(M.TINY));
  const bmp = Buffer.from(M.makeBMP(M.TINY));
  eq('ch8.bmp', B['ch8.bmp'], String(bmp.length));
  eq('ch8 BMP header: BM, file size, 54-byte offset, 24 bpp', [bmp.slice(0, 2).toString(), bmp.readUInt32LE(2), bmp.readUInt32LE(10), bmp.readUInt16LE(28)].join(), `BM,${bmp.length},54,24`);
  eq('ch8 BMP rows padded to 4 bytes', bmp.length - 54, 2 * Math.ceil(9 / 4) * 4);
  eq('ch8 BMP first stored pixel is bottom-left black, then grey in BGR', bmp.slice(54, 60).toString('hex'), '000000808080');
  eq('ch8 parseBMP round trip', JSON.stringify(M.parseBMP([...bmp]).px), JSON.stringify(M.TINY));
  const wav = Buffer.from(M.makeWAV(M.WAV_SAMPLES, 8000));
  eq('ch8 WAV header', [wav.slice(0, 4).toString(), wav.readUInt32LE(4) + 8, wav.slice(8, 16).toString(), wav.readUInt32LE(24), wav.readUInt16LE(34)].join(), `RIFF,${wav.length},WAVEfmt ,8000,16`);
  eq('ch8 parseWAV round trip', M.parseWAV([...wav]).samples.join(), M.WAV_SAMPLES.join());
  eq('ch8 detect', Object.keys(M.FILES).map(id => M.detect(M.FILES[id].bytes())).join(), 'png,bmp,wav,bom,png');
  eq('ch8 PNG bytes as Windows-1252 start ‰PNG', new TextDecoder('windows-1252').decode(png.slice(0, 4)), '‰PNG');
  eq('ch8 pixel payload 3 × 2 × 3', M.TINY.flat().flat().length, 18);
}

/* ── loose prose figures ── */
{
  eq('ch5 👍 has JavaScript length 2', '\u{1F44D}'.length, 2);
  eq('ch4 GBK pairs EF BF / BD EF / BF BD', ['EFBF', 'BDEF', 'BFBD'].map(h => new TextDecoder('gbk').decode(Buffer.from(h, 'hex'))).join(''), '锟斤拷');
  eq('ch11 CD ≈ 176 kB per second', Math.round(44100 * 2 * 2 / 1000), 176);
  eq('ch2 2^32 ≈ 4.3 billion', (2 ** 32 / 1e9).toFixed(1), '4.3');
  eq('ch1 2^10 vs 1000 differ by 2.4%', ((1024 / 1000 - 1) * 100).toFixed(1), '2.4');
  ok('ch1 at tera the gap is almost 10%', (2 ** 40 / 1e12 - 1) > 0.09 && (2 ** 40 / 1e12 - 1) < 0.1);
  eq('ch2/ch6 gold bytes', M.goldRGB().map(M.hex2).join(''), M.GOLD);
  const pix = fs.readFileSync(path.join(DIR, 'figures', 'dg-pixel.html'), 'utf8');
  ok('dg-pixel draws the gold bytes', M.goldRGB().every(v => pix.includes(`>${v}</text>`)) && pix.includes(M.goldRGB().map(v => '0x' + M.hex2(v)).join(' ')));
  ok('ch5 a lone surrogate is inspected as U+FFFD bytes, not a crash', M.inspect('a\uD800b').utf8Bytes === 5);
  eq('ch11 a thousand CJK chars: UTF-8 ≈ 3000 B, GBK ≈ 2000 B', [Buffer.byteLength('中'.repeat(1000)), M.encode('中'.repeat(1000), 'gbk').bytes.length].join(), '3000,2000');
}

/* ── copy, partials, registry ── */
{
  const keysZ = Object.keys(Z).sort(), keysE = Object.keys(E).sort();
  eq('copy parity (same keys)', JSON.stringify(keysZ), JSON.stringify(keysE));
  const CJK = /[⺀-鿿　-〿＀-￯]/;
  const enCjk = keysE.filter(k => CJK.test(E[k]));
  ok('no raw CJK in the English copy (specimens use character references)', enCjk.length === 0, enCjk.slice(0, 5).join());
  for (const [k, v] of Object.entries(B)) ok(`binding ${k} has no CJK`, !CJK.test(v), v);
  // Partials: the only CJK allowed is the specimen text of the 锟斤拷 diagram and the inspector's default/preset text.
  const SPEC = /^[乱码锟斤拷你]+$/;
  for (const f of fs.readdirSync(path.join(DIR, 'figures'))) {
    const s = fs.readFileSync(path.join(DIR, 'figures', f), 'utf8').replace(/<!--[\s\S]*?-->/g, '');
    const runs = s.match(/[⺀-鿿　-〿＀-￯]+/g) || [];
    ok(`partial ${f} has only specimen CJK`, runs.every(r => SPEC.test(r)), runs.join('|'));
  }
  const kjk = fs.readFileSync(path.join(DIR, 'figures', 'dg-kjk.html'), 'utf8');
  ok('dg-kjk draws the derived chain', kjk.includes(M.kunJinKao('乱码').asGbk) && kjk.includes(M.kunJinKao('乱码').asUtf8));
  const twos = fs.readFileSync(path.join(DIR, 'figures', 'dg-twos.html'), 'utf8');
  ok('dg-twos rows: 1111 1111 → 255 / −1, 1000 0000 → 128 / −128', /1111 1111<\/text>.*?>255<\/text>.*?>−1<\/text>/.test(twos) && /1000 0000<\/text>.*?>128<\/text>.*?>−128<\/text>/.test(twos));
  const R = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8'));
  ok('REGISTRY: at most 6 concepts plus the frontier', R.concepts.length <= 7 && R.concepts.filter(c => /frontier/.test(c.id)).length === 1);
  eq('REGISTRY title = hero', R.title.zh + '|' + R.title.en, Z['hero.title'] + '|' + E['hero.title']);
  const forbidden = ['比特', 'bit', '二进制', 'binary', '像素', 'pixel', 'RGB', '奈奎斯特', 'Nyquist', 'quantization', 'NP 完全'];
  const al = R.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en]);
  ok('REGISTRY aliases avoid terms owned elsewhere', !al.some(a => forbidden.includes(a)), al.filter(a => forbidden.includes(a)).join());
  const anchors = R.concepts.map(c => c.anchor.slice(1));
  ok('REGISTRY anchors are chapters of this page', anchors.every(a => Z['toc.' + a] != null));
  const pj = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
  ok('page.json is live (registered) with the essay layout', pj.status === 'live' && pj.layout === 'essay');
}

console.log(`${n - fails}/${n} model checks passed`);
if (fails) process.exit(1);
