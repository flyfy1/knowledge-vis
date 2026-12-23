/* Attested readings and reconstructed ancestors used by the ch2 and ch3 labs. Every form was opened; sources are in BRIEF.md.
   GERMANIC: PIE stops of each word, in order ("+" = the vowel before it is unstressed, "s" = straight after *s).
   Starred forms are reconstructions. Gothic is attested (4th-century Bible translation).
   HAN: "mc" is the form in Baxter's transcription of the Middle Chinese dictionary categories (a notation, not a recording);
   py = Beijing pinyin, jy = Guangzhou jyutping, sh = Shanghai (IPA). ping = level-tone category. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CHANGE_WORDS = factory();
})(typeof self !== 'undefined' ? self : this, () => ({
  GERMANIC: [
    { id: 'foot', pie: '*pṓds', segs: ['p', 'd'], got: 'fōtus', want: ['f', 't'], lat: 'pēs' },
    { id: 'three', pie: '*tréyes', segs: ['t'], got: 'þreis', want: ['þ'], lat: 'trēs' },
    { id: 'ten', pie: '*déḱm̥', segs: ['d', 'k'], got: 'taihun', want: ['t', 'h'], lat: 'decem' },
    { id: 'brother', pie: '*bʰréh₂tēr', segs: ['bʰ', 't'], got: 'brōþar', want: ['b', 'þ'], lat: 'frāter' },
    { id: 'guest', pie: '*gʰóstis', segs: ['gʰ', 't/s'], got: 'gasts', want: ['g', 't'], lat: 'hostis' },
    { id: 'father', pie: '*ph₂tḗr', segs: ['p', 't+'], got: 'fadar', want: ['f', 'd'], lat: 'pater' },
    { id: 'hound', pie: '*ḱuntós', segs: ['k', 't+'], got: 'hunds', want: ['h', 'd'], lat: 'canis' },
    { id: 'cold', pie: '*goltós', segs: ['g', 't+'], got: 'kalds', want: ['k', 'd'], lat: 'gelū' },
  ],
  HAN: [
    { ch: '甜', id: 'sweet', mc: 'dem', py: 'tián', jy: 'tim4', sh: 'di', ping: true },
    { ch: '田', id: 'field', mc: 'den', py: 'tián', jy: 'tin4', sh: 'di', ping: true },
    { ch: '同', id: 'same', mc: 'duwng', py: 'tóng', jy: 'tung4', sh: 'doŋ', ping: true },
    { ch: '豆', id: 'bean', mc: 'duwH', py: 'dòu', jy: 'dau6', sh: 'dɤ', ping: false },
    { ch: '白', id: 'white', mc: 'baek', py: 'bái', jy: 'baak6', sh: 'baʔ', ping: false },
    { ch: '百', id: 'hundred', mc: 'paek', py: 'bǎi', jy: 'baak3', sh: 'paʔ', ping: false },
    { ch: '心', id: 'heart', mc: 'sim', py: 'xīn', jy: 'sam1', sh: 'ɕin', ping: true },
    { ch: '金', id: 'metal', mc: 'kim', py: 'jīn', jy: 'gam1', sh: 'tɕin', ping: true },
    { ch: '急', id: 'urgent', mc: 'kip', py: 'jí', jy: 'gap1', sh: 'tɕiɪʔ', ping: false },
    { ch: '桥', id: 'bridge', mc: 'gjew', py: 'qiáo', jy: 'kiu4', sh: 'dʑiɔ', ping: true },
    { ch: '狗', id: 'dog', mc: 'kuwX', py: 'gǒu', jy: 'gau2', sh: 'kɤ', ping: false },
    { ch: '宫', id: 'palace', mc: 'kjuwng', py: 'gōng', jy: 'gung1', sh: 'koŋ', ping: true },
    { ch: '天', id: 'sky', mc: 'then', py: 'tiān', jy: 'tin1', sh: 'tʰi', ping: true, lab: 'ch3' },
    { ch: '铁', id: 'iron', mc: 'thet', py: 'tiě', jy: 'tit3', sh: 'tʰiɪʔ', ping: false, lab: 'ch3' },
  ],
  CH2: ['甜', '田', '同', '豆', '白', '百', '心', '金', '急', '桥', '狗', '宫'],
  CH3: ['甜', '田', '天', '急', '铁', '百', '白', '桥'],
}));
