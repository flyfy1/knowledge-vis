// Numbers in the prose and on the diagrams, computed from models.js at build time ({=name} in content.*.md).
// Language-neutral: the same string goes into both languages, so no binding may hold Chinese characters (the
// English build rejects them); Chinese specimens live in the language-neutral partials and are pinned by the tests.
module.exports = M => {
  const b = {};
  const f = (x, d) => M.fmt(x, d);

  /* ch1 */
  b['ch1.b26'] = String(M.bitsFor(26));
  b['ch1.b52'] = String(M.bitsFor(52));
  b['ch1.b6763'] = String(M.bitsFor(6763));
  b['ch1.uni'] = f(0x110000);
  b['ch1.bUni'] = String(M.bitsFor(0x110000));
  b['ch1.tb'] = f(1e12 / Math.pow(2, 30), 1);
  const g = M.guess(10, 700);
  b['ch1.secret'] = String(g.found);
  b['ch1.bits'] = g.bits;

  /* ch2 */
  const e9 = M.encodeInt('0xE9', 8);
  b['ch2.e9dec'] = String(e9.unsigned);
  b['ch2.b42'] = M.digits(42, 2);
  b['ch2.b100'] = M.digits(100, 2);
  b['ch2.o755'] = [...'755'].map(d => Number(d).toString(2).padStart(3, '0')).join(' ');
  const [gr, gg, gb] = M.goldRGB();
  b['ch2.r'] = String(gr);
  b['ch2.g'] = String(gg);
  b['ch2.b'] = String(gb);
  const ov = M.addWrap(255, 1, 8);
  b['ch2.ovf'] = ov.nibbles.join(' ');
  b['ch2.u16'] = f(Number(M.rangeU(16)[1]));
  b['ch2.u32'] = f(Number(M.rangeU(32)[1]));

  /* ch3 */
  b['ch3.m1'] = M.encodeInt('-1', 8).nibbles.join(' ');
  b['ch3.wrap'] = String(M.addWrap(127, 1, 8).signed).replace('-', '−');
  b['ch3.s32'] = f(Number(M.rangeS(32)[1]));
  const q = M.fixedBinary(0.1, 8);
  b['ch3.q'] = String(q.q);
  b['ch3.qback'] = String(q.back);

  /* ch4 */
  b['ch4.gbk'] = M.hexBytes(M.encode('你好', 'gbk').bytes);
  b['ch4.u8'] = M.hexBytes(M.encode('你好', 'utf8').bytes);
  const k = M.kunJinKao('乱码');
  b['ch4.kgbk'] = M.hexBytes(k.gbk);
  b['ch4.ksaved'] = M.hexBytes(k.saved);
  b['ch4.nrep'] = String(k.replacements);
  b['ch4.nsaved'] = String(k.saved.length);
  b['ch4.xx'] = M.hexBytes(M.encode('谢谢', 'gbk').bytes);
  b['ch4.xxu'] = M.decode(M.encode('谢谢', 'gbk').bytes, 'utf8');

  /* ch5 */
  b['ch5.ni'] = M.hexBytes(M.utf8Of(0x4F60));
  const fam = M.inspect('\u{1F468}‍\u{1F469}‍\u{1F467}');
  b['ch5.famCp'] = String(fam.codePoints);
  b['ch5.famU8'] = String(fam.utf8Bytes);
  b['ch5.famU16'] = String(fam.utf16Units);
  const rare = M.inspect('\u{20000}');
  b['ch5.rare'] = String(rare.utf8Bytes);
  b['ch5.rareU16'] = String(rare.utf16Units);

  /* ch6 */
  b['ch6.c24'] = f(M.colours(8, 3));
  b['ch6.used1'] = String(M.sceneStats(1).distinct);
  b['ch6.used4'] = String(M.sceneStats(4).distinct);
  b['ch6.used8'] = String(M.sceneStats(8).distinct);
  b['ch6.photo'] = f(M.imageBytes(4000, 3000, 3, 8));
  b['ch6.uhd'] = f(M.imageBytes(3840, 2160, 3, 8));
  b['ch6.uhd60'] = f(M.imageBytes(3840, 2160, 3, 8) * 60);

  /* ch7 */
  b['ch7.snr8t'] = f(M.theorySnr(8), 1);
  b['ch7.snr8'] = f(M.measuredSnr(8), 1);
  b['ch7.snr16t'] = f(M.theorySnr(16), 1);
  b['ch7.snr16'] = f(M.measuredSnr(16), 1);
  b['ch7.lv16'] = f(Math.pow(2, 16));
  b['ch7.cdbr'] = f(M.bitRate(44100, 16, 2));
  b['ch7.cdmin'] = f(M.bitRate(44100, 16, 2) * 60 / 8);
  b['ch7.tel'] = f(M.bitRate(8000, 8, 1));
  b['ch7.vid'] = f(M.imageBytes(1920, 1080, 3, 8) * 8 * 30);
  b['ch11.song'] = f(M.bitRate(44100, 16, 2) * 180 / 8);
  b['ch11.mp3'] = f(128000 * 180 / 8);

  /* ch8 */
  const r = M.readAs(M.SAME);
  b['ch8.be'] = f(r.u32be);
  b['ch8.le'] = f(r.u32le);
  b['ch8.f'] = f(r.f32be, 4);
  b['ch8.png'] = String(M.makePNG(M.TINY).length);
  b['ch8.bmp'] = String(M.makeBMP(M.TINY).length);
  return b;
};
