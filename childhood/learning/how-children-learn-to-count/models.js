/* How children learn to count: the page's models.
   - ch1  a puppet counts a row of objects. A count is a list of steps {o: object, w: number said}. Two rules are checked on the
          list itself: every object gets exactly one word, and the words run 1, 2, 3 ... without a gap or a swap. The total the
          puppet reports is its last word, so it can be right by luck.
   - ch2  a flash of dots. Extra time over one dot for an adult naming the number one by one, from the per-item times quoted by
          Gosling et al. (2023): 50-80 ms within the range of about four, 250-350 ms per item after it.
   - ch3  more or fewer. Each cloud is read as a normal draw with mean n and standard deviation w x n;
          P(right) = Phi(|a - b| / (w sqrt(a^2 + b^2))).
   - ch4  "give me N", an invented child. The answering rule is the writer's own (RULE), not measured in children: a number the
          child understands comes out right with chance `know`, the rest spread evenly over the other piles; for a number it does
          not understand, the same share goes to piles larger than what it understands, each step taking `next` of what is left.
          Odds for each group: Bayes' rule with equal starting odds. The only data are ages and head counts printed in papers.
   - ch6  number words up to 100, built from rules; the different pieces are counted from the lists.
   - ch8  counting steps in three ways of adding with objects; every step slips with the same chance.
   UMD: window.CountModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CountModels = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const fmt = (x, d) => { const s = Math.abs(x).toFixed(d || 0); const [i, f] = s.split('.'); return (x < 0 && Number(s) !== 0 ? '−' : '') + i.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (f ? '.' + f : ''); };
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const phi = x => Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI);
  function Phi(x) {
    if (x < 0) return 1 - Phi(-x);
    if (x < 3) { let s = x, u = x; for (let k = 1; k < 80; k++) { u *= x * x / (2 * k + 1); s += u; } return 0.5 + phi(x) * s; }
    let f = 0; for (let k = 40; k > 0; k--) f = k / (x + f); return 1 - phi(x) / (x + f);
  }

  /* ───────── ch1: the puppet ───────── */
  const PUPPET = [['mid', 6], ['skip', 7], ['words', 5], ['back', 7], ['twice', 6], ['luck', 7], ['drop', 6], ['left', 8]]; // the page's own order and sizes
  function count(mode, n) {
    let obj = Array.from({ length: n }, (_, i) => i);
    if (mode === 'back') obj.reverse();
    if (mode === 'mid') { const m = Math.floor(n / 2); obj = [...obj.slice(m), ...obj.slice(0, m)]; }
    if (mode === 'skip') obj.splice(3, 1);
    if (mode === 'twice') obj.splice(3, 0, 2);
    if (mode === 'luck') { obj.splice(4, 1); obj.splice(2, 0, 1); } // object 5 skipped, object 2 counted twice
    let w = obj.map((_, i) => i + 1);
    if (mode === 'words') [w[2], w[3]] = [w[3], w[2]];
    if (mode === 'drop') w = w.map(x => (x > 3 ? x + 1 : x));
    return obj.map((o, i) => ({ o, w: w[i] }));
  }
  function judge(steps, n) {
    const got = Array(n).fill(0); steps.forEach(s => { got[s.o]++; });
    const each = got.every(k => k === 1), order = steps.every((s, i) => s.w === i + 1), total = steps[steps.length - 1].w;
    return { each, order, total, right: total === n, rule: !each ? 'each' : !order ? 'order' : 'none' };
  }

  /* ───────── ch2: a flash of dots ───────── */
  const FLASH = { small: [50, 80], big: [250, 350], range: 4 }; // ms per item, adults
  const extra = n => [0, 1].map(i => (Math.min(n, FLASH.range) - 1) * FLASH.small[i] + Math.max(0, n - FLASH.range) * FLASH.big[i]);
  // positions in a unit square, centres at least 0.17 apart; grouped = clusters of up to three around well-separated centres
  function scatter(n, seed, grouped) {
    const R = rng(seed * 7919 + n * 31 + (grouped ? 5 : 0)), P = [];
    if (grouped) {
      const C = [[0.22, 0.24], [0.78, 0.26], [0.5, 0.78]], k = Math.ceil(n / 3), use = k === 1 ? [[0.5, 0.5]] : C.slice(0, k);
      use.forEach(([x, y], g) => { const m = Math.min(3, n - g * 3), t = R() * 6.283; for (let i = 0; i < m; i++) P.push(m === 1 ? [x, y] : [x + 0.1 * Math.cos(t + i * 6.283 / m), y + 0.1 * Math.sin(t + i * 6.283 / m)]); });
      return P;
    }
    return spread(n, 0.17, R, () => [0.07 + 0.86 * R(), 0.07 + 0.86 * R()]);
  }
  function spread(n, gap, R, draw) { // dart throwing; the gap shrinks slowly if the space is full
    const P = []; let tries = 0;
    while (P.length < n) { const p = draw(); if (P.every(q => Math.hypot(p[0] - q[0], p[1] - q[1]) >= gap)) P.push(p); else if (++tries % 400 === 0) gap *= 0.95; }
    return P;
  }
  const disc = R => () => { const r = 0.92 * Math.sqrt(R()), t = 6.28318 * R(); return [r * Math.cos(t), r * Math.sin(t)]; };
  const cloud = (n, seed) => { const R = rng(seed); return spread(n, 1.35 / Math.sqrt(n), R, disc(R)); }; // unit disc

  /* ───────── ch3: more or fewer ───────── */
  const PAIRS = { a: [8, 16], b: [16, 32], c: [8, 12], d: [16, 20], e: [8, 10] };
  const pRight = (a, b, w) => Phi(Math.abs(a - b) / (w * Math.sqrt(a * a + b * b)));
  const ADULT_W = 0.22; // mean over adult samples in Guillaume & Van Rinsveld (2018); samples ran from 0.09 to 0.61

  /* ───────── ch4: give me N ───────── */
  // Levels 1-4 = understands up to that number; 5 = any number. Piles 1-10, where 10 stands for ten or more.
  const RULE = { know: 0.9, next: 0.4 }, LEVELS = [1, 2, 3, 4, 5], total = a => a.reduce((s, x) => s + x, 0);
  function share(lv, ask, given) {
    if (given < 1 || given > 10) return 0;
    if (lv === 5 || ask <= lv) return given === ask ? RULE.know : (1 - RULE.know) / 9;
    if (given <= lv) return (1 - RULE.know) / lv;
    const left = Math.pow(1 - RULE.next, given - lv - 1);
    return RULE.know * (given === 10 ? left : RULE.next * left);
  }
  function answer(lv, ask, u) { for (let g = 1; g < 10; g++) { u -= share(lv, ask, g); if (u < 0) return g; } return 10; }
  function odds(hist) { // hist = [[asked, given], ...]
    const L = LEVELS.map(lv => hist.reduce((s, [q, g]) => s + Math.log(share(lv, q, g)), 0)), top = Math.max(...L), e = L.map(x => Math.exp(x - top)), z = total(e);
    return e.map(x => x / z);
  }
  // Ages in months, [children, youngest, oldest], by group. us: Slusser, Ditta & Sarnecka (2013), table 1, both experiments joined;
  // cn: Yang & Liang (2022), table 2, years with two decimals rounded to months. Row 6 is everyone sorted into a group.
  const AGES = { 1: { us: [31, 29, 48], cn: [2, 41, 41] }, 2: { us: [30, 28, 46], cn: [7, 34, 43] }, 3: { us: [39, 33, 53], cn: [5, 41, 42] }, 4: { us: [4, 40, 46], cn: [2, 48, 50] }, 5: { us: [39, 38, 52], cn: [22, 36, 69] }, 6: { us: [143, 28, 53], cn: [38, 34, 69] } };
  const ages = lv => { const a = AGES[lv].us, b = AGES[lv].cn; return [a[0] + b[0], Math.min(a[1], b[1]), Math.max(a[2], b[2])]; };
  // Children who could all recite to ten: how many were in each group. us: Shusterman et al. (2016), table 1; cn: Yang & Liang (2022)
  const RECITE = { us: [4, 7, 4, 4, 23], cn: [2, 7, 5, 2, 22] };

  /* ───────── ch6: number words as a code ───────── */
  const ONES = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
  const TEENS = ['ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  const english = n => (n === 100 ? ['one', 'hundred'] : n < 10 ? [ONES[n]] : n < 20 ? [TEENS[n - 10]] : n % 10 ? [TENS[Math.floor(n / 10)], ONES[n % 10]] : [TENS[n / 10]]);
  const chinese = n => (n === 100 ? [1, 100] : n < 10 ? [n] : [...(n < 20 ? [] : [Math.floor(n / 10)]), 10, ...(n % 10 ? [n % 10] : [])]); // digits and 10, 100 as symbols
  const STEM = { twen: 'twen', thir: 'thir', fif: 'fif', for: 'four', eigh: 'eight', four: 'four', six: 'six', seven: 'seven', nine: 'nine', eight: 'eight' };
  function split(w) { const m = /^(twen|thir|four|for|fif|six|seven|eigh|eight|nine)(teen|ty)$/.exec(w); return m ? [STEM[m[1]], m[2]] : [w]; }
  const pieces = (N, lang, loose) => { const S = new Set(); for (let n = 1; n <= N; n++) (lang === 'zh' ? chinese(n) : loose ? english(n).flatMap(split) : english(n)).forEach(p => S.add(p)); return S.size; };

  /* ───────── ch8: steps in an addition ───────── */
  const ADD = { a: 3, b: 5, slip: 3 }; // the page's own starting values; slip in %
  const steps = (a, b) => ({ all: [a, b, a + b], once: [a, b], on: [b] });
  const clean = (list, slip) => Math.pow(1 - slip, total(list));

  // published figures used in the diagrams
  const FIG = { finger: { train: [37.3, 77.1], none: [39.6, 47.8], users: [81.8, 92.4] }, stops: { n: 104, vi: 3, be: 31 }, infant: { yes: [8, 16], no: [8, 12] } };
  return { fmt, rng, Phi, PUPPET, count, judge, FLASH, extra, scatter, cloud, PAIRS, pRight, ADULT_W, RULE, LEVELS, share, total, answer, odds, RECITE, AGES, ages, english, chinese, split, pieces, ADD, steps, clean, FIG };
});
